import { test as base } from '@playwright/test';
import { Language, Locale, locales } from '../locales';

type LocaleFixtures = {
  language: Language;
  text: Locale;
};

export const test = base.extend<LocaleFixtures>({
  language: ['en', { option: true }],
  text: async ({ language }, use) => {
    await use(locales[language]);
  },
});
