# Khung của mình với camera đặt tay để cùng bố cục với khung mẫu
import sys,base64,json
from playwright.sync_api import sync_playwright
J=open('raw/video13.json',encoding='utf8').read()
shots=json.loads(sys.argv[1])  # [[tên, t, camx, camy, zoom], ...]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///C:/Users/Admin/AppData/Local/Temp/claude/s/563064596841/scratchpad/build11/app_lf.html');pg.wait_for_timeout(900)
    for nm,t,x,y,z in shots:
        img=pg.evaluate('''([j,t,x,y,z])=>{S=JSON.parse(j);migrate();stop();reset();seeking=true;while(T<t)step();seeking=false;renderVideo(false,{cam:{x,y,z}});return out.toDataURL('image/jpeg',.8)}''',[J,t,x,y,z])
        open('out/my_'+nm+'.jpg','wb').write(base64.b64decode(img.split(',')[1]))
    print('lỗi JS',errs);b.close()
