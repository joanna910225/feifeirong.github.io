import json
import os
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


if __name__ == "__main__":
    unittest.main()
