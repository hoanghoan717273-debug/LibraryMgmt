const base = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');
const origin = process.argv[3];
let failed = 0;

function check(name, ok, info = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `  ${info}`}`);
  if (!ok) failed++;
}
async function call(method, path, { body, token, headers = {} } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }), ...headers },
    body: body && JSON.stringify(body)
  });
  const json = await res.json().catch(() => ({}));
  return { status: res.status, headers: res.headers, data: json.data, message: json.message };
}

(async () => {
  const health = await call('GET', '/health');
  check('health + database', health.status === 200, health.status);
  check('helmet headers', health.headers.get('x-content-type-options') === 'nosniff' && !health.headers.get('x-powered-by'));

  if (origin) {
    const pre = await call('OPTIONS', '/api/auth/login', { headers: { Origin: origin, 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'content-type,authorization' } });
    check('CORS allows frontend', pre.headers.get('access-control-allow-origin') === origin, pre.headers.get('access-control-allow-origin'));
    const evil = await call('GET', '/api/books', { headers: { Origin: 'http://evil.example' } });
    check('CORS blocks other origin', !evil.headers.get('access-control-allow-origin'));
  }

  const username = `e2e_${Date.now()}`;
  const password = `E2e!${Math.random().toString(36).slice(2, 12)}`;
  const reg = await call('POST', '/api/auth/register', { body: { username, email: `${username}@example.com`, password, full_name: 'E2E Test' } });
  check('register', reg.status === 201, `${reg.status} ${reg.message}`);
  const login = await call('POST', '/api/auth/login', { body: { username, password } });
  check('login', login.status === 200, `${login.status} ${login.message}`);
  const token = login.data?.token;

  check('no token -> 401', (await call('GET', '/api/auth/me')).status === 401);
  check('bad token -> 401', (await call('GET', '/api/auth/me', { token: 'abc.def.ghi' })).status === 401);
  check('member -> 403 on /api/users', (await call('GET', '/api/users', { token })).status === 403);
  check('non-string login -> 400', (await call('POST', '/api/auth/login', { body: { username: 1, password: 'x' } })).status === 400);

  const books = await call('GET', '/api/books', { token });
  check('list books', books.status === 200 && books.data?.length > 0, books.status);

  const copies = await call('GET', '/api/book-copies');
  const copy = copies.data?.find(c => c.status === 'AVAILABLE');
  check('an available copy exists', Boolean(copy));
  if (copy) {
    const due_date = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 19).replace('T', ' ');
    const loan = await call('POST', '/api/borrow-records', { token, body: { copy_id: copy.id, due_date } });
    check('borrow', loan.status === 201, `${loan.status} ${loan.message}`);
    const again = await call('POST', '/api/borrow-records', { token, body: { copy_id: copy.id, due_date } });
    check('borrow same copy -> 409', again.status === 409, again.status);
    if (loan.data?.id) {
      const back = await call('PATCH', `/api/borrow-records/${loan.data.id}/return`, { token });
      check('return', back.status === 200, `${back.status} ${back.message}`);
    }
  }
  console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
  process.exitCode = failed ? 1 : 0;
})().catch(err => { console.error(err.message); process.exitCode = 1; });