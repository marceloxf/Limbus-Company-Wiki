import { pt, type TranslationKey } from './pt';
import { en } from './en';

export type Language = 'pt' | 'en';
export type { TranslationKey };

export const translations: Record<Language, Record<TranslationKey, string>> = {
  pt,
  en,
};
//temos que fazer assim se nao traduzir tudo as descriçoes dos sinners vai acabar com a minha sanidade lwk😊😊😊
