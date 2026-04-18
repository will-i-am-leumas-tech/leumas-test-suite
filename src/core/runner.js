const globalRegistry = require('./registry');

async function runTests(registry = globalRegistry) {
  const tests = registry.getTests();
  const results = {
    passed: 0,
    failed: 0,
    total: 0,
    testResults: []
  };

  // Note: If tests are added during execution (e.g. self-testing the registry), 
  // they will be picked up by the loop.
  for (let i = 0; i < tests.length; i++) {
    const testItem = tests[i];
    const { name, fn, file } = testItem;
    try {
      // Execute the test function (async/sync handled by await)
      await fn();
      results.passed++;
      results.testResults.push({ name, file, status: 'pass' });
    } catch (error) {
      results.failed++;
      results.testResults.push({ name, file, status: 'fail', error });
    }
  }

  results.total = results.passed + results.failed;
  return results;
}

module.exports = runTests;
