const { test, expect } = require('../../../index');
const { add, multiply } = require('../src/calculator');

test('add works correctly', () => {
  expect(add(1, 2)).toBe(3);
});

test('multiply works correctly', () => {
  expect(multiply(3, 4)).toBe(12);
});

test('truthiness check', () => {
  expect(true).toBeTruthy();
});
