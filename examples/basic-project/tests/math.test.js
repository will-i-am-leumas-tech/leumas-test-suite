const { test, expect } = require('../../../index');

test('adds numbers correctly', () => {
  expect(1 + 1).toBe(2);
});

test('subtraction works', () => {
  expect(10 - 5).toBe(5);
});

test('async addition works', async () => {
  const result = await Promise.resolve(2 + 2);
  expect(result).toBe(4);
});

test('this one should fail intentionally', () => {
  expect(1 + 1).toBe(3);
});
