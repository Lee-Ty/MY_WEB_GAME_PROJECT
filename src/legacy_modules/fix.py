s=open('app.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
# cửa kính, trục bánh tương phản khi biểu tượng màu trắng
for name in ['car(g,x,y,s,c){','truck(g,c){','bus(g,c){']:
    a=s.index('function '+name); b=s.index('\n',a); line=s[a:b]
    new=line.replace("'#fff'","hole").replace(name,name+"const hole=/^#fff(fff)?$/i.test(c)?'#0b57a4':'#fff';",1)
    s=s[:a]+new+s[b:]
# P.124c-f: tách hai mũi tên
a=s.index("const turnU="); b=s.index("put('p124a'",a)
s=s[:a]+"""const turnU=(g,dir,onlyCar)=>{ring(g);const f=dir=='L'?1:-1,y=onlyCar?-10:0,k=onlyCar?.55:.66;at2(g,13*f,y,k,g=>{g.scale(f,1);uturn(g)});at2(g,-15*f,y,k,A[dir]);if(onlyCar)icon(g,'car',0,21,.52);slash(g)};
"""+s[b:]
rep("icon(g,'car',0,15,.7);at2(g,0,-14,.62,A[d])","icon(g,'car',0,18,.62);at2(g,0,-16,.56,A[d])")
# R.E,10: gạch chéo không đè chữ
rep("stroke(g,[[-40+d,42+d],[40+d,-38+d]],2,INK)","stroke(g,[[-34+d,40+d],[34+d,-28+d]],2,INK)")
# R.411
rep("at2(g,-31,0,.55,RA.e);at2(g,0,0,.7,RA.a);at2(g,31,0,.55,RA.d)","at2(g,-30,0,.42,RA.e);at2(g,0,0,.65,RA.a);at2(g,30,0,.42,RA.d)")
rep("tile(g,'moto',WHITE,-15,.55);icon(g,'bike',0,0,.55)","tile(g,'moto',WHITE,-10,.001);icon(g,'moto',0,-23,.6);icon(g,'bike',0,3,.6)")
# W.243: giữ vạch trong cọc
rep("for(let j=0;j<n;j++)stroke(g,[[-14,-14+j*24-(n-1)*8],[14,-32+j*24-(n-1)*8]],8,RED)","g.save();g.beginPath();g.rect(-14,-44,28,88);g.clip();for(let j=0;j<n;j++)stroke(g,[[-18,-8+j*24-(n-1)*8],[18,-31+j*24-(n-1)*8]],8,RED);g.restore()")
# biển phụ: mũi tên nằm trong khung
rep("const both=(g,v)=>{arr(g,[[0,18],[0,-20]],6,INK);arr(g,[[0,-1],[0,18]],6,INK)};","const both=g=>{arr(g,[[0,5],[0,-13]],5,INK);arr(g,[[0,-5],[0,13]],5,INK)};")
rep("const SD={a:g=>arr(g,[[0,18],[0,-18]],7,INK),","const SD={a:g=>arr(g,[[0,16],[0,-10]],6,INK),")
rep("c:g=>arr(g,[[0,-18],[0,18]],7,INK),","c:g=>arr(g,[[0,-16],[0,10]],6,INK),")
rep("sp(g=>arr(g,[[0,-20],[0,16]],11,INK),50)","sp(g=>arr(g,[[0,-18],[0,5]],9,INK),50)")
rep("arr(g,[[-30,16],[-30,-14]],5,INK)","arr(g,[[-30,16],[-30,-10]],5,INK)")
rep("put('s510a',pt(['CHÚ Ý','ĐƯỜNG TRƠN CÓ BĂNG TUYẾT'],56,12),true)","put('s510a',pt(['CHÚ Ý ĐƯỜNG TRƠN','CÓ BĂNG TUYẾT'],56,10),true)")
# chỉ dẫn, cao tốc: chống chồng chữ và tràn khung
rep("wa(g,[[-24,30],[-24,-28]],7);wa(g,[[-24,10],[-8,-4],[4,-6]],6);txt(g,v,24,-12,12,WHITE,44);txt(g,'1000 m',24,14,13,WHITE,44)","wa(g,[[-28,30],[-28,-19]],6);wa(g,[[-28,14],[-16,2],[-8,0]],5);txt(g,v,23,-10,12,WHITE,44);txt(g,'1000 m',23,14,13,WHITE,44)")
rep("at2(g,-26,-6,.5,g=>motorway(g));txt(g,'CT.01',20,-14,16,WHITE,48);txt(g,'500 m',20,10,16,WHITE,48)","at2(g,-27,0,.4,g=>motorway(g));txt(g,'CT.01',21,-12,15,WHITE,44);txt(g,'500 m',21,12,15,WHITE,44)")
rep("at2(g,-26,0,.5,g=>motorway(g));txt(g,'CT.01',18,0,16,WHITE,50)","at2(g,-27,0,.4,g=>motorway(g));txt(g,'CT.01',21,-6,15,WHITE,44)")
rep("wa(g,[[-18,30],[-18,-28]],8);wa(g,[[-18,18],[4,-2],[20,-14]],8)","wa(g,[[-18,30],[-18,-18]],7);wa(g,[[-18,18],[2,0],[15,-9]],7)")
rep("wa(g,[[8,30],[8,10],[-24,10],[-24,-14],[8,-14],[8,-30]],7);stroke(g,[[8,10],[8,-14]],4,RED);txt(g,'ĐƯỜNG TRÁNH',22,22,8,WHITE,46)","wa(g,[[8,14],[8,4],[-24,4],[-24,-16],[8,-16],[8,-22]],6);stroke(g,[[8,4],[8,-16]],4,RED);txt(g,'ĐƯỜNG TRÁNH',0,25,10,WHITE,84)")
open('app.html','w').write(s)
