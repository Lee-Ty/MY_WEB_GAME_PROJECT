"""Xuất thử MP4 bằng chính nút trong app. python xuat_thu.py canh.json ra.mp4 [từ giây] [tới giây]   (mặc định cả video, mất 1–2 phút)"""
import sys, os, time
from playwright.sync_api import sync_playwright
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
canh, ra = sys.argv[1:3]; kh = [float(x) for x in sys.argv[3:5]]
with sync_playwright() as p:
    b = p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); g = b.new_page(viewport={'width': 1300, 'height': 850}, accept_downloads=True); er = []
    g.on('pageerror', lambda e: er.append(str(e))); g.on('dialog', lambda d: d.accept())
    g.add_init_script('delete window.showSaveFilePicker')   # hộp chọn thư mục của app (thumuc.js) không mở được khi chạy ẩn: về cách tải file thường
    g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(800); g.evaluate("setKieuXe('thayhieu')")
    g.evaluate("([t,k])=>{S=JSON.parse(t);migrate();if(k.length==2){S.rec.from=k[0];S.rec.to=k[1]}reset();tab='file';ui()}", [open(canh, encoding='utf8').read(), kh]); g.wait_for_timeout(900)
    with g.expect_download(timeout=int(os.environ.get('CHO', 580)) * 1000) as d: g.locator('#panel button').filter(has_text='Xuất MP4').click()
    d.value.save_as(ra); print(g.evaluate('$("#msg").textContent'), '| lỗi JS:', er, '|', os.path.getsize(ra) // 1048576, 'MB'); b.close()
