from playwright.sync_api import sync_playwright
import pathlib,base64,json
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(viewport={'width':1400,'height':860},accept_downloads=True); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(900)
    J=pg.evaluate
    J("()=>{buildTemplate('priority');changed();fitStart()}"); pg.wait_for_timeout(300)
    box=pg.locator('#tl').bounding_box(); print('tl box',box)
    items=J("tlItems.map(i=>[i.kind,Math.round(i.x0),Math.round(i.x1),Math.round(i.y),Math.round(i.h),i.label||''])"); print(items)
    # kéo hiệu ứng camera phạt nguội sang phải 40px
    it=[i for i in items if i[0]=='fx' and 'phạt' in i[5]][0]; x=box['x']+(it[1]+it[2])/2; y=box['y']+it[3]+it[4]/2
    before=J("S.vehicles[2].fx[0].t")
    pg.mouse.move(x,y); pg.mouse.down(); pg.mouse.move(x+20,y); pg.mouse.move(x+40,y); pg.mouse.up(); pg.wait_for_timeout(200)
    print("cam fx t",before,"->",J("S.vehicles[2].fx[0].t"))
    # bấm vào ruler để tua tới giữa
    pg.mouse.click(box['x']+box['width']*0.5,box['y']+40); pg.wait_for_timeout(400); print('T after scrub',round(J('T'),2))
    # bấm vào khối mẹo -> mở tab Mẹo
    J("()=>{S.popups.push(newPopup({t:2,dur:5,title:'THỬ'}));save();ui()}"); pg.wait_for_timeout(100)
    it=[i for i in J("tlItems.map(i=>[i.kind,Math.round(i.x0),Math.round(i.x1),Math.round(i.y),Math.round(i.h),i.label||''])") if i[0]=='pop'][0]
    pg.mouse.click(box['x']+(it[1]+it[2])/2,box['y']+it[3]+it[4]/2); pg.wait_for_timeout(200); print('tab',J('tab'),round(J('T'),1))
    pg.screenshot(path='u_tl.png')
    # vùng quay: kéo mốc kết thúc
    J("()=>{Object.assign(recCfg(),{from:2,to:8});ui()}"); pg.wait_for_timeout(100)
    it=[i for i in J("tlItems.map(i=>[i.kind,Math.round(i.x0),Math.round(i.x1),Math.round(i.y),Math.round(i.h)])") if i[0]=='recTo'][0]
    x=box['x']+(it[1]+it[2])/2; pg.mouse.move(x,box['y']+8); pg.mouse.down(); pg.mouse.move(x+30,box['y']+8); pg.mouse.up(); print('rec to',J('recCfg().to'))
    # quay trực tiếp có giới hạn thời gian
    J("()=>{Object.assign(recCfg(),{from:3,to:5.5});ui()}")
    with pg.expect_download(timeout=60000) as d: pg.click('#bRec')
    d.value.save_as('rr.webm'); print('live rec stopped at',round(J('T'),2),J('$("#msg").textContent'))
    # vị trí popup
    J("()=>{buildTemplate('city');changed()}")
    for pos,dy,w in [('auto',0,100),('top',10,80),('bottom',-5,70)]:
        r=J(f"()=>{{const p=S.popups[0];Object.assign(p,{{atEnd:false,t:0,dur:9,pos:'{pos}',dy:{dy},wpct:{w},dx:0}});seek(4);renderVideo(true);return popRects.map(q=>[Math.round(q.x),Math.round(q.y)])}}")
        print('popup',pos,dy,w,r)
    u=J("out.toDataURL()"); open('pp.png','wb').write(base64.b64decode(u.split(',')[1]))
    # dời cảnh vật khi đổi dải phân cách
    r=J("""()=>{buildTemplate('city');changed();const r=S.roads[0],b0=medH(r),w0=hw(r);const over=()=>S.objs.filter(o=>['building','house','parking'].includes(o.k)).filter(o=>S.roads.some(q=>{const f=footprint(o),R=roadBox(q,2.2);return boxHit(f,R,-.05)})).length;const before=over();r.median='large';r.medW=6;shiftForMedian(r,b0,w0);const after=over();
      const m=S.vehicles[0].pts.map(p=>p.x);return{before,after,mainX:m,hw:hw(r)}}"""); print('scene',r)
    r=J("""()=>{buildTemplate('city');S.map.autoScene=false;changed();const r=S.roads[0],b0=medH(r),w0=hw(r);r.median='large';r.medW=6;shiftForMedian(r,b0,w0);const n=S.objs.filter(o=>o.k=='building').filter(o=>boxHit(footprint(o),roadBox(r,2.2),-.05)).length;const moved=pushOutScene();return{overlapNoAuto:n,pushed:moved,after:S.objs.filter(o=>o.k=='building').filter(o=>boxHit(footprint(o),roadBox(r,2.2),-.05)).length}}"""); print('noauto',r)
    J("()=>{buildTemplate('city');changed();tab='map';sel.road=S.roads[0].id;openSec.add('rmed');ui()}")
    pg.locator('#panel details[data-sec=rmed] select').first.select_option('large'); pg.wait_for_timeout(300)
    l=pg.locator('#panel details[data-sec=rmed] label').filter(has_text='Bề rộng').locator('input'); l.fill('8'); l.dispatch_event('change'); pg.wait_for_timeout(300)
    J("()=>{follow=false;cam={x:0,y:20,z:6};tab='map';ui()}"); pg.wait_for_timeout(200); pg.screenshot(path='u_med.png')
    print('ui median',J("[S.roads[0].median,S.roads[0].medW,S.vehicles[0].pts[0].x]"))
    # xe ưu tiên: thêm từ bảng
    J("()=>{tab='car';ui()}"); pg.locator('#panel button[data-act=addv][data-v=police]').click(); pg.wait_for_timeout(200)
    print('police',J("(()=>{const v=S.vehicles.at(-1);return[v.type,v.color,v.beacon,JSON.stringify(v.fx)]})()"))
    for t in ['file','sound','map','popup','car']: J(f"()=>{{tab='{t}';ui()}}"); pg.wait_for_timeout(100)
    pg.screenshot(path='u_car2.png'); J("()=>{tab='sound';ui()}"); pg.screenshot(path='u_sound2.png'); J("()=>{tab='file';ui()}"); pg.screenshot(path='u_file2.png')
    # bảng mẫu xe ưu tiên
    u=J("""()=>{const g=og;g.setTransform(1,0,0,1,0,0);g.fillStyle='#53565d';g.fillRect(0,0,1080,1920);sim=[];const L=['police','ambulance','fire'];L.forEach((t,i)=>{const x=200+i*340,y=520;g.setTransform(36,0,0,36,x,y);const o={v:{id:'z'+i,type:t,color:PRIOCOL[t],beacon:'on',fx:[{type:'siren',t:0,dur:99}]},x:0,y:0,h:-Math.PI/2,wheel:.2,sig:'',sp:3};T=.1+i*.13;drawVehicle(g,o,T);g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.font='bold 30px Arial';g.textAlign='center';g.fillText(TYPES[t].n,x,y+250)});const c=document.createElement('canvas');c.width=1080;c.height=820;c.getContext('2d').drawImage(og.canvas,0,0,1080,820,0,0,1080,820);return c.toDataURL()}""")
    open('prio.png','wb').write(base64.b64decode(u.split(',')[1]))
    print('errors',e)
