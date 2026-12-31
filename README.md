# Playwright SDET Framework

A public test automation portfolio by Naveed Ahmed — QA Test Engineer (9+ years, ISTQB certified) building SDET skills with Playwright and TypeScript.

## What's here

- `tests/login.spec.ts` — SauceDemo login test using Page Object Model
- `tests/adds_item_to_cart.spec.ts` — adds an item to cart and checks the cart badge
- `tests/checkout.spec.ts` — full checkout journey using Page Objects
- `tests/api.spec.ts` — Restful-Booker API tests: GET, POST create booking, auth token, DELETE booking
- `pages/` — Page Objects: `LoginPage`, `ProductsPage`, `CartPage`, `CheckoutPage`
- `playwright.config.ts` — Chromium project, headed locally, headless in CI, `testIdAttribute: 'data-test'` for SauceDemo
- `.github/workflows/playwright.yml` — GitHub Actions CI on push and pull request, plus a mock CD deploy job that only runs after tests pass on `main`

## Run it

```bash
npm install
npx playwright install --with-deps chromium
npx playwright test
```

## Roadmap

- [x] Week 1: Playwright + TypeScript setup, first UI tests, GitHub Actions CI
- [x] Week 2: Page Object Model
- [x] Week 3: API tests with auth
- [ ] Week 4: Reporting, traces, flakiness hardening
- [ ] Week 5: k6 or Docker
- [ ] Week 6: Polish and interview stories
