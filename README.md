# SauceDemo UI E2E Test Automation

[![Playwright CI](https://github.com/tarikbyk/saucedemo-ui-e2e/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/tarikbyk/saucedemo-ui-e2e/actions/workflows/playwright.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Playwright-E2E-2EAD33)
![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=nodedotjs&logoColor=white)

## Project Overview

An end-to-end UI test automation framework built with Playwright and
TypeScript for [SauceDemo](https://www.saucedemo.com/), covering
authentication, shopping cart management and checkout workflows.

The framework uses the Page Object Model (POM), reusable Playwright
fixtures and data-driven testing to support maintainable and
independent test scenarios.

GitHub Actions provides continuous integration with automated
TypeScript checks, unit tests and parallel cross-browser regression
testing.

## Key Features

- Cross-browser testing with Chromium, Firefox and WebKit
- Page Object Model with shared base page functionality
- Reusable and factory-based Playwright fixtures
- Data-driven positive and negative test scenarios
- Environment-based configuration
- Independent unit tests for order calculations
- Known defect reproduction using test tags and annotations
- Automated CI checks for pull requests and pushes to main
- Custom HTML reporting for CI with reduced credential exposure
- Local debugging with screenshots, videos and Playwright traces

## Technology Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation and test execution |
| TypeScript | Static type checking and maintainability |
| Node.js | Runtime environment |
| npm | Dependency and script management |
| dotenv | Local environment configuration |
| GitHub Actions | Continuous integration |
| Git | Version control |

## Test Coverage

### Functional Coverage

| Module | Coverage |
|---|---|
| Authentication | Successful login, invalid credentials, locked-out users, required fields, logout and unauthenticated access |
| Shopping Cart | Product addition and removal, multiple items, product details, cart contents, navigation and persistence |
| Checkout | Form validation, user variations, order overview, tax calculations, cancellation, order completion and access control |
| Unit Tests | Order totals, tax rounding, empty cart calculations and currency formatting |

### Test Suite Summary

| Test suite | Unique scenarios | Test executions |
|---|---:|---:|
| Stable E2E tests | 38 | 114 |
| Known bug reproduction tests | 9 | 27 |
| Unit tests | 5 | 5 |
| **Total** | **52** | **146** |

Each E2E scenario runs across three browser engines. Unit tests run
once in a dedicated Playwright project.

The CI regression suite includes 114 stable E2E executions and
5 unit tests, giving a total of 119 test executions.

Known bug reproduction tests are maintained separately and excluded
from the stable CI regression suite.

## Project Structure

```text
saucedemo-ui-e2e/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── data/
│   ├── checkoutData.ts
│   ├── checkoutValidationCases.ts
│   ├── errorMessages.ts
│   ├── products.ts
│   └── users.ts
├── fixtures/
│   └── index.ts
├── pages/
│   ├── BasePage.ts
│   ├── CartPage.ts
│   ├── CheckoutCompletePage.ts
│   ├── CheckoutStepOnePage.ts
│   ├── CheckoutStepTwoPage.ts
│   ├── InventoryPage.ts
│   ├── LoginPage.ts
│   └── ProductDetailsPage.ts
├── reporters/
│   └── SafeHtmlReporter.ts
├── tests/
│   ├── cart/
│   ├── checkout/
│   ├── login/
│   └── unit/
├── utils/
│   ├── assertions.ts
│   ├── env.ts
│   └── orderTotals.ts
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

| Directory | Responsibility |
|---|---|
| `.github/workflows/` | Continuous integration workflows |
| `data/` | Shared test data, validation cases and expected messages |
| `fixtures/` | Reusable test setup and page object initialization |
| `pages/` | Page objects, locators and UI interactions |
| `reporters/` | Custom CI reporting |
| `tests/` | Functional test scenarios and unit tests |
| `utils/` | Shared assertions, environment helpers and calculation utilities |

## Test Architecture

### Page Object Model (POM)

Each application page is represented by a dedicated TypeScript class
that encapsulates its locators and user interactions.

The `BasePage` class provides shared functionality for authenticated
pages, including cart navigation, menu interactions and logout.

Test specifications focus on user workflows and expected outcomes,
while page objects manage the underlying UI interactions.

### Custom Fixtures

The framework extends Playwright's built-in test fixtures to provide
reusable page objects and common application states.

| Fixture | Purpose |
|---|---|
| `loginPage` | Opens the login page |
| `authenticatedInventoryPage` | Logs in with the standard user and verifies inventory access |
| `checkoutWithSingleProduct` | Prepares checkout with one product |
| `checkoutOverviewWithMultipleProducts` | Prepares the checkout overview with multiple products |
| `checkoutForUser` | Provides a factory for checkout scenarios with specific user types |

Fixtures reduce repeated setup steps and allow individual tests to
start from a relevant application state.

### Data-Driven Testing

Shared test data is maintained separately from test specifications.

Parameterized scenarios cover different user types, required field
validation and checkout input variations.

TypeScript interfaces and the `satisfies` operator help validate test
data structures at compile time.

### Reusable Assertions

Shared assertion helpers provide consistent validation across
different application pages.

For example, `expectImageLoaded()` verifies that an image is visible
and has loaded successfully.

### Order Calculation Utilities

The `orderTotals.ts` utility calculates expected subtotals, tax and
order totals independently of the values displayed in the UI.

Monetary calculations use integer cents to reduce floating-point
rounding errors.

Dedicated unit tests use fixed test data to keep calculation tests
independent of changes to the E2E product catalogue.

### Test Isolation

Playwright provides isolated browser contexts for E2E tests.
Each test establishes its own required application state through
fixtures and page objects.

Unit tests run in a separate Playwright project without requiring
browser interactions.

### Architecture Overview

```mermaid
flowchart TD
    A[E2E Test Specifications] --> B[Custom Fixtures]
    A --> C[Test Data]
    A --> D[Shared Utilities]

    B --> E[Page Objects]
    B --> C

    E --> F[Playwright Browser API]

    F --> G[Chromium]
    F --> H[Firefox]
    F --> I[WebKit]

    G --> J[SauceDemo]
    H --> J
    I --> J

    K[Unit Tests] --> L[Order Calculation Utilities]
    D --> L
```

## Installation and Setup

### Prerequisites

- Node.js 20 or later
- npm
- Git

The CI pipeline uses Node.js 24.

### Clone the repository

```bash
git clone https://github.com/tarikbyk/saucedemo-ui-e2e.git
cd saucedemo-ui-e2e
```

### Install dependencies

```bash
npm ci
```

### Install Playwright browsers

```bash
npx playwright install --with-deps
```

### Verify TypeScript configuration

```bash
npm run typecheck
```

## Environment Configuration

The framework uses environment variables to manage the application
URL and test user credentials.

Create a local `.env` file using the provided `.env.example` template.

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### macOS / Linux

```bash
cp .env.example .env
```

Populate the `.env` file with the test credentials available on the
[SauceDemo login page](https://www.saucedemo.com/).

```dotenv
BASE_URL=https://www.saucedemo.com
STANDARD_USER=
LOCKED_OUT_USER=
PROBLEM_USER=
PERFORMANCE_GLITCH_USER=
ERROR_USER=
VISUAL_USER=
PASSWORD=
```

| Variable | Description |
|---|---|
| `BASE_URL` | Application base URL |
| `STANDARD_USER` | Standard user account |
| `LOCKED_OUT_USER` | Account used for locked-out login scenarios |
| `PROBLEM_USER` | Account used to reproduce functional defects |
| `PERFORMANCE_GLITCH_USER` | Account with delayed application responses |
| `ERROR_USER` | Account used to reproduce application errors |
| `VISUAL_USER` | Account used for visual user scenarios |
| `PASSWORD` | Shared SauceDemo test password |

The `.env` file is excluded from version control.

GitHub Actions uses repository variables and secrets to provide
the required configuration during CI execution.

## Running Tests

### Available Commands

| Command | Description |
|---|---|
| `npm test` | Run the complete test suite |
| `npm run test:unit` | Run unit tests only |
| `npm run test:e2e` | Run all E2E tests across three browsers |
| `npm run test:stable` | Run unit tests and stable E2E scenarios |
| `npm run test:known-bugs` | Run known defect reproduction tests |
| `npm run typecheck` | Perform TypeScript type checking |

### Run tests by browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run tests by module

```bash
npx playwright test tests/login
npx playwright test tests/cart
npx playwright test tests/checkout
```

### Run a specific test file

```bash
npx playwright test tests/checkout/complete-order.spec.ts
```

### Run tests in headed mode

```bash
npx playwright test --project=chromium --headed
```

### Run tests in UI mode

```bash
npx playwright test --ui
```

### Run stable tests for a specific browser

```bash
npm run test:stable -- --project=chromium
```

### List available tests

```bash
npx playwright test --list
```

## Test Reporting

### Local HTML Report

Local test execution generates the standard Playwright HTML report
with detailed test steps, assertion results and available debugging
attachments.

Open the latest report with the following command.

```bash
npx playwright show-report
```

### Debugging Artifacts

| Artifact | Local execution | CI execution |
|---|---|---|
| Screenshots | On failure | On failure |
| Videos | Retained on failure | Retained on failure |
| Traces | Retained on failure | First retry |
| HTML report | Standard Playwright report | Custom HTML report |

### Custom CI Reporter

The framework includes a custom reporter implemented in
`reporters/SafeHtmlReporter.ts`.

The CI report contains the following information.

- Overall execution status
- Total number of tests
- Individual test names
- Test outcomes
- Execution durations
- Retry counts

The custom reporter excludes detailed test steps, raw error messages
and debugging attachments to reduce the risk of exposing credentials
in uploaded reports.

GitHub Actions uploads only the generated `ci-report/index.html`
file, with a separate artifact for each browser and a retention
period of 14 days.

### Report Directories

| Directory | Contents |
|---|---|
| `playwright-report/` | Standard local HTML report |
| `test-results/` | Screenshots, videos, traces and failure context |
| `ci-report/` | Custom CI HTML report |

Generated reports and debugging artifacts are excluded from version
control.

> **Security:** Local Playwright reports and traces may contain
> sensitive test inputs. Review their contents before sharing them.

## Known Bug Management

The framework includes dedicated automated scenarios that reproduce
known application defects and unexpected behaviours.

These scenarios use the `@known-bug` tag and Playwright annotations
to distinguish them from standard regression tests.

### Covered Known Behaviours

| Module | Observed behaviour |
|---|---|
| Cart | Checkout can be started with an empty cart |
| Cart | Cart items persist after logout and login with the same user |
| Cart | Cart items persist when switching between different users |
| Checkout | Whitespace-only first names are accepted |
| Checkout | HTML-formatted text is accepted as a first name |
| Checkout | A 256-character first name is accepted |
| Checkout | Last name input modifies the first name for the problem user |
| Checkout | Checkout continues with an empty last name for the error user |
| Checkout | Order confirmation can be displayed again with an empty cart after browser back navigation |

### Execution Strategy

```bash
npm run test:known-bugs
```

A passing known bug test confirms that the observed behaviour
is still reproducible.

When a defect is fixed, the corresponding test should be reviewed
and updated to validate the expected behaviour before being included
in the stable regression suite.

Known bug scenarios are excluded from the CI regression pipeline
to keep regression results independent of existing application defects.

## Continuous Integration

The project uses GitHub Actions to automate code validation and
cross-browser regression testing.

Workflow configuration is maintained in
[playwright.yml](.github/workflows/playwright.yml).

### Workflow Triggers

| Event | Purpose |
|---|---|
| Pull request targeting `main` | Validate changes before merging |
| Push to `main` | Validate the integrated codebase |
| Manual dispatch | Allow on-demand regression execution |

### Pipeline Stages

#### 1. Quality Checks

- Install dependencies using `npm ci`
- Perform TypeScript type checking
- Execute unit tests

#### 2. Cross-Browser Regression

After the quality checks pass, a GitHub Actions matrix executes
three independent browser jobs in parallel.

- Chromium
- Firefox
- WebKit

Each browser job installs its required browser and dependencies,
executes the stable E2E suite and uploads a custom HTML report.

### CI Configuration

| Setting | Value |
|---|---|
| Runner | Ubuntu Latest |
| Node.js | 24 |
| Browser strategy | Parallel matrix |
| Playwright workers | 1 per job |
| Retries | 2 |
| Matrix fail-fast | Disabled |
| Quality checks timeout | 10 minutes |
| Browser job timeout | 30 minutes |
| Artifact retention | 14 days |
| Known bug execution | Excluded |

### Pipeline Diagram

```mermaid
flowchart TD
    A[Pull Request / Push / Manual Trigger] --> B[Install Dependencies]
    B --> C[TypeScript Validation]
    C --> D[Unit Tests]

    D --> E[Chromium]
    D --> F[Firefox]
    D --> G[WebKit]

    E --> H[Chromium HTML Report]
    F --> I[Firefox HTML Report]
    G --> J[WebKit HTML Report]

    H --> K[GitHub Actions Artifacts]
    I --> K
    J --> K
```

### CI Environment Configuration

Repository variables provide the application URL and test usernames.
The test password is stored as a GitHub Actions repository secret.

The workflow uses read-only repository content permissions.

## Branch Protection and Code Review

The `main` branch is protected through a GitHub repository ruleset.

### Merge Requirements

- All changes must be submitted through a pull request.
- At least one approving review is required.
- New reviewable commits dismiss previous approvals.
- Review conversations must be resolved before merging.
- The source branch must be up to date with the target branch.
- Required CI checks must pass.
- Force pushes and branch deletion are restricted.

### Required Status Checks

| Check | Provider |
|---|---|
| TypeScript and Unit Tests | GitHub Actions |
| E2E Tests - chromium | GitHub Actions |
| E2E Tests - firefox | GitHub Actions |
| E2E Tests - webkit | GitHub Actions |

### Development Workflow

1. Create a dedicated branch from `main`.
2. Implement and validate changes locally.
3. Commit changes using descriptive commit messages.
4. Push the branch and open a pull request.
5. Review automated CI results.
6. Address review feedback and obtain approval.
7. Merge the approved pull request.
8. Verify the post-merge CI execution.

---

## Author

**Tarik Buyuk**

GitHub: [@tarikbyk](https://github.com/tarikbyk)