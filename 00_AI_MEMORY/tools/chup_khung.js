// Chụp khung video của app theo kiểu hình, để soi bằng mắt hoặc so từng điểm ảnh.
//   NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/chup_khung.js <app.html> <kiểu> <ảnh_ra.png> <file.json:giây> [file.json:giây ...]
//   file.json tìm trong data/video_mau, data/samples hoặc đường dẫn thật. Nhiều khung thì xếp cạnh nhau (540 px mỗi khung, 1 khung thì 1080 px).
//   (so hai app thì tự tắt việc mặc mẫu xe chính, xem skin.js)
//   So hai app:  ... chup_khung.js <app_mới.html> goc so:<app_cũ.html>   (21 cảnh mẫu, 3 mốc giờ, in số điểm ảnh lệch)
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const root = path.join(__dirname, '..', '..'), [, , html, kieu, ra, ...L] = process.argv;
const tim = f => [f, path.join(root, 'data/video_mau', f), path.join(root, 'data/samples', f)].find(p => fs.existsSync(p));
async function mo(b, h, f) {
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } }); p.er = []; p.on('dialog', d => d.accept()); p.on('pageerror', e => p.er.push(e.message)); p.on('console', m => { if (m.type() == 'error') p.er.push(m.text()); });
  if (ra.startsWith('so:')) await p.addInitScript(() => localStorage.setItem('sabanXeChinh', '{"on":false}')); // so hình: tắt mẫu xe chính
   await p.goto('file:///' + path.resolve(h).replace(/\\/g, '/')); await p.waitForTimeout(250);
  for (let i = 0; i < 7 && !(await p.$('#fin')); i++) { await p.locator('#tabs button').nth(i).click(); await p.waitForTimeout(40); }
  await p.setInputFiles('#fin', f); await p.waitForTimeout(400); return p;
}
(async () => {
  const b = await chromium.launch();
  if (ra.startsWith('so:')) {
    const F = fs.readdirSync(path.join(root, 'data/video_mau')).filter(f => /^video.*_2\.json$/.test(f)).concat(['city.json', 'boulevard.json', 'parking.json', 'priority.json']); let xau = 0;
    for (const f of F) {
      const R = []; for (const h of [html, ra.slice(3)]) { const p = await mo(b, h, tim(f)); R.push(await p.evaluate(k => { if (typeof STYLES != 'undefined') VIEW().style = k; const D = +S.duration || 20, o = []; let pos = ''; for (const t of [D * .3, D * .55, D * .8]) { seek(t); frameLock = frameDim(); renderVideo(false); o.push(Array.from(out.getContext('2d').getImageData(0, 0, out.width, out.height).data.filter((v, i) => i % 4 < 3)).reduce((h, v) => (Math.imul(h, 31) + v) | 0, 7)); pos += JSON.stringify(sim.map(o => [o.x, o.y, o.h, o.sp])); } return { o, pos }; }, kieu)); if (p.er.length) console.log('LOI', f, p.er[0]); await p.close(); }
      const a = R[0].o.join() == R[1].o.join(), c = R[0].pos == R[1].pos; if (!a || !c) xau++; console.log(f.padEnd(46), 'hình', a ? 'giống hệt' : 'KHÁC', '| chuyển động', c ? 'giống hệt' : 'KHÁC');
    }
    console.log('Số cảnh lệch:', xau);
  } else {
    const U = []; for (const q of L) { const i = q.lastIndexOf(':'), p = await mo(b, html, tim(q.slice(0, i))); U.push(await p.evaluate(([k, t]) => { VIEW().style = k; seek(t); frameLock = frameDim(); renderVideo(false); return out.toDataURL(); }, [kieu, +q.slice(i + 1)])); if (p.er.length) console.log('LOI', q, p.er.slice(0, 3)); await p.close(); }
    const p = await b.newPage(); await p.setContent('<p>'); const u = await p.evaluate(async U => { const I = []; for (const s of U) { const m = new Image(); m.src = s; await m.decode(); I.push(m); } const k = I.length > 1 ? .5 : 1, w = I.reduce((a, m) => a + m.width * k + 10, 0), h = Math.max(...I.map(m => m.height * k)), c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); let x = 0; for (const m of I) { g.drawImage(m, x, 0, m.width * k, m.height * k); x += m.width * k + 10; } return c.toDataURL(); }, U);
    fs.writeFileSync(ra, Buffer.from(u.split(',')[1], 'base64')); console.log('đã ghi', ra);
  }
  await b.close();
})().catch(e => { console.log('FAIL', e.message); process.exit(1); });
