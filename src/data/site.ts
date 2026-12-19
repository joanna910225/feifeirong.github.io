const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const withBase = (path = '') => {
  const clean = path.replace(/^\/+|\/+$/g, '');
  const suffix = clean && !/\.[^/]+$/.test(clean) ? '/' : '';
  return `${base}/${clean}${suffix}`;
};

export const localePath = (locale: 'en' | 'zh', path = '') =>
  withBase(`${locale === 'zh' ? 'zh/' : ''}${path.replace(/^\/+|\/+$/g, '')}`);

export const formatDate = (date: Date, locale: 'en' | 'zh') =>
  new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  }).format(date);

const CJK_CHAR = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uac00-\ud7af\uf900-\ufaff]/g;

export const estimateReadingTime = (text: string, locale: 'en' | 'zh'): number => {
  void locale;
  const cjkChars = (text.match(CJK_CHAR) ?? []).length;
  const latinWords = (text.replace(CJK_CHAR, ' ').match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) ?? []).length;
  return Math.max(1, Math.round(cjkChars / 380 + latinWords / 210));
};
