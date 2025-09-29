# 📘 Playwright Automation Framework (TypeScript)

A scalable, maintainable Playwright testing framework using TypeScript, designed with modular architecture, reusable utilities, and JSON-driven data handling.

---

## 📁 Project Structure & Descriptions

| Path | Description |
|------|-------------|
| **`tests/sample.test.ts`** | Contains Playwright test cases. This is where you write and organize actual test scenarios. |
| **`pages/loginPage.ts`** | Implements the Page Object Model (POM) for the login page. Encapsulates login actions like `login(username, password)`. |
| **`locators/globalLocators.ts`** | Centralized file to manage all element selectors. Helps in maintaining locators in one place grouped by page or component. |
| **`utils/playwrightUtils.ts`** | Contains widely used utility functions like `click`, `type`, `getText`, etc., that wrap Playwright’s native methods. This promotes DRY code and consistent behavior across tests. |
| **`utils/dataFiller.ts`** | Dynamically fills form fields based on key-value pairs from a JSON file. Helps in data-driven testing. |
| **`data/sampleData.json`** | Stores test data in a structured format. Used by `dataFiller.ts` to populate input fields during tests. |
| **`playwright.config.ts`** | Main configuration file for Playwright. Set test directory, timeouts, reporter configs, browser options, and more here. |
| **`tsconfig.json`** | TypeScript compiler configuration file. It controls syntax rules, module formats, target ES version, and more. |
| **`package.json`** | Node.js project manifest. Lists project dependencies, npm scripts, and metadata. |
| **`README.md`** | This documentation file. Describes setup, structure, and usage of your automation framework. |

---

## 🚀 Project Setup

```bash
# Install dependencies
npm install

# Run all tests
npx playwright test

# Open Playwright test report
npx playwright show-report
