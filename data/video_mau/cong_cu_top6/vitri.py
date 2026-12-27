"""vitri.py canh.json giây id...: in JSON {id: [x, y, hướng]} lúc đó (dùng để dừng hình, v60.py)"""
import sys, json, os
from playwright.sync_api import sync_playwright
from gen_common import ROOT
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(700)
    print(json.dumps(g.evaluate('''([t,T1,ids])=>{S=JSON.parse(t);migrate();stop();reset();seeking=true;while(T<T1-DT/2)step();seeking=false;return Object.fromEntries(ids.map(i=>{const o=sim.find(o=>o.v.id==i);return[i,[o.x,o.y,o.h]]}))}''', [open(sys.argv[1], encoding='utf8').read(), float(sys.argv[2]), sys.argv[3:]]))); b.close()
