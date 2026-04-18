const registry = require('./core/registry');
const expect = require('./assertions/expect');

let currentFile = null;

function setCurrentFile(file) {
  currentFile = file;
}

function test(name, fn) {
  registry.register(name, fn, currentFile);
}

module.exports = {
  test,
  expect,
  _internal: {
    setCurrentFile
  }
};
