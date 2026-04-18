function generateSummary(results) {
  const { passed, failed, total } = results;
  return `
Summary:
Passed: ${passed}
Failed: ${failed}
Total: ${total}
`;
}

module.exports = generateSummary;
