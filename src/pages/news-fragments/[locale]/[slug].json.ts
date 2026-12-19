import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { dedupeCitations, renderBrief, type NewsLocale } from '../../../data/news';

interface FeedFile {
  files?: string[];
}
interface NewsData {
  summary?: string;
  summary_en?: string;
  summary_zh?: string;
  citations?: string[];
}
interface FragmentProps {
  locale: NewsLocale;
  file: string;
}

const publicDir = path.join(process.cwd(), 'public');

export const getStaticPaths: GetStaticPaths = () => {
  let files: string[] = [];
  try {
    const feed = JSON.parse(fs.readFileSync(path.join(publicDir, 'index.json'), 'utf8')) as FeedFile;
    if (Array.isArray(feed.files)) files = feed.files;
  } catch {}
  return (['en', 'zh'] as const).flatMap((locale) =>
    files.map((file) => ({
      params: { locale, slug: file.replace(/\.json$/i, '') },
      props: { locale, file },
    })),
  );
};

export const GET: APIRoute = ({ props }) => {
  const { locale, file } = props as FragmentProps;
  try {
    const data = JSON.parse(fs.readFileSync(path.join(publicDir, 'news', file), 'utf8')) as NewsData;
    const summary = locale === 'zh'
      ? (data.summary_zh ?? data.summary ?? data.summary_en ?? '')
      : (data.summary_en ?? data.summary ?? '');
    const payload = {
      html: renderBrief(summary),
      citations: dedupeCitations(data.citations, locale),
    };
    return new Response(JSON.stringify(payload), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  } catch {
    return new Response(JSON.stringify({ html: '', citations: [] }), {
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
    });
  }
};
