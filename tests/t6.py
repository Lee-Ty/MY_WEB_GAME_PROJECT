from playwright.sync_api import sync_playwright
import pathlib,base64
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1300,'height':800},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(700)
    u=pg.evaluate("""()=>{const c=document.createElement('canvas');c.width=1600;c.height=1500;const g=c.getContext('2d');g.fillStyle='#53565d';g.fillRect(0,0,1600,1500);
     ['car','moto','truck','bus'].forEach((ty,r)=>{[-.4,0,.4].forEach((a,i)=>{const o={v:{type:ty,color:['#de3730','#f2a21c','#3770d4','#25a95a'][r]},x:0,y:0,h:-Math.PI/2,wheel:a/1.5,sig:''};const z=[70,120,46,36][r];g.save();g.translate(250+r*370,260+i*480);g.scale(z,z);drawVehicle(g,o,0);g.restore()})});
     g.fillStyle='#fff';g.font='bold 30px sans-serif';g.textAlign='center';['Lái trái','Đi thẳng','Lái phải'].forEach((t,i)=>g.fillText(t,70,40+i*480));return c.toDataURL()}""")
    open('xe.png','wb').write(base64.b64decode(u.split(',')[1]))
    # chiều và độ lớn góc lái theo lịch trình xe chính (rẽ phải)
    print(pg.evaluate("""()=>{reset();let mn=0,mx=0,jump=0,prev=null;for(let i=0;i<60*30;i++){step();const w=mainSim().wheel;mn=Math.min(mn,w);mx=Math.max(mx,w);if(prev!=null)jump=Math.max(jump,Math.abs(w-prev));prev=w}return{minDeg:+(mn*57.3).toFixed(1),maxDeg:+(mx*57.3).toFixed(1),maxStepDeg:+(jump*57.3).toFixed(2),end:+(mainSim().wheel*57.3).toFixed(1)}}"""))
    pg.evaluate("()=>{reset();for(let i=0;i<60*12;i++){step();const m=mainSim();if(m.wheel>.3)break}const m=mainSim();cam={x:m.x,y:m.y,z:26};follow=false}"); pg.wait_for_timeout(300); pg.screenshot(path='turn.png')
    # popup: tắt, bật, tất cả, từng xe
    cnt="()=>sim.filter(wantsSpeed).length"
    print('main',pg.evaluate(cnt)); t0=pg.evaluate('T'); pg.click('#bSpeed'); print('off',pg.evaluate(cnt),pg.inner_text('#bSpeed')); pg.click('#bSpeed'); print('on',pg.evaluate(cnt))
    pg.click('[data-tab=car]'); sel=pg.locator('#panel label:has-text("Popup tốc độ") select'); sel.select_option('all'); print('all',pg.evaluate(cnt),'T kept',pg.evaluate('T')==t0); pg.screenshot(path='all.png')
    sel.select_option('each'); print('each0',pg.evaluate(cnt)); pg.locator('#panel label:has-text("Hiện tốc độ xe này") input').check(); print('each1',pg.evaluate(cnt))
    pg.click('#bSpeed'); pg.click('#bSpeed'); print('restore',pg.evaluate('S.view.speed'))
    # tự lái: bánh theo phím, ghi và phát lại
    pg.click('#bReset'); pg.click('#bDrive'); pg.keyboard.down('ArrowUp'); pg.keyboard.down('ArrowLeft'); pg.wait_for_timeout(900); a=pg.evaluate('mainSim().wheel'); pg.keyboard.up('ArrowLeft'); pg.keyboard.down('ArrowRight'); pg.wait_for_timeout(900); c=pg.evaluate('mainSim().wheel'); pg.keyboard.up('ArrowRight'); pg.keyboard.up('ArrowUp'); pg.click('#bDrive')
    print('drive L,R',round(a,2),round(c,2),pg.evaluate('lastTrace[0].length'))
    print('replay',pg.evaluate("""()=>{const m=S.vehicles.find(v=>v.id==S.mainId);m.rec=lastTrace;reset();let mn=0,mx=0;for(let i=0;i<150;i++){step();mn=Math.min(mn,mainSim().wheel);mx=Math.max(mx,mainSim().wheel)}const old=lastTrace.map(r=>r.slice(0,5));m.rec=old;reset();for(let i=0;i<150;i++)step();const ok=isFinite(mainSim().wheel);m.rec=null;reset();return[mn.toFixed(2),mx.toFixed(2),'old rec ok',ok]}"""))
    pg.evaluate("()=>{S.view.speed='off';save();ui()}"); pg.click('#bRec'); pg.wait_for_timeout(1500); pg.screenshot(path='recoff.png')
    with pg.expect_download() as d: pg.click('#bRec')
    print(d.value.suggested_filename)
    ph=b.new_page(viewport={'width':390,'height':780}); ph.on('pageerror',lambda x:e.append(str(x))); ph.goto(pathlib.Path('app.html').resolve().as_uri()); ph.wait_for_timeout(600); ph.screenshot(path='ph.png'); print('errors',e)
