# Leumas Test Suite

A lightweight, SDK-friendly, dynamic JavaScript testing suite.

## Features

*   **Dynamic Discovery:** Automatically finds `.test.js` and `.spec.js` files.
*   **Simple API:** Minimalist `test` and `expect` helpers.
*   **Async Support:** Built-in handling for `async/await`.
*   **Zero Config:** Works out of the box with sensible defaults.
*   **SDK Friendly:** Can be used programmatically in any Node.js automation.

## Setup

### As a CLI tool

1. Install it (or copy the folder):
   ```bash
   npm install leumas-test-suite
   ```
2. Add a script to your `package.json`:
   ```json
   {
     "scripts": {
       "test": "leumas-test-suite"
     }
   }
   ```

### Programmatic / SDK Usage

You can run the test suite directly from your code:

```javascript
const { runTestSuite, formatError, generateSummary } = require('leumas-test-suite');

async function automate() {
  const results = await runTestSuite({
    rootDir: './my-project',
    silent: true
  });

  console.log(`Passed: ${results.passed}/${results.total}`);
  
  if (results.failed > 0) {
    console.error('Automation failed due to test failures.');
    process.exit(1);
  }
}

automate();
```

## Writing Tests

Create a file ending in `.test.js`, for example `math.test.js`:

```javascript
const { test, expect } = require('leumas-test-suite');

test('adds numbers correctly', () => {
  expect(1 + 1).toBe(2);
});

test('handles async data', async () => {
  const result = await Promise.resolve(42);
  expect(result).toBe(42);
});
```

## Running Tests via CLI

```bash
npm run test
```
