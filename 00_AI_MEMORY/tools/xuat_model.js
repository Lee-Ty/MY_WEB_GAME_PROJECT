// Xuất mọi model vẽ trong app thành PNG nền trong + SVG, bảng tổng hợp và file kích thước (chỉ đọc app, không sửa app).
// Chạy từ thư mục gốc repo:
//   NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/xuat_model.js <thư_mục_ra> [app.html] [--chi-canh-quan]
// --chi-canh-quan: chỉ xuất bảng cảnh quan (dùng để so màu giữa hai bản app).
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..', '..');
const args = process.argv.slice(2).filter(a => !a.startsWith('--')), onlyEnv = process.argv.includes('--chi-canh-quan');
if (!args[0]) { console.error('Thiếu thư mục ra'); process.exit(1); }
const OUT = path.resolve(args[0]), html = path.resolve(args[1] || path.join(root, 'app', 'sa-ban-giao-thong.html'));
const save = (rel, data) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
const png = u => Buffer.from(u.split(',')[1], 'base64');

/* ---- chạy trong trang: bộ ghi SVG và danh sách model ---- */
function inPage() {
  // Ngữ cảnh canvas giả: đổi mọi đường nét sang toạ độ cuối cùng rồi ghi thành SVG
  class SvgCtx {
    constructor(m) { this.st = { m, fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, lineCap: 'butt', lineJoin: 'miter', globalAlpha: 1, font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic', dash: [], clip: null }; this.stack = []; this.out = []; this.defs = []; this.n = 0; this.p = []; this.cur = null; this.real = document.createElement('canvas').getContext('2d');
      for (const k of ['fillStyle', 'strokeStyle', 'lineWidth', 'lineCap', 'lineJoin', 'globalAlpha', 'font', 'textAlign', 'textBaseline']) Object.defineProperty(this, k, { get: () => this.st[k], set: v => { this.st[k] = v; } }); }
    save() { this.stack.push({ ...this.st }); } restore() { if (this.stack.length) this.st = this.stack.pop(); }
    mul(a, b, c, d, e, f) { this.st.m = this.st.m.multiply(new DOMMatrix([a, b, c, d, e, f])); }
    translate(x, y) { this.mul(1, 0, 0, 1, x, y); } scale(x, y = x) { this.mul(x, 0, 0, y, 0, 0); } rotate(a) { const c = Math.cos(a), s = Math.sin(a); this.mul(c, s, -s, c, 0, 0); }
    transform(...a) { this.mul(...a); } setTransform(...a) { this.st.m = new DOMMatrix(a.length > 1 ? a : [1, 0, 0, 1, 0, 0]); } getTransform() { return DOMMatrix.fromMatrix(this.st.m); }
    setLineDash(d) { this.st.dash = [...d]; } getLineDash() { return this.st.dash; }
    P(x, y) { const m = this.st.m; return (m.a * x + m.c * y + m.e).toFixed(2) + ' ' + (m.b * x + m.d * y + m.f).toFixed(2); }
    beginPath() { this.p = []; this.cur = null; } closePath() { this.p.push('Z'); if (this.start) this.cur = this.start; }
    moveTo(x, y) { this.p.push('M' + this.P(x, y)); this.cur = this.start = [x, y]; } lineTo(x, y) { if (!this.cur) return this.moveTo(x, y); this.p.push('L' + this.P(x, y)); this.cur = [x, y]; }
    quadraticCurveTo(a, b, x, y) { if (!this.cur) this.moveTo(a, b); this.p.push('Q' + this.P(a, b) + ' ' + this.P(x, y)); this.cur = [x, y]; }
    bezierCurveTo(a, b, c, d, x, y) { if (!this.cur) this.moveTo(a, b); this.p.push('C' + this.P(a, b) + ' ' + this.P(c, d) + ' ' + this.P(x, y)); this.cur = [x, y]; }
    rect(x, y, w, h) { this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath(); }
    arc(x, y, r, a, b, ccw) { this.ellipse(x, y, r, r, 0, a, b, ccw); }
    ellipse(x, y, rx, ry, rot, a, b, ccw = false) { const T = Math.PI * 2; let d = b - a; if (!ccw) { d = d >= T ? T : ((d % T) + T) % T; } else { d = -d >= T ? -T : -(((-d % T) + T) % T); }
      const cr = Math.cos(rot), sr = Math.sin(rot), pt = (c, s) => [x + rx * c * cr - ry * s * sr, y + rx * c * sr + ry * s * cr], n = Math.max(1, Math.ceil(Math.abs(d) / (Math.PI / 2) - 1e-9)), h = d / n, k = 4 / 3 * Math.tan(h / 4);
      const p0 = pt(Math.cos(a), Math.sin(a)); this.cur ? this.lineTo(...p0) : this.moveTo(...p0);
      for (let i = 0; i < n; i++) { const u = a + i * h, v = u + h, cu = Math.cos(u), su = Math.sin(u), cv = Math.cos(v), sv = Math.sin(v); this.bezierCurveTo(...pt(cu - k * su, su + k * cu), ...pt(cv + k * sv, sv - k * cv), ...pt(cv, sv)); } }
    arcTo(x1, y1, x2, y2, r) { if (!this.cur) this.moveTo(x1, y1); const [x0, y0] = this.cur, ax = x0 - x1, ay = y0 - y1, bx = x2 - x1, by = y2 - y1, la = Math.hypot(ax, ay), lb = Math.hypot(bx, by);
      if (!la || !lb || !r || Math.abs(ax * by - ay * bx) < 1e-9) return this.lineTo(x1, y1);
      const ux = ax / la, uy = ay / la, vx = bx / lb, vy = by / lb, th = Math.acos(Math.max(-1, Math.min(1, ux * vx + uy * vy))), t = r / Math.tan(th / 2), k = 4 / 3 * Math.tan((Math.PI - th) / 4) * r;
      const s = [x1 + ux * t, y1 + uy * t], e = [x1 + vx * t, y1 + vy * t]; this.lineTo(...s); this.bezierCurveTo(s[0] - ux * k, s[1] - uy * k, e[0] - vx * k, e[1] - vy * k, ...e); }
    col(c) { // màu -> [rgb, alpha]
      this.real.fillStyle = '#000'; this.real.fillStyle = c; const v = this.real.fillStyle; if (v[0] == '#') return [v, 1]; const q = v.match(/[\d.]+/g).map(Number); return ['#' + q.slice(0, 3).map(n => Math.round(n).toString(16).padStart(2, '0')).join(''), q[3] ?? 1]; }
    paintOf(s, kind) { if (typeof s == 'string') { const [c, a] = this.col(s); return `${kind}="${c}"` + (a < 1 ? ` ${kind}-opacity="${+a.toFixed(3)}"` : ''); }
      const id = 'g' + (++this.n), m = this.st.m, gt = `gradientUnits="userSpaceOnUse" gradientTransform="matrix(${[m.a, m.b, m.c, m.d, m.e, m.f].map(v => +v.toFixed(4)).join(' ')})"`, stops = s.stops.map(([o, c]) => { const [q, a] = this.col(c); return `<stop offset="${o}" stop-color="${q}"${a < 1 ? ` stop-opacity="${+a.toFixed(3)}"` : ''}/>`; }).join('');
      this.defs.push(s.r == null ? `<linearGradient id="${id}" x1="${s.v[0]}" y1="${s.v[1]}" x2="${s.v[2]}" y2="${s.v[3]}" ${gt}>${stops}</linearGradient>` : `<radialGradient id="${id}" cx="${s.v[0]}" cy="${s.v[1]}" r="${s.r}" ${gt}>${stops}</radialGradient>`); return `${kind}="url(#${id})"`; }
    createLinearGradient(...v) { return { v, stops: [], addColorStop(o, c) { this.stops.push([o, c]); } }; } createRadialGradient(a, b, r0, x, y, r) { return { v: [x, y], r, stops: [], addColorStop(o, c) { this.stops.push([o, c]); } }; }
    ext() { return (this.st.globalAlpha < 1 ? ` opacity="${+this.st.globalAlpha.toFixed(3)}"` : '') + (this.st.clip ? ` clip-path="url(#${this.st.clip})"` : ''); }
    fill() { if (this.p.length) this.out.push(`<path d="${this.p.join('')}" ${this.paintOf(this.st.fillStyle, 'fill')}${this.ext()}/>`); }
    stroke() { if (!this.p.length) return; const m = this.st.m, k = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)), s = this.st; this.out.push(`<path d="${this.p.join('')}" fill="none" ${this.paintOf(s.strokeStyle, 'stroke')} stroke-width="${+(s.lineWidth * k).toFixed(2)}"${s.lineCap != 'butt' ? ` stroke-linecap="${s.lineCap}"` : ''}${s.lineJoin != 'miter' ? ` stroke-linejoin="${s.lineJoin}"` : ''}${s.dash.length ? ` stroke-dasharray="${s.dash.map(d => +(d * k).toFixed(2)).join(' ')}"` : ''}${this.ext()}/>`); }
    keep(f) { const p = this.p, c = this.cur, s = this.start; this.beginPath(); f(); this.p = p; this.cur = c; this.start = s; }
    fillRect(x, y, w, h) { this.keep(() => { this.rect(x, y, w, h); this.fill(); }); } strokeRect(x, y, w, h) { this.keep(() => { this.rect(x, y, w, h); this.stroke(); }); }
    clip() { const id = 'c' + (++this.n); this.defs.push(`<clipPath id="${id}"${this.st.clip ? ` clip-path="url(#${this.st.clip})"` : ''}><path d="${this.p.join('')}"/></clipPath>`); this.st.clip = id; }
    measureText(t) { this.real.font = this.st.font; return this.real.measureText(t); }
    fillText(t, x, y, mw) { const s = this.st, m = s.m, q = s.font.match(/([\d.]+)px\s*(.*)/), size = +q[1]; this.real.font = s.font.replace(q[1] + 'px', '100px'); const w = this.real.measureText(t).width * size / 100, k = mw && w > mw ? mw / w : 1, a = { center: 'middle', right: 'end', end: 'end' }[s.textAlign] || 'start';
      // đặt cỡ chữ 100 rồi thu nhỏ để trình xem không làm tròn cỡ chữ quá nhỏ
      const mm = m.translate(x, y).scale(size / 100 * k, size / 100); this.out.push(`<text transform="matrix(${[mm.a, mm.b, mm.c, mm.d, mm.e, mm.f].map(v => +v.toFixed(4)).join(' ')})" font-size="100" font-family="Arial, sans-serif"${/bold|[789]00/.test(s.font) ? ' font-weight="bold"' : ''} text-anchor="${a}"${s.textBaseline == 'middle' ? ' dy="35"' : ''} ${this.paintOf(s.fillStyle, 'fill')}${this.ext()}>${String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`); }
    strokeText() { } drawImage() { this.skipped = true; }
    svg(w, h, title) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><title>${title}</title>${this.defs.length ? `<defs>${this.defs.join('')}</defs>` : ''}\n${this.out.join('\n')}\n</svg>\n`; }
  }
  // cảnh trống để các hàm vẽ không dính dữ liệu cảnh đang mở
  stop(); VIEW().shadow = 'off'; VIEW().actorScale = 1; S.objs = []; S.vehicles = []; S.popups = []; S.cuts = []; S.zooms = []; T = 0;
  S.env = undefined; envCfg();
  const up = -Math.PI / 2, veh = (type, color, o = {}, s = {}) => { const v = { type, color, beacon: 'off', fx: [], ...o }, q = { x: 0, y: 0, h: up, th: up + (s.bend || 0), wheel: 0, s: 0, sp: 0, sig: '', v, visible: true, ...s }; return g => { T = s.T ?? 0; drawVehicle(g, q, .1); T = 0; }; };
  const obj = (k, o = {}) => g => drawObj(g, { id: 'a', k, x: 0, y: 0, r: 0, as: 'diag', ...o });
  const area = (k, o = {}) => g => drawArea(g, { id: 'mau1', k, x: 0, y: 0, r: 0, ...AREA[k].d, ...o });
  const asph = f => g => { g.fillStyle = ASPHALT; f(g); };
  const D = TYPES, dim = t => ({ dai: D[t].l, rong: D[t].w });
  const X = [
    // nhóm, tên file, tên hiển thị, hàm vẽ, thông tin thêm
    ['1_xe', 'o_to', 'Ô tô con', veh('car', '#e8503a'), dim('car')],
    ['1_xe', 'xe_ban_tai', 'Xe bán tải', veh('pickup', '#2f6fb3'), dim('pickup')],
    ['1_xe', 'xe_tai', 'Xe tải', veh('truck', '#1f62c4'), dim('truck')],
    ['1_xe', 'xe_buyt', 'Xe buýt', veh('bus', '#e0a526'), dim('bus')],
    ['1_xe', 'container_dau_bang_40', 'Container đầu bằng, thùng 40 feet', veh('container', '#e8503a', { cab: 'eu', cont: '40' }), { dai_dau_keo: D.container.l, rong: D.container.w, dai_ro_mooc: CONT['40'].len }],
    ['1_xe', 'container_dau_bang_20', 'Container đầu bằng, thùng 20 feet', veh('container', '#e8503a', { cab: 'eu', cont: '20' }), { dai_dau_keo: D.container.l, rong: D.container.w, dai_ro_mooc: CONT['20'].len }],
    ['1_xe', 'container_dau_my_40', 'Container đầu Mỹ, thùng 40 feet', veh('container', '#c8202a', { cab: 'us', cont: '40', boxColor: '#e9ebee' }), { dai_dau_keo: D.container.l, rong: D.container.w, dai_ro_mooc: CONT['40'].len }],
    ['1_xe', 'xe_cong_an', 'Xe công an', veh('police', PRIOCOL.police), dim('police')],
    ['1_xe', 'xe_cuu_thuong', 'Xe cứu thương', veh('ambulance', PRIOCOL.ambulance), dim('ambulance')],
    ['1_xe', 'xe_cuu_hoa', 'Xe cứu hỏa', veh('fire', PRIOCOL.fire), dim('fire')],
    ['1_xe', 'xe_quan_su', 'Xe quân sự', veh('army', '#5b6b3f'), dim('army')],
    ['2_hai_banh_va_nguoi', 'xe_may', 'Xe máy + người lái', veh('moto', '#1f7a4d'), dim('moto')],
    ['2_hai_banh_va_nguoi', 'xe_may_nga', 'Xe máy ngã, người nằm trên đường', g => drawFallen(g, { x: 0, y: 0, h: up + .5, rx: 1.5, ry: -.9, rh: up + .9, fx0: 0, fy0: 0, v: { type: 'moto', color: '#1f7a4d' } }), dim('moto')],
    ['2_hai_banh_va_nguoi', 'xe_dap_mu_bao_hiem', 'Xe đạp, đội mũ bảo hiểm', veh('bike', '#2f6fb3', { style: 'helmet' }), dim('bike')],
    ['2_hai_banh_va_nguoi', 'xe_dap_non_la', 'Xe đạp, đội nón lá', veh('bike', '#2f6fb3', { style: 'nonla' }), dim('bike')],
    ['2_hai_banh_va_nguoi', 'xe_dap_tre_em', 'Xe đạp, trẻ em', veh('bike', '#e0a526', { style: 'child' }), dim('bike')],
    ['2_hai_banh_va_nguoi', 'nguoi_di_bo_nguoi_lon', 'Người đi bộ: người lớn', veh('ped', '#3d7e8c', { style: 'adult' }, { sp: 1, s: .3 }), dim('ped')],
    ['2_hai_banh_va_nguoi', 'nguoi_di_bo_non_la', 'Người đi bộ: đội nón lá', veh('ped', '#8c5a3d', { style: 'nonla' }, { sp: 1, s: .3 }), dim('ped')],
    ['2_hai_banh_va_nguoi', 'nguoi_di_bo_tre_em', 'Người đi bộ: trẻ em', veh('ped', '#d7574b', { style: 'child' }, { sp: 1, s: .3 }), dim('ped')],
    ['2_hai_banh_va_nguoi', 'nguoi_di_bo_mu_bao_hiem', 'Người đi bộ: đội mũ bảo hiểm', veh('ped', '#4f6fb3', { style: 'helmet' }, { sp: 1, s: .3 }), dim('ped')],
    ['3_trang_thai_xe', 'o_to_lai_trai', 'Ô tô đánh lái trái', veh('car', '#e8503a', {}, { wheel: -.6 })],
    ['3_trang_thai_xe', 'o_to_phanh', 'Ô tô đang phanh', veh('car', '#e8503a', {}, { brkLit: true })],
    ['3_trang_thai_xe', 'o_to_xi_nhan_trai', 'Ô tô xi nhan trái', veh('car', '#e8503a', {}, { sig: 'L' })],
    ['3_trang_thai_xe', 'o_to_den_khan_cap', 'Ô tô đèn khẩn cấp', veh('car', '#e8503a', {}, { sig: 'H' })],
    ['3_trang_thai_xe', 'o_to_mo_cua', 'Ô tô mở cửa trái', veh('car', '#e8503a', { id: 'm1', door: [{ t: .01, side: 'left', pos: 'front', open: .25, hold: 99, angle: 70, warn: false }] }, { T: 5 })],
    ['3_trang_thai_xe', 'xe_may_lai_phai', 'Xe máy đánh lái phải', veh('moto', '#1f7a4d', {}, { wheel: .5 })],
    ['3_trang_thai_xe', 'container_dau_my_re', 'Container đầu Mỹ đang rẽ phải', veh('container', '#c8202a', { cab: 'us', cont: '20', boxColor: '#e9ebee' }, { bend: -.6, wheel: .6 })],
    ['3_trang_thai_xe', 'xe_cong_an_bat_den', 'Xe công an bật đèn ưu tiên', veh('police', PRIOCOL.police, { beacon: 'on' })],
    ['3_trang_thai_xe', 'xe_cuu_thuong_bat_den', 'Xe cứu thương bật đèn ưu tiên', veh('ambulance', PRIOCOL.ambulance, { beacon: 'on' }, { T: .22 })],
    ['3_trang_thai_xe', 'xe_cuu_hoa_bat_den', 'Xe cứu hỏa bật đèn ưu tiên', veh('fire', PRIOCOL.fire, { beacon: 'on' })],
    ['4_canh_quan', 'cay', 'Cây', obj('tree')],
    ...[0, 1, 2, 3].map(i => ['4_canh_quan', 'nha_nho_' + (i + 1), 'Nhà nhỏ ' + (i + 1), obj('house', { id: 'dabc'[i] })]),
    ...[['mau1', 'Tòa nhà 1'], ['mau2', 'Tòa nhà 2'], ['mau3', 'Tòa nhà 3']].map(([id, n], i) => ['4_canh_quan', 'toa_nha_' + (i + 1), n, area('building', { id, sign: i == 1 ? 'PHỞ BÒ' : '' })]),
    ['4_canh_quan', 'toa_nha_mai_tron', 'Tòa nhà mái trơn', area('building', { id: 'mau4', style: 'plain' })],
    ['4_canh_quan', 'cot_den_duong', 'Cột đèn đường', g => drawLampPost(g, { x: 0, y: 0, r: 0 })],
    ['4_canh_quan', 'cot_den_hai_can', 'Cột đèn hai cần', g => drawLampPost(g, { x: 0, y: 0, r: 0, arms: 'two' })],
    ['4_canh_quan', 'tram_xe_buyt', 'Trạm xe buýt', area('busstop')],
    ['4_canh_quan', 'bai_giu_xe', 'Bãi giữ xe', area('parking')],
    ['4_canh_quan', 'loi_re_vao_bai', 'Lối rẽ vào bãi', area('driveway')],
    ['4_canh_quan', 'tieu_dao', 'Tiểu đảo tam giác', area('island')],
    ['4_canh_quan', 'vong_xuyen', 'Vòng xuyến', area('roundabout')],
    ['4_canh_quan', 'ho_lan', 'Hộ lan tôn sóng', area('rail', { len: 12 })],
    ['4_canh_quan', 'ruong_lua', 'Ruộng lúa', area('field')],
    ...['concrete', 'fence', 'grass', 'tree', 'hedge'].map((m, i) => ['4_canh_quan', 'dai_phan_cach_' + ['be_tong', 'rao_sat', 'tham_co', 'cay_xanh', 'cay_bui'][i], 'Dải phân cách: ' + ['bê tông', 'rào sắt', 'thảm cỏ', 'cây xanh', 'cây bụi'][i], g => drawMedian(g, { dir: 'v', c: 0, median: i > 1 ? 'large' : 'small', medW: i > 1 ? 3 : .6, medStyle: m }, -8, 8)]),
    ['5_den_va_gia_long_mon', 'den_3_mau_doc', 'Đèn 3 màu dọc + số giây', g => { const h = newHead('own'); Object.assign(h.main, { g: 15, y: 3, r: 20, off: 18 }); drawHead(g, { head: h, dx: 0, dy: -1 }, 5, 0, 0, 1, 1); }],
    ['5_den_va_gia_long_mon', 'den_3_mau_ngang', 'Đèn 3 màu ngang', g => { const h = newHead('own'); h.orient = 'h'; Object.assign(h.main, { off: 0, num: true }); drawHead(g, { head: h, dx: 0, dy: -1 }, 5, 0, 0, 1, 1); }],
    ['5_den_va_gia_long_mon', 'den_co_mui_ten', 'Đèn có mũi tên rẽ', g => { const h = newHead('own'); Object.assign(h.main, { off: 18 }); h.R = lamp('own', { g: 15, y: 3, r: 20, off: 0 }); drawHead(g, { head: h, dx: 0, dy: -1 }, 5, 0, 0, 1, 1); }],
    ['5_den_va_gia_long_mon', 'den_2_mau', 'Đèn 2 màu', g => { const h = newHead('own'); h.style = '2'; drawHead(g, { head: h, dx: 0, dy: -1 }, 5, 0, 0, 1, 1); }],
    ['5_den_va_gia_long_mon', 'den_vang_nhay', 'Đèn vàng nháy', g => { const h = newHead('flash'); h.style = '1'; drawHead(g, { head: h, dx: 0, dy: -1 }, 5, 0, 0, 1, 1); }],
    ['5_den_va_gia_long_mon', 'den_nguoi_di_bo', 'Đèn người đi bộ', g => { const h = newHead('own'); h.style = 'ped'; drawHead(g, { head: h, dx: 0, dy: -1 }, 5, 0, 0, 1, 1); }],
    ['5_den_va_gia_long_mon', 'gia_long_mon', 'Giá long môn + bảng', g => { const o = newGantry(0, 0); o.span = 14; o.panels = [newPanel(-4.4, {}), newPanel(-1.2, { icons: ['moto', 'bike'], arrow: 'SR' }), newPanel(3.4, { kind: 'text', w: 5.2, bg: 'yellow', text: 'GIỮ KHOẢNG CÁCH\nAN TOÀN' })]; drawGantry(g, o); }],
  ];
  const PPM = { '1_xe': 100, '2_hai_banh_va_nguoi': 400, '3_trang_thai_xe': 100, '4_canh_quan': 60, '5_den_va_gia_long_mon': 100 };
  // khung ôm sát hình (mét), đo bằng điểm ảnh
  const bbox = f => { const k = 20, N = 1400, c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); g.translate(N / 2, N / 2); g.scale(k, k); f(g); const d = g.getImageData(0, 0, N, N).data; let a = N, b = N, p = -1, q = -1; for (let y = 0; y < N; y++)for (let x = 0; x < N; x++)if (d[(y * N + x) * 4 + 3] > 2) { a = Math.min(a, x); p = Math.max(p, x); b = Math.min(b, y); q = Math.max(q, y); } return [(a - N / 2) / k, (b - N / 2) / k, (p + 1 - N / 2) / k, (q + 1 - N / 2) / k]; };
  const items = X.map(([grp, file, name, draw, info]) => { const m = /^1|^2/.test(grp) ? .05 : .15; let [a, b, c, d] = bbox(draw); if (grp == '1_xe') { const h = Math.max(-a, c); a = -h; c = h; } a -= m; b -= m; c += m; d += m; return { grp, file, name, draw, info: info || null, box: [a, b, c, d], ppm: PPM[grp] }; });
  const one = it => { const [a, b, c, d] = it.box, k = it.ppm, w = Math.ceil((c - a) * k), h = Math.ceil((d - b) * k), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); g.setTransform(k, 0, 0, k, -a * k, -b * k); it.draw(g); const s = new SvgCtx(new DOMMatrix([k, 0, 0, k, -a * k, -b * k])); it.draw(s); return { grp: it.grp, file: it.file, name: it.name, info: it.info, ppm: k, w, h, tam: [Math.round(-a * k), Math.round(-b * k)], png: cv.toDataURL(), svg: s.svg(w, h, it.name) }; };
  // bảng tổng hợp: xếp hàng các model cùng tỉ lệ, có tên bên dưới
  const sheet = (title, list, k, W, bg = '#d9dadd', gap = 46) => { const cells = list.map(it => { const [a, b, c, d] = it.box; return { it, w: (c - a) * k, h: (d - b) * k }; }), rows = []; let row = [], x = gap;
    const tc = document.createElement('canvas').getContext('2d'); tc.font = '600 24px Arial';
    for (const q of cells) { q.cw = Math.max(q.w, Math.min(230, tc.measureText(q.it.name).width)); if (x + q.cw + gap > W && row.length) { rows.push(row); row = []; x = gap; } row.push(q); x += q.cw + gap; } if (row.length) rows.push(row);
    const H = 110 + rows.reduce((s, r) => s + Math.max(...r.map(q => q.h)) + 120, 0), c = document.createElement('canvas'); c.width = W; c.height = Math.ceil(H); const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, W, H); g.fillStyle = '#15171a'; g.font = 'bold 40px Arial'; g.textBaseline = 'middle'; g.fillText(title, gap, 56);
    let y = 110; for (const r of rows) { const h = Math.max(...r.map(q => q.h)), tot = r.reduce((s, q) => s + q.cw, 0), sp = Math.min(160, (W - tot) / (r.length + 1)); let px = (W - tot - sp * (r.length - 1)) / 2; for (const q of r) { const [a, b] = q.it.box; g.save(); g.translate(px + (q.cw - q.w) / 2, y + (h - q.h) / 2); g.scale(k, k); g.translate(-a, -b); q.it.draw(g); g.restore(); g.fillStyle = '#15171a'; g.font = '600 24px Arial'; g.textAlign = 'center'; const ws = q.it.name.split(' '), ls = ['']; for (const w of ws) { const t = (ls.at(-1) + ' ' + w).trim(); if (g.measureText(t).width > q.cw + 30 && ls.at(-1)) ls.push(w); else ls[ls.length - 1] = t; } ls.slice(0, 3).forEach((t, i) => g.fillText(t, px + q.cw / 2, y + h + 24 + i * 28)); g.textAlign = 'left'; px += q.cw + sp; } y += h + 120; }
    return c.toDataURL(); };
  const of = p => items.filter(i => i.grp.startsWith(p));
  const marks = () => { const W = 2000, c = document.createElement('canvas'); c.width = W; c.height = 900; const g = c.getContext('2d'); g.fillStyle = ASPHALT; g.fillRect(0, 0, W, 900); const k = 34, put = (f, x, y) => { g.save(); g.translate(x, y); g.scale(k, k); f(g); g.restore(); }; ARROWK.forEach((a, i) => put(obj(a), 130 + i * 245, 130)); put(area('yellowbox'), 190, 560); put(area('chevron'), 520, 560); put(area('crosswalk'), 760, 560); put(area('yellowarc'), 1090, 420); put(area('roadtext'), 1300, 420); put(area('busstop', { shelter: false }), 1750, 560); return c.toDataURL(); };
  const signs = () => { const all = SIGNS.flatMap(d => (d.vars.length ? d.vars : ['']).map(v => [d, v])), n = 20, s = 120, W = n * s, H = Math.ceil(all.length / n) * s, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.fillStyle = '#eceded'; g.fillRect(0, 0, W, H); all.forEach(([d, v], i) => { g.save(); g.translate((i % n + .5) * s, (Math.floor(i / n) + .5) * s); paintSign(g, d, v, ''); g.restore(); }); return c.toDataURL(); };
  const popups = () => { const ks = Object.keys(PTHEME), cols = 3, cw = 760, ch = 430, rows = Math.ceil(ks.length / cols), c = document.createElement('canvas'); c.width = cols * cw; c.height = rows * ch; const g = c.getContext('2d'); g.fillStyle = ASPHALT; g.fillRect(0, 0, c.width, c.height); ks.forEach((t, i) => { const x = (i % cols) * cw, y = Math.floor(i / cols) * ch, p = newPopup({ theme: t, pos: 'top', autoLaw: false, bar: true, title: 'Tiêu đề thẻ', body: '• Ý thứ nhất của nội dung.\n• Ý thứ hai của nội dung.', kicker: 'NHÃN NHỎ', footer: 'Dòng kêu gọi ở chân thẻ' }); g.fillStyle = '#fff'; g.font = '600 24px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(PTHEME[t].n, x + 30, y + 28); g.save(); g.beginPath(); g.rect(x, y, cw, ch); g.clip(); g.translate(x + 15, y - 130); popCard(g, p, 730, 1400, .7, 2, 4, false); g.restore(); }); return c.toDataURL(); };
  return { items, one, sheet, of, marks, signs, popups };
}

(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1400, height: 900 } }), errs = [];
  p.on('dialog', d => d.accept()); p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file:///' + html.replace(/\\/g, '/')); await p.waitForTimeout(1200);
  await p.evaluate(`window.__X=(${inPage.toString()})()`);
  if (onlyEnv) { save('canh_quan.png', png(await p.evaluate(() => __X.sheet('Cảnh quan', __X.of('4'), 30, 2200)))); }
  else {
    const n = await p.evaluate(() => __X.items.length), spec = [];
    for (let i = 0; i < n; i++) { const r = await p.evaluate(i => __X.one(__X.items[i]), i), base = `${r.grp}/${r.file}`; save(`png/${base}.png`, png(r.png)); save(`svg/${base}.svg`, r.svg); spec.push({ file: base, ten: r.name, anh_px: [r.w, r.h], px_moi_met: r.ppm, tam_xoay_px: r.tam, kich_thuoc_that_m: r.info || undefined }); }
    save('kich_thuoc.json', JSON.stringify({ huong: 'Nhìn từ trên xuống, đầu xe hướng lên', model: spec }, null, 1));
    const S_ = { '01_tat_ca_xe': () => __X.sheet('Xe (cùng tỉ lệ, đầu xe hướng lên)', __X.of('1'), 50, 2400), '02_hai_banh_va_nguoi': () => __X.sheet('Xe hai bánh và người (phóng to)', __X.of('2'), 190, 2400), '03_trang_thai_xe': () => __X.sheet('Trạng thái của xe', __X.of('3'), 60, 2400), '04_canh_quan': () => __X.sheet('Cảnh quan', __X.of('4'), 30, 2200), '05_den_va_gia_long_mon': () => __X.sheet('Đèn tín hiệu và giá long môn', __X.of('5'), 70, 2200, '#8d9198'), '06_vach_ke_duong_chi_tham_khao': () => __X.marks(), '07_bien_bao_chi_tham_khao': () => __X.signs(), '08_the_noi_dung': () => __X.popups() };
    for (const [k, f] of Object.entries(S_)) save(`bang_tong_hop/${k}.png`, png(await p.evaluate(f)));
    // hai khung hình thật để thấy model nằm trong bối cảnh
    for (const [f, t, out] of [['video13_nhap_cao_toc_2', 3.55, '09_boi_canh_cao_toc'], ['video15_don_nguoi_tram_xe_buyt_2', 6, '10_boi_canh_tram_xe_buyt'], ['video16_vong_xuyen_2', 6, '11_boi_canh_vong_xuyen']]) {
      const q = await b.newPage({ viewport: { width: 1400, height: 900 } }); q.on('dialog', d => d.accept()); q.on('pageerror', e => errs.push(e.message));
      await q.goto('file:///' + html.replace(/\\/g, '/')); await q.waitForTimeout(800); const nt = await q.locator('#tabs button').count();
      for (let i = 0; i < nt && !(await q.$('#fin')); i++) { await q.locator('#tabs button').nth(i).click(); await q.waitForTimeout(80); }
      await q.setInputFiles('#fin', path.join(root, 'data/video_mau', f + '.json')); await q.waitForTimeout(1000);
      save(`bang_tong_hop/${out}.png`, png(await q.evaluate(t => { seek(t); frameLock = frameDim(); renderVideo(false); return out.toDataURL(); }, t))); await q.close();
    }
    console.log('model', n);
  }
  console.log('loi JS', errs.length, errs.slice(0, 5)); await b.close(); process.exit(errs.length ? 1 : 0);
})().catch(e => { console.error('FAIL', e); process.exit(1); });
