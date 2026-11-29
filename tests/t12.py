from playwright.sync_api import sync_playwright
import pathlib,base64
def save(u,n): open(n,'wb').write(base64.b64decode(u.split(',')[1]))
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1400,'height':860}); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text)); pg.on('dialog',lambda d:d.accept())
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(900); J=pg.evaluate
    # hoàn tác / làm lại qua giao diện
    J("()=>{tab='map';sel.road=S.roads[0].id;openSec.add('road');ui()}")
    l=pg.locator('#panel label').filter(has_text='Vị trí tim đường').locator('input')
    for v in ['3','6']: l.fill(v); l.dispatch_event('change'); pg.wait_for_timeout(500)
    print('c',J('S.roads[0].c'),'undo len',J('HIST.u.length'))
    pg.keyboard.press('Control+z'); print('undo1',J('S.roads[0].c')); pg.click('#bUndo'); print('undo2',J('S.roads[0].c'))
    pg.keyboard.press('Control+y'); print('redo',J('S.roads[0].c'),J('[$("#bUndo").disabled,$("#bRedo").disabled]'))
    J("seek(4)"); pg.wait_for_timeout(500); print('seek no hist',J('HIST.u.length'))
    # Space
    pg.click('#cv',position={'x':500,'y':300}); pg.keyboard.press('Space'); pg.wait_for_timeout(300); a=J('playing'); pg.keyboard.press('Space'); print('space',a,J('playing'))
    # khung phóng to + lớp trên cùng, ban đêm, xe máy xi nhan
    J("""()=>{buildTemplate('city');S.env.time='night';const m=S.vehicles.find(v=>v.name=='Xe máy 2');S.mainId=m.id;S.title='TIÊU ĐỀ NẰM TRÊN ĐÈN';Object.assign(titleCfg(),{pos:'top',dy:5});
      S.camera.cues=[{t:0,mode:'point',x:5,y:18,zoom:30,trans:0}];S.popups[0]=Object.assign(S.popups[0],{atEnd:false,t:0,dur:30,pos:'bottom'});
      S.zooms=[Object.assign(newZoom(),{t:0,dur:30,target:m.id,mag:4,px:70,py:40,caption:'Xi nhan phải của xe máy'})];changed()}""")
    save(J("()=>{seek(3.2);renderVideo(false);return out.toDataURL()}"),'z1.png')
    # kéo khung zoom ở chế độ 9:16
    J("()=>{VIEW().frame916=true;tab='popup';sel.zoom=S.zooms[0].id;seek(3.2);ui()}"); pg.wait_for_timeout(300)
    bx=J("(()=>{const r=cv.getBoundingClientRect(),q=popRects.find(q=>q.zoom);return[r.left+(q.box[0]+q.box[2]/2)*r.width/cv.width,r.top+(q.box[1]+q.box[3]/2)*r.height/cv.height]})()")
    pg.mouse.move(*bx); pg.mouse.down(); pg.mouse.move(bx[0]-60,bx[1]+40,steps=4); pg.mouse.up(); print('zoom drag',J('[S.zooms[0].px,S.zooms[0].py]'),'undo',J('HIST.u.length'))
    pg.screenshot(path='z_ui.png')
    # chọn điểm trên map
    J("()=>{VIEW().frame916=false;stop();reset();openSec.add('zoom');ui()}"); pg.locator('#panel select').filter(has_text='Điểm cố định').first.select_option('point'); pg.wait_for_timeout(200)
    pg.locator('#panel button').filter(has_text='Chọn điểm trên map').click(); pg.mouse.click(400,300); print('pick',J('[S.zooms[0].x,S.zooms[0].y,tool]'))
    pg.locator('#panel button').filter(has_text='Xem thử').last.click(); pg.wait_for_timeout(300); print('pv',pg.locator('#panel button').filter(has_text='⏹ Dừng').count())
    print('tl zoom',J("tlItems.filter(i=>i.kind=='zoom').length"))
    print('errors',e)
