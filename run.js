#!/usr/bin/env node
const runCli = require('./src/cli/runTests');

runCli().catch(err => {
  console.error('Fatal Error:', err);
  process.exit(1);
});
