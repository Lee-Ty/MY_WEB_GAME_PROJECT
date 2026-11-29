from playwright.sync_api import sync_playwright
import pathlib,base64,json
def save(u,n): open(n,'wb').write(base64.b64decode(u.split(',')[1]))
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1400,'height':860}); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept('Góc phải trên'))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(800); J=pg.evaluate
    # va chạm: 2 xe cắt nhau ở ngã tư, không tuân thủ đèn
    J("""()=>{window.crashScene=avoid=>{S=keepLib({title:'VA CHẠM',tip:'',mainId:null,roads:[{id:'v1',dir:'v',c:0,a:-80,b:80,lanes:2,solid:20},{id:'h1',dir:'h',c:0,a:-80,b:80,lanes:2,solid:20}],lights:{v1_h1:{on:false,gv:20,gh:20,y:3,ar:1,off:0,num:true}},objs:[],vehicles:[],popups:[]});migrate();
      const a=V('A','car','#dd3333',0,[P(5.25,40),P(5.25,-60,40)],{obey:false}),bb=V('B','truck','#eee',0,[P(-31,5.25),P(60,5.25,40)],{obey:false,keep:true});S.vehicles=[a,bb];S.mainId=a.id;S.crash.avoid=avoid;S.camera.cues=[{t:0,mode:'point',x:3,y:4,zoom:24,trans:0}];changed()}}""")
    J("crashScene(false)")
    r=J("()=>{reset();seeking=true;for(let i=0;i<60*8;i++)step();seeking=false;return{crashes:crashes.map(c=>[+c.t.toFixed(2),+c.x.toFixed(1),+c.y.toFixed(1)]),stopped:sim.map(o=>[o.crashed||false,Math.round(o.sp*3.6)]),ev:events.map(x=>x.msg)}}"); print('crash',r)
    t=r['crashes'][0][0]
    for i,dt in enumerate([.05,.15,.35]): save(J(f"()=>{{seek({t+dt});renderVideo(false);return out.toDataURL()}}"),f'cr{i}.png')
    r=J("()=>{crashScene(true);reset();seeking=true;for(let i=0;i<60*12;i++)step();seeking=false;return{crashes:crashes.length,end:sim.map(o=>[+o.x.toFixed(1),+o.y.toFixed(1)])}}"); print('avoid',r)
    # đêm: đèn pha hình thang, xi nhan, biển sáng
    J("()=>{buildTemplate('city');S.env.time='night';S.env.rain='none';S.vehicles[0].pts[0].sig='R';S.title='TIÊU ĐỀ THỬ Ở GIỮA';Object.assign(titleCfg(),{pos:'middle',dy:10,size:1.2});changed()}")
    save(J("()=>{seek(6);renderVideo(false);return out.toDataURL()}"),'nt.png')
    # popup kéo bằng chuột trên khung 9:16
    J("()=>{const p=S.popups[0];Object.assign(p,{atEnd:false,t:0,dur:30,pos:'bottom',dx:0,dy:0});VIEW().frame916=true;tab='popup';sel.pop=p.id;seek(3);ui()}"); pg.wait_for_timeout(300)
    bx=J("(()=>{const r=cv.getBoundingClientRect(),q=popRects.find(q=>q.box);return[r.left+(q.box[0]+q.box[2]/2)*r.width/cv.width,r.top+(q.box[1]+q.box[3]/2)*r.height/cv.height]})()")
    pg.mouse.move(*bx); pg.mouse.down(); pg.mouse.move(bx[0]+30,bx[1]-150,steps=5); pg.mouse.up(); pg.wait_for_timeout(200)
    print('drag popup',J("[S.popups[0].dx,S.popups[0].dy]"))
    pg.locator('#panel button').filter(has_text='Lưu vị trí và cỡ này').click(); pg.wait_for_timeout(200)
    print('presets',J("JSON.stringify(S.popPresets)"),J("localStorage.getItem('sabanPopPresets')"))
    J("()=>{S.popups.push(newPopup({t:1,dur:5}));sel.pop=S.popups.at(-1).id;ui()}"); pg.locator('#panel button').filter(has_text='📌 Góc phải trên').click(); print('apply',J("[S.popups.at(-1).dx,S.popups.at(-1).dy]"))
    # nút xem thử đổi thành dừng
    pg.locator('#panel button').filter(has_text='▶ Xem thử').first.click(); pg.wait_for_timeout(400)
    print('pv',J("playing"),pg.locator('#panel button').filter(has_text='⏹ Dừng').count()); pg.locator('#panel button').filter(has_text='⏹ Dừng').first.click(); print('stopped',J('playing'),pg.locator('#panel button').filter(has_text='▶ Xem thử').count())
    # tiêu đề lưu mặc định
    J("()=>{tab='file';ui()}"); pg.locator('#panel summary').filter(has_text='Vị trí tiêu đề').click(); pg.locator('#panel button').filter(has_text='Lưu làm mặc định').click()
    print('title default',J("localStorage.getItem('sabanTitle')"),J("(()=>{buildTemplate('parking');return JSON.stringify(S.titleStyle)})()"))
    # xe quân sự
    J("()=>{tab='car';ui()}"); pg.locator('#panel button[data-act=addv][data-v=army]').click(); pg.wait_for_timeout(100)
    pg.locator('#panel label').filter(has_text='Là xe ưu tiên').locator('input').click(); pg.wait_for_timeout(100)
    print('army',J("(()=>{const v=S.vehicles.at(-1);return[v.type,v.color,v.prio,isPrio(v),S.horns.army]})()"), pg.locator('#panel button').filter(has_text='Còi hú').count())
    save(J("""()=>{const g=og;g.setTransform(1,0,0,1,0,0);g.fillStyle='#53565d';g.fillRect(0,0,1080,1920);sim=[];[[false,'#4b5a32'],[true,'#4b5a32']].forEach(([pr,c],i)=>{const x=300+i*480;g.setTransform(40,0,0,40,x,500);drawVehicle(g,{v:{id:'a'+i,type:'army',color:c,prio:pr,beacon:'on',fx:[]},x:0,y:0,h:-Math.PI/2,wheel:.25,sig:'',sp:2},.2);g.setTransform(1,0,0,1,0,0)});const c=document.createElement('canvas');c.width=1080;c.height=900;c.getContext('2d').drawImage(og.canvas,0,0,1080,900,0,0,1080,900);return c.toDataURL()}"""),'army.png')
    # còi trong suốt
    print('hornAlpha',J("VIEW().hornAlpha"))
    for t in ['car','map','light','popup','camera','sound','file']: J(f"()=>{{tab='{t}';ui()}}")
    print('errors',e)
