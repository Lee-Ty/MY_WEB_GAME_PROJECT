"""giao.py: chép cảnh, bộ sinh, caption, dựng app, lưu lịch sử, cập nhật sổ. Dùng: from giao import *"""
import os, re, shutil, subprocess, tempfile, glob, json
R = os.environ['SABAN_ROOT']; VM = R + '/data/video_mau'; NOP = '#LaiCung #LaiXeAnToan #HocLuatLaiXe #LuatGiaoThong #'; TH = '#ThayHieuDayLaiXe #HocLaiXe #LaiXeAnToan #LuatGiaoThong #'
rd = lambda f: open(f, encoding='utf8').read()
def wr(f, s): open(f, 'w', encoding='utf8', newline='\n').write(s)
D = lambda *a: '  \n'.join(a)


def chinh(n, chu_de, nhom, fb1, canh, th1, th2, th3, tua, luat, meo, hoi, tt, tt2, luat_ngan, yt, ghim, tag):
    return f"""## Video {n}: {chu_de} (nhóm {nhom})

### Facebook

{D('LUẬT: ' + fb1, '🚦 ' + canh, 'Trường hợp 1 ' + th1, 'Trường hợp 2 ' + th2, 'Trường hợp 3 ' + th3, '👀 Tua lại ' + tua)}

{D('✅ Theo luật, ' + luat, '💡 ' + meo, hoi + ' 👇')}

{NOP}{tag}

### TikTok

{D('LUẬT ' + tt + ' 🚦', tt2 + ' 👀', 'Theo luật, ' + luat_ngan, 'Bạn chọn trường hợp mấy? 👇', NOP + tag)}

### YouTube

{D('Tiêu đề: Luật ' + yt + ' #Shorts', 'Mô tả: Theo luật, ' + luat, NOP + tag)}

### Bình luận ghim

{ghim}
"""


def thay(n, chu_de, nhom, cd, hoi, tra, loi, dan, do, tt_tra, tt_dan, tt_do, yt, ghim, tag):
    return f"""## Bài riêng {n}: {chu_de} (nhóm {nhom})

### Facebook

{D('📘 Học luật lái xe: ' + cd, '"Thầy ơi, ' + hoi + '"')}

{D('👨‍🏫 Thầy trả lời: ' + tra, '⚠️ Lỗi hay gặp: ' + loi)}

{D('✍️ THẦY DẶN:', *[f'{i + 1}. {x}' for i, x in enumerate(dan)])}

{do} 👇

{D('🚗 Thầy Hiếu Đào Tạo Lái Xe · hạng A1 – A – B – C · bổ túc tay lái', '📞 0945 614 614', TH + tag)}

### TikTok

{D('📘 Học luật lái xe: ' + cd, '"Thầy ơi, ' + hoi + '"', 'Thầy trả lời: ' + tt_tra, '✍️ Thầy dặn: ' + tt_dan, tt_do + ' 👇', TH + tag)}

### YouTube

{D('Tiêu đề: Học luật lái xe: ' + yt + ' #Shorts', 'Mô tả: "Thầy ơi, ' + hoi + '" Thầy trả lời: ' + tra, 'Thầy dặn: ' + tt_dan, TH + tag)}

### Bình luận ghim

{ghim}
"""


def cap(f, khoa, s):
    """Thêm hoặc thay mục caption có tiêu đề bắt đầu bằng khoa."""
    p = f'{VM}/{f}'; t = rd(p).rstrip(); M = re.split(r'\n+---\n+(?=## )', t); M = [m for m in M if not m.lstrip().startswith(khoa + ':')]
    wr(p, '\n\n---\n\n'.join(M + [s.rstrip()]) + '\n')


def canh(nguon, dich, sinh, xoa=()):
    """dich: 'videoN_x.json' hoặc 'thayhieuN_x.json'; sinh: 'vN.py' / 'thN.py'."""
    th = dich.startswith('thayhieu'); d = VM + ('/thay_hieu/' if th else '/')
    shutil.copy(nguon, d + dich); shutil.copy(sinh, d + 'cong_cu/' + sinh if th else VM + '/cong_cu_top6/' + sinh); print('chép', dich, os.path.getsize(d + dich) // 1024, 'KB')


def dung_app():
    B = tempfile.mkdtemp()
    for f in [R + '/src/base/app_v5.html', R + '/src/build/patch.py', *glob.glob(R + '/src/modules/*.js'), VM + '/CAPTION_TONG_HOP.md', VM + '/CAPTION_THAY_HIEU.md']: shutil.copy(f, B)
    print(subprocess.run('python3 patch.py && node --check combined.js', shell=True, cwd=B, capture_output=True, text=True, check=True).stdout.strip()); return B + '/app.html'


def ra_app():
    """Lưu bản cũ vào history (số trống kế tiếp), chép bản mới vào app/ và deliverables/. Trả về số bản cũ."""
    a = dung_app(); n = max(int(re.search(r'app_v(\d+)', f)[1]) for f in glob.glob(R + '/history/app_v*.html')) + 1; h = f'{R}/history/app_v{n}.html'
    assert not os.path.exists(h); shutil.copy(R + '/app/sa-ban-giao-thong.html', h)
    for d in ('app', 'deliverables'): shutil.copy(a, f'{R}/{d}/sa-ban-giao-thong.html')
    for f in ('CLAUDE.md', 'AGENTS.md'):
        p = f'{R}/{f}'; s = rd(p); s2 = re.sub(r'bản kế tiếp là v\d+', f'bản kế tiếp là v{n + 1}', s)
        if s2 != s: wr(p, s2)
    print('history v', n); return n


def so(lan, n, ngay, tieu, gach, log=()):
    p = R + '/00_AI_MEMORY/CURRENT_STATUS.md'; s = rd(p); s = s.replace('\n## Mới nhất (', '\n## Trước đó (', 1); s = re.sub(r' \*\*Bản kế tiếp lưu thành `history/app_v%d\.html`\.\*\*' % n, '', s)
    m = f"\n## Mới nhất ({ngay}, lần {lan}): {tieu}\n" + '\n'.join('- ' + g for g in gach) + f"\n- Bản trước: `history/app_v{n}.html`. **Bản kế tiếp lưu thành `history/app_v{n + 1}.html`.**\n"
    i = s.index('\n## Trước đó ('); wr(p, s[:i] + m + s[i:])
    p = R + '/00_AI_MEMORY/DEVELOPMENT_LOG.md'; s = rd(p); i = re.search(r'\n## \d\d/\d\d/\d{4}', s).start()
    wr(p, s[:i] + f"\n## {ngay} (lần {lan}): {tieu} (bản trước lưu `history/app_v{n}.html`)\n" + '\n'.join('- ' + g for g in (log or gach[:1])) + '\n' + s[i:])


def da_dung(kb, bai, ten, dong_bang):
    """Bảng và câu 'Đã dựng' trong kịch bản. kb: đường dẫn trong data/video_mau; dong_bang: số bài trong bảng."""
    p = f'{VM}/{kb}'; s = rd(p); s = re.sub(r'(\*\*bài \d+\*\* \(`[^`]+`\))\. (Các bài còn lại)', rf'\1, **bài {bai}** (`{ten}`). \2', s, count=1)
    L = s.split('\n')
    for i, l in enumerate(L):
        if l.startswith(f'| {dong_bang} |'): c = l.split('|'); c[-2] = ' **Đã dựng** '; L[i] = '|'.join(c); break
    wr(p, '\n'.join(L))
