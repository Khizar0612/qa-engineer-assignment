# SauceDemo UI Automation (Playwright, JavaScript)

## Setup
Requires Node.js (LTS).

    npm install
    npx playwright install

## Run

    npx playwright test                     # all browsers
    npx playwright test --project=chromium  # one browser
    npx playwright test --headed            # watch the browser
    npx playwright show-report              # HTML report

Optional environment variables: BASE_URL, SAUCE_USER, SAUCE_PASSWORD.

## Structure
- `pages/` page objects (locators and actions)
- `fixtures/` shared page objects and the logged-in setup
- `tests/` specs for login, products, cart and checkout
- `data/` test data
- `config/` environment settings

## Design decisions
- `data-test` attributes are used as stable locators.
- Playwright auto-waiting and web-first assertions replace fixed sleeps.
- Each test is independent, so tests can run in parallel.
- Screenshots and traces are kept when a test fails.
