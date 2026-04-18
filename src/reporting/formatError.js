function formatError(error, testName, fileName) {
  let message = `  ✗ ${testName} (${fileName})\n`;
  if (error.stack) {
    // Basic stack formatting to keep it clean
    const stackLines = error.stack.split('\n');
    message += `    Error: ${error.message}\n`;
    // Optionally include first few relevant stack lines
    if (stackLines.length > 1) {
       message += `    ${stackLines[1].trim()}\n`;
    }
  } else {
    message += `    Error: ${error}\n`;
  }
  return message;
}

module.exports = formatError;
