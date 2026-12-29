# Playwright SDET Framework

A public test automation portfolio by Naveed Ahmed — QA Test Engineer (9+ years, ISTQB certified) building SDET skills with Playwright and TypeScript.

## What's here

- `tests/login.spec.ts` — logs into [SauceDemo](https://www.saucedemo.com/) and checks the Products page loads
- `tests/Adds_item_to_cart.spec.ts` — logs in, adds an item to the cart, and checks the cart badge shows `1`
- `playwright.config.ts` — Chromium project, headed mode locally, `testIdAttribute: 'data-test'` for SauceDemo
- `.github/workflows/playwright.yml` — GitHub Actions CI runs the suite on every push

## Run it

```bash
npm install
npx playwright install --with-deps chromium
npx playwright test
```

## Roadmap

- [x] Week 1: Playwright + TypeScript setup, first UI tests, GitHub Actions CI
- [ ] Week 2: Page Object Model, fixtures, test data
- [ ] Week 3: API and integration tests
- [ ] Week 4: Reporting, traces, flakiness hardening
- [ ] Week 5: k6 or Docker
- [ ] Week 6: Polish and interview stories
