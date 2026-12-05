// Usage: npm run build && npx vite preview --port 4173, then: npm run test:e2e
// BASE_URL=https://example.freedev.app npm run test:e2e checks a deployed copy.
const fs = require('fs');
const { chromium } = require('playwright');
const BASE = (process.env.BASE_URL || 'http://localhost:4173').replace(/\/$/, '');
const results = [];
const external = new Set();
async function open(browser, width = 1280, options = {}) {
  const context = await browser.newContext({ viewport: { width, height: 800 }, ...options });
  const page = await context.newPage();
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()));
  page.on('request', (r) => { const u = new URL(r.url()); if (u.protocol.startsWith('http') && u.origin !== new URL(BASE).origin) external.add(u.host); });
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  return page;
}
async function lang(page, label) {
  if (await page.isVisible('.mobile-toggle') && !(await page.isVisible('.header-tools'))) await page.click('.mobile-toggle');
  await page.click(`.language-switcher button:text-is("${label}")`);
}
async function test(id, ac, name, fn) {
  try { const [ok, actual] = await fn(); results.push({ id, ac, name, ok, actual }); }
  catch (e) { results.push({ id, ac, name, ok: false, actual: e.message.split('\n')[0] }); }
  const r = results.at(-1); console.log(r.ok ? 'PASS' : 'FAIL', id, ac, name, '|', r.actual);
}
(async () => {
  const browser = await chromium.launch();
  let p = await open(browser);
  await test('TC-01', 'AC-16', 'Page loads without errors or third-party requests', async () => [!p.errors.length && !external.size, `errors: ${p.errors.length}, third-party hosts: ${external.size}`]);
  await test('TC-02', 'AC-01', 'Default language is Russian', async () => { const l = await p.getAttribute('html', 'lang'); return [l === 'ru', `lang=${l}`]; });
  await test('TC-03', 'AC-01', 'Switching changes content and lang (EN, KK, RU)', async () => {
    const out = []; let ok = true;
    for (const [b, code, word] of [['EN', 'en', 'Building the layer'], ['KK', 'kk', 'Модельдер'], ['RU', 'ru', 'Создаю слой']]) { await lang(p, b); const l = await p.getAttribute('html', 'lang'); ok &&= l === code && (await p.innerText('h1')).includes(word); out.push(`${b}: lang=${l}`); }
    return [ok, out.join(', ')];
  });
  await test('TC-04', 'AC-02', 'Title and description are localized', async () => {
    const seen = new Set(); for (const b of ['EN', 'KK', 'RU']) { await lang(p, b); seen.add((await p.title()) + (await p.getAttribute('meta[name=description]', 'content'))); }
    return [seen.size === 3, `${seen.size} distinct title/description pairs`];
  });
  await test('TC-05', 'AC-03', 'Language persists after reload', async () => { await lang(p, 'KK'); await p.reload({ waitUntil: 'networkidle' }); const l = await p.getAttribute('html', 'lang'); return [l === 'kk', `lang after reload=${l}`]; });
  await test('TC-06', 'AC-04', 'Menu links lead to existing sections', async () => { const a = await p.$$eval('.main-nav a', (n) => n.map((e) => !!document.querySelector(e.getAttribute('href')))); return [a.length === 6 && a.every(Boolean), `${a.filter(Boolean).length}/${a.length} targets found`]; });
  await test('TC-07', 'AC-04', 'Menu click scrolls to the section', async () => { await p.click('.main-nav a[href="#future"]'); await p.waitForTimeout(1500); const y = await p.$eval('#future', (e) => Math.round(e.getBoundingClientRect().top)); return [Math.abs(y) < 5, `section top=${y}px`]; });
  await test('TC-08', 'AC-05', 'Skip link and language switcher work from the keyboard', async () => {
    const q = await open(browser); await q.keyboard.press('Tab'); const first = await q.evaluate(() => document.activeElement.className);
    for (let i = 0; i < 20 && (await q.evaluate(() => document.activeElement.textContent)) !== 'EN'; i++) await q.keyboard.press('Tab');
    await q.keyboard.press('Enter'); const l = await q.getAttribute('html', 'lang'); await q.context().close(); return [first === 'skip-link' && l === 'en', `first focus=${first}, lang=${l}`];
  });
  await test('TC-09', 'AC-06', 'Three project cards with a status, no false controls', async () => { const c = await p.locator('.project-card').count(), s = await p.locator('.project-status').count(), f = await p.locator('.project-arrow').count(); return [c === 3 && s === 3 && f === 0, `cards=${c}, statuses=${s}, false controls=${f}`]; });
  await test('TC-10', 'AC-08', 'Education shows university, major and previous school', async () => { await lang(p, 'EN'); const t = await p.innerText('#education'); return [['Kazakh-British', 'Information Systems', 'Binom'].every((w) => t.includes(w)), 'all three items present']; });
  await test('TC-11', 'AC-09', 'Achievement and selected learning in all languages', async () => {
    const out = []; let ok = true; for (const [b, w] of [['EN', 'basketball championship'], ['RU', 'баскетболу'], ['KK', 'баскетболдан']]) { await lang(p, b); const found = (await p.innerText('.achievements')).includes(w); ok &&= found && (await p.locator('.learning-item').count()) === 3; out.push(`${b}: ${found ? 'found' : 'missing'}`); }
    return [ok, out.join(', ')];
  });
  await test('TC-12', 'AC-10', 'External profile links open safely', async () => { const a = await p.$$eval('.social-links a', (n) => n.map((e) => e.href.startsWith('https://') && e.target === '_blank' && e.rel.includes('noreferrer'))); return [a.length === 2 && a.every(Boolean), `${a.length} links checked`]; });
  await test('TC-13', 'AC-11', 'No forms, contacts data or cookies; only language stored', async () => {
    const n = await p.locator('form,input,textarea').count(), hits = (await p.innerText('body')).match(/[\w.+-]+@[\w-]+\.\w+|\+?\d[\d ()-]{9,}\d/g) || [], cookies = (await p.context().cookies()).length, keys = await p.evaluate(() => Object.keys(localStorage));
    return [!n && !hits.length && !cookies && keys.join() === 'language', `fields=${n}, contacts=${hits.length}, cookies=${cookies}, storage=[${keys}]`];
  });
  let i = 14;
  for (const w of [320, 375, 768, 1280, 1920]) await test(`TC-${i++}`, 'AC-12', `No horizontal overflow at ${w}px (3 languages)`, async () => {
    const q = await open(browser, w); const out = []; let ok = true;
    for (const b of ['RU', 'EN', 'KK']) { await lang(q, b); const m = await q.evaluate(() => ({ s: document.documentElement.scrollWidth, bad: [...document.querySelectorAll('h1,h2,h3,p,strong,.project-card')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 || (getComputedStyle(e).display !== 'inline' && e.scrollWidth > e.clientWidth + 1)).length })); ok &&= m.s <= w && !m.bad; out.push(`${b}: ${m.s}px, clipped ${m.bad}`); }
    await q.context().close(); return [ok, out.join('; ')];
  });
  await test('TC-19', 'AC-13', 'Mobile menu opens, closes and closes after selection', async () => {
    const q = await open(browser, 375); const v = () => q.isVisible('.header-tools'); const a = await v(); await q.click('.mobile-toggle'); const b = await v(); await q.click('.mobile-toggle'); const c = await v(); await lang(q, 'KK'); const d = await v(); await q.context().close(); return [!a && b && !c && !d, `visible: ${a}, ${b}, ${c}, after selection ${d}`];
  });
  const axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
  await test('TC-20', 'AC-14', 'axe-core WCAG 2.1 A/AA scan, desktop and mobile, 3 languages', async () => {
    const found = [];
    for (const w of [1280, 375]) for (const b of ['RU', 'EN', 'KK']) { const q = await open(browser, w, { reducedMotion: 'reduce' }); await lang(q, b); await q.waitForTimeout(500); await q.addScriptTag({ content: axe }); const r = await q.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] })); r.violations.forEach((x) => found.push(`${w}/${b} ${x.id}: ${x.nodes.map((n) => n.target.join(' ')).slice(0, 6).join(', ')}`)); await q.context().close(); }
    return [!found.length, found.length ? found.join(' | ') : '0 violations in 6 scans'];
  });
  await test('TC-21', 'AC-15', 'Portrait loads and has localized alt text', async () => { const alts = new Set(); let w = 0; for (const b of ['RU', 'EN', 'KK']) { await lang(p, b); alts.add(await p.getAttribute('.portrait-visual img', 'alt')); w = await p.$eval('.portrait-visual img', (e) => e.naturalWidth); } return [w > 0 && alts.size === 3, `width=${w}, distinct alt texts=${alts.size}`]; });
  await test('TC-22', 'AC-17', 'Site works when browser storage is blocked', async () => { const c = await browser.newContext(); await c.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); } })); const q = await c.newPage(); await q.goto(BASE + '/'); await lang(q, 'EN'); const l = await q.getAttribute('html', 'lang'); await c.close(); return [l === 'en', `lang=${l}`]; });
  await test('TC-23', 'AC-17', 'Message shown without JavaScript; 404 page available', async () => { const c = await browser.newContext({ javaScriptEnabled: false }); const q = await c.newPage(); await q.goto(BASE + '/'); const a = (await q.innerText('body')).includes('enable JavaScript'); await q.goto(BASE + '/404.html'); const b = (await q.innerText('body')).includes('Page not found'); await c.close(); return [a && b, `noscript=${a}, 404 page=${b}`]; });
  await test('TC-24', 'AC-18', 'No untranslated interface labels in KK and RU', async () => { const out = []; for (const b of ['KK', 'RU']) { await lang(p, b); const t = (await p.innerText('body')).toLowerCase(); out.push(...['back to top', 'connect', 'almaty, kz', 'learning & collaboration'].filter((w) => t.includes(w))); } return [!out.length, out.length ? out.join(', ') : 'none found']; });
  await test('TC-25', 'AC-19', 'Own favicon and preview image are served', async () => { const s = []; for (const f of ['/favicon.svg', '/og.png', '/portrait.jpg']) s.push((await p.request.get(BASE + f)).status()); const og = await p.getAttribute('meta[property="og:image"]', 'content'); return [s.every((x) => x === 200) && og === '/og.png', `status ${s.join('/')}, og:image=${og}`]; });
  fs.writeFileSync('tests/results.json', JSON.stringify({ base: BASE, date: new Date().toISOString(), browser: browser.version(), results }, null, 2));
  console.log(`${results.filter((r) => r.ok).length}/${results.length} passed`);
  await browser.close();
})();
