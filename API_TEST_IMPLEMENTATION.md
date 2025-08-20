# Interactive Ventures API Testing Implementation Guide

This document explains the implementation details of the API tests in this project. It serves as a reference for developers who want to understand or extend the test suite.

## Table of Contents

- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Test Implementation](#test-implementation)
- [Validation Functions](#validation-functions)
- [Expected Test Results](#expected-test-results)
- [Common Issues and Solutions](#common-issues-and-solutions)

## Project Structure

```
interactive_ventures_api_testing/
├── api.spec.js             # Playwright API tests
├── api-tests.js            # Original Node.js/Axios tests
├── package.json            # Project dependencies and scripts
├── playwright.config.js    # Playwright configuration
├── README.md               # Project documentation
├── PLAYWRIGHT_GUIDE.md     # Guide for using Playwright
└── PROJECT_SUMMARY.md      # Summary of the project
```

## API Endpoints

The test suite interacts with two API endpoints:

1. **Get Users by Gender**
   ```
   GET https://hr-challenge.dev.tapyou.com/api/test/users?gender={gender}
   ```
   Where `{gender}` is either `male` or `female`.

2. **Get User by ID**
   ```
   GET https://hr-challenge.dev.tapyou.com/api/test/user/{id}
   ```
   Where `{id}` is a numeric user identifier.

## Test Implementation

### Test Structure

The tests are organized in a single file, `api.spec.js`, which uses Playwright's test framework. The key components are:

1. **Test Setup**: Configuration of the base URL and validation data
2. **Helper Functions**: Functions to validate API response structures
3. **Test Cases**: Individual test cases for each API scenario

### Data Models

The tests work with the following data models:

#### UserIdListResponse

```typescript
{
  isSuccess: boolean;
  errorCode: number;
  errorMessage: string | null;
  idList: number[];
  success: boolean;
}
```

#### User

```typescript
{
  id: number;
  name: string;
  gender: "male" | "female" | "magic" | "McCloud";
  age: number;
  city: string;
  registrationDate: string; // ISO date format
}
```

#### UserResponse

```typescript
{
  isSuccess: boolean;
  errorCode: number;
  errorMessage: string | null;
  user: User;
  success: boolean;
}
```

## Validation Functions

### UserIdListResponse Validation

```javascript
function validateUserIdListResponse(data) {
  expect(typeof data.isSuccess, 'isSuccess should be boolean').toBe('boolean');
  expect(typeof data.errorCode, 'errorCode should be a number').toBe('number');
  expect(Number.isInteger(data.errorCode), 'errorCode should be integer').toBeTruthy();

  if (data.errorMessage !== null && data.errorMessage !== undefined) {
    expect(typeof data.errorMessage, 'errorMessage should be string if present').toBe('string');
  }
  expect(Array.isArray(data.idList), 'idList should be array').toBeTruthy();
  data.idList.forEach((id, i) => {
    expect(typeof id, `idList[${i}] should be a number`).toBe('number');
    expect(Number.isInteger(id), `idList[${i}] should be integer`).toBeTruthy();
  });
}
```

### User Validation

```javascript
function validateUser(user) {
  expect(typeof user.id, 'user.id should be a number').toBe('number');
  expect(Number.isInteger(user.id), 'user.id should be integer').toBeTruthy();
  expect(typeof user.name, 'user.name should be a string').toBe('string');
  expect(typeof user.gender, 'user.gender should be a string').toBe('string');
  expect(validGenderValues).toContain(user.gender);
  expect(typeof user.age, 'user.age should be a number').toBe('number');
  expect(Number.isInteger(user.age), 'user.age should be integer').toBeTruthy();
  expect(typeof user.city, 'user.city should be string').toBe('string');
  expect(typeof user.registrationDate, 'user.registrationDate should be string').toBe('string');
}
```

### UserResponse Validation

```javascript
function validateUserResponse(data) {
  expect(typeof data.isSuccess, 'isSuccess should be boolean').toBe('boolean');
  expect(typeof data.errorCode, 'errorCode should be a number').toBe('number');
  expect(Number.isInteger(data.errorCode), 'errorCode should be integer').toBeTruthy();
  if (data.errorMessage !== null && data.errorMessage !== undefined) {
    expect(typeof data.errorMessage, 'errorMessage should be string if present').toBe('string');
  }
  expect(data.user, 'response.user should exist').toBeTruthy();
  validateUser(data.user);
}
```

## Test Cases

### User List Tests

1. **Get Users by Gender - male**
   - Validates that the API returns the correct list of male user IDs
   - Checks the response structure against the `UserIdListResponse` schema
   - Expected to pass

2. **Get Users by Gender - female**
   - Validates that the API returns the correct list of female user IDs
   - Checks the response structure against the `UserIdListResponse` schema
   - Expected to pass

### Individual User Tests

The tests are generated dynamically based on the following test cases:

1. **Regular male users (IDs: 10, 94)**
   - Validates user details and gender
   - Expected to pass

2. **Regular female users (IDs: 5, 16)**
   - Validates user details and gender
   - Expected to pass

3. **Special case - ID 15**
   - Appears in both male and female lists
   - Tests validate its presence in both lists
   - Expected to pass (but API returns gender="male" regardless)

4. **Registration date validation (IDs: 15, 33)**
   - Checks if registration dates are within reasonable ranges
   - Expected to fail (API returns invalid dates)

5. **Age validation (IDs: 911, 300)**
   - Checks if ages are within reasonable ranges (0-150)
   - Expected to fail (API returns ages equal to IDs)

6. **ID mismatch validation (IDs: 501, 502)**
   - Checks if returned user ID matches requested ID
   - Expected to fail (API returns user 911 for these IDs)

## Parametrized Testing

The test suite uses a data-driven approach for individual user tests:

```javascript
const userTests = [
  { id: 10, gender: 'male', valid: true },
  { id: 94, gender: 'male', valid: true },
  // ... other test cases
];

for (const { id, gender, checkInvalidRegistrationDate, checkInvalidAge, checkIdMismatch } of userTests) {
  const testName = `User ${id}` +
    (gender ? ` - ${gender[0].toUpperCase() + gender.slice(1)}` : '') +
    (checkInvalidRegistrationDate ? ' - Registration date validation' : '') +
    (checkInvalidAge ? ' - Age validation' : '') +
    (checkIdMismatch ? ' - ID validation' : '');

  test(testName, async ({ request }) => {
    // Test implementation
  });
}
```

## Expected Test Results

When running the test suite, you should expect:

- 2 tests for the "Get Users by Gender" endpoints to pass
- Some tests for the "Get User Info by ID" endpoint to fail (by design)

The following tests are expected to fail:

1. Registration date validation for IDs 15 and 33
2. Age validation for IDs 911 and 300
3. ID mismatch validation for IDs 501 and 502

These failures highlight issues with the API that need to be addressed.

## Common Issues and Solutions

### 1. Tests Failing Unexpectedly

If more tests are failing than expected, check if:
- The API endpoints are accessible
- The API response structure has changed
- The test data (user IDs) are still valid

### 2. Module Import Errors

If you encounter errors like `Cannot use import statement outside a module`, ensure:
- `"type": "module"` is added to your package.json
- You're using a Node.js version that supports ES modules (v12+)

### 3. Timeout Errors

If tests fail due to timeouts:
- Increase the timeout in `playwright.config.js`
- Check if the API is responding slowly or is down

### 4. Authentication Issues

If the API requires authentication in the future:
- Update the `playwright.config.js` to include authentication headers
- Add a login step before running tests

## Extending the Test Suite

To add new test cases:

1. Add a new entry to the `userTests` array
2. Specify the ID and any validation flags
3. The test will be automatically generated

To add new validation types:
1. Create a new validation flag in the `userTests` array
2. Add the corresponding validation logic in the test function