"""Đóng gói 20 cảnh: cảnh phố tự sinh nhà cây (cityFill), gán màu tựa đề xoay vòng, chép vào data/video_mau/."""
import json, subprocess, sys, os, shutil, math
from gen_common import ROOT, MAU_TUA
TEN = {27: 'o_vang_den_do', 28: 'cam_quay_dau', 29: 'cam_o_to_tha_nguoi', 30: 'vong_xuyen_quay_ve_hem', 31: 'khu_dong_dan_40',
       32: 'vuot_tren_cau', 33: 'ket_loi_ra_cao_toc', 34: 'bien_1_gach_2_gach', 35: 'ghe_tram_xe_buyt', 36: 'nhap_cao_toc_xe_tai',
       37: 'sot_bien_cam_re_trai', 38: 'rinh_vuot_xe_tai', 39: 'lan_brt_quay_dau', 40: 'xe_tai_bo_lan_trai', 41: 'bi_tat_dau_cao_toc',
       42: 'buon_ngu_cao_toc', 43: 'vuot_tren_deo', 44: 'do_xe_pho_nha_ong', 45: 'no_lop_cao_toc', 46: 'xe_sau_xin_vuot'}
def dung_moc(S):
    """Xe (trừ người đi bộ) xuất phát trễ 0,05–1,5 giây sau một mốc chuyển cảnh thì cho xuất phát đúng mốc, lùi điểm đầu
    lại đúng quãng đã chạy trong lúc trễ: chuyển động giữ nguyên, nhưng xe hiện ra cùng lúc xe chính, không bật ra giữa khung."""
    cuts = sorted(c['t'] for c in S['cuts'])
    for v in S['vehicles']:
        if v['type'] == 'ped' or v['pts'][0]['v'] <= 0: continue
        c = next((c for c in cuts if .05 < v['start'] - c < 1.5), None)
        if c is None: continue
        p0, p1 = v['pts'][0], v['pts'][1]; L = math.hypot(p1['x'] - p0['x'], p1['y'] - p0['y']); d = p0['v'] / 3.6 * (v['start'] - c)
        p0['x'] = round(p0['x'] - (p1['x'] - p0['x']) / L * d, 3); p0['y'] = round(p0['y'] - (p1['y'] - p0['y']) / L * d, 3); v['start'] = round(c, 2)


PHO = {27, 28, 29, 30, 31, 34, 35, 37, 39, 44}
truoc = [json.load(open(f'{ROOT}/data/video_mau/{f}', encoding='utf8')).get('tuaDe', {}).get('mau')
         for f in ('video24_buon_ngu_tren_cao_toc.json', 'video25_lan_sap_ket_thuc.json', 'video26_den_xanh_phia_truoc_un.json')]
mau, gan = [], [m for m in truoc if m]
for n in sorted(TEN):
    m = next(c for c in MAU_TUA[n % 8:] + MAU_TUA[:n % 8] if c not in gan[-3:])
    gan.append(m); mau.append(m)
CHI = {int(x) for x in sys.argv[1:]}
for (n, ten), m in zip(sorted(TEN.items()), mau):
    if CHI and n not in CHI: continue
    src = f'v{n}.json'
    if n in PHO:
        subprocess.run([sys.executable, 'chup_luoi.py', src, f'_tam{n}.png', '1', '1', f'v{n}f.json'], check=True, capture_output=True)
        src = f'v{n}f.json'
        if n == 44:
            subprocess.run([sys.executable, 'don_cay.py', src, '7', '11', '-30', '-2'], check=True, capture_output=True)
    S = json.load(open(src, encoding='utf8'))
    cu = f'{ROOT}/data/video_mau/video{n}_{ten}.json'
    dung_moc(S)
    S['tuaDe']['mau'] = json.load(open(cu, encoding='utf8'))['tuaDe']['mau'] if os.path.exists(cu) else m
    out = f'{ROOT}/data/video_mau/video{n}_{ten}.json'
    json.dump(S, open(out, 'w', encoding='utf8'), ensure_ascii=False)
    print(n, ten, m, S['rec']['to'], 'giây')
