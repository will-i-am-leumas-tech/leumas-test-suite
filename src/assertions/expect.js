function expect(actual) {
  const assertions = {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`Expected ${JSON.stringify(expected)}, but received ${JSON.stringify(actual)}`);
      }
    },
    toEqual(expected) {
      const actualStr = JSON.stringify(actual);
      const expectedStr = JSON.stringify(expected);
      if (actualStr !== expectedStr) {
        throw new Error(`Expected equal to ${expectedStr}, but received ${actualStr}`);
      }
    },
    toBeTruthy() {
      if (!actual) {
        throw new Error(`Expected truthy value, but received ${JSON.stringify(actual)}`);
      }
    },
    toBeFalsy() {
      if (actual) {
        throw new Error(`Expected falsy value, but received ${JSON.stringify(actual)}`);
      }
    },
    toContain(item) {
      if (!Array.isArray(actual) && typeof actual !== 'string') {
        throw new Error('Expected array or string for toContain');
      }
      if (!actual.includes(item)) {
        throw new Error(`Expected ${JSON.stringify(actual)} to contain ${JSON.stringify(item)}`);
      }
    },
    toThrow(expectedError) {
      if (typeof actual !== 'function') {
        throw new Error('Expected function for toThrow');
      }
      let errorThrown = null;
      try {
        actual();
      } catch (e) {
        errorThrown = e;
      }

      if (!errorThrown) {
        throw new Error('Expected function to throw, but it did not');
      }
      if (expectedError && !errorThrown.message.includes(expectedError)) {
        throw new Error(`Expected error message to include "${expectedError}", but received "${errorThrown.message}"`);
      }
    },
    toBeDefined() {
      if (actual === undefined) {
        throw new Error('Expected value to be defined');
      }
    },
    toBeNull() {
      if (actual !== null) {
        throw new Error(`Expected null, but received ${JSON.stringify(actual)}`);
      }
    },
    toBeGreaterThan(expected) {
      if (actual <= expected) {
        throw new Error(`Expected ${actual} to be greater than ${expected}`);
      }
    },
    toBeLessThan(expected) {
      if (actual >= expected) {
        throw new Error(`Expected ${actual} to be less than ${expected}`);
      }
    }
  };

  const negate = (assertionFn) => (...args) => {
    try {
      assertionFn(...args);
    } catch (e) {
      return; // If it threw, then 'not' passed
    }
    throw new Error(`Expected condition to fail, but it passed`);
  };

  assertions.not = {};
  Object.keys(assertions).forEach(key => {
    if (key !== 'not') {
      assertions.not[key] = negate(assertions[key]);
    }
  });

  return assertions;
}

module.exports = expect;
