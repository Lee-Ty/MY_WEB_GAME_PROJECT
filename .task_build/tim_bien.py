"""Tìm biển có sẵn trong app: python tim_bien.py "cấm dừng" | python tim_bien.py P.127   -> in mã (sid), biến thể, tên."""
import sys, os
from playwright.sync_api import sync_playwright
from gen_common import ROOT
sys.stdout.reconfigure(encoding='utf8')
with sync_playwright() as p:
    b = p.chromium.launch(); g = b.new_page(); g.goto('file:///' + os.environ.get('APP', ROOT + '/app/sa-ban-giao-thong.html')); g.wait_for_timeout(700)
    for r in g.evaluate("q=>{q=q.toLowerCase();return SIGNS.filter(d=>(d.id+' '+d.code+' '+d.name).toLowerCase().includes(q)).map(d=>[d.id,d.vars.join(',')||'(không)',d.name])}", sys.argv[1]): print(' | '.join(r))
    b.close()
