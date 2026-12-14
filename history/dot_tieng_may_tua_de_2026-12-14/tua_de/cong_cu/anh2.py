import sys,io,base64
from playwright.sync_api import sync_playwright
from PIL import Image
T=[None,"ĐÈN ĐỎ, MŨI TÊN XANH: CÓ ĐƯỢC RẼ PHẢI KHÔNG?","Ra khỏi chỗ đỗ mà không nhìn gương thì sao?"]
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1300,'height':850});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///C:/Users/Admin/AppData/Local/Temp/claude/s/567370668345/scratchpad/td/dung/app.html');g.wait_for_timeout(1200)
    g.evaluate("t=>{S=JSON.parse(t);migrate();S.tuaDe.on=true;reset()}",open('canh.json',encoding='utf8').read())
    def c(t,ti,fr='doc'):
        u=g.evaluate("([t,ti,fr])=>{S.rec.frame=fr;S.tuaDe.chu=ti||'';reset();tdT=t;playing=true;if(t>=1)tdXong=true;const n=Math.round((t-1)*60);if(n>0){tdT=9;for(let i=0;i<n;i++)step()}renderVideo(false);playing=false;return out.toDataURL('image/png')}",[t,ti,fr]);return Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGB')
    a=[c(t,None) for t in (0,.05,.1,.2,.35,.6,.9,.95,1.02,1.1)];o=Image.new('RGB',(208*10,356),'white')
    for i,m in enumerate(a):o.paste(m.resize((200,356),Image.LANCZOS),(i*208,0))
    o.save('e1.png')
    big=[c(.6,x) for x in T];o=Image.new('RGB',(628*3,1102),'white')
    for i,m in enumerate(big):o.paste(m.resize((620,1102),Image.LANCZOS),(i*628,0))
    o.save('e2.png');c(.6,None,'ngang').resize((1200,675),Image.LANCZOS).save('e3.png');print(er);b.close()
