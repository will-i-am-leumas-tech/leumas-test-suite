const { test, expect, _internal } = require('./src/testApi');
const registry = require('./src/core/registry');
const discoverTests = require('./src/core/discoverTests');
const loadTestFile = require('./src/core/loadTestFile');
const runTests = require('./src/core/runner');
const formatError = require('./src/reporting/formatError');
const generateSummary = require('./src/reporting/summary');

/**
 * SDK / Programmatic API
 */
async function runTestSuite(options = {}) {
  const {
    rootDir = process.cwd(),
    patterns = ['**/*.test.js', '**/tests/*.js', '**/*.spec.js'],
    silent = false
  } = options;

  if (!silent) console.log('Leumas Test Suite starting...');
  
  // 1. Discovery
  const testFiles = discoverTests(rootDir, patterns);
  if (!silent) console.log(`Found ${testFiles.length} test files\n`);

  if (testFiles.length === 0) {
    return { passed: 0, failed: 0, total: 0, testResults: [] };
  }

  // 2. Load
  registry.clear(); // Reset before run
  for (const file of testFiles) {
    try {
      loadTestFile(file);
    } catch (err) {
      if (!silent) console.error(`Failed to load ${file}: ${err.message}`);
    }
  }

  // 3. Run
  const results = await runTests();

  return results;
}

module.exports = {
  // Test Authoring
  test,
  expect,
  
  // Programmatic / SDK
  runTestSuite,
  discoverTests,
  runTests,
  loadTestFile,
  formatError,
  generateSummary,
  registry,
  
  // Internal
  _internal
};
