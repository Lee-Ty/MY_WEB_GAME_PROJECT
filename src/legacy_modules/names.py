s=open('app.html').read()
js="""/* ý nghĩa riêng của từng biến thể (đã tra được) */
const VNAME={};
const vn=(code,letters,list)=>list.split('|').forEach((t,i)=>VNAME[norm(code+letters[i])]=t);
vn('P.103','abc','Cấm xe ô tô|Cấm xe ô tô rẽ trái|Cấm xe ô tô rẽ phải');
vn('P.106','abc','Cấm xe ô tô tải|Cấm ô tô tải theo khối lượng chở ghi trên biển|Cấm xe chở hàng nguy hiểm');
vn('P.110','ab','Cấm xe đạp|Cấm xe đạp thồ');
vn('P.111','abcd','Cấm xe gắn máy|Cấm xe ba bánh có động cơ|Cấm xe ba bánh có động cơ|Cấm xe ba bánh không động cơ');
vn('P.123','ab','Cấm rẽ trái|Cấm rẽ phải');
vn('P.124','abcdef','Cấm quay đầu xe|Cấm ô tô quay đầu|Cấm rẽ trái và quay đầu|Cấm rẽ phải và quay đầu|Cấm ô tô rẽ trái và quay đầu|Cấm ô tô rẽ phải và quay đầu');
vn('P.131','abc','Cấm đỗ xe|Cấm đỗ xe ngày lẻ|Cấm đỗ xe ngày chẵn');
vn('W.201','ab','Ngoặt nguy hiểm bên trái|Ngoặt nguy hiểm bên phải');
vn('W.202','ab','Nhiều chỗ ngoặt, đầu tiên bên trái|Nhiều chỗ ngoặt, đầu tiên bên phải');
vn('R.301','abcdefgh','Chỉ được đi thẳng|Chỉ được rẽ phải (sau giao lộ)|Chỉ được rẽ trái (sau giao lộ)|Chỉ được rẽ phải (trước giao lộ)|Chỉ được rẽ trái (trước giao lộ)|Đi thẳng và rẽ phải|Đi thẳng và rẽ trái|Rẽ trái và rẽ phải');
vn('R.403','abcdefghk','Đường cho ô tô|Đường cho ô tô, xe máy|Đường cho xe buýt|Đường cho ô tô con|Đường cho xe máy|Đường cho xe máy và xe đạp|Đường cho xe 4 bánh gắn động cơ chở hàng|Đường cho xe 4 bánh gắn động cơ chở người|Đường cho xe 4 bánh gắn động cơ chở hàng, chở người');
const vname=(d,v)=>VNAME[signKey(d,v)]||d.name;
"""
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a,s.count(a)); s=s.replace(a,b)
rep("/* thư viện trong tab Map */",js+"\n/* thư viện trong tab Map */")
rep("""title="${esc(d.code+v+' '+d.name)}">""","""title="${esc(d.code+v+' '+vname(d,v))}">""")
rep("""<span>${esc(d.name)}</span></button>""","""<span>${esc(vname(d,v))}</span></button>""")
rep("""${esc(signCode(d,signUI.variant))}</b><br>${esc(d.name)}""","""${esc(signCode(d,signUI.variant))}</b><br>${esc(vname(d,signUI.variant))}""")
rep("""<small>${d?esc(d.name):''}</small>""","""<small>${d?esc(vname(d,o.variant)):''}</small>""")
rep("if(q?!(plain(d.code+' '+d.name)","if(q?!(plain(d.code+' '+d.name+' '+d.vars.map(v=>vname(d,v)).join(' '))")
rep("&&!plain(d.name).includes(q))","&&!plain(vname(d,v)).includes(q))")
open('app.html','w').write(s)
t=open('t5.py').read().replace("let n=d.name;","let n=vname(d,v);")
open('t5.py','w').write(t)
