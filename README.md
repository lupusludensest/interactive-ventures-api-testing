# Interactive Ventures API Testing with Playwright# Interactive Ventures API Testing



This project contains automated API tests for the Interactive Ventures coding challenge using Playwright Test framework.This project implements automated API tests for the Interactive Ventures coding challenge. The tests verify the functionality and validate the response structure of the API endpoints at https://hr-challenge.dev.tapyou.com/api/test.



## 📋 Overview## Prerequisites



The test suite validates the functionality and response structure of two API endpoints:- Node.js (v14 or higher)

- npm or yarn

1. `GET /users?gender={gender}` - Returns a list of user IDs filtered by gender

2. `GET /user/{id}` - Returns detailed information for a specific user## Installation



The tests validate response schemas, data types, and business rules for these endpoints.Install dependencies:

```bash

## 🔧 Requirementsnpm install

```

- [Node.js](https://nodejs.org/) v16.0.0 or later

- npm or yarn package manager## Running Tests

- Internet connection (to access the API endpoints)

To run all tests:

## 🚀 Installation```bash

npm test

### Step 1: Install Node.js```



If you don't have Node.js installed:Or directly:

```bash

1. Download and install Node.js from [https://nodejs.org/](https://nodejs.org/)node api-tests.js

2. Verify installation:```

   ```bash

   node --version## Test Framework

   npm --version

   ```The test framework uses:

- **Node.js** - JavaScript runtime

### Step 2: Clone or download this repository- **Axios** - HTTP client for making API requests

- **Assert** - For test assertions

```bash

git clone https://github.com/lupusludensest/interactive-ventures-api-testing.git ## API Endpoints Tested

cd interactive_ventures_api_testing

```The framework tests the following API endpoints:



### Step 3: Install dependencies1. **Get Users by Gender**

   ```

```bash   GET /users?gender={gender}

npm install   ```

```   Where `{gender}` is either `male` or `female`.



This will install:2. **Get User by ID**

- Axios - HTTP client for API requests   ```

- Playwright Test - Testing framework for API and UI testing   GET /user/{id}

   ```

### Step 4: Install Playwright browsers (optional, needed only for UI tests)   Where `{id}` is a numeric user identifier.



```bash## Response Schema Validation

npx playwright install

```The tests validate responses against the following schemas:



## ⚡ Running Tests### UserIdListResponse Schema



### Run all API tests```json

{

```bash  "isSuccess": boolean,

npm run test:playwright  "errorCode": integer,

```  "errorMessage": string | null,

  "idList": [integer],

### Run specific API test file  "success": boolean

}

```bash```

npm run test:api

```### User Schema



### View HTML test report```json

{

```bash  "id": integer,

npm run show-report  "name": string,

```  "gender": string (one of ["male", "female", "magic", "McCloud"]),

  "age": integer,

## 📊 Test Structure  "city": string,

  "registrationDate": string (date-time format)

The tests are organized as follows:}

```

- `api.spec.js` - API tests for user endpoints

- `playwright.config.js` - Playwright configuration### UserResponse Schema



### API Schema Validation```json

{

The tests validate responses against the following schemas:  "isSuccess": boolean,

  "errorCode": integer,

#### UserIdListResponse Schema  "errorMessage": string | null,

  "user": User,

```json  "success": boolean

{}

  "isSuccess": boolean,```

  "errorCode": integer,

  "errorMessage": string | null,## Test Cases

  "idList": [integer],

  "success": booleanThe framework includes 14 test cases:

}

```1. **Get Users by Gender - male**: Verifies response format and content for male users

2. **Get Users by Gender - female**: Verifies response format and content for female users

#### User Schema3. **User 10 - Male**: Validates a regular male user

4. **User 94 - Male**: Validates a regular male user

```json5. **User 5 - Female**: Validates a regular female user

{6. **User 16 - Female**: Validates a regular female user

  "id": integer,7. **User 15 - Male context**: Checks ID 15 in male context (appears in both gender lists)

  "name": string,8. **User 15 - Female context**: Checks ID 15 in female context (appears in both gender lists)

  "gender": string (one of ["male", "female", "magic", "McCloud"]),9. **User 15 - Registration date validation**: Validates the registration date format/range

  "age": integer,10. **User 33 - Registration date validation**: Validates the registration date format/range

  "city": string,11. **User 911 - Age validation**: Checks that age is within a reasonable range

  "registrationDate": string (date-time format)12. **User 501 - ID validation**: Checks that returned user ID matches the requested ID

}13. **User 502 - ID validation**: Checks that returned user ID matches the requested ID

```14. **User 300 - Age validation**: Checks that age is within a reasonable range



#### UserResponse Schema## Expected Test Results



```jsonThe tests are designed to match the Postman collection. The results should show:

{- 2 tests for the "Get Users by Gender" endpoint (all pass)

  "isSuccess": boolean,- 12 tests for the "Get User Info by ID" endpoint (some expected to fail)

  "errorCode": integer,

  "errorMessage": string | null,Overall, we expect 8 passing tests and 6 failing tests. The failing tests identify known issues with the API.

  "user": User,

  "success": boolean## Known API Issues

}

```The tests identify several issues with the API:



## 📝 Test Cases1. **Age validation issues**:

   - User 911: Age value is 911 (exceeds reasonable range)

The framework includes tests for:   - User 300: Age value is 300 (exceeds reasonable range)

   - User 15: Age value is 210 (exceeds reasonable range)

1. **User List Validation**

   - Male user list validation2. **Registration date issues**:

   - Female user list validation   - User 15: Registration date is 1809-04-01 (too old)

   - User 33: Registration date is 0000-01-01 (invalid date)

2. **Individual User Validation**

   - Regular male and female users3. **ID mismatch issues**:

   - Users appearing in both gender lists   - Request for user 501 returns user 911

   - Invalid age validation   - Request for user 502 returns user 911

   - Invalid registration date validation   - Request for user 503 returns user 911

   - ID mismatch validation

4. **Gender inconsistency**:

## 🔍 Expected Results   - User ID 15 appears in both male and female ID lists, but the API returns this user with gender="male"

Some tests are expected to fail due to known API issues:

1. **Age validation issues**:
   - User 911: Age value is 911 (exceeds reasonable range)
   - User 300: Age value is 300 (exceeds reasonable range)
   - User 15: Age value is 210 (exceeds reasonable range)

2. **Registration date issues**:
   - User 15: Registration date is 1809-04-01 (too old)
   - User 33: Registration date is 0000-01-01 (invalid date)

3. **ID mismatch issues**:
   - Request for user 501 returns user 911
   - Request for user 502 returns user 911

## 📚 Playwright Documentation

For more information on Playwright Test:

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [API Testing with Playwright](https://playwright.dev/docs/api-testing)
- [Assertions](https://playwright.dev/docs/test-assertions)
- [Test configuration](https://playwright.dev/docs/test-configuration)

## 🧪 Advanced Usage

### Running tests with different configurations

```bash
# Run tests in debug mode
npx playwright test --debug

# Run specific test
npx playwright test -g "User 15"

# Run with specific reporter
npx playwright test --reporter=html
```

### CI/CD Integration

This project can be easily integrated with CI/CD pipelines. Add the following to your CI configuration:

```yaml
- name: Install dependencies
  run: npm ci

- name: Run Playwright tests
  run: npx playwright test

- name: Upload test results
  if: always()
  uses: actions/upload-artifact@v3
  with:
    name: playwright-report
    path: playwright-report/
```

## 🔧 Troubleshooting

### Common Issues

1. **Network Issues**: Ensure you have internet connection to access the API endpoints.
2. **Missing Dependencies**: Run `npm install` to ensure all dependencies are installed.
3. **Node.js Version**: Ensure you're using Node.js v16 or later.

### Reporting Issues

If you encounter any issues with the tests, please report them by creating an issue in this repository.

## 📄 License

This project is licensed under the ISC License.