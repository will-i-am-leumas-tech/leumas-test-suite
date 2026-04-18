const { test, expect } = require('../index');
const registry = require('../src/core/registry');
const runTests = require('../src/core/runner');

test('runner executes sync and async tests', async () => {
  const localRegistry = new registry.TestRegistry();
  let syncRun = false;
  let asyncRun = false;
  
  localRegistry.register('sync test', () => { syncRun = true; });
  localRegistry.register('async test', async () => { 
    await Promise.resolve();
    asyncRun = true; 
  });
  
  const results = await runTests(localRegistry);
  
  expect(syncRun).toBe(true);
  expect(asyncRun).toBe(true);
  expect(results.passed).toBe(2);
  expect(results.total).toBe(2);
});
