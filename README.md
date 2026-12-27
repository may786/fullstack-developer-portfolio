# Muhammad Naveed — Full Stack Developer

Responsive Next.js portfolio website connecting the demonstration applications and coding exercises available under the may786 GitHub account. All project summaries distinguish portfolio prototypes from production systems.

## Run locally
Node.js 20+:
```sh
npm install
npm run dev
# In another terminal:
npm test
npm run build
```
Visit http://localhost:3000. The project catalog is defined in app/page.js and styled in app/style.css. No credentials, external images or private data are included.

These projects are AI-assisted original portfolio starters. Review, run, understand and extend them before presenting them as examples of your own independent work. No deployment is configured.

## Continuous integration

[![CI](https://github.com/may786/fullstack-developer-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/may786/fullstack-developer-portfolio/actions/workflows/ci.yml)

The GitHub Actions workflow is configured for pushes, pull requests and manual runs. To reproduce the automated verification locally after satisfying the setup prerequisites:

```sh
npm install && npm test && npm run build
```

A configured workflow is not evidence that a run succeeded; check the Actions tab for the latest result. This repository is a portfolio demonstration, not a production deployment.

## Interactive business labs

Run the app locally, then open http://localhost:3000/labs. Four original AI-assisted mini-applications demonstrate client forms, reusable business logic and server-side validation:

| Project | Features |
| --- | --- |
| Invoice Studio | Editable line items, integer-cent arithmetic, configurable tax |
| Expense Lens | Expense categories, budget totals and overrun reporting |
| Import Inspector | Quoted CSV fields, malformed-row checks, duplicate emails and validated records |
| Capacity Planner | Team capacity, assignment validation and workload reports |

Each project uses a React UI and a Next.js JSON endpoint (`POST /api/labs/{kind}`), where kind is `invoice`, `expenses`, `csv` or `capacity`. Input validation is handled by independent modules in `lib/labs`. Requests are calculated without permanent server storage; demo inputs persist locally in the browser. Use synthetic data rather than sensitive business or personal records.

Run `npm test` to check calculation accuracy, error handling, CSV parsing and all four API handlers. These mini-applications are educational prototypes, not production services.

## Explore the project directory

The homepage includes a keyword search, technology filter, unique repository entries, result counts and accessible empty-state feedback. Each business-lab card opens its corresponding interactive demo. Additional practice is available in the [Python algorithms lab](https://github.com/may786/python-coding-challenges/tree/main/algorithms) and [Laravel component lab](https://github.com/may786/php-programming-exercises/tree/main/laravel-lab). The [RetailDesk POS](https://github.com/may786/pos-accounting-system) also supports receipt-based partial returns and net-sales reports.

## Bagisto / Laravel e-commerce maintenance

Explore the [Bagisto-oriented Laravel toolkit](https://github.com/may786/laravel-rest-api/tree/main/maintenance/bagisto) for catalog auditing, dry-run migration plans, media integrity checks and backup checksum verification. Four read-only Artisan commands and 14 dedicated tests use synthetic data. Integration against actual Bagisto versions requires separate staging work.

## Python / Django e-commerce

The [Northline Commerce lab](https://github.com/may786/python-coding-challenges/tree/main/django-commerce-lab) demonstrates Django catalog search, cart and checkout, fulfillment, order cancellation, customer support tickets and read-only inventory reports. Includes local setup, migrations, 37 regression tests and six extension exercises. No production deployment is claimed.

## REST API engineering projects

| API project | Demonstrated skills |
| --- | --- |
| [Django Commerce API v1](https://github.com/may786/python-coding-challenges/blob/main/django-commerce-lab/docs/commerce-api.md) | 10 operations for CSRF-protected sessions, authenticated orders, paginated catalog, idempotent checkout and staff fulfillment; [OpenAPI](https://github.com/may786/python-coding-challenges/blob/main/django-commerce-lab/docs/commerce-openapi.json) |
| [Laravel Inventory API v1](https://github.com/may786/laravel-rest-api/blob/main/docs/inventory-api.md) | 7 operations for product CRUD, soft archive, optimistic concurrency and transactional stock ledger; [OpenAPI](https://github.com/may786/laravel-rest-api/blob/main/docs/inventory-openapi.json) |

Both projects include original implementation code, integration tests, example API workflows and CI. They are educational local services using synthetic data, not production deployments.

## Payment integrations

The [Next.js store](https://github.com/may786/multivendor-ecommerce) and [Django commerce lab](https://github.com/may786/python-coding-challenges/tree/main/django-commerce-lab) now contain original Stripe hosted Checkout integrations, test-mode guards, signature-verified webhook processing, idempotent stock reservations and expiry handling. Gateway sessions are mocked in CI; real sandbox setup is still required. No live transactions or seller payouts are implemented.

## Project screenshots

Actual screenshots of locally running demonstration applications with synthetic data. The payment integrations are sandbox-only; no live transactions or deployment is claimed.

### [Marketlane](https://github.com/may786/multivendor-ecommerce)

Next.js storefront and test-mode payment integration.

![Marketlane local demo screenshot](public/screenshots/marketlane.jpg)

### [Northline Commerce](https://github.com/may786/python-coding-challenges/tree/main/django-commerce-lab)

Django catalog, checkout and fulfillment.

![Northline Commerce local demo screenshot](public/screenshots/northline.jpg)

### [RetailDesk POS](https://github.com/may786/pos-accounting-system)

Point of sale, receipts, returns and reporting.

![RetailDesk POS local demo screenshot](public/screenshots/retaildesk.jpg)

### [CareerBoard](https://github.com/may786/fullstack-job-portal)

Vacancy search and application workflow.

![CareerBoard local demo screenshot](public/screenshots/careerboard.jpg)
