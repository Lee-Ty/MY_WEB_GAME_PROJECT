// Kiểm tra nhanh app trong Chromium headless (chỉ đọc, không sửa file nào trong repo).
// Chạy từ thư mục gốc repo:
//   NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/quick_check.js [đường_dẫn_html] [thư_mục_ảnh]
// Mặc định: app/sa-ban-giao-thong.html, ảnh chụp ghi vào thư mục tạm của hệ điều hành.
// Kết quả: số tab, số biển/biến thể/nguồn luật, nạp 4 map mẫu + tua 20 giây, đếm lỗi JS. Thoát mã 1 nếu có lỗi.
const path = require('path'), os = require('os'), fs = require('fs');
const { chromium } = require('playwright');
const html = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'app', 'sa-ban-giao-thong.html'));
const outDir = process.argv[3] || fs.mkdtempSync(path.join(os.tmpdir(), 'saban-'));
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } });
  p.on('dialog', d => d.accept()); // loadTemplate() hỏi confirm()
  const errs = [];
  p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await p.goto('file://' + html);
  await p.waitForTimeout(1500);
  const info = await p.evaluate(() => {
    const law = {}; let variants = 0; const groups = {};
    for (const d of SIGNS) {
      groups[d.g] = (groups[d.g] || 0) + 1;
      for (const v of d.vars.length ? d.vars : ['']) { variants++; const s = lawEntry(d, v).src; law[s] = (law[s] || 0) + 1; }
    }
    return { tabs: Object.values(TABS), templates: Object.keys(TEMPLATES), types: Object.keys(TYPES),
      signs: SIGNS.length, variants, groups, law, webcodecs: typeof VideoEncoder === 'function' };
  });
  console.log(JSON.stringify(info));
  for (let i = 0; i < info.tabs.length; i++) { await p.locator('#tabs button').nth(i).click(); await p.waitForTimeout(150); }
  await p.screenshot({ path: path.join(outDir, 'demo.png') });
  for (const k of info.templates) {
    await p.evaluate(k => loadTemplate(k), k);
    await p.waitForTimeout(300);
    const r = await p.evaluate(() => { seek(20); render(); return { T: +T.toFixed(2), vehicles: S.vehicles.length, crashes: crashes.length }; });
    console.log(k, JSON.stringify(r));
    await p.screenshot({ path: path.join(outDir, k + '.png') });
  }
  console.log('Ảnh chụp:', outDir);
  console.log('Lỗi JS:', errs.length); errs.slice(0, 20).forEach(e => console.log(' ', e));
  await b.close();
  process.exit(errs.length ? 1 : 0);
})();
