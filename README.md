# 🚀 Antigravity Demo — Playwright Test Automation Framework

End-to-end UI and API test automation framework built with **Playwright + TypeScript** for [automationexercise.com](https://automationexercise.com). The framework follows the **Page Object Model (POM)** design pattern, integrates **Allure** reporting, and ships with a **Jenkins CI/CD pipeline** for continuous test execution.

---

## 📑 Table of Contents

- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Environment Setup](#-environment-setup)
- [Running Tests](#-running-tests)
- [Test Suites](#-test-suites)
- [Page Object Model](#-page-object-model)
- [Reporting](#-reporting)
- [CI/CD — Jenkins Pipeline](#-cicd--jenkins-pipeline)
- [Environment Variables Reference](#-environment-variables-reference)

---

## 🛠 Tech Stack

| Technology       | Purpose                          |
| ---------------- | -------------------------------- |
| Playwright       | Browser automation & API testing |
| TypeScript       | Type-safe test scripts           |
| Page Object Model| Design pattern for maintainability |
| Allure           | Rich interactive test reports    |
| dotenv           | Environment variable management  |
| Jenkins          | CI/CD pipeline (local instance)  |

---

## 📁 Project Structure

```
antigravity-demo/
├── api-tests/                    # API test specs
│   ├── products-api.spec.ts      #   GET /api/productsList
│   └── search-product-api.spec.ts#   POST /api/searchProduct
├── pages/                        # Page Object classes
│   ├── ContactUs.ts              #   Contact Us page actions & locators
│   ├── ProductDetails.ts         #   Product details verification
│   ├── ProductPage.ts            #   Product listing, cart, search
│   └── SignupLoginPage.ts        #   Signup, login, account lifecycle
├── tests/                        # UI test specs
│   ├── contact-us-form.spec.ts   #   Contact form submission flow
│   ├── product-detail.spec.ts    #   Product listing & detail view
│   ├── productCart.spec.ts       #   Add to cart & verify cart details
│   ├── searchProduct.spec.ts     #   Search product & add to cart
│   └── signup.spec.ts            #   Full signup → verify → delete flow
├── test-data/                    # Test fixtures & data files
│   └── user.json                 #   User address/profile data
├── playwright/                   # Playwright auth storage
│   └── .auth/user.json           #   Saved session (auto-generated)
├── allure-results/               # Raw Allure result files
├── .env                          # Environment variables (not committed)
├── .gitignore
├── global-setup.ts               # Pre-test login & session storage
├── Jenkinsfile                   # CI/CD pipeline definition
├── package.json
├── playwright.config.ts          # Playwright configuration
└── README.md                     # ← You are here
```

---

## ⚙ Environment Setup

### Prerequisites

| Requirement | Version       | Notes                            |
| ----------- | ------------- | -------------------------------- |
| **Node.js** | v18 or later  | [Download](https://nodejs.org)   |
| **npm**     | v9+           | Bundled with Node.js             |
| **Java JDK**| 11 or later   | Required for Allure CLI          |
| **Jenkins** | Latest LTS    | Running locally (see [Jenkins section](#-cicd--jenkins-pipeline)) |
| **Git**     | Latest        | Version control                  |

### Step 1 — Clone the Repository

```bash
git clone https://github.com/<your-org>/antigravity-demo.git
cd antigravity-demo
```

### Step 2 — Install Dependencies

```bash
npm install
```

### Step 3 — Install Playwright Browsers

```bash
npx playwright install
```

This downloads Chromium, Firefox, and WebKit browser binaries required by Playwright.

### Step 4 — Configure Environment Variables

Create a `.env` file in the project root (this file is git-ignored):

```env
URL=https://automationexercise.com
NAME=TestUser11
EMAIL=testuser11@example.com
PASSWORD=SuperSecretPassword123!
LOGINMAIL=your-login-email@example.com
LOGINPASS=your-login-password
```

| Variable     | Description                                          |
| ------------ | ---------------------------------------------------- |
| `URL`        | Base URL of the application under test               |
| `NAME`       | Username for the signup test                         |
| `EMAIL`      | Email template for signup (timestamp appended automatically) |
| `PASSWORD`   | Password used during account creation                |
| `LOGINMAIL`  | Pre-registered email for global login setup          |
| `LOGINPASS`  | Password for the pre-registered login account        |

### Step 5 — Verify Installation

```bash
npx playwright test --list
```

This lists all discovered test cases without executing them.

---

## ▶ Running Tests

### Run All Tests

```bash
npx playwright test
```

### Run a Specific Test File

```bash
npx playwright test tests/signup.spec.ts
```

### Run Tests in Headed Mode (with browser visible)

```bash
npx playwright test --headed
```

### Run Tests with UI Mode (interactive debugger)

```bash
npx playwright test --ui
```

### Run Only API Tests

```bash
npx playwright test api-tests/
```

### Run Tests & Generate Allure Report

```bash
npm test
```

This runs the `test` script which executes Playwright tests and then generates + opens the Allure report.

---

## 🧪 Test Suites

### UI Tests (`tests/`)

| Test File                  | Scenario                                                   | Auth State           |
| -------------------------- | ---------------------------------------------------------- | -------------------- |
| `signup.spec.ts`           | Complete signup → verify account → delete account flow     | Cleared (fresh)      |
| `contact-us-form.spec.ts`  | Submit Contact Us form with file upload                    | Pre-authenticated    |
| `product-detail.spec.ts`   | Navigate to products → verify listing → check product details | Pre-authenticated |
| `productCart.spec.ts`      | Add two products to cart → verify prices, qty, totals      | Cleared (fresh)      |
| `searchProduct.spec.ts`    | Search product → add all results to cart → verify cart     | Pre-authenticated    |

### API Tests (`api-tests/`)

| Test File                    | Scenario                                                   | Method |
| ---------------------------- | ---------------------------------------------------------- | ------ |
| `products-api.spec.ts`       | Fetch all products and validate response schema            | GET    |
| `search-product-api.spec.ts` | Search products by keyword; negative test without params   | POST   |

---

## 🏗 Page Object Model

The framework uses the **Page Object Model** pattern to separate test logic from page interaction details. Each page/feature has its own class with locators and action methods.

### Page Objects

| Class              | File                    | Responsibilities                                          |
| ------------------ | ----------------------- | --------------------------------------------------------- |
| `SignupLoginPage`  | `pages/SignupLoginPage.ts` | Navigation, login, signup form, account creation & deletion |
| `ContactUs`        | `pages/ContactUs.ts`       | Contact form filling, file upload, form submission        |
| `ProductPage`      | `pages/ProductPage.ts`     | Product listing, hover & add to cart, search, cart verification |
| `ProductDetails`   | `pages/ProductDetails.ts`  | Product detail page verification (name, category, price, availability, brand) |

### Authentication Strategy

The framework uses a **Global Setup** approach for authentication:

1. `global-setup.ts` launches a browser, logs in with `LOGINMAIL`/`LOGINPASS`, and saves the session to `playwright/.auth/user.json`.
2. `playwright.config.ts` references this saved `storageState` so all tests start pre-authenticated.
3. Tests that need a **fresh session** (e.g., signup) explicitly clear cookies/storage via:
   ```typescript
   test.use({ storageState: undefined });
   ```

---

## 📊 Reporting

### Playwright HTML Report

Generated automatically after test runs:

```bash
npx playwright show-report
```

Opens an interactive HTML report in the browser with traces, screenshots, and step-by-step details.

### Allure Report

```bash
# Generate the report from test results
npx allure generate ./allure-results --clean -o allure-report

# Open the report
npx allure open allure-report
```

Or simply use the combined npm script:

```bash
npm run report
```

### Reporters Configured

The project uses **three reporters** simultaneously (configured in `playwright.config.ts`):

| Reporter           | Output                  | Purpose                     |
| ------------------ | ----------------------- | --------------------------- |
| `list`             | Terminal                | Real-time console output    |
| `allure-playwright`| `allure-results/`       | Rich interactive reports    |
| `html`             | `playwright-report/`    | Built-in Playwright reports |

---

## 🔁 CI/CD — Jenkins Pipeline

> **Note:** Jenkins is running on a **local machine** (not a cloud/remote server).

### Jenkins Setup (Local)

1. **Download & Install Jenkins** from [jenkins.io](https://www.jenkins.io/download/)
2. **Start Jenkins** locally — by default it runs at `http://localhost:8080`
3. **Install Required Plugins:**
   - **Allure Jenkins Plugin** — for publishing Allure reports
   - **Email Extension Plugin** — for sending test result emails
   - **Credentials Plugin** — for managing the `.env` file securely

4. **Configure Credentials:**
   - Go to **Manage Jenkins → Credentials → System → Global credentials**
   - Add a **Secret File** credential with ID `env-file` containing your `.env` file
   - This allows the pipeline to securely inject environment variables at runtime

5. **Create a Pipeline Job:**
   - New Item → Pipeline
   - Under Pipeline → Definition: **Pipeline script from SCM**
   - SCM: Git → Repository URL: your repo URL
   - Script Path: `Jenkinsfile`

### Pipeline Stages

The `Jenkinsfile` defines the following stages:

```
┌──────────────────────────────┐
│  1. Install Dependencies     │  npm install + playwright install
├──────────────────────────────┤
│  2. Setup Environment        │  Inject .env from Jenkins credentials
├──────────────────────────────┤
│  3. Run Playwright Tests     │  npx playwright test
├──────────────────────────────┤
│  4. Generate Allure Report   │  npx allure generate
├──────────────────────────────┤
│  5. Zip Allure Report        │  Compress for email attachment
├──────────────────────────────┤
│  6. Publish Allure Report    │  Allure Jenkins plugin integration
└──────────────────────────────┘
```

### Post-Build Actions

- **Email Notification:** Sends an HTML email with the Allure report attached as a ZIP file after every build (pass or fail).
- **Cleanup:** Removes `.env`, `allure-results/`, `allure-report/`, and `allure-report.zip` from the workspace.

### Triggering a Build

Since Jenkins is local, you can trigger builds by:
- Manually clicking **"Build Now"** in the Jenkins UI
- Configuring a **Poll SCM** schedule (e.g., `H/15 * * * *` for every 15 minutes)
- Setting up a **Webhook** if your Git hosting supports it

---

## 📋 Environment Variables Reference

| Variable     | Required | Used By            | Description                                   |
| ------------ | -------- | ------------------ | --------------------------------------------- |
| `URL`        | Yes      | `playwright.config.ts` | Base URL for all page navigations            |
| `NAME`       | Yes      | `signup.spec.ts`       | Name used during signup test                 |
| `EMAIL`      | Yes      | `signup.spec.ts`       | Email template (timestamp auto-appended)     |
| `PASSWORD`   | Yes      | `signup.spec.ts`       | Password for account creation                |
| `LOGINMAIL`  | Yes      | `global-setup.ts`      | Login email for pre-authentication           |
| `LOGINPASS`  | Yes      | `global-setup.ts`      | Login password for pre-authentication        |
| `CI`         | Auto     | `playwright.config.ts` | Set by Jenkins; adjusts retries & workers    |

---

## 📌 Additional Notes

- **Browser:** Tests run on **Chromium** by default (Firefox and WebKit are available but commented out in config).
- **Parallelism:** Tests run fully parallel locally; on CI, they run with a single worker for stability.
- **Retries:** 0 retries locally, 2 retries on CI.
- **Traces:** Tracing is enabled for all tests (`trace: 'on'`), which captures screenshots, DOM snapshots, and network logs for debugging.
- **Headless Mode:** Tests run headless by default. Use `--headed` flag for visual debugging.

---

## 🤝 Contributing

1. Create a feature branch from `main`
2. Follow the Page Object Model pattern for new pages
3. Add test data to `test-data/` directory
4. Ensure all tests pass before submitting a PR
5. Update this README if adding new test suites or configuration changes
