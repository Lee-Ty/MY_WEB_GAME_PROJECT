"""Đổi chữ trên hình bài 32–46 theo cách "luật lên hình" (references/kenh.md mục 4), 18/12/2026.
Đọc videoNN_*.json bản gốc, ghi videoNN_*_2.json: dải LUẬT dưới khung (app lần 106, người dùng chọn mẫu "dưới cùng"), tiêu đề giữ như cũ, nhãn popup SAI LUẬT / ĐÚNG LUẬT,
gạch đầu dòng đầu của popup cuối mở bằng "Theo luật, ...". Giữ nguyên xe, giờ, màu tựa đề.
Chạy từ data/video_mau: python cong_cu_top6/luat_hoa.py"""
import json, glob, re, sys
sys.stdout.reconfigure(encoding='utf8')

MOI = {  # bài: (chữ dải LUẬT dưới khung, gạch đầu dòng đầu của LUẬT NÓI GÌ; None = tự thêm "Theo luật, ")
    32: ('KHÔNG VƯỢT TRÊN CẦU HẸP, NƠI VẠCH LIỀN', None),
    33: ('LÀN KHẨN CẤP CHỈ CHO XE GẶP SỰ CỐ', None),
    34: ('2 GẠCH CẤM DỪNG VÀ ĐỖ · 1 GẠCH CẤM ĐỖ', None),
    35: ('KHÔNG DỪNG, ĐỖ Ở ĐIỂM DỪNG XE BUÝT', None),
    36: ('NHẬP LÀN Ở VẠCH ĐỨT, NHƯỜNG XE ĐANG CHẠY', None),
    37: ('BIỂN CẤM RẼ TRÁI KHÔNG CẤM QUAY ĐẦU', None),
    38: ('60–80 KM/H: CÁCH XE TRƯỚC ÍT NHẤT 55 M', 'Theo luật, chạy 60 – 80 km/h phải cách xe trước tối thiểu 55 m.'),
    39: ('KHÔNG ĐI VÀO LÀN DÀNH RIÊNG XE BUÝT', None),
    40: ('VƯỢT BÊN TRÁI, KHÔNG VƯỢT BÊN PHẢI', None),
    41: ('80–100 KM/H: CÁCH XE TRƯỚC ÍT NHẤT 70 M', 'Theo luật, chạy trên 80 – 100 km/h phải cách xe trước tối thiểu 70 m.'),
    42: ('KHÔNG CHẠY DƯỚI TỐC ĐỘ TỐI THIỂU', None),
    43: ('KHÔNG VƯỢT Ở ĐƯỜNG CONG, NƠI VẠCH LIỀN', None),
    44: ('KHÔNG ĐỖ CHẮN CỬA NHÀ, NƠI VẠCH VÀNG', None),
    45: ('XE HỎNG: BẬT KHẨN CẤP, ĐẶT BIỂN CẢNH BÁO', 'Theo luật, xe hỏng phải bật đèn khẩn cấp, đưa xe sát lề phải nhất có thể.'),
    46: ('XE XIN VƯỢT: ĐI SÁT PHẢI, KHÔNG TĂNG TỐC', 'Theo luật, có xe xin vượt thì đi về bên phải phần đường xe chạy.'),
}

for n, (dai, dong1) in MOI.items():
    assert len(dai) <= 42, (n, len(dai))
    f = [x for x in glob.glob(f'video{n}_*.json') if not re.search(r'_\d+\.json$', x)][0]
    S = json.load(open(f, encoding='utf8'))
    S['luatDai'] = {'on': False, 'chu': dai, 'y': 79, 'size': 1}   # tiêu đề giữ như bản gốc
    for p in S['popups']:
        k = p['kicker']
        if re.match(r'✗ TRƯỜNG HỢP \d SAI$', k): p['kicker'] = k.replace(' SAI', ' · SAI LUẬT')
        elif re.match(r'✓ TRƯỜNG HỢP \d ĐÚNG$', k): p['kicker'] = k.replace(' ĐÚNG', ' · ĐÚNG LUẬT')
    p = [p for p in S['popups'] if p['theme'] == 'dark'][-1]
    dong = p['body'].split('\n')
    goc = dong[0][2:]
    dong[0] = '• ' + (dong1 or 'Theo luật, ' + goc[0].lower() + goc[1:])
    p['body'] = '\n'.join(dong)
    ra = f.replace('.json', '_2.json')
    json.dump(S, open(ra, 'w', encoding='utf8'), ensure_ascii=False)
    print(ra, '|', S['title'], '|', dai)
