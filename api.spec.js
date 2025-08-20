// @ts-check
import { test, expect } from '@playwright/test';

const baseUrl = 'https://hr-challenge.dev.tapyou.com/api/test';

// Known user lists from API documentation
const maleIds = [10, 15, 33, 94, 501, 911];
const femaleIds = [5, 15, 16, 300, 502, 503];

const validGenderValues = ['male', 'female', 'magic', 'McCloud'];

/**
 * Analogy of Postman top-level field checks using Playwright expect
 * Checks: errorCode is required integer, isSuccess is required boolean,
 * errorMessage is string/null/undefined, idList is array of integers
 */
function validateUserIdListResponse(data) {
  // errorCode is a required integer
  expect(data).toHaveProperty('errorCode');
  expect(typeof data.errorCode).toBe('number');
  expect(Number.isInteger(data.errorCode)).toBeTruthy();

  // isSuccess is a required boolean
  expect(data).toHaveProperty('isSuccess');
  expect(typeof data.isSuccess).toBe('boolean');

  // errorMessage is string, null, or undefined
  expect(
    data.errorMessage === undefined ||
    data.errorMessage === null ||
    typeof data.errorMessage === 'string'
  ).toBeTruthy();

  // idList is array of integers
  expect(data).toHaveProperty('idList');
  expect(Array.isArray(data.idList)).toBeTruthy();
  data.idList.forEach((id, idx) => {
    expect(typeof id, `idList[${idx}] should be a number`).toBe('number');
    expect(Number.isInteger(id), `idList[${idx}] should be integer`).toBeTruthy();
  });
}

/**
 * Analogy of Postman user object field checks using Playwright expect
 */
function validateUser(user, requestedId = undefined, skipGender = false) {
  // User ID matches requested ID (if provided)
  if (requestedId !== undefined) {
    expect(user.id).toBe(requestedId);
  }

  // User ID is a positive integer
  expect(typeof user.id).toBe('number');
  expect(Number.isInteger(user.id)).toBeTruthy();
  expect(user.id).toBeGreaterThan(0);

  // User name is a string
  expect(typeof user.name).toBe('string');

  // User city is a string
  expect(typeof user.city).toBe('string');

  // User gender is valid (unless skipped)
  if (!skipGender) {
    expect(validGenderValues).toContain(user.gender);
  }

  // User age is a positive integer
  expect(typeof user.age).toBe('number');
  expect(Number.isInteger(user.age)).toBeTruthy();
  expect(user.age).toBeGreaterThan(0);

  // User age is within reasonable range
  expect(user.age >= 0 && user.age <= 150).toBeTruthy();

  // registrationDate is a valid ISO date-time string
  expect(typeof user.registrationDate).toBe('string');
  const regDate = new Date(user.registrationDate);
  expect(isNaN(regDate.getTime())).toBeFalsy();

  // registrationDate in reasonable range
  const minDate = new Date('1900-01-01T00:00:00Z');
  const maxDate = new Date();
  expect(regDate >= minDate && regDate <= maxDate).toBeTruthy();
}

/**
 * Analogy of Postman UserResponse schema checks
 */
function validateUserResponse(data, requestedId = undefined, skipGender = false) {
  // errorCode is a required integer
  expect(data).toHaveProperty('errorCode');
  expect(typeof data.errorCode).toBe('number');
  expect(Number.isInteger(data.errorCode)).toBeTruthy();

  // isSuccess is a required boolean
  expect(data).toHaveProperty('isSuccess');
  expect(typeof data.isSuccess).toBe('boolean');

  // errorMessage is string, null, or undefined
  expect(
    data.errorMessage === undefined ||
    data.errorMessage === null ||
    typeof data.errorMessage === 'string'
  ).toBeTruthy();

  // User should be present
  expect(data).toHaveProperty('user');
  expect(data.user).toBeTruthy();

  // Validate user object fields
  validateUser(data.user, requestedId, skipGender);
}

test.describe('User API Tests (Playwright analogy to Postman)', () => {
  test('Get Users by Gender - male', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users?gender=male`);
    expect(response.status()).toBe(200);

    const data = await response.json();
    validateUserIdListResponse(data);

    // isSuccess, errorCode, errorMessage value checks
    expect(data.isSuccess).toBe(true);
    expect(data.errorCode).toBe(0);
    expect(data.errorMessage).toBeNull();

    // The idList contains all expected male IDs, and nothing else
    expect(data.idList.sort()).toEqual([...maleIds].sort());
  });

  test('Get Users by Gender - female', async ({ request }) => {
    const response = await request.get(`${baseUrl}/users?gender=female`);
    expect(response.status()).toBe(200);

    const data = await response.json();
    validateUserIdListResponse(data);

    // isSuccess, errorCode, errorMessage value checks
    expect(data.isSuccess).toBe(true);
    expect(data.errorCode).toBe(0);
    expect(data.errorMessage).toBeNull();

    // The idList contains all expected female IDs, and nothing else
    expect(data.idList.sort()).toEqual([...femaleIds].sort());
  });

  // Users to validate (testing each only once, with gender in test name except dual-gender/no gender assertion)
  const userTests = [
    { id: 10, gender: 'male', nameSuffix: 'Male' },
    { id: 94, gender: 'male', nameSuffix: 'Male' },
    { id: 5, gender: 'female', nameSuffix: 'Female' },
    { id: 16, gender: 'female', nameSuffix: 'Female' },
    // ID 15 is present in both male and female lists, so test once without gender assertion
    { id: 15, skipGender: true, nameSuffix: 'Dual-gender (tested once, no gender assertion)' },
    // registration date validation (male)
    { id: 33, checkRegistrationDate: true, nameSuffix: 'Registration date validation - Male' },
    // age validation (male)
    { id: 911, checkAge: true, nameSuffix: 'Age validation - Male' },
    // age validation (female)
    { id: 300, checkAge: true, nameSuffix: 'Age validation - Female' },
    // ID mismatch (male)
    { id: 501, checkId: true, nameSuffix: 'ID validation - Male' },
    // ID mismatch (female)
    { id: 502, checkId: true, nameSuffix: 'ID validation - Female' },
  ];

  for (const { id, gender, skipGender, checkRegistrationDate, checkAge, checkId, nameSuffix } of userTests) {
    let testName = `User ${id}`;
    if (nameSuffix) testName += ` - ${nameSuffix}`;

    test(testName, async ({ request }) => {
      const response = await request.get(`${baseUrl}/user/${id}`);
      expect(response.status()).toBe(200);

      const data = await response.json();

      // Validate schema and fields
      validateUserResponse(data, id, skipGender);

      const user = data.user;

      // Gender check (if specified and not a dual-gender test)
      if (gender && !skipGender) {
        expect(user.gender).toBe(gender);
      }

      // ID check (unless known mismatch test)
      if (checkId) {
        expect(user.id).toBe(id);
      }

      // Registration date check (if enabled, but already checked in validateUser)
      if (checkRegistrationDate) {
        const regDate = new Date(user.registrationDate);
        const minDate = new Date('1900-01-01T00:00:00Z');
        const maxDate = new Date();
        expect(regDate >= minDate && regDate <= maxDate).toBeTruthy();
      }

      // Age check (if enabled, but already checked in validateUser)
      if (checkAge) {
        expect(user.age >= 0 && user.age <= 150).toBeTruthy();
      }
    });
  }
});