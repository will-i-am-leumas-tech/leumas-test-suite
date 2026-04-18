class TestRegistry {
  constructor() {
    this.tests = [];
  }

  register(name, fn, file) {
    this.tests.push({ name, fn, file });
  }

  clear() {
    this.tests = [];
  }

  getTests() {
    return this.tests;
  }
}

const singleton = new TestRegistry();
singleton.TestRegistry = TestRegistry;

module.exports = singleton;
