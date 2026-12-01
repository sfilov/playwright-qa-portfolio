# Playwright TypeScript QA Automation Framework

![Playwright Tests](https://github.com/sfilov/playwright-qa-portfolio/actions/workflows/playwright.yml/badge.svg)

End-to-end (E2E) UI test automation framework built with **Playwright** and **TypeScript**, implementing the **Page Object Model (POM)** design pattern. Designed to demonstrate real-world **Smoke** and **Regression** testing practices, data-driven execution, and CI/CD integration.

## Tech Stack & Architecture
* **Framework:** Playwright Test
* **Language:** TypeScript
* **Design Pattern:** Page Object Model (POM)
* **Test Execution Strategy:** Tag-based suite filtering (`@smoke`, `@regression`)
* **Data Management:** Externalized test data (`JSON`)
* **CI/CD:** GitHub Actions (automated test runs on push & pull requests)

## Project Structure

```text
playwright-qa-portfolio/
├── .github/workflows/       # GitHub Actions CI/CD pipeline configuration
├── pages/                   # Page Object Model classes & locators
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   ├── LoginPage.ts
│   └── LogoutPage.ts
├── test-data/               # Externalized test data & user credentials
│   └── users.json
├── tests/                   # Test specs organized by functional domain
│   ├── auth-and-session.spec.ts
│   ├── catalog-and-security.spec.ts
│   └── checkout-calculations.spec.ts
├── playwright.config.ts     # Global Playwright configuration
└── package.json             # Dependencies and project scripts