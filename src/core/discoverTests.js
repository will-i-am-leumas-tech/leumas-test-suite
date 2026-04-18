const glob = require('glob');
const path = require('path');

function discoverTests(rootDir = process.cwd(), patterns = ['**/*.test.js', '**/tests/*.js', '**/*.spec.js']) {
  const absoluteRootDir = path.resolve(rootDir);
  const options = {
    cwd: absoluteRootDir,
    ignore: [
      '**/node_modules/**',
      '**/dist/**',
      '**/build/**',
      '**/.git/**',
      '**/.next/**',
      '**/coverage/**'
    ],
    absolute: true
  };

  let allFiles = [];
  patterns.forEach(pattern => {
    const files = glob.sync(pattern, options);
    allFiles = allFiles.concat(files);
  });

  // Remove duplicates and normalize paths
  return [...new Set(allFiles)].map(file => path.normalize(file));
}

module.exports = discoverTests;
