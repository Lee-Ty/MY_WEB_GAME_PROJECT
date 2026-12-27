# In vị trí, tốc độ từng xe theo giờ và mọi va chạm (CRASH). Dùng để canh giờ phanh, giờ đâm, giờ popup.
# python do_xe.py canh.json <từ giây> <tới giây> <bước> id1,id2,...
import sys
from playwright.sync_api import sync_playwright
js, t0, t1, st, ids = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), float(sys.argv[4]), sys.argv[5].split(',')
from gen_common import ROOT
import os
sys.stdout.reconfigure(encoding='utf8')
html = os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')
JS = r'''([txt,t0,t1,st,ids])=>{S=JSON.parse(txt);migrate();stop();reset();seeking=true;const out=[];let seen={};
 for(let t=t0;t<=t1+1e-6;t+=st){while(T<t-DT/2){step();for(const k in pairHit)if(pairHit[k]&&!seen[k]){seen[k]=1;out.push('  CRASH '+T.toFixed(2)+' '+k)}}
  out.push(t.toFixed(2)+' '+ids.map(id=>{const o=sim.find(o=>o.v.id==id);return o?(id+':'+(o.visible?'':'(an)')+o.x.toFixed(1)+','+o.y.toFixed(1)+' '+(o.sp*3.6).toFixed(0)):id+':?'}).join(' | '))}
 return out}'''
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(); pg.goto('file:///' + html); pg.wait_for_timeout(1000)
    r = pg.evaluate(JS, [open(js, encoding='utf8').read(), t0, t1, st, ids])
    print('\n'.join(r)); b.close()
