const test = require('node:test');
const assert = require('node:assert');
const app = require('../app');

test('GET /health returns 200', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));
  const res = await fetch(`http://localhost:${server.address().port}/health`);
  assert.strictEqual(res.status, 200);
});
