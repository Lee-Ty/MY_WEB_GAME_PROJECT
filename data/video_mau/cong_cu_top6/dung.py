"""In giờ đầu tiên mỗi xe dừng hẳn (tốc độ < 1) sau khi đã chạy, và giờ chạy lại. python dung.py canh.json id1,id2 [tới giây]"""
import sys, json, os
from playwright.sync_api import sync_playwright
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
js, ids = sys.argv[1], sys.argv[2].split(','); t1 = float(sys.argv[3]) if len(sys.argv) > 3 else 0
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(900)
    r = g.evaluate('''([t,ids,t1])=>{S=JSON.parse(t);migrate();stop();reset();seeking=true;const st={},out=[],seen={};const end=t1||S.rec.to;
      while(T<end){step();for(const k in pairHit)if(pairHit[k]&&!seen[k]){seen[k]=1;out.push('VA '+T.toFixed(2)+' '+k)}
      for(const id of ids){const o=sim.find(o=>o.v.id==id);if(!o||!o.visible)continue;const s=o.sp*3.6,q=st[id]||(st[id]={m:0,d:0});
        if(s>5)q.m=1;if(q.m&&!q.d&&s<1){q.d=1;out.push('DỪNG '+id+' '+T.toFixed(2)+' tại '+o.x.toFixed(1)+','+o.y.toFixed(1))}
        if(q.d&&s>2){q.d=0;out.push('CHẠY '+id+' '+T.toFixed(2)+' tại '+o.x.toFixed(1)+','+o.y.toFixed(1))}}}
      seeking=false;return out}''', [open(js, encoding='utf8').read(), ids, t1])
    print('\n'.join(r)); b.close()
