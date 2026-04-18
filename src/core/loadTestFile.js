const path = require('path');
const { _internal } = require('../testApi');

function loadTestFile(filePath) {
  try {
    // Set the current file in the index so 'test()' knows which file it belongs to
    _internal.setCurrentFile(filePath);

    // Clear require cache for the test file to allow re-runs if needed
    const absolutePath = path.resolve(filePath);
    delete require.cache[absolutePath];

    require(absolutePath);
  } catch (err) {
    throw new Error(`Failed to load test file: ${filePath}\n${err.message}`);
  } finally {
    _internal.setCurrentFile(null);
  }
}

module.exports = loadTestFile;
