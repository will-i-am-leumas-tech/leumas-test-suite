const { test, expect } = require('../index');
const discoverTests = require('../src/core/discoverTests');
const path = require('path');

test('discoverTests finds itself', () => {
  const rootDir = path.resolve(__dirname, '..');
  const files = discoverTests(rootDir);
  const thisFile = path.normalize(__filename);
  expect(files).toContain(thisFile);
});

test('discoverTests ignores node_modules', () => {
  const rootDir = path.resolve(__dirname, '..');
  const files = discoverTests(rootDir);
  const someNodeModuleFile = path.join(rootDir, 'node_modules', 'glob', 'index.js');
  expect(files).not.toContain(someNodeModuleFile);
});
