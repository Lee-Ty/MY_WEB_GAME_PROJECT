import os,json
from playwright.sync_api import sync_playwright
R=os.environ['SABAN_ROOT']
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge',args=['--autoplay-policy=no-user-gesture-required']);g=b.new_page(viewport={'width':1400,'height':900});er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('dialog',lambda d:d.accept())
    g.goto('file:///'+os.environ['APP']);g.wait_for_timeout(2500)
    print('tạo sẵn vòng',g.evaluate("MAYBO.length"))
    nap=lambda f:g.evaluate("t=>{S=JSON.parse(t);migrate();reset();ui()}",open(f,encoding='utf8').read())
    nap('canh.json')
    g.evaluate("()=>{audioInit();window.AN=AC.createAnalyser();AN.fftSize=32768;master.connect(AN);window.do_=()=>{const d=new Float32Array(32768);AN.getFloatTimeDomainData(d);let s=0,m=0;for(const x of d){s+=x*x;m=Math.max(m,Math.abs(x))}return{T:+T.toFixed(2),rms:+Math.sqrt(s/d.length).toFixed(4),dinh:+m.toFixed(3),live:live.size,may:!!mayRT.h,tua:mayRT.s&&Math.round(mayRT.s.tua),so:mayRT.s&&mayRT.s.so+1}}}")
    def chay(t,cho,ten):
        g.evaluate("t=>{seek(t);playing=true}",t);g.wait_for_timeout(cho);print(ten,g.evaluate("do_()"))
    chay(12.6,2300,'chạy đều');g.evaluate("stop()");g.wait_for_timeout(900);print('bấm dừng',g.evaluate("do_()"))
    g.evaluate("playing=true");g.wait_for_timeout(900);print('chạy tiếp',g.evaluate("do_()"))
    chay(20.5,1500,'sau đâm (máy tắt)');chay(62,2000,'tăng tốc');chay(74,1800,'bảng luật (tắt)')
    g.evaluate("()=>{scrubTo(30);playing=true}");g.wait_for_timeout(1200);print('kéo thanh giờ về 30',g.evaluate("do_()"));g.evaluate("stop()")
    g.evaluate("()=>{tab='sound';ui()}");g.wait_for_timeout(300)
    if g.get_by_text('Nghe thử V6 êm').count()==0: print('tab?',g.evaluate("Object.keys(TABS)"));g.locator('#tabs button').nth(5).click()
    g.get_by_text('Nghe thử V6 êm').click();g.wait_for_timeout(2500);print('nghe thử',g.evaluate("do_()"));g.evaluate("stopAudio()")
    h=g.locator('h4',has_text='Tiếng máy xe chính');h.scroll_into_view_if_needed();g.screenshot(path='bang.png')
    for f in ('video1_bien_phu_xe_may_re_phai_den_do_2','video17_xe_may_dung_yen_den_xanh_2','video18_lo_loi_ra_cao_toc_3','video14_pho_hep_nhuong_duong_2','video8_xe_cap_cuu_den_do_2'):
        nap(R+f'/data/video_mau/{f}.json')
        print(f[:24],g.evaluate('''()=>{const m=S.vehicles.find(v=>v.id==S.mainId);stop();reset();seeking=false;capture=[];capFrom=0;const end=+S.rec.to||40;let sai=0,mx=0;while(T<end){step();if(mayRT.s){if(!isFinite(mayRT.s.tua))sai++;mx=Math.max(mx,mayRT.s.tua)}}const a=capture.filter(e=>e.auto);capture=null;return[m.type,'on '+S.may.on,'đoạn '+new Set(a.map(e=>e.at)).size,'tua cao nhất '+Math.round(mx),'hỏng '+sai,'dứt '+Math.max(0,...a.map(e=>e.auto[e.auto.length-1][0])).toFixed(1)+'/'+end]}'''))
    # bước mô phỏng có đổi đường chạy xe không: so với bản cũ
    print('lỗi',er);b.close()
