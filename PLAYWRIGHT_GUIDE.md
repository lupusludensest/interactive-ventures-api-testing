# Getting Started with Playwright API Testing

This guide walks you through setting up and running your first API tests with Playwright.

## Prerequisites

Before you begin, make sure you have:

- Basic knowledge of JavaScript/Node.js
- A text editor or IDE (like VS Code)
- Terminal/Command Prompt access

## Step 1: Install Node.js

Playwright requires Node.js version 16 or later.

1. **Download Node.js**
   - Visit [https://nodejs.org/](https://nodejs.org/)
   - Download and install the LTS version

2. **Verify Installation**
   Open a terminal and run:
   ```bash
   node --version
   # Should show v16.x.x or later
   
   npm --version
   # Should show 8.x.x or later
   ```

## Step 2: Set Up a New Project

1. **Create a Project Directory**
   ```bash
   mkdir my-api-tests
   cd my-api-tests
   ```

2. **Initialize a Node.js Project**
   ```bash
   npm init -y
   ```

3. **Add Type Module to package.json**
   Open `package.json` and add:
   ```json
   "type": "module",
   ```

## Step 3: Install Playwright

1. **Install Playwright Test Package**
   ```bash
   npm install @playwright/test --save-dev
   ```

2. **Create Playwright Configuration**
   Create a file named `playwright.config.js` with:
   ```javascript
   // @ts-check
   import { defineConfig } from '@playwright/test';

   export default defineConfig({
     testDir: './',
     testMatch: '**/*.spec.js',
     timeout: 30000,
     expect: {
       timeout: 5000
     },
     reporter: [
       ['list'],
       ['html', { open: 'never' }]
     ],
     use: {
       baseURL: 'https://api.example.com',
       extraHTTPHeaders: {
         'Accept': 'application/json',
       },
     },
     projects: [
       {
         name: 'api',
         testMatch: '**/*.spec.js',
       }
     ]
   });
   ```

## Step 4: Write Your First API Test

Create a file named `api.spec.js`:

```javascript
// @ts-check
import { test, expect } from '@playwright/test';

test.describe('API Testing Example', () => {
  test('GET request example', async ({ request }) => {
    // Make a GET request
    const response = await request.get('/users');
    
    // Assert status code
    expect(response.status()).toBe(200);
    
    // Parse response body as JSON
    const body = await response.json();
    
    // Assert on the response data
    expect(body).toHaveProperty('data');
    expect(Array.isArray(body.data)).toBeTruthy();
  });
  
  test('POST request example', async ({ request }) => {
    // Make a POST request with JSON body
    const response = await request.post('/users', {
      data: {
        name: 'John Doe',
        email: 'john@example.com'
      }
    });
    
    // Assert status code
    expect(response.status()).toBe(201);
    
    // Parse response
    const body = await response.json();
    
    // Assert on created resource
    expect(body.id).toBeTruthy();
    expect(body.name).toBe('John Doe');
  });
});
```

## Step 5: Update package.json Scripts

Add these scripts to your `package.json`:

```json
"scripts": {
  "test": "playwright test",
  "test:api": "playwright test api.spec.js",
  "show-report": "playwright show-report"
}
```

## Step 6: Running Tests

1. **Run All Tests**
   ```bash
   npm test
   ```

2. **Run Specific Test File**
   ```bash
   npm run test:api
   ```

3. **View Test Report**
   ```bash
   npm run show-report
   ```

## Advanced API Testing Techniques

### Request Retries and Timeouts

```javascript
test('with retries and timeouts', async ({ request }) => {
  const response = await request.get('/slow-endpoint', {
    timeout: 60000 // 60 seconds
  });
  expect(response.status()).toBe(200);
});
```

### Testing with Authentication

```javascript
test.describe('Authenticated API', () => {
  test.use({
    extraHTTPHeaders: {
      'Authorization': 'Bearer YOUR_TOKEN_HERE'
    }
  });
  
  test('protected endpoint', async ({ request }) => {
    const response = await request.get('/protected-resource');
    expect(response.status()).toBe(200);
  });
});
```

### Testing JSON Schema Validation

You can validate JSON responses using assertions:

```javascript
test('schema validation', async ({ request }) => {
  const response = await request.get('/user/123');
  const body = await response.json();
  
  expect(body).toHaveProperty('id');
  expect(typeof body.id).toBe('number');
  expect(body).toHaveProperty('name');
  expect(typeof body.name).toBe('string');
});
```

### Dynamic Data and Test Data Management

For handling test data:

```javascript
test.describe('User management', () => {
  let userId;
  
  test('create user', async ({ request }) => {
    const response = await request.post('/users', {
      data: { name: 'Test User' }
    });
    const body = await response.json();
    userId = body.id;
    expect(response.status()).toBe(201);
  });
  
  test('get created user', async ({ request }) => {
    const response = await request.get(`/users/${userId}`);
    expect(response.status()).toBe(200);
  });
});
```

## Debugging Tips

1. **Enable Debug Mode**
   ```bash
   npx playwright test --debug
   ```

2. **Verbose API Logging**
   ```javascript
   test('with logging', async ({ request }) => {
     const response = await request.get('/endpoint');
     console.log('Status:', response.status());
     console.log('Headers:', response.headers());
     console.log('Body:', await response.text());
   });
   ```

3. **HTTP Tracing**
   Add to your `playwright.config.js`:
   ```javascript
   use: {
     trace: 'on'
   }
   ```

## Resources

- [Playwright API Testing Documentation](https://playwright.dev/docs/api-testing)
- [Playwright Assertions](https://playwright.dev/docs/test-assertions)
- [HTTP Authentication](https://playwright.dev/docs/auth)
- [Playwright API Reference](https://playwright.dev/docs/api/class-apirequestcontext)