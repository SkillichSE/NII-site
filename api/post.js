/* Отдельная страница новости: /news/<id> */
const fs = require('fs');
const path = require('path');
const { readNews } = require('../lib/store');

const esc = (s) => String(s || '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pic = (u) => /^https:\/\/[^/]+\.blob\.vercel-storage\.com\//.test(u || '') ? '/api/img?u=' + encodeURIComponent(u) : (u || '');

module.exports = async (req, res) => {
  const id = String(req.query.id || '');
  let item = null, failed = false;
  try { item = (await readNews()).find((n) => n.id === id) || null; } catch (e) { console.error(e); failed = true; }
  const tpl = fs.readFileSync(path.join(process.cwd(), 'post.html'), 'utf8');
  const origin = 'https://' + (req.headers['x-forwarded-host'] || req.headers.host);
  const link = item ? '/news/' + encodeURIComponent(item.id) : '/news.html';
  const title = item ? item.title || String(item.text || '').slice(0, 70) || 'Новость' : failed ? 'Не удалось загрузить новость' : 'Новость не найдена';
  const desc = item ? String(item.text || '').replace(/\s+/g, ' ').slice(0, 200) : '';
  const image = item ? pic(item.image) : '';

  const meta = `<title>${esc(title)} - НИИ</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="НИИ">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(origin + link)}">
${image ? `<meta property="og:image" content="${esc(new URL(image, origin).href)}">\n<meta name="twitter:card" content="summary_large_image">` : ''}`;

  const d = item ? new Date(item.date) : null;
  const body = `<div id="post-body">
<div class="post-head">
${d && !isNaN(d) ? `<time class="nb-date" datetime="${esc(item.date)}">${d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</time>` : ''}
<h1>${esc(title)}</h1>
</div>
${image ? `<figure class="post-pic"><img class="post-bg" src="${esc(image)}" alt="" aria-hidden="true"><img class="post-img" src="${esc(image)}" alt="${esc(title)}"></figure>` : ''}
${item && item.text ? `<p class="nb-text">${esc(item.text)}</p>` : ''}
<p class="post-actions"><button type="button" class="post-copy" id="post-copy" hidden>Скопировать ссылку</button></p>
</div>`;

  const data = JSON.stringify(item ? { title: item.title, text: item.text, date: item.date, tr: item.tr } : null).replace(/</g, '\\u003c');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', item ? 'public, s-maxage=30, stale-while-revalidate=300' : 'no-store');
  res.status(item ? 200 : failed ? 500 : 404).send(
    tpl.replace('<!--META-->', () => meta).replace('<!--PATH-->', () => link)
      .replace('<!--POST-->', () => body).replace('<!--DATA-->', () => data)
  );
};
