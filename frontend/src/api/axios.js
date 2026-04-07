import axios from 'axios';

/**
 * Pre-configured axios instance pointing at the API Gateway.
 * All service calls go through port 8080 — the gateway routes them internally.
 */
const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
});

export default api;
