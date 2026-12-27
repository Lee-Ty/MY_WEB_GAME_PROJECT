"""Soát caption trước khi đăng. python soat_caption.py data/video_mau/CAPTION_VIDEO47.md
Mỗi mục "### Facebook", "### TikTok", "### YouTube": dòng đầu mở bằng LUẬT, đủ 4 hashtag cố định,
tối đa 5 tag, (file có THAY_HIEU trong tên: soát theo khuôn kênh Thầy Hiếu) không tag địa danh hay du lịch, không ghi mức phạt. Quy tắc: references/kenh.md mục 6.
Thoát mã 1 nếu có mục LỖI."""
import sys, re, unicodedata
sys.stdout.reconfigure(encoding='utf8')
TH = 'THAY_HIEU' in sys.argv[1].upper()   # kênh Thầy Hiếu: khuôn "Thầy ơi ... / Thầy trả lời / Thầy dặn" (kenh.md mục 6b)
CO_DINH = ['#ThayHieuDayLaiXe', '#HocLaiXe', '#LaiXeAnToan', '#LuatGiaoThong'] if TH else ['#LaiCung', '#LaiXeAnToan', '#HocLuatLaiXe', '#LuatGiaoThong']
CHU_DE = {'#BienBao', '#VachKeDuong', '#NhuongDuong', '#DungDoXe', '#KhoangCachAnToan', '#MeoThiBangLai', '#XeMayAnToan'}
CAM_DUNG = {'caotoc', 'nhaplan', 'vongxuyen', 'hem', 'hemnho', 'quoclo', 'deo', 'deonui', 'cau', 'pho', 'phoco', 'ngatu',
            'duongpho', 'trip', 'tour'}   # trùng nguyên tag
CAM_DAU = ['caotoc', 'vongxuyen', 'hemnho', 'quoclo', 'dulich', 'phuot', 'review', 'khampha', 'hanhtrinh', 'travel',
           'roadtrip', 'saigon', 'hanoi', 'dalat', 'checkin', 'cungduong', 'deodoc']   # tag bắt đầu bằng


def khong_dau(x):
    return ''.join(c for c in unicodedata.normalize('NFD', x) if unicodedata.category(c) != 'Mn').replace('đ', 'd').replace('Đ', 'D').lower()


txt = open(sys.argv[1], encoding='utf8').read()
loi, nhac, dem = [], [], 0
bai = re.split(r'^## ', txt, flags=re.M)
for b in bai[1:]:
    ten = b.split('\n', 1)[0].strip()
    for m in re.finditer(r'^### (Facebook|TikTok|YouTube[^\n]*)\n(.*?)(?=^### |^---|\Z)', b, flags=re.M | re.S):
        nen, than = m[1].split()[0], m[2].strip()
        dem += 1
        noi = f'{ten} / {nen}'
        dinh = [x for x, y in zip(m[2].split('\n'), m[2].split('\n')[1:]) if x.strip() and y.strip() and not x.rstrip('\r').endswith('  ')]
        if dinh: loi.append(f'{noi}: {len(dinh)} dòng thiếu hai dấu cách ở cuối, mở xem sẽ bị dính thành một đoạn')
        dau = next((l for l in than.splitlines() if l.strip() and not l.startswith(('-', '`'))), '')
        dau = re.sub(r'^(Tiêu đề|Mô tả)\s*:\s*', '', dau.strip(' *'))
        if TH:
            if not dau.lstrip('📘 ').startswith('Học luật lái xe: '): loi.append(f'{noi}: dòng đầu phải mở bằng "Học luật lái xe: ...": {dau[:60]}')
            for tu in ('Thầy ơi', 'Thầy trả lời', 'thầy dặn'):
                if tu.lower() not in than.lower(): loi.append(f'{noi}: thiếu "{tu}"')
            if re.search(r'trường hợp \d|lái cứng|#LaiCung|^LUẬT', than, re.I | re.M): loi.append(f'{noi}: lẫn khuôn hoặc tên của kênh Chính')
        elif not khong_dau(dau).startswith('luat'): loi.append(f'{noi}: dòng đầu không mở bằng "LUẬT": {dau[:60]}')
        if nen == 'YouTube' and len(dau) > 70: nhac.append(f'{noi}: tiêu đề {len(dau)} ký tự, nên ≤ 60 (chưa kể #Shorts)')
        tags = re.findall(r'#\w+', than)
        tags = [t for t in tags if t.lower() != '#shorts']
        if nen != 'YouTube' or tags:
            thieu = [t for t in CO_DINH if t not in tags]
            if thieu: loi.append(f'{noi}: thiếu hashtag cố định {thieu}')
            if tags[:4] != CO_DINH and not thieu: nhac.append(f'{noi}: 4 hashtag cố định nên đứng đầu, đúng thứ tự')
            if len(tags) > 5: loi.append(f'{noi}: {len(tags)} hashtag, tối đa 5')
            for t in tags:
                k = khong_dau(t[1:])
                if t in CO_DINH or t in CHU_DE: continue
                if k in CAM_DUNG or any(k.startswith(c) for c in CAM_DAU): loi.append(f'{noi}: hashtag địa danh, đường xá hoặc du lịch {t}')
                else: nhac.append(f'{noi}: hashtag {t} ngoài danh sách chủ đề luật, cân nhắc thay bằng một trong {sorted(CHU_DE)}')
        if not re.search(r'theo luật', than, re.I) and not (TH and nen == 'TikTok'): nhac.append(f'{noi}: chưa có câu "Theo luật, ..."')
        if re.search(r'(phạt|tước)\D{0,25}\d|\d[\d.]*\s*(đồng|triệu)|trừ \d+ điểm', than, re.I): loi.append(f'{noi}: có vẻ ghi mức phạt')
if not dem: loi.append('không tìm thấy mục "### Facebook", "### TikTok", "### YouTube" nào dưới tiêu đề "## ..."')
print(f'đã soát {dem} caption')
for x in nhac: print('NHẮC:', x)
for x in loi: print('LỖI:', x)
print('ĐẠT' if not loi else 'CHƯA ĐẠT'); sys.exit(bool(loi))
