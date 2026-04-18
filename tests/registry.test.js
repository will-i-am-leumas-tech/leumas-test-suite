const { test, expect } = require('../index');
const registry = require('../src/core/registry');

test('registry stores tests correctly', () => {
  const initialCount = registry.getTests().length;
  registry.register('test reg', () => {}, 'file.js');
  const newCount = registry.getTests().length;
  expect(newCount).toBe(initialCount + 1);
  
  const lastTest = registry.getTests()[newCount - 1];
  expect(lastTest.name).toBe('test reg');
  expect(lastTest.file).toBe('file.js');
});
