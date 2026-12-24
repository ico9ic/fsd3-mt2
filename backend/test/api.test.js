const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../server');
const { Complaint, VALID_CATEGORIES, VALID_STATUSES } = require('../models/Complaint');

let server;
let baseUrl;

const request = (method, path, body) =>
  new Promise((resolve, reject) => {
    const payload = body !== undefined ? JSON.stringify(body) : null;
    const url = new URL(path, baseUrl);
    const req = http.request(
      {
        hostname: url.hostname,
        port: url.port,
        path: url.pathname + url.search,
        method,
        headers: payload
          ? {
              'Content-Type': 'application/json',
              'Content-Length': Buffer.byteLength(payload),
            }
          : {},
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => {
          raw += chunk;
        });
        res.on('end', () => {
          let json = null;
          try {
            json = raw ? JSON.parse(raw) : null;
          } catch {
            json = raw;
          }
          resolve({ status: res.statusCode, body: json });
        });
      }
    );
    req.on('error', reject);
    if (payload) req.write(payload);
    req.end();
  });

describe('Complaint Mongoose Schema', () => {
  it('uses collection name "complaints"', () => {
    assert.equal(Complaint.collection.name, 'complaints');
  });

  it('defines the required categories and statuses', () => {
    assert.deepEqual(VALID_CATEGORIES, [
      'Classroom',
      'Laboratory',
      'Library',
      'Washroom',
      'Electricity',
      'Internet',
      'Other',
    ]);
    assert.deepEqual(VALID_STATUSES, ['Pending', 'In Progress', 'Resolved']);
  });

  it('accepts a valid complaint and defaults status to Pending', () => {
    const doc = new Complaint({
      studentName: 'ANSH SHARMA',
      rollNumber: '2500320100227',
      email: 'ansh@campus.edu',
      category: 'Laboratory',
      location: 'Lab 301',
      description: 'Projector is not turning on during practical class.',
    });

    assert.equal(doc.validateSync(), undefined);
    assert.equal(doc.status, 'Pending');
  });

  it('rejects invalid fields with ValidationError', () => {
    const invalidDoc = new Complaint({
      studentName: 'A',
      rollNumber: '1',
      email: 'not-an-email',
      category: 'Canteen',
      location: 'X',
      description: 'too short',
      status: 'Closed',
    });

    const err = invalidDoc.validateSync();
    assert.ok(err);
    for (const field of [
      'studentName',
      'rollNumber',
      'email',
      'category',
      'location',
      'description',
      'status',
    ]) {
      assert.ok(err.errors[field], `Expected validation error for ${field}`);
    }
  });
});

describe('Express API routes', () => {
  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('GET /api/health returns 200 ok', async () => {
    const res = await request('GET', '/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.status, 'ok');
  });

  it('returns 404 for unknown API routes', async () => {
    const res = await request('GET', '/api/does-not-exist');
    assert.equal(res.status, 404);
  });

  it('returns 400 for invalid ObjectId on GET /api/complaints/:id', async () => {
    const res = await request('GET', '/api/complaints/invalid-id');
    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'Invalid complaint ID');
  });

  it('returns 400 for invalid category filter on GET /api/complaints', async () => {
    const res = await request('GET', '/api/complaints?category=Invalid');
    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'Invalid category filter');
  });

  it('returns 400 for invalid status filter on GET /api/complaints', async () => {
    const res = await request('GET', '/api/complaints?status=Done');
    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'Invalid status filter');
  });

  it('returns 400 for empty PUT /api/complaints/:id body', async () => {
    const res = await request('PUT', '/api/complaints/507f1f77bcf86cd799439011', {});
    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'No valid fields provided for update');
  });

  it('returns 400 for invalid ObjectId on DELETE /api/complaints/:id', async () => {
    const res = await request('DELETE', '/api/complaints/bad-id');
    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'Invalid complaint ID');
  });

  it('returns 400 for malformed JSON body', async () => {
    const res = await new Promise((resolve, reject) => {
      const url = new URL('/api/complaints', baseUrl);
      const req = http.request(
        {
          hostname: url.hostname,
          port: url.port,
          path: url.pathname,
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
        },
        (r) => {
          let raw = '';
          r.on('data', (c) => (raw += c));
          r.on('end', () => resolve({ status: r.statusCode, body: JSON.parse(raw) }));
        }
      );
      req.on('error', reject);
      req.write('{ bad json');
      req.end();
    });
    assert.equal(res.status, 400);
    assert.equal(res.body.message, 'Invalid JSON payload');
  });
});
