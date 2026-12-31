const http = require('http');
const notices = [{ id: 1, school: 'Demo School', title_en: 'Welcome', body_en: 'Demo notice only.', audience: 'parents', date: '2027-01-10', parent_message: { en: 'Dear Parent, Demo School notice: Welcome. Demo notice only. Date: 2027-01-10. Audience: parents.', ar: 'عزيزي ولي الأمر، إشعار من Demo School: Welcome. Demo notice only. التاريخ: 2027-01-10. الجمهور: parents.' } }];
function send(res, code, obj) { const body = JSON.stringify(obj); res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(body); }
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/health') return send(res, 200, { ok: true, service: 'arabic-school-notice-api', database: process.env.DATABASE_URL ? 'configured' : 'in-memory-demo', redis: process.env.REDIS_URL ? 'configured' : 'not-configured' });
  if (req.method === 'GET' && url.pathname === '/') return send(res, 200, { name: 'Arabic School Notice API', demo_data_only: true, endpoints: ['GET /health', 'GET /notices', 'POST /notices'] });
  if (req.method === 'GET' && url.pathname === '/notices') return send(res, 200, { notices });
  if (req.method === 'POST' && url.pathname === '/notices') {
    let data = '';
    req.on('data', (chunk) => { data += chunk; });
    req.on('end', () => {
      let input;
      try { input = JSON.parse(data || '{}'); } catch (e) { return send(res, 400, { error: 'invalid JSON' }); }
      const required = ['school', 'title_en', 'body_en', 'audience', 'date'];
      const missing = required.filter((field) => !input[field]);
      if (missing.length) return send(res, 400, { error: 'missing required fields', missing });
      const notice = { id: notices.length + 1, school: input.school, title_en: input.title_en, body_en: input.body_en, audience: input.audience, date: input.date, parent_message: { en: `Dear Parent, ${input.school} notice: ${input.title_en}. ${input.body_en} Date: ${input.date}. Audience: ${input.audience}.`, ar: `عزيزي ولي الأمر، إشعار من ${input.school}: ${input.title_en}. ${input.body_en} التاريخ: ${input.date}. الجمهور: ${input.audience}.` } };
      notices.push(notice);
      return send(res, 201, { notice });
    });
    return;
  }
  return send(res, 404, { error: 'not found' });
});
const port = Number(process.env.PORT || 3000);
server.listen(port, () => console.log(`arabic-school-notice-api listening on ${port}`));
