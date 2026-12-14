import sys,os,base64
from playwright.sync_api import sync_playwright
from PIL import Image
import io
ts=[float(x) for x in sys.argv[2].split(',')];ms=[int(x) for x in sys.argv[1].split(',')];w=int(os.environ.get('TW',270));tua=os.environ.get('TUA')
APP=os.environ['APP'];im=Image.new('RGB',((w+8)*len(ts),(w*16//9+8)*len(ms)),'white')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={'width':1300,'height':850});er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('file:///'+APP);g.wait_for_timeout(900)
    g.evaluate("t=>{S=JSON.parse(t);migrate();reset()}",open('canh.json',encoding='utf8').read());g.add_script_tag(path='tua_de.js')
    if tua:g.evaluate("t=>S.title=t",tua)
    for j,m in enumerate(ms):
        for i,t in enumerate(ts):
            u=g.evaluate("([m,t])=>{TD.mau=m;if(t<1){TD.t=t;reset()}else{TD.t=9;seek(t-1)}renderVideo(false);return out.toDataURL('image/jpeg',.9)}",[m,t])
            im.paste(Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).resize((w,w*16//9)),(i*(w+8),j*(w*16//9+8)))
    print(er);b.close()
im.save(sys.argv[3])
