import test from 'node:test';
import assert from 'node:assert/strict';

import worker from '../workers/crab-image-generator/index.js';

test('worker exports a fetch handler', () => {
  assert.equal(typeof worker.fetch, 'function');
});

test('OPTIONS preflight returns CORS headers', async () => {
  const res = await worker.fetch(
    new Request('https://worker.example/', { method: 'OPTIONS' }),
    {},
    {},
  );
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), '*');
  assert.equal(res.headers.get('Access-Control-Allow-Methods'), 'GET, POST, OPTIONS');
});

test('unsupported methods are rejected with 405 JSON', async () => {
  const res = await worker.fetch(
    new Request('https://worker.example/', { method: 'DELETE' }),
    {},
    {},
  );
  assert.equal(res.status, 405);
  const body = await res.json();
  assert.equal(body.error, 'Method not allowed');
});
