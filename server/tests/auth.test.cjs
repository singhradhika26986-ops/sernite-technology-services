const { test } = require('node:test');
const assert = require('node:assert/strict');
const mongoose = require('mongoose');

test('registration, login, roles and quote linking', { timeout: 300000 }, async () => {
  let memory, server;
  let uri = process.env.TEST_MONGO_URI;
  if (!uri) {
    memory = await require('mongodb-memory-server').MongoMemoryServer.create();
    uri = memory.getUri('auth_test');
  }
  process.env.MONGO_URI = uri;
  process.env.JWT_SECRET = 'test-only-secret';
  try {
    await mongoose.connect(uri);
    await mongoose.connection.dropDatabase();
    server = require('../src/app').listen(0, '127.0.0.1');
    await new Promise((r) => server.once('listening', r));
    const call = async (path, body, token) => {
      const res = await fetch(`http://127.0.0.1:${server.address().port}/api${path}`, {
        method: body ? 'POST' : 'GET',
        headers: { 'content-type': 'application/json', ...(token && { authorization: `Bearer ${token}` }) },
        body: body && JSON.stringify(body),
      });
      return { status: res.status, ...(await res.json()) };
    };
    const person = { name: 'Test', email: 't@example.com', password: 'secret123' };
    assert.equal((await call('/auth/register', { ...person, password: 'short' })).status, 400);
    const made = await call('/auth/register', { ...person, role: 'admin' });
    assert.equal(made.status, 201);
    assert.equal(made.data.user.role, 'user');
    assert.equal((await call('/auth/register', person)).status, 409);
    const stored = await mongoose.connection.collection('users').findOne();
    assert.notEqual(stored.password, person.password);
    assert.equal((await call('/auth/login', { ...person, password: 'wrong' })).status, 401);
    const { token } = (await call('/auth/login', person)).data;
    assert.equal((await call('/auth/me', null, token)).status, 200);
    assert.equal((await call('/auth/me', null, 'bad')).status, 401);
    assert.equal((await call('/admin/stats', null, token)).status, 403);
    const quote = { name: 'Test', email: person.email, service: 'Web Development', details: 'Site' };
    assert.equal((await call('/inquiries', quote)).status, 201);
    assert.equal((await call('/inquiries', quote, token)).status, 201);
    assert.equal((await call('/inquiries', null, token)).data.length, 1);
    await require('../src/models/Admin').create({ name: 'A', email: 'a@example.com', password: 'adminpass1' });
    const admin = (await call('/auth/admin/login', { email: 'a@example.com', password: 'adminpass1' })).data;
    assert.equal((await call('/admin/stats', null, admin.token)).status, 200);
    assert.equal((await call('/manage/testimonials', null, token)).status, 403);
    const send = async (method, path, body) => (await fetch(`http://127.0.0.1:${server.address().port}/api${path}`, {
      method, headers: { 'content-type': 'application/json', authorization: `Bearer ${admin.token}` }, body: body && JSON.stringify(body) })).status;
    for (const [base, listPath, doc] of [
      ['/blogs', '/blogs/admin/all', { title: 'B', slug: 'b', content: 'Text', isPublished: true }],
      ['/projects', '/projects/admin/all', { title: 'P', slug: 'p', description: 'Text', status: 'draft' }],
      ['/careers', '/manage/careers', { title: 'J', department: 'Eng', description: 'Text', isOpen: false }],
      ['/manage/testimonials', '/manage/testimonials', { authorName: 'C', quote: 'Good', isApproved: false }],
    ]) {
      assert.ok([200, 201].includes(await send('POST', base, doc)), base);
      const [row] = (await call(listPath, null, admin.token)).data;
      assert.equal(await send('PUT', `${base}/${row._id}`, row), 200, base);
      assert.equal(await send('DELETE', `${base}/${row._id}`), 200, base);
    }
    assert.equal((await call('/manage/applications', null, admin.token)).status, 200);
    const job = await require('../src/models/Career').create({ title: 'J2', department: 'Eng', description: 'Text' });
    await call('/applications', { jobId: String(job._id), name: 'Test', email: person.email, resumeUrl: 'https://example.com/r' }, token);
    assert.equal((await call('/applications/mine', null, token)).data.length, 1);
  } finally {
    if (server) server.close();
    await mongoose.disconnect();
    if (memory) await memory.stop();
  }
});
