const { runTestSuite, formatError, generateSummary } = require('../../index');
const path = require('path');

async function runCli() {
  const rootDir = process.cwd();
  
  // Call the SDK / Programmatic API
  const results = await runTestSuite({ rootDir, silent: false });

  // 1. Report individual results
  results.testResults.forEach(res => {
    const relativePath = path.relative(rootDir, res.file || '');
    if (res.status === 'pass') {
      console.log(`✓ ${res.name} (${relativePath})`);
    } else {
      console.log(formatError(res.error, res.name, relativePath));
    }
  });

  // 2. Print summary
  console.log(generateSummary(results));

  // 3. Exit correctly
  if (results.failed > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

module.exports = runCli;
