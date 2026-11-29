import asyncio,json,os
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=await b.new_page(viewport={'width':1400,'height':860})
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None)
        pg.on('dialog',lambda d: asyncio.ensure_future(d.accept()))
        await pg.goto('file://'+os.path.abspath('app.html')); await pg.wait_for_timeout(1000)
        J=pg.evaluate
        def lab(t,kind='select',n=0): return pg.locator('#panel label').filter(has_text=t).locator(kind).nth(n)
        async def sel(t,v,n=0): await lab(t,'select',n).select_option(v); await pg.wait_for_timeout(60)
        async def num(t,v,n=0,kind='input'):
            l=lab(t,kind,n); await l.fill(str(v)); await l.dispatch_event('change'); await pg.wait_for_timeout(60)
        async def chk(t,n=0): await lab(t,'input',n).click(); await pg.wait_for_timeout(60)
        async def btn(t,n=0): await pg.locator('#panel button').filter(has_text=t).nth(n).click(); await pg.wait_for_timeout(100)
        async def summ(t):
            s=pg.locator('#panel summary').filter(has_text=t).first
            if not await s.evaluate('e=>e.parentElement.open'): await s.click(); await pg.wait_for_timeout(80)
        async def mapclick(x,y):
            q=await J('([x,y])=>{const r=cv.getBoundingClientRect();return[r.left+r.width/2+(x-cam.x)*cam.z,r.top+r.height/2+(y-cam.y)*cam.z]}',[x,y])
            await pg.mouse.click(*q); await pg.wait_for_timeout(120)
        await J("()=>{buildTemplate('city');changed();follow=false;cam={x:0,y:10,z:8}}")
        # ---- MAP ----
        await pg.click('[data-tab=map]'); await mapclick(-3.5,50)
        print('road sel',await J('sel.road'))
        for s in ['Vạch vàng','Vạch trắng','Vạch dừng','Làn xe buýt','Dải phân cách']: await summ(s)
        await sel('Kiểu vạch tim','mixR'); await chk('Chuyển thành liền khi gần'); await sel('Kiểu phân làn','solid'); await sel('Kiểu vạch dừng','stagger'); await sel('Chiều đi lên','outer')
        before=await J("S.vehicles[0].pts[0].x")
        await sel('Loại','small'); await num('Bề rộng (m)',1.4); await pg.locator('#panel details[data-sec=rmed] label').filter(has_text='Rào sắt').locator('select').select_option('fence'); await num('Chỗ mở',"40",0)
        print('median shift',before,await J("S.vehicles[0].pts[0].x"),await J("[S.roads[0].median,S.roads[0].medW,S.roads[0].medStyle,S.roads[0].medOpen,S.roads[0].center,S.roads[0].stopStyle,S.roads[0].busA]"))
        await pg.screenshot(path='u_map1.png')
        await J("()=>{S.roads[0].center='mixR';}")
        await summ('Thêm lên map')
        n0=await J('S.objs.length')
        for t,pos in [('Vạch mắt võng',(3.5,30)),('Vạch xương cá',(3.5,-40)),('Vạch đi bộ',(0,45)),('Chữ trên đường',(5,60)),('Trạm xe buýt',(-12,35)),('Bãi giữ xe',(35,35)),('Lối rẽ vào bãi',(22,35)),('Tòa nhà',(-45,40)),('Cột đèn đường',(14,50)),('Giá long môn',(3.5,35))]:
            await pg.click('[data-tab=map]'); await summ('Thêm lên map'); await pg.locator('#panel button[data-act=tool]').filter(has_text=t).first.click(); await mapclick(*pos)
            if t!='Giá long môn': await J("()=>{sel.obj=null;tool='';ui()}")
        print('added',await J('S.objs.length')-n0, await J("S.objs.filter(o=>o.k=='gantry').map(o=>[o.dir,o.x,o.y,o.span,o.panels.length])"))
        await summ('Bảng 1')
        await sel('Nội dung bảng','sign'); await num('Mã biển','P.127'); await num('Số trên biển','40')
        await summ('Bảng 2'); await sel('Đèn dưới bảng','own',1 if await lab('Đèn dưới bảng','select',1).count() else 0)
        await pg.screenshot(path='u_gantry.png')
        print('panels',await J("S.objs.find(o=>o.k=='gantry').panels.map(p=>[p.kind,p.sid?1:0,p.value,p.light])"))
        # ---- LIGHT ----
        await pg.click('[data-tab=light]'); await num('Cỡ cụm đèn',1.4); await num('Cỡ số đếm',1.6); await chk('Kẻ vạch mắt võng')
        await summ('Chỉnh riêng'); await btn('Xe đi sang phải'); await summ('Mũi tên rẽ phải'); await pg.locator('#panel details[data-sec=araR] select').first.select_option('own')
        print('head',await J("JSON.stringify(S.lights.v1_h1.heads.right&&S.lights.v1_h1.heads.right.R)"))
        await summ('Mũi tên rẽ trái'); await pg.locator('#panel details[data-sec=araL] select').first.select_option('manual'); await btn('+ Thêm mốc'); await btn('+ Thêm mốc')
        print('plan',await J("JSON.stringify(S.lights.v1_h1.heads.right.L.plan)"))
        await pg.screenshot(path='u_light.png')
        ns=await J("S.objs.filter(o=>o.k=='signal').length")
        for i,(t,pos) in enumerate([('+ Đèn 3 màu',(3.5,70)),('+ Đèn 2 màu',(-3.5,-60)),('+ Đèn vàng nháy',(-60,3.5)),('+ Đèn người đi bộ',(-6,60))]):
            await summ('Đèn đặt riêng'); await pg.locator('#panel button[data-act=tool]').filter(has_text=t).click(); await mapclick(*pos)
        print('signals',await J("S.objs.filter(o=>o.k=='signal').map(o=>[o.dir,o.x,o.y,o.width,o.head.style,o.head.main.mode])"),await J('CTRL.length'))
        # bấm đèn thủ công khi đang chạy
        pass
        await J("()=>{const o=S.objs.filter(o=>o.k=='signal')[0];o.head.main=lamp('manual');changed();follow=false;cam={x:0,y:40,z:8}}")
        await pg.click('#bPlay'); await pg.wait_for_timeout(1500)
        c=await J("()=>{const c=CTRL.find(c=>c.obj&&c.head.main.mode=='manual');return[c.lx,c.ly]}")
        await mapclick(*c); await pg.wait_for_timeout(500); await mapclick(*c)
        print('tap plan',await J("JSON.stringify(S.objs.filter(o=>o.k=='signal')[0].head.main.plan)"))
        await pg.click('#bPlay'); await pg.click('#bReset')
        # ---- MẸO ----
        await pg.click('[data-tab=popup]'); await btn('+ Popup luật biển báo'); await pg.fill('#psq','cam re trai'); await pg.wait_for_timeout(200)
        await pg.locator('#pgrid button').first.click(); await pg.wait_for_timeout(150)
        await pg.fill('#psq','P.127'); await pg.wait_for_timeout(200); await pg.locator('#pgrid button').first.click(); await pg.wait_for_timeout(150)
        await sel('Vị trí','middle'); await num('Thời gian hiển thị',9)
        await pg.screenshot(path='u_popup.png')
        print('popup',await J("(()=>{const p=S.popups.find(p=>p.id==sel.pop);return[p.theme,p.signs.length,p.dur,popLawText(p).slice(0,80)]})()"))
        await btn('▶ Xem thử'); await pg.wait_for_timeout(1500); await pg.screenshot(path='u_popup_run.png')
        rect=await J("(()=>{const r=cv.getBoundingClientRect();return popRects.map(q=>[r.left+q.x*r.width/cv.width,r.top+q.y*r.height/cv.height,q.id])})()")
        print('close rects',len(rect))
        if rect: await pg.mouse.click(rect[-1][0],rect[-1][1]); await pg.wait_for_timeout(300); print('closed',await J('[...popClosed]'))
        await pg.click('#bReset')
        # ---- CAMERA ----
        await pg.click('[data-tab=camera]')
        await J("seek(4)"); await btn('+ Theo xe khác'); await J("seek(8)"); await pg.click('[data-tab=camera]'); await btn('+ Dừng theo'); await J("seek(11)"); await J("()=>{cam={x:10,y:0,z:7};ui()}"); await btn('+ Chuyển tới khung')
        print('cues',await J('JSON.stringify(S.camera.cues)'))
        r=await J("""()=>{stop();reset();seeking=true;const a=[];let prev=null,maxj=0;for(let i=0;i<60*14;i++){step();const q=camPose();if(prev)maxj=Math.max(maxj,Math.hypot(q.x-prev.x,q.y-prev.y));prev=q;if(i%60==59)a.push([Math.round(T),+q.x.toFixed(1),+q.y.toFixed(1),+q.z.toFixed(1)])}seeking=false;return{a,maxj}}""")
        print('campose',r)
        await pg.screenshot(path='u_cam.png')
        await pg.select_option('#camSel',index=3); print('followId',await J('[VIEW().followId,camPose()]'))
        await pg.select_option('#camSel','script')
        # ---- ÂM THANH ----
        await pg.click('[data-tab=sound]')
        for i in range(await pg.locator('#panel button').filter(has_text='▶').count()):
            await pg.locator('#panel button').filter(has_text='▶').nth(i).click(); await pg.wait_for_timeout(150)
        res=await J("()=>{audioInit();const out={};for(const k of [...Object.keys(HORNS),'x','v','focus','ting','tong','tick','tock']){const b=synth(k),d=b.getChannelData(0);let pk=0;for(const x of d)pk=Math.max(pk,Math.abs(x));out[k]=[+b.duration.toFixed(2),+pk.toFixed(2)]}return out}")
        print('synth',res)
        await pg.set_input_files('#afile','tone.wav'); await pg.wait_for_timeout(600)
        fid=await J('Object.keys(S.audio)[0]'); await sel('Xe máy',fid); await sel('Kiểu tiếng',fid); await sel('Phát cho','all')
        print('horns',await J('JSON.stringify([S.horns,S.blink])'))
        await btn('×'); print('after del',await J('JSON.stringify([S.horns,S.blink])'))
        await pg.screenshot(path='u_sound.png')
        # ---- XE ----
        await pg.click('[data-tab=car]'); await btn('+ Người đi bộ'); await mapclick(-15,20); await mapclick(-15,40)
        print('ped',await J("(()=>{const v=S.vehicles.at(-1);return[v.type,v.style,v.pts.map(p=>p.v)]})()"))
        await btn('Xong thêm điểm'); await sel('Kiểu người','child'); await sel('Loại','bike')
        await pg.select_option('#vsel',index=0); await summ('Đèn xi nhan'); await num('Số lần nháy',2.2); await chk('Hiện biểu tượng'); await num('Cỡ quầng',1.8)
        await J('seek(2)'); await pg.click('[data-tab=car]'); await btn('+ Đèn khẩn cấp từ giây'); print('fx',await J("JSON.stringify(S.vehicles[0].fx)"))
        await pg.screenshot(path='u_car.png')
        await num('Cỡ popup tốc độ',1.6)
        # ---- BIỂN: nội dung luật ----
        await pg.click('[data-tab=map]'); await J("()=>{sel.obj=null;sel.road=null;ui()}"); await summ('Biển báo giao thông'); await pg.fill('#sq','P.123a'); await pg.wait_for_timeout(200); await pg.locator('#sgrid button').first.click(); await pg.wait_for_timeout(200); await summ('Nội dung luật')
        ta=pg.locator('#panel details[data-sec=law] textarea'); print('law',(await ta.input_value())[:90]); await ta.fill('Nội dung tôi sửa'); await ta.dispatch_event('change'); await pg.wait_for_timeout(100)
        print('lawEdit',await J('JSON.stringify(S.lawEdit)'))
        await pg.screenshot(path='u_law.png')
        await btn('Tạo popup luật'); print('from sign',await J("(()=>{const p=S.popups.at(-1);return[tab,p.title,popLawText(p)]})()"))
        # lưu rồi mở lại
        data=await J('JSON.stringify(S)'); open('save.json','w').write(data)
        await pg.click('[data-tab=file]'); await J("()=>{S=keepLib(demo());migrate();changed()}"); await pg.set_input_files('#fin','save.json'); await pg.wait_for_timeout(700)
        print('reopen', await J('JSON.stringify(S).length'), len(data))
        await pg.reload(); await pg.wait_for_timeout(1200); print('after reload objs',await J('S.objs.length'),await J('S.popups.length'))
        # tự lái bằng người đi bộ và xe đạp
        for t in ['ped','bike','car']:
            await J("t=>{stop();S=keepLib(demo());migrate();S.vehicles[0].type=t;changed()}",t); await pg.click('#bDrive'); await pg.keyboard.down('ArrowUp'); await pg.wait_for_timeout(900); await pg.keyboard.down('ArrowRight'); await pg.wait_for_timeout(700); await pg.keyboard.up('ArrowRight'); await pg.keyboard.up('ArrowUp'); await pg.keyboard.press('KeyX')
            print('drive',t,await J("(()=>{const m=mainSim();return[+m.x.toFixed(2),+m.y.toFixed(2),+m.h.toFixed(2),+(m.sp*3.6).toFixed(1),sigOf(m)]})()")); await pg.click('#bDrive')
        # màn hình điện thoại
        await pg.set_viewport_size({'width':390,'height':800}); await J("()=>{buildTemplate('city');changed();fitStart()}"); await pg.wait_for_timeout(300)
        for t in ['light','popup','camera']:
            await pg.click(f'[data-tab={t}]'); await pg.wait_for_timeout(200)
        print('overflow x',await J('[document.documentElement.scrollWidth,$("#panel").scrollWidth,$("#panel").clientWidth]'))
        await pg.screenshot(path='u_phone.png')
        print('ERRORS',errs[:20]); await b.close()
asyncio.run(main())
