const { setWorldConstructor, World } = require('@cucumber/cucumber');
const axios = require('axios');

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:8080';

/**
 * Custom Cucumber World — shared state across steps in one scenario.
 * Provides an axios instance and a response/context store.
 */
class ApiWorld extends World {
  constructor(options) {
    super(options);

    /** Pre-configured axios instance pointing at the API gateway */
    this.api = axios.create({
      baseURL: BASE_URL,
      validateStatus: () => true, // never throw on non-2xx — let steps assert
    });

    /** Last HTTP response received */
    this.response = null;

    /** IDs created during the scenario (for cleanup) */
    this.context = {};
  }

  /** GET request */
  async get(path) {
    this.response = await this.api.get(path);
    return this.response;
  }

  /** POST request */
  async post(path, data) {
    this.response = await this.api.post(path, data);
    return this.response;
  }

  /** PUT request */
  async put(path, data) {
    this.response = await this.api.put(path, data);
    return this.response;
  }

  /** PATCH request */
  async patch(path, data) {
    this.response = await this.api.patch(path, data);
    return this.response;
  }

  /** DELETE request */
  async delete(path) {
    this.response = await this.api.delete(path);
    return this.response;
  }
}

setWorldConstructor(ApiWorld);
