const { runTestSuite, generateSummary } = require('./index');
const path = require('path');

async function runAutomation() {
  console.log('--- Starting Programmatic SDK Automation ---');
  
  const results = await runTestSuite({
    rootDir: path.join(__dirname, 'examples/real-project'),
    silent: false
  });

  console.log(generateSummary(results));

  if (results.failed === 0) {
    console.log('Automation Result: SUCCESS');
  } else {
    console.log('Automation Result: FAILURE');
  }
}

runAutomation().catch(console.error);
