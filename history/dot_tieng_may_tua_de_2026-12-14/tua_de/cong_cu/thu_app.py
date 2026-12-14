import os
from playwright.sync_api import sync_playwright
R=os.environ['SABAN_ROOT']
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge',args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':1400,'height':900});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.on('dialog',lambda d:d.accept())
    g.goto('file:///'+os.environ['APP']);g.wait_for_timeout(2500);nap=lambda f:g.evaluate("t=>{S=JSON.parse(t);migrate();stop();changed()}",open(f,encoding='utf8').read())
    tt=lambda n:print(n,g.evaluate("({T:+T.toFixed(2),td:+tdT.toFixed(2),xong:tdXong,hien:tdHien(),playing,live:live.size})"))
    nap('canh.json');g.wait_for_timeout(300);tt('mở file');g.screenshot(path='s0.png')
    g.click('#bPlay');g.wait_for_timeout(450);tt('bấm Chạy');g.screenshot(path='s1.png');g.click('#bPlay');g.wait_for_timeout(200);tt('dừng giữa tựa đề');g.click('#bPlay');g.wait_for_timeout(1500);tt('chạy tiếp');g.screenshot(path='s2.png')
    g.evaluate("()=>{stop();scrubTo(30)}");g.wait_for_timeout(200);g.evaluate("playing=true");g.wait_for_timeout(400);tt('tua 30');g.evaluate("()=>{stop();scrubTo(0)}");g.wait_for_timeout(300);tt('kéo về 0');g.evaluate("playing=true");g.wait_for_timeout(400);tt('chạy lại từ 0')
    g.evaluate("()=>{stop();frameView=false;VIEW().frame916=false;reset();playing=true}");g.wait_for_timeout(500);tt('xem cả map');g.screenshot(path='s3.png')
    g.evaluate("()=>{stop();reset();tab='file';openSec.add('tuade');ui()}");g.wait_for_timeout(200);g.locator('summary',has_text='Tựa đề mở đầu').scroll_into_view_if_needed();g.screenshot(path='s4.png')
    g.locator('#panel button',has_text='Xem thử').first.click();g.wait_for_timeout(400);tt('nút xem thử')
    nap(R+'/data/video_mau/video18_lo_loi_ra_cao_toc_3.json');g.click('#bPlay');g.wait_for_timeout(500);tt('cảnh cũ 18');print(g.evaluate("S.tuaDe"),er);b.close()
