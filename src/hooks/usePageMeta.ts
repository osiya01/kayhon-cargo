import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export function usePageMeta(key: string): void {
  const { t, i18n } = useTranslation();
  const title = t(`meta.${key}.title`);
  const desc = t(`meta.${key}.desc`);
  useEffect(() => {
    document.title = title;
    const set = (sel: string, v: string): void => document.head.querySelector(sel)?.setAttribute('content', v);
    set('meta[name="description"]', desc);
    set('meta[property="og:title"]', title);
    set('meta[property="og:description"]', desc);
  }, [title, desc, i18n.language]);
}
