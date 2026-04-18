const { test, expect } = require('../index');

test('toBe handles simple values', () => {
  expect(1).toBe(1);
  expect('hello').toBe('hello');
  expect(true).toBe(true);
});

test('toEqual handles simple objects', () => {
  expect({ a: 1 }).toEqual({ a: 1 });
  expect([1, 2]).toEqual([1, 2]);
});

test('toBeTruthy works', () => {
  expect(1).toBeTruthy();
  expect('hi').toBeTruthy();
  expect(true).toBeTruthy();
});

test('toBeFalsy works', () => {
  expect(0).toBeFalsy();
  expect('').toBeFalsy();
  expect(false).toBeFalsy();
});

test('toContain works for arrays and strings', () => {
  expect([1, 2, 3]).toContain(2);
  expect('hello world').toContain('world');
});

test('toThrow works', () => {
  const thrower = () => { throw new Error('boom'); };
  expect(thrower).toThrow();
  expect(thrower).toThrow('boom');
});

test('toBeDefined and toBeNull', () => {
  expect({}).toBeDefined();
  expect(null).toBeNull();
});

test('toBeGreaterThan and toBeLessThan', () => {
  expect(10).toBeGreaterThan(5);
  expect(5).toBeLessThan(10);
});
