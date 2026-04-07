const { Before, After, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');

setDefaultTimeout(15_000);

/**
 * Reset scenario-level context before each scenario.
 */
Before(function () {
  this.context = {};
  this.response = null;
});

/**
 * Print response details on failure to aid debugging.
 */
After(async function (scenario) {
  if (scenario.result.status === 'FAILED' && this.response) {
    const data = JSON.stringify(this.response.data, null, 2);
    await this.attach(
      `Last response: ${this.response.status}\n${data}`,
      'text/plain'
    );
  }
});
