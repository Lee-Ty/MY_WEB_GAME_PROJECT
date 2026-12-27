import sys,os
from playwright.sync_api import sync_playwright
R=os.environ['SABAN_ROOT']
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.on('dialog',lambda d:d.accept()); g.goto('file:///'+R+'/app/sa-ban-giao-thong.html'); g.wait_for_timeout(700)
    for f in sys.argv[1:]:
        r=g.evaluate('''t=>{S=JSON.parse(t);migrate();stop();reset();renderVideo(false);const M={};let id='',d0=dodgeLamps;const a0=activeFx;dodgeLamps=function(x,y,a,b,W,H,c){const X=d0(x,y,a,b,W,H,c);if(Math.abs(X-x)>12&&Math.abs(a/b-1.15)<.01){const k=Math.floor(T);M[k]=Math.max(M[k]||0,Math.round(Math.abs(X-x)))}return X};
          seeking=true;while(T<S.rec.to){for(let i=0;i<9;i++)step();if(activeFx().some(e=>e.f.type=='x'||e.f.type=='v'))renderVideo(false)}seeking=false;dodgeLamps=d0;return M}''',open(f,encoding='utf8').read())
        if r: print(os.path.basename(f),r,flush=True)
    b.close()
