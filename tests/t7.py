from playwright.sync_api import sync_playwright
import pathlib,base64,math,wave,struct,json
with wave.open('beep.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(22050);w.writeframes(b''.join(struct.pack('<h',int(9000*math.sin(i*2*math.pi*700/22050))) for i in range(22050)))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1300,'height':850},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(700); print('load',e)
    # đo trượt ngang tại trục sau / trục trước và độ mượt
    print(pg.evaluate("""()=>{const res={};for(const type of ['car','moto','truck','bus']){const bk=JSON.stringify(S);const m=S.vehicles[0];m.type=type;m.obey=false;S.vehicles=[m];reset();
      let slipR=0,slipF=0,dist=0,maxW=0,maxdW=0,maxddh=0,maxStw=0,ph=null,pdh=null,pw=null,dev=0;const A=AXLE[type],l=TYPES[type].l;
      const ax=(o,off)=>[o.x+off*l*Math.cos(o.h),o.y+off*l*Math.sin(o.h)];
      for(let i=0;i<60*30;i++){const o=sim[0],r0=ax(o,-A.r),f0=ax(o,A.f),h0=o.h,w0=o.wheel;step();const r1=ax(o,-A.r),f1=ax(o,A.f),hm=h0+(o.h-h0)/2,wm=o.wheel;
        const lat=(a,b,dir)=>Math.abs(-(b[0]-a[0])*Math.sin(dir)+(b[1]-a[1])*Math.cos(dir));const d=Math.hypot(f1[0]-f0[0],f1[1]-f0[1]);
        if(d>1e-4){slipR+=lat(r0,r1,hm);slipF+=lat(f0,f1,hm+wm);dist+=d}
        maxW=Math.max(maxW,Math.abs(o.wheel));if(i>5){maxStw=Math.max(maxStw,Math.abs(o.wheel-w0));const dh=o.h-h0;if(pdh!=null&&o.sp>1)maxddh=Math.max(maxddh,Math.abs(dh-pdh));pdh=dh}}
      res[type]={slipRear_pct:+(100*slipR/dist).toFixed(3),slipFront_pct:+(100*slipF/dist).toFixed(3),maxSteerDeg:+(maxW*57.3).toFixed(1),maxSteerStepDeg:+(maxStw*57.3).toFixed(2),maxYawJumpDegPerFrame:+(maxddh*57.3).toFixed(3),end:[+sim[0].x.toFixed(1),+sim[0].y.toFixed(1)]};S=JSON.parse(bk);reset()}return res}"""))
    # cảnh mẫu: va chạm, lỗi
    print(pg.evaluate("""()=>{reset();const ov=new Set();for(let i=0;i<60*40;i++){step();for(let a=0;a<sim.length;a++)for(let c=a+1;c<sim.length;c++)if(sim[a].visible&&sim[c].visible&&overlap(sim[a],sim[c]))ov.add(sim[a].v.name+'/'+sim[c].v.name)}return{err:events.map(x=>x.msg),ov:[...ov]}}"""))
    # ảnh hiệu ứng trên khung video
    def shot(name,t,setup=''):
        u=pg.evaluate(f"""()=>{{{setup};seek({t});const m=mainSim(),c={{x:m.x,y:m.y-4,z:48}};drawScene(og,1080,1920,c,false);drawFx(og,1080,1920,c,1);overlay(og,1080,1920,c);return out.toDataURL()}}""")
        open(name,'wb').write(base64.b64decode(u.split(',')[1]))
    shot('f_focus.png',1.0); shot('f_horn.png',3.35); shot('f_turn.png',11.6)
    shot('f_x.png',7.9,"S.vehicles[0].fx.push({type:'x',t:6.8,dur:3,snd:''})"); shot('f_x0.png',6.95); shot('f_v.png',13.6,"S.vehicles[0].fx=S.vehicles[0].fx.filter(f=>f.type!='x')")
    # giao diện hiệu ứng + âm thanh
    pg.evaluate("()=>{S=demo();changed()}"); pg.evaluate("()=>{tab='car';seek(5);ui()}")
    pg.click('[data-act=addfx][data-v=x]'); print('fx',pg.evaluate("S.vehicles[0].fx.map(f=>[f.type,f.t])"),'T giữ',round(pg.evaluate('T'),1))
    inp=pg.locator('#panel .fxbox').last.locator('input').first; inp.fill('4'); inp.press('Tab'); print(pg.evaluate("S.vehicles[0].fx.at(-1).t"))
    pg.click('[data-tab=sound]'); pg.set_input_files('#afile',['beep.wav']); pg.wait_for_timeout(1200); print('audio',pg.evaluate("[Object.values(S.audio).map(a=>a.name),Object.values(buffers).map(b=>b.buf&&b.buf.duration.toFixed(2))]"))
    pg.click('[data-act=addtrack]'); aid=pg.evaluate("Object.keys(S.audio)[0]"); pg.locator('#panel .hrow select').first.select_option(aid); print('sfx',pg.evaluate("S.horns.car")==aid, pg.evaluate("S.tracks.length"))
    pg.screenshot(path='ui_sound.png')
    pg.click('[data-tab=car]'); pg.locator('#panel .fxbox button').filter(has_text='Xem thử').first.click(); pg.wait_for_timeout(900); pg.screenshot(path='ui_fx.png')
    # tự lái + còi + phát lại
    pg.click('#bReset'); pg.click('#bDrive'); pg.keyboard.down('ArrowUp'); pg.wait_for_timeout(800); pg.keyboard.press('KeyH'); pg.keyboard.down('ArrowRight'); pg.wait_for_timeout(900); pg.keyboard.up('ArrowRight'); pg.keyboard.up('ArrowUp'); pg.click('#bDrive')
    pg.click('[data-tab=file]'); pg.click('[data-act=userec]'); print('rec',pg.evaluate("[S.vehicles[0].recHz,S.vehicles[0].rec.length,S.vehicles[0].rec.filter(r=>r[6]).length]"))
    print('replay horn',pg.evaluate("()=>{reset();for(let i=0;i<200;i++)step();return runFx.length}"))
    pg.evaluate("()=>{S.vehicles[0].rec=null;changed()}")
    # quay có tiếng
    pg.click('#bRec'); pg.wait_for_timeout(5000)
    with pg.expect_download() as d: pg.click('#bRec')
    name='rec7_'+d.value.suggested_filename; d.value.save_as(name); print(name)
    pg.click('[data-tab=file]')
    with pg.expect_download() as d: pg.click('[data-act=export]')
    d.value.save_as('s7.json'); pg.click('[data-act=blank]'); pg.set_input_files('#fin','s7.json'); pg.wait_for_timeout(700); print('reload',pg.evaluate("[S.vehicles[0].fx.length,Object.keys(S.audio).length,S.tracks.length]"))
    ph=b.new_page(viewport={'width':390,'height':780}); ph.on('pageerror',lambda x:e.append(str(x))); ph.goto(pathlib.Path('app.html').resolve().as_uri()); ph.wait_for_timeout(600); ph.click('#bDrive'); ph.wait_for_timeout(300); ph.screenshot(path='ph7.png'); print('errors',e)
