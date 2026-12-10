import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import ru from '../locales/ru/translation.json';
import tj from '../locales/tj/translation.json';

export type Lang = 'ru' | 'tj';
const read = (): string | null => { try { return localStorage.getItem('lang'); } catch { return null; } };

void i18n.use(initReactI18next).init({
  resources: { ru: { translation: ru }, tj: { translation: tj } },
  lng: read() === 'tj' ? 'tj' : 'ru',
  fallbackLng: 'ru',
  interpolation: { escapeValue: false },
});
const sync = (l: string): void => { document.documentElement.lang = l === 'tj' ? 'tg' : 'ru'; };
sync(i18n.language);
i18n.on('languageChanged', sync);
export default i18n;
