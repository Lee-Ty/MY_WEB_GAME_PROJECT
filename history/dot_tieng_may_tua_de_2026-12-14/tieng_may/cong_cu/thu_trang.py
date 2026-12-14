import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='msedge',args=['--autoplay-policy=user-gesture-required']);g=b.new_page(viewport={'width':1200,'height':860});er=[]
    g.on('pageerror',lambda e:er.append(str(e)));g.on('console',lambda m:m.type=='error' and er.append(m.text))
    g.goto('file:///'+os.getcwd().replace('\\','/')+'/nghe_thu.html');g.wait_for_function("BO.length==5",timeout=30000);g.wait_for_timeout(500)
    g.locator('#nhay button').nth(2).click();g.wait_for_timeout(1500)
    q="()=>({mau,n:nut.length,t:v.currentTime,paused:v.paused,ac:ac.state,lech:ac.currentTime-moc-v.currentTime,kmh:$('#kmh').textContent,so:$('#so').textContent,tua:$('#tua').textContent})"
    print(g.evaluate(q))
    for k in range(1,5):
        g.locator('#ds button').nth(k).click();g.wait_for_timeout(1600);print(g.evaluate(q))
    g.screenshot(path='trang.png')
    g.locator('#ds button').nth(5).click();g.wait_for_timeout(400);print('0',g.evaluate("[mau,nut.length,ra]"))
    g.locator('#ds button').nth(0).click();g.locator('#nhay button').nth(1).click();g.wait_for_timeout(4500);print(g.evaluate(q))
    g.evaluate("v.pause()");g.wait_for_timeout(300);print('dừng',g.evaluate("[nut.length,moc]"))
    # dựng ngoại tuyến bằng đúng hàm xep của trang, đo từng mẫu
    print(g.evaluate('''async()=>{const r=[];for(let i=0;i<5;i++){for(const [t0,d] of [[6.5,6],[62,4]]){const o=new OfflineAudioContext(1,d*48000,48000);xep(o,o.destination,MAY[i],BO[i],CONG[i],t0,0);const x=(await o.startRendering()).getChannelData(0);let s=0,m=0;for(const y of x){s+=y*y;m=Math.max(m,Math.abs(y))}r.push([MAY[i].id,t0,+Math.sqrt(s/x.length).toFixed(4),+m.toFixed(3)])}}return r}'''))
    g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(300);g.screenshot(path='trang_dt.png',full_page=True);print('tràn ngang',g.evaluate("document.documentElement.scrollWidth"))
    print('lỗi',er);b.close()
