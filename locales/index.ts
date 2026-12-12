import en from './en.json';

export type Locale = typeof en;

export const locales = { en } satisfies Record<string, Locale>;

export type Language = keyof typeof locales;
