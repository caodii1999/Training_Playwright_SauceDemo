# SauceDemo Test Automation

[![Playwright Tests](https://github.com/caodii1999/Training_Playwright_SauceDemo/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/caodii1999/Training_Playwright_SauceDemo/actions/workflows/playwright.yml)

End-to-end tests for [saucedemo.com](https://www.saucedemo.com), a demo online store, built with **Playwright** and **TypeScript**.

- **22 tests** covering login, product list, cart and checkout
- **3 platforms:** desktop Chromium at 1920x1080, Android (Pixel 7) and iOS (iPhone 14) emulation
- **Page Object Model** with custom fixtures, typed test data and accessible locators (`getByRole` first)
- **CI:** GitHub Actions runs the full suite on every push and pull request to `main`

## Project structure

```
tests/
  functional/    one feature at a time, including error cases
  regression/    full purchase flows across several pages
  auth.setup.ts  logs in once and shares the session
pages/           page objects: locators and actions
fixtures/        page objects and test data injected into tests
locales/         UI text per language (JSON), used by the locators
models/          types such as User and Product
test-data/       users, products, expected messages
utils/           shared helpers
docs/            development log
```

## Running the tests

```bash
npm ci
npx playwright install

npx playwright test                              # everything
npx playwright test tests/functional             # functional tests only
npx playwright test tests/regression             # regression tests only
npx playwright test --project=chromium-desktop   # or mobile-android, mobile-ios
npx playwright show-report                       # open the HTML report
```

## AI-assisted workflow

I built this project with Claude Code, one small step at a time: I set the conventions and reviewed each change, and the AI wrote the code. Some of the AI mistakes caught along the way:

| AI mistake | How it was caught | Fix |
|---|---|---|
| Used `expect` to wait for pages to load, mixing waiting with verification | Code review | Added `waitForPageDisplayed()`; `expect` is now only for verification |
| Passed product names as plain strings, so a typo would only fail at run time | Code review | Methods take a typed `Product`, so typos fail at compile time |
| Missed a flaky checkout test: the suite passed 22/22, but the test sometimes failed on iOS | Repeated runs | Found that WebKit sometimes drops the first field's value; lost values went from 22 in 300 tries to 0 |
| Blamed that flakiness on a missing page wait | Testing the theory: failures continued with the wait added | Dropped the theory and measured the form input directly |

The full step-by-step log is in [docs/vibe-coding-log.md](docs/vibe-coding-log.md) (in Vietnamese).
