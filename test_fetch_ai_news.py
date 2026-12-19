import json
import os
import subprocess
import sys
import tempfile
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch

sys.modules.setdefault("requests", types.SimpleNamespace())

import fetch_ai_news


class RecentBriefingContextTest(unittest.TestCase):
    def test_returns_only_the_latest_briefings(self):
        with tempfile.TemporaryDirectory() as folder:
            news = Path(folder)
            for day in range(1, 4):
                (news / f"brief-{day}.json").write_text(
                    json.dumps({
                        "coverage_end_utc": f"2026-08-0{day}T00:00:00Z",
                        "summary_en": f"story {day}",
                    }),
                    encoding="utf-8",
                )
            with patch.object(fetch_ai_news, "OUTPUT_FOLDER", news):
                context = fetch_ai_news.recent_briefing_context(limit=2)

        self.assertIn("story 3", context)
        self.assertIn("story 2", context)
        self.assertNotIn("story 1", context)

    def test_retries_server_error_and_malformed_response(self):
        now = datetime.now(timezone.utc)
        def response(code, payload):
            return types.SimpleNamespace(returncode=code, stdout=json.dumps(payload), stderr="")
        responses = [
            response(7, {"type": "result", "subtype": "error", "error": "API server error"}),
            response(0, {"type": "result", "subtype": "success", "finalText": "Incomplete"}),
            response(0, {"type": "result", "subtype": "success", "finalText":
                        "<ENGLISH>Hello</ENGLISH><CHINESE>你好</CHINESE>"}),
        ]
        with patch.object(fetch_ai_news.subprocess, "run", side_effect=responses) as run, patch.object(
            fetch_ai_news.time, "sleep"
        ) as sleep:
            result = fetch_ai_news.request_bilingual_summary(now, now, now)
        self.assertEqual(result[:2], ("Hello", "你好"))
        self.assertEqual(run.call_count, 3)
        self.assertEqual([call.args[0] for call in sleep.call_args_list], [15, 30])

    def test_stops_after_three_failures(self):
        with patch.object(fetch_ai_news, "_request_bilingual_summary_once",
                          side_effect=fetch_ai_news.RetryableNewsError("unavailable")) as request, patch.object(
            fetch_ai_news.time, "sleep"
        ):
            with self.assertRaises(fetch_ai_news.RetryableNewsError):
                fetch_ai_news.request_bilingual_summary(None, None, None)
        self.assertEqual(request.call_count, 3)

    def test_does_not_retry_other_errors(self):
        with patch.object(fetch_ai_news, "_request_bilingual_summary_once",
                          side_effect=RuntimeError("authentication")) as request:
            with self.assertRaises(RuntimeError):
                fetch_ai_news.request_bilingual_summary(None, None, None)
        self.assertEqual(request.call_count, 1)

    def test_salvages_complete_result_from_timeout_bytes(self):
        now = datetime.now(timezone.utc)
        payload = {
            "type": "result",
            "subtype": "max_turns",
            "finalText": "<ENGLISH>Hello</ENGLISH><CHINESE>你好</CHINESE>",
            "usage": {"inputTokens": 12, "outputTokens": 3},
        }
        timeout = subprocess.TimeoutExpired(
            ["cmd"], 840, output=json.dumps(payload).encode("utf-8"),
            stderr="partial diagnostics".encode("utf-8"),
        )
        with patch.object(fetch_ai_news.subprocess, "run", side_effect=timeout) as run, patch.object(
            fetch_ai_news.time, "sleep"
        ) as sleep:
            result = fetch_ai_news.request_bilingual_summary(now, now, now)
        self.assertEqual(result[:2], ("Hello", "你好"))
        self.assertEqual(run.call_count, 1)
        sleep.assert_not_called()

    def test_salvages_latest_assistant_text_delta_from_timeout(self):
        now = datetime.now(timezone.utc)
        frames = [
            {"type": "event", "event": {"type": "message_start"}},
            {"type": "event", "event": {"type": "text_delta", "delta": "<ENGLISH>Hello"}},
            {"type": "event", "event": {"type": "text_delta", "delta": "</ENGLISH><CHINESE>你好</CHINESE>"}},
            {"type": "event", "event": {"type": "tool_running", "toolName": "web_search"}},
            {"type": "event", "event": {"type": "message_start"}},
            {"type": "event", "event": {"type": "text_delta", "delta": "partial"}},
        ]
        timeout = subprocess.TimeoutExpired(
            ["cmd"], 840, output="\n".join(json.dumps(f) for f in frames).encode("utf-8"),
            stderr=b"",
        )
        with patch.object(fetch_ai_news, "recent_briefing_context", return_value="No previous briefing is available."), patch.object(
            fetch_ai_news.subprocess, "run", side_effect=timeout
        ), patch.object(fetch_ai_news.time, "sleep"):
            result = fetch_ai_news.request_bilingual_summary(now, now, now)
        self.assertEqual(result[:2], ("Hello", "你好"))
        self.assertEqual(result[3]["web_search_calls"], 1)

    def test_timeout_diagnostic_retry_and_error_message(self):
        now = datetime.now(timezone.utc)
        partial = "\n".join(json.dumps(frame) for frame in [
            {"type": "event", "event": {"type": "tool_running", "toolName": "web_search"}},
            {"type": "event", "event": {"type": "message_start"}},
            {"type": "event", "event": {"type": "text_delta", "delta": "<ENGLISH>incomplete"}},
        ]).encode("utf-8")
        timeouts = [
            subprocess.TimeoutExpired(["cmd"], timeout, output=partial, stderr=b"stderr tail")
            for timeout in (1500, 1380, 900)
        ]
        with patch.object(fetch_ai_news.subprocess, "run", side_effect=timeouts) as run, patch.object(
            fetch_ai_news.time, "sleep"
        ) as sleep:
            with self.assertRaises(fetch_ai_news.RetryableNewsError) as caught:
                fetch_ai_news.request_bilingual_summary(now, now, now)
        self.assertEqual(run.call_count, 3)
        self.assertEqual([call.args[0] for call in sleep.call_args_list], [15, 30])
        message = str(caught.exception)
        self.assertIn("timed out after 900s", message)
        self.assertIn("frames=3", message)
        self.assertIn("searches=1", message)
        self.assertIn("last_event=", message)

    def test_exit_code_eight_is_retryable(self):
        now = datetime.now(timezone.utc)
        max_turns = json.dumps({"type": "result", "subtype": "max_turns", "finalText": ""})
        responses = [
            types.SimpleNamespace(returncode=8, stdout=max_turns, stderr="max turns reached"),
            types.SimpleNamespace(returncode=8, stdout=max_turns, stderr="max turns reached"),
            types.SimpleNamespace(returncode=8, stdout=max_turns, stderr="max turns reached"),
        ]
        with patch.object(fetch_ai_news.subprocess, "run", side_effect=responses) as run, patch.object(
            fetch_ai_news.time, "sleep"
        ) as sleep:
            with self.assertRaises(fetch_ai_news.RetryableNewsError):
                fetch_ai_news.request_bilingual_summary(now, now, now)
        self.assertEqual(run.call_count, 3)
        self.assertEqual([call.args[0] for call in sleep.call_args_list], [15, 30])

    def test_adaptive_profiles_headless_flags_and_isolated_cwd(self):
        now = datetime.now(timezone.utc)
        success = types.SimpleNamespace(
            returncode=0,
            stdout=json.dumps({
                "type": "result",
                "subtype": "success",
                "finalText": "<ENGLISH>Hello</ENGLISH><CHINESE>你好</CHINESE>",
            }),
            stderr="",
        )
        failures = [
            types.SimpleNamespace(
                returncode=7,
                stdout=json.dumps({"type": "result", "subtype": "error", "error": "server"}),
                stderr="",
            ),
            types.SimpleNamespace(
                returncode=7,
                stdout=json.dumps({"type": "result", "subtype": "error", "error": "server"}),
                stderr="",
            ),
            success,
        ]
        with patch.object(fetch_ai_news.subprocess, "run", side_effect=failures) as run, patch.object(
            fetch_ai_news.time, "sleep"
        ):
            fetch_ai_news.request_bilingual_summary(now, now, now)
        self.assertEqual(run.call_count, 3)
        call_args = [call.args[0] for call in run.call_args_list]
        self.assertIn("--no-plugins", call_args[0])
        self.assertIn("--permission-mode", call_args[0])
        self.assertIn("dont-ask", call_args[0])
        self.assertEqual(call_args[0][call_args[0].index("--max-turns") + 1], "45")
        self.assertEqual(call_args[1][call_args[1].index("--max-turns") + 1], "40")
        self.assertEqual(call_args[2][call_args[2].index("--max-turns") + 1], "38")
        self.assertIn("--effort", call_args[0])
        self.assertEqual(call_args[0][call_args[0].index("--effort") + 1], "low")
        self.assertEqual([call.kwargs["timeout"] for call in run.call_args_list], [1500, 1380, 900])
        for call in run.call_args_list:
            self.assertNotEqual(Path(call.kwargs["cwd"]).resolve(), fetch_ai_news.ROOT)
            self.assertFalse(Path(call.kwargs["cwd"]).exists())


if __name__ == "__main__":
    unittest.main()
