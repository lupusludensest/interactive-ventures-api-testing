# Quick Start Guide

Follow these steps to quickly set up and run the API tests using Playwright.

## Prerequisites

- Node.js v16 or later ([Download](https://nodejs.org/))

## Setup Steps

### 1. Clone the repository

```bash
git clone https://github.com/lupusludensest/interactive-ventures-api-testing.git
cd interactive_ventures_api_testing
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright

```bash
npx playwright install
```

## Running Tests

### Run the API tests

```bash
npx playwright test api.spec.js
```

### View test results

```bash
npx playwright show-report
```

## Expected Results

You should see a mix of passing and failing tests. The failing tests are expected and highlight known issues with the API.

## Troubleshooting

If you encounter any issues:

1. Ensure you have the latest Node.js installed
2. Check that all dependencies were installed correctly
3. Verify your internet connection (tests require API access)

For more detailed information, refer to the [README.md](./README.md) and [PLAYWRIGHT_GUIDE.md](./PLAYWRIGHT_GUIDE.md) files.