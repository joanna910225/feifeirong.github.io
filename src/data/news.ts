import { marked } from 'marked';

export type NewsLocale = 'en' | 'zh';

export interface CitationLink {
  url: string;
  label: string;
}

export const renderBrief = (summary: string): string =>
  (marked.parse(summary ?? '') as string).replace(/^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i, '');

export const citationLabel = (url: string, locale: NewsLocale = 'en'): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '') || (locale === 'zh' ? '来源' : 'source');
  } catch {
    return locale === 'zh' ? '来源' : 'source';
  }
};

export const dedupeCitations = (citations: string[] | undefined, locale: NewsLocale = 'en'): CitationLink[] => {
  const seen = new Set<string>();
  const out: CitationLink[] = [];
  for (const raw of citations ?? []) {
    if (typeof raw !== 'string') continue;
    const url = raw.trim();
    if (!url || seen.has(url)) continue;
    seen.add(url);
    out.push({ url, label: citationLabel(url, locale) });
  }
  return out;
};

const stripInlineMarkdown = (value: string): string => value
  .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/<https?:\/\/[^>]+>/g, '')
  .replace(/https?:\/\/\S+/g, '')
  .replace(/\*\*([^*]+)\*\*/g, '$1')
  .replace(/__([^_]+)__/g, '$1')
  .replace(/`([^`]+)`/g, '$1')
  .replace(/\*/g, '')
  .replace(/\s+/g, ' ')
  .trim();

const truncate = (value: string, max = 96): string => {
  if (value.length <= max) return value;
  const sliced = value.slice(0, max - 1).trimEnd();
  return `${sliced}…`;
};

const METADATA_LINE = /^(?:\*\*)?(?:Coverage|Generated|Timestamp|As of|统计时段|北京时间|生成时间|更新时间|覆盖时段)/i;
const HEADING_LINE = /^\s{0,3}#{1,6}\s/;
const BULLET_LINE = /^\s*(?:[-*+]|\d+[.)])\s+(.*)$/;
const TABLE_ROW = /^\s*\|.*\|\s*$/;

const splitTableRow = (line: string): string[] => line
  .trim()
  .replace(/^\|/, '')
  .replace(/\|$/, '')
  .split('|')
  .map((cell) => cell.trim());

const isSeparatorRow = (cells: string[]): boolean =>
  cells.length > 0 && cells.every((cell) => /^:?-{2,}:?$/.test(cell.replace(/\s+/g, '')));

const extractTableHeadline = (lines: string[], headerIndex: number): string | null => {
  const header = splitTableRow(lines[headerIndex]);
  const dataIndex = headerIndex + 2;
  if (dataIndex >= lines.length || !TABLE_ROW.test(lines[dataIndex])) return null;
  const cells = splitTableRow(lines[dataIndex]);
  if (cells.length === 0) return null;

  const preferred = /model|topic|paper|company|organi[sz]ation|lab|tool|title|product|release|event|模型|主题|公司|机构|论文|项目|产品|事件|发布/i;
  const isDateCell = (cell: string) => /^\d{4}[-/.]\d{1,2}[-/.]\d{1,2}/.test(cell);
  const isSourceCell = (cell: string) => {
    const links = cell.match(/\[[^\]]+\]\([^)]+\)/g) ?? [];
    const rest = stripInlineMarkdown(cell.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'));
    return links.length > 0 && rest.length === 0;
  };
  const isHeaderLabel = (cell: string) => /^(date|sources?|links?|日期|来源|链接)$/i.test(stripInlineMarkdown(cell));

  const picked: string[] = [];
  header.forEach((cell, index) => {
    if (index >= cells.length || picked.length >= 2) return;
    if (isHeaderLabel(cell) || isDateCell(cells[index]) || isSourceCell(cells[index])) return;
    if (preferred.test(cell)) {
      const clean = stripInlineMarkdown(cells[index]);
      if (clean) picked.push(clean);
    }
  });

  if (picked.length === 0) {
    for (let i = 0; i < cells.length; i++) {
      if (isDateCell(cells[i]) || isSourceCell(cells[i])) continue;
      const clean = stripInlineMarkdown(cells[i]);
      if (clean) {
        picked.push(clean);
        break;
      }
    }
  }

  if (picked.length === 0) return null;
  return truncate(picked.join(' · '));
};

/**
 * Pull the first real news signal out of a briefing's Markdown instead of
 * repeating the generic "# AI ... Briefing" title or section headings.
 */
export const extractHeadline = (summary: string): string => {
  const lines = (summary ?? '').split(/\r?\n/);
  let fallback = '';

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();
    if (!line) continue;
    if (HEADING_LINE.test(raw)) continue;
    if (METADATA_LINE.test(line)) continue;

    if (TABLE_ROW.test(line)) {
      const cells = splitTableRow(line);
      const next = i + 1 < lines.length ? lines[i + 1] : '';
      if (TABLE_ROW.test(next) && isSeparatorRow(splitTableRow(next))) {
        const headline = extractTableHeadline(lines, i);
        if (headline) return headline;
        i++;
        continue;
      }
      if (isSeparatorRow(cells)) continue;
    }

    const bullet = line.match(BULLET_LINE);
    if (bullet) {
      const cleaned = stripInlineMarkdown(bullet[1]);
      if (cleaned && !METADATA_LINE.test(cleaned)) return truncate(cleaned);
      continue;
    }

    if (!fallback) {
      const cleaned = stripInlineMarkdown(line.replace(/^>\s*/, ''));
      if (cleaned) fallback = cleaned;
    }
  }

  if (fallback) return truncate(fallback);
  const firstLine = lines.map((line) => line.trim()).find(Boolean) ?? '';
  const cleaned = stripInlineMarkdown(firstLine.replace(/^#+\s*/, ''));
  return truncate(cleaned || 'Untitled briefing');
};
