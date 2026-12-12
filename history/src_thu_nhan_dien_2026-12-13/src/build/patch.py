import re,sys
src=open('app_v5.html',encoding='utf-8').read()
def read(n): return open(n,encoding='utf-8').read()
def sub(old,new,count=1):
    global src
    assert src.count(old)>=1, 'missing: '+old[:80]
    src=src.replace(old,new,count)
def cut(start,end,new=''):
    """replace from start marker (inclusive) to end marker (exclusive)"""
    global src
    i=src.index(start); j=src.index(end,i)
    src=src[:i]+new+src[j:]

# ---- CSS và HTML ----
sub('#tabs{display:flex;gap:4px;padding:6px}#tabs button{flex:1;padding:6px 2px}',
 '#tabs{display:flex;flex-wrap:wrap;gap:4px;padding:6px}#tabs button{flex:1 1 22%;padding:5px 2px}\ndetails{border:1px solid #353b48;border-radius:8px;margin:8px 0;padding:0 8px}details[open]{padding-bottom:8px}summary{cursor:pointer;color:#7fe0ad;font-weight:600;padding:7px 0}details details{margin:6px 0;background:#ffffff08}details details summary{color:#cfe9dc;font-weight:500}\ntextarea{font:inherit;color:inherit;background:#2a2e38;border:1px solid #444a58;border-radius:7px;padding:6px 8px;width:100%;resize:vertical}.ta{margin:6px 0}\n.hrow{display:flex;gap:6px;align-items:center}.hrow label{flex:1}.hrow label select{width:190px}\n.sgrid2{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;max-height:260px;overflow:auto;margin:6px 0}.sgrid2 small{grid-column:1/-1}\n#camSel{max-width:150px;padding:6px 4px}')
sub('<button id="bCam">🎥 Theo xe</button>','<button id="bCam">🎥 Theo xe</button><select id="camSel" title="Camera theo xe nào"></select><button id="bFrame" title="Xem và sửa đúng khung sẽ xuất">🖼 Khung xuất</button><button id="bTl" title="Hiện hoặc ẩn thanh thời gian">🕒 Thời gian</button>')
sub('<div id="stage"><canvas id="cv"></canvas>','<div id="stage"><canvas id="cv"></canvas><canvas id="tl"></canvas>')
sub('canvas#cv{position:absolute;inset:0;width:100%;height:100%;touch-action:none}','canvas#cv{position:absolute;left:0;top:0;width:100%;height:calc(100% - 104px);touch-action:none}#tl{position:absolute;left:0;bottom:0;width:100%;height:104px;border-top:1px solid #333;touch-action:none;display:block}body.tloff canvas#cv{height:100%}body.tloff #tl{display:none}')
sub('#pad{position:absolute;left:0;right:0;bottom:8px;','#pad{position:absolute;left:0;right:0;bottom:112px;')
sub('</style>','body.tloff #pad{bottom:8px}\n</style>')
sub('<button data-h="1">📢</button>','<button data-s="H">⚠</button><button data-h="1">📢</button>')
sub("bus:{n:'Xe buýt',l:9,w:2.5}};","bus:{n:'Xe buýt',l:9,w:2.5},bike:{n:'Xe đạp',l:1.75,w:.65},ped:{n:'Người đi bộ',l:.6,w:.65},army:{n:'Xe quân sự',l:6.8,w:2.4},police:{n:'Xe công an',l:4.7,w:1.9},ambulance:{n:'Xe cứu thương',l:5.4,w:2.05},fire:{n:'Xe cứu hỏa',l:8.4,w:2.5}};")

# ---- cảnh mẫu: thêm một popup mẫu ----
sub("const s={title:'MUỐN RẼ PHẢI Ở NGÃ TƯ?',tip:'',mainId:main.id,",
 "const s={title:'MUỐN RẼ PHẢI Ở NGÃ TƯ?',tip:'',mainId:main.id,popups:[{id:'demo1',on:true,t:0,dur:0,atEnd:true,pos:'bottom',theme:'tip',title:'MẸO KHI RẼ PHẢI',signs:[],law:'',autoLaw:true,body:'Bật xi nhan phải sớm, chuyển sang làn phải khi vạch còn đứt, rồi mới rẽ.',size:1,bar:false}],")

# ---- hình học ----
sub("const hw=r=>r.lanes*LW+.4;\n","")
sub("if(o.k=='tree'){g.fillStyle='#4f9144';g.beginPath();g.arc(0,0,2,0,7);g.fill();g.fillStyle='#68aa56';g.beginPath();g.arc(-.5,-.5,1.1,0,7);g.fill()}",
    "if(o.k=='tree'){g.fillStyle='#5c6658';g.beginPath();g.arc(0,0,2,0,7);g.fill();g.strokeStyle='#414a42';g.lineWidth=.09;g.stroke();g.fillStyle='#879077';g.beginPath();g.arc(-.45,-.48,1.12,0,7);g.fill();g.strokeStyle='#d0c9b4';g.lineWidth=.045;g.stroke();for(let a=0;a<6;a++){const q=a*Math.PI/3;g.fillStyle=a%2?'#697660':'#9aa087';g.beginPath();g.arc(Math.cos(q)*1.34,Math.sin(q)*1.34,.43,0,7);g.fill()}g.fillStyle='#5d5143';g.beginPath();g.arc(.25,.3,.24,0,7);g.fill()}")
sub("else if(o.k=='house'){g.fillStyle=['#ae5246','#80939f','#96423a','#a09a94'][o.id.charCodeAt(0)%4];g.fillRect(-2.3,-3,4.6,6);g.strokeStyle='#6b574c';g.lineWidth=.15;g.strokeRect(-2.3,-3,4.6,6)}",
    "else if(o.k=='house'){const c=['#a87967','#879397','#936d61','#aaa79e'][o.id.charCodeAt(0)%4];g.fillStyle='#00000028';rr(g,-2.08,-2.78,4.6,6,.28);g.fillStyle='#6c6258';rr(g,-2.3,-3,4.6,6,.28);g.fillStyle=c;rr(g,-2.18,-2.88,4.36,5.76,.24);g.strokeStyle='#575e59';g.lineWidth=.09;rrPath(g,-2.18,-2.88,4.36,5.76,.24);g.stroke();g.fillStyle='#c1b69f';rr(g,-1.72,-2.42,3.44,2.8,.18);g.strokeStyle='#ece4d3';g.lineWidth=.055;g.stroke();line(g,-1.72,-2.15,1.72,-2.15,.08,'#786d61');g.fillStyle='#62736b';rr(g,-.42,.45,.84,1.35,.12);g.fillStyle='#3d514a';rr(g,-.26,.65,.52,.65,.08);g.fillStyle='#e9dfc9';rr(g,-1.7,.55,.65,.55,.1);rr(g,1.05,.55,.65,.55,.1);line(g,-1.56,.83,-1.19,.83,.04,'#65736b');line(g,1.19,.83,1.56,.83,.04,'#65736b')}")

# ---- phong cách mô hình giao thông đô thị Việt Nam đương đại ----
# Dáng sedan: tách ca-pô/khoang kính/cốp, có viền kính, tay nắm và cản theo cùng một nét.
sub("  qp(g,[[-bw*.4,-l*.12],[-bw*.2,-l*.185],[bw*.2,-l*.185],[bw*.4,-l*.12],[bw*.36,-l*.045],[-bw*.36,-l*.045]],'#1d2838');\n  qp(g,[[-bw*.36,l*.34],[bw*.36,l*.34],[bw*.32,l*.405],[-bw*.32,l*.405]],'#1d2838');",
"  qp(g,[[-bw*.4,-l*.12],[-bw*.2,-l*.185],[bw*.2,-l*.185],[bw*.4,-l*.12],[bw*.36,-l*.045],[-bw*.36,-l*.045]],'#263942');\n  qp(g,[[-bw*.36,l*.34],[bw*.36,l*.34],[bw*.32,l*.405],[-bw*.32,l*.405]],'#263942');")
sub("  g.fillStyle=shade(col,.2);rr(g,-bw*.36,-l*.04,bw*.72,l*.37,.17);\n  for(const s of [-1,1])line(g,s*bw*.27,-l*.01,s*bw*.27,l*.3,.045,'#00000038');\n  lamps(g,bw,l)},",
"  g.fillStyle=shade(col,.16);rr(g,-bw*.36,-l*.035,bw*.72,l*.34,.18);\n  // kính liền mạch bo theo mui và cột A, viền mảnh tách khỏi thân xe\n  qp(g,[[-bw*.365,-l*.115],[-bw*.23,-l*.17],[bw*.23,-l*.17],[bw*.365,-l*.115],[bw*.34,-l*.055],[-bw*.34,-l*.055]],'#263942');\n  qp(g,[[-bw*.34,l*.29],[bw*.34,l*.29],[bw*.365,l*.345],[-bw*.365,l*.345]],'#263942');\n  line(g,-bw*.34,-l*.048,bw*.34,-l*.048,.035,'#d8ded2');line(g,-bw*.34,l*.27,bw*.34,l*.27,.035,'#d8ded2');\n  for(const s of [-1,1]){line(g,s*bw*.27,-l*.01,s*bw*.27,l*.25,.04,'#d1c8b5');rr(g,s*(bw/2-.015),-l*.17,.22,.36,.08);rr(g,s*bw*.385,.02,.12,.24,.045);g.fillStyle='#eee7d7';rr(g,s*bw*.32,-l*.48,.18,.12,.045);g.fillStyle='#a95e52';rr(g,s*bw*.32,l*.46,.18,.11,.04)}\n  line(g,-bw*.31,-l*.32,bw*.31,-l*.32,.025,'#ffffff66');line(g,-bw*.3,l*.39,bw*.3,l*.39,.025,'#ffffff55');lamps(g,bw,l)},")
# Xe máy kiểu scooter đô thị: ốp chân, yếm trước, yên, tay lái và cụm đèn thành các khối đọc được từ trên.
sub("  g.fillStyle='#191b20';rr(g,-.13,.12,.26,.54,.12);g.fillStyle='#b91c26';rr(g,-.08,.72,.16,.09,.04);",
"  g.fillStyle='#22272a';rr(g,-.17,.12,.34,.6,.13);g.fillStyle=shade(col,.2);rr(g,-.2,-.04,.4,.39,.15);g.strokeStyle='#313b3b';g.lineWidth=.045;g.strokeRect(-.14,.17,.28,.39);g.fillStyle='#a45f52';rr(g,-.09,.72,.18,.1,.045);g.fillStyle='#eee4ca';rr(g,-.09,-.46,.18,.13,.055);")
sub("  body(g,g=>{g.moveTo(-.09,-.17);g.quadraticCurveTo(0,-.27,.09,-.17);g.lineTo(.1,.12);g.lineTo(-.1,.12)},paint(g,.22,col));\n  line(g,-.47,.2,.47,.2,.075,'#23262d');",
"  body(g,g=>{g.moveTo(-.09,-.17);g.quadraticCurveTo(0,-.27,.09,-.17);g.lineTo(.1,.12);g.lineTo(-.1,.12)},paint(g,.22,col));\n  qp(g,[[-.11,-.13],[.11,-.13],[.14,.02],[-.14,.02]],'#f0e7d0');line(g,-.47,.2,.47,.2,.075,'#343d3c');")
sub("  g.fillStyle='#48566f';g.beginPath();g.ellipse(0,.2,.35,.21,0,0,7);g.fill();\n  g.fillStyle='#f2f3f5';g.beginPath();g.arc(0,.1,.23,0,7);g.fill();g.strokeStyle='#00000055';g.lineWidth=.04;g.stroke();g.fillStyle='#1d2838';g.beginPath();g.arc(0,.08,.18,Math.PI*1.12,Math.PI*1.88);g.fill()},",
"  g.fillStyle='#4b5651';g.beginPath();g.moveTo(-.27,.05);g.quadraticCurveTo(0,-.03,.27,.05);g.lineTo(.22,.39);g.quadraticCurveTo(0,.52,-.22,.39);g.closePath();g.fill();g.strokeStyle='#323b38';g.lineWidth=.04;g.stroke();\n  line(g,-.2,.24,.2,.24,.035,'#d9d0bb');\n  g.fillStyle='#e5dfd0';g.beginPath();g.arc(0,.02,.2,0,7);g.fill();g.strokeStyle='#424b47';g.lineWidth=.045;g.stroke();g.fillStyle='#394441';g.beginPath();g.ellipse(0,-.025,.15,.1,0,Math.PI,Math.PI*2);g.fill();\n  g.fillStyle='#353a36';rr(g,-.19,.36,.13,.15,.05);rr(g,.06,.36,.13,.15,.05)},")
# Xe tải thùng: gân thùng có đầu bo, khoang lái riêng và các đèn góc rõ hơn.
sub("  for(let i=1;i<6;i++)line(g,-bw*.43,-l*.21+i*l*.117,bw*.43,-l*.21+i*l*.117,.045,'#00000025');\n  lamps(g,bw,l)},",
"  for(let i=1;i<6;i++)line(g,-bw*.43,-l*.21+i*l*.117,bw*.43,-l*.21+i*l*.117,.055,'#7d8583');\n  line(g,-bw*.43,-l*.21,bw*.43,-l*.21,.075,'#eef0e8');line(g,-bw*.43,l*.49,bw*.43,l*.49,.08,'#727b79');\n  for(const s of [-1,1]){g.fillStyle='#eee4ca';rr(g,s*bw*.39,-l*.49,.16,.13,.04);g.fillStyle='#a45f52';rr(g,s*bw*.39,l*.48,.16,.12,.04)}\n  lamps(g,bw,l)},")
# Xe buýt thành khối transit: dải kính liên tục, cửa lên xuống, cửa sổ chia nhịp đều.
sub("  for(const s of [-1,1])for(let i=0;i<7;i++){g.fillStyle='#1d2838';g.fillRect(s*bw*.43-.08,-l*.3+i*l*.105,.16,l*.086)}\n  g.fillStyle=shade(col,.26);rr(g,-bw*.34,-l*.31,bw*.68,l*.74,.24);\n  g.fillStyle=shade(col,-.12);for(const y of [-.2,.13])rr(g,-bw*.22,l*y,bw*.44,l*.16,.14);\n  g.fillStyle='#1d2838';g.fillRect(-bw*.36,l*.452,bw*.72,.2);",
"  g.fillStyle=shade(col,.19);rr(g,-bw*.34,-l*.31,bw*.68,l*.74,.25);\n  g.fillStyle='#263942';rr(g,-bw*.34,-l*.37,bw*.68,l*.68,.18);\n  for(let i=0;i<6;i++){const y=-l*.31+i*l*.105;g.fillStyle='#96a6a0';rr(g,-bw*.32,y,bw*.64,.035,.015)}\n  g.fillStyle='#ddd5c2';rr(g,bw*.20,-l*.29,bw*.11,l*.52,.06);line(g,bw*.22,-l*.26,bw*.29,-l*.26,.035,'#596762');\n  g.fillStyle='#263942';rr(g,-bw*.23,-l*.485,bw*.46,l*.045,.05);rr(g,-bw*.3,l*.44,bw*.6,.04,.04);\n  for(const s of [-1,1]){g.fillStyle='#eee4ca';rr(g,s*bw*.34,-l*.48,.16,.12,.035);g.fillStyle='#a45f52';rr(g,s*bw*.34,l*.46,.16,.11,.035)}")

# ---- đường đi ----
sub("const AXLE={car:{f:.31,r:.31},","const AXLE={bike:{f:.33,r:.33},ped:{f:0,r:0},army:{f:.34,r:.27},police:{f:.31,r:.31},ambulance:{f:.32,r:.28},fire:{f:.34,r:.27},car:{f:.31,r:.31},")
sub("function buildPath(pts,ext=0){\n const key=ext+'|'+","function buildPath(pts,ext=0,smooth=1.1,corner=6){\n const key=ext+'|'+smooth+'|'+corner+'|'+")
sub("k=Math.min(6,d1/2,d2/2);","k=Math.min(corner,d1/2,d2/2);")
sub("const SG=1.1/step,","const SG=smooth/step,")
sub("const pathOf=v=>buildPath(v.pts,frontOff(v));","const pathOf=v=>v.type=='ped'?buildPath(v.pts,0,.3,1):v.type=='bike'?buildPath(v.pts,frontOff(v),.8,4):buildPath(v.pts,frontOff(v));")
sub("function followPath(o){","function followPath(o){if(o.v.type=='ped'){const q=at(o.path,o.s);o.x=q.x;o.y=q.y;o.h=q.h;o.wheel=0;return}\n ")

# ---- âm thanh ghi lại khi xuất từng khung, vòng lặp ----
sub("{if(!AC||!buf)return;if(!loop&&offset>=buf.duration)return;","{if(!AC||!buf)return;if(capture){capture.push({buf,at:T-capFrom,offset,dur,vol,loop});return}if(!loop&&offset>=buf.duration)return;")
sub("function startAudio(){audioOn=true;","function startAudio(){audioOn=true;resumeLoops();")
sub("function loop(now){acc+=","function loop(now){if(exporting){last=now;requestAnimationFrame(loop);return}acc+=")
sub("while(acc>=DT){step();acc-=DT}}","while(acc>=DT){step();acc-=DT}if(recording&&recStop>0&&T>=recStop-1e-6){endRec();playing=false;say('Đã quay xong đoạn đã chọn');ui()}}")
# ---- mô phỏng ----
# số làn lệch (lanesA/lanesB): vạch dừng lùi theo bề rộng thật của chiều đường cắt ngang ở phía xe tới; wR/wL là nửa bề rộng bên phải/trái của xe
sub("dist=hw(other)+CW,","dist=hwS(other,axis=='v'?-dy:-dx)+CW,")
sub("w:hw(road)})}return out}","w:hw(road),wR:hwS(road,axis=='v'?-dy:dx),wL:hwS(road,axis=='v'?dy:-dx)})}return out}")
sub("runFx=[];stopAudio();APS=approaches();","runFx=[];stopAudio();APS=approaches();CTRL=buildCtrls();popClosed=new Set();popEnd=null;")
sub("if(mode=='drive'){const m=mainSim();if(m){m.manual=true;m.visible=true;m.sig=''}}}","if(mode=='drive'){const m=mainSim();if(m){m.manual=true;m.visible=true;m.sig=''}}\n camReset()}")
cut("function ahead(o){","function stepAuto(o){", r"""function ahead(o){ // khoảng trống tới vật cản phía trước: xe cùng chiều, và người đi bộ đang hoặc sắp bước vào làn
 let best=1e9;const avoidOn=!!(S.crash&&S.crash.avoid),c=Math.cos(o.h),s=Math.sin(o.h),A=TYPES[o.v.type],walker=o.v.type=='ped';
 for(const q of sim){if(q===o||!q.visible)continue;const ped=q.v.type=='ped';if(walker&&!ped)continue;const cut=!walker&&!ped&&avoidOn&&Math.cos(q.h-o.h)<.5,crossing=(ped&&!walker)||cut;if(!crossing&&Math.cos(q.h-o.h)<.5)continue;
  const B=TYPES[q.v.type],lim=cut?(A.w+B.w)/2+.4:crossing?A.w/2+.9:(A.w+B.w)/2+(walker?0:.15),cq=Math.cos(q.h),sq=Math.sin(q.h);
  for(const ahead_ of crossing?[0,.7,1.4]:[0]){const dx=q.x+cq*q.sp*ahead_-o.x,dy=q.y+sq*q.sp*ahead_-o.y,f=dx*c+dy*s,l=Math.abs(-dx*s+dy*c);
   if(f>0&&l<lim)best=Math.min(best,f-(A.l+B.l)/2-(crossing?.5:0))}}return best}
""")
old_light=src[src.index(" if(v.obey)for(const a of APS){"):src.index(" if(v.keep){const g=ahead(o);")]
sub("let target=Math.max(0,+v.pts[o.i+1].v/3.6);const BR=4;","let target=Math.max(0,+v.pts[o.i+1].v/3.6)*envSpeed(v);const BR=envBR();")
sub("target=Math.min(target,Math.sqrt(2*BR*Math.max(0,g-1.2)))","target=Math.min(target,Math.sqrt(2*BR*Math.max(0,g-1.2-envGap())))")
sub(old_light,""" if(v.obey&&!sirenOn(o))for(const C of CTRL){const d=stopDist(C,o,o.x,o.y,o.h);if(d===null||d<-.3||d>40)continue;const st=effState(C,turnOf(o,C,d),T);
  if(st.c=='R'||(st.c=='Y'&&d>o.sp*o.sp/(2*BR)))target=Math.min(target,Math.sqrt(2*BR*Math.max(0,d-.4)));else if(st.c=='F'&&d<12&&v.type!='ped')target=Math.min(target,20/3.6)}
""")
sub("const front=TYPES[v.type].l/2,fx=o.x+Math.cos(o.h)*front,fy=o.y+Math.sin(o.h)*front;\n","") if "const front=TYPES[v.type].l/2,fx=o.x+Math.cos(o.h)*front,fy=o.y+Math.sin(o.h)*front;\n" in src else None
sub("function stepManual(o){\n",r"""function stepManual(o){
 if(o.v.type=='ped'){let acc=keys.up?3:-2.5;if(keys.down)acc=-8;o.sp=clamp(o.sp+acc*DT,0,7/3.6);o.h+=((keys.right?1:0)-(keys.left?1:0))*2.4*DT;o.x+=Math.cos(o.h)*o.sp*DT;o.y+=Math.sin(o.h)*o.sp*DT;o.wheel=0;o.sig='';
  o.trace.push([+o.x.toFixed(3),+o.y.toFixed(3),+o.h.toFixed(4),+o.sp.toFixed(2),'',0,0]);o.honk=false;return}
""")
sub("o.sp=clamp(o.sp+acc*DT,0,60/3.6);","o.sp=clamp(o.sp+acc*DT,0,(o.v.type=='bike'?25:60)/3.6);")
cut("function judge(o,px,py){","/* ---------- vẽ ---------- */",r"""function judge(o,px,py){ // chỉ chấm lỗi cho xe chính
 if(!o||!o.visible)return;const I=inters(),ped=o.v.type=='ped';
 const once=(key,on,msg)=>{if(on&&!o.hit[key])violate(msg);o.hit[key]=on};
 // đổi làn, đè vạch, dải phân cách, làn xe buýt
 let cur=null;if(!ped)for(const r of S.roads){const u=r.dir=='v'?o.x-r.c:o.y-r.c,w=r.dir=='v'?o.y:o.x,al=Math.abs(r.dir=='v'?Math.sin(o.h):Math.cos(o.h));
  if(Math.abs(u)<hw(r)&&w>r.a&&w<r.b&&al>.8&&!I.some(i=>(i.v==r||i.h==r)&&Math.abs(w-(r.dir=='v'?i.y:i.x))<hw(r.dir=='v'?i.h:i.v)+CW)){const m=medH(r);cur={r,w,u,side:u<0?-1:1,n:clamp(Math.floor((Math.abs(u)-m)/LW),0,r.lanes-1)};break}}
 const p=o.lane;if(cur){const r=cur.r,m=medH(r),cuts=roadCuts(r,I),
   // chiều xe đúng với phần đường đang đi (đi bên phải)
   rightSide=(r.dir=='v'?-Math.sin(o.h)*cur.side:Math.cos(o.h)*cur.side)>0;
  once('median',m>0&&Math.abs(cur.u)<m&&!openings(r).some(y=>Math.abs(cur.w-y)<+r.openW/2),'Đi đè lên dải phân cách');
  if(p&&p.r==r){
   if(p.side!=cur.side){if(!m){if(rightSide){if(o.sig!=='R')violate('Trở về làn của mình không bật xi nhan phải')}
      else if(!centerAllows(r,cuts,p.side,cur.w))violate('Đè vạch liền chia hai chiều');else if(o.sig!=='L')violate('Lấn sang chiều ngược lại không bật xi nhan trái')}}
   else if(p.n!=cur.n){
    // làn ngoài (số lớn) nằm bên phải của chiều đi đúng
    const need=(cur.n>p.n)==rightSide?'R':'L',bb=busBand(r,cur.side);
    if(laneSolidAt(r,cuts,cur.side,cur.w))violate('Chuyển làn đè lên vạch liền');else if(o.sig!==need&&!(bb&&r.busLine=='solid'))violate('Chuyển làn không bật đúng xi nhan')}}
  const bb=busBand(r,cur.side);if(bb&&r.busLine!='dash'&&cur.n==bb.idx&&o.v.type!='bus')o.busT=(o.busT||0)+DT;else o.busT=0;once('bus',o.busT>1.2,'Đi vào làn dành riêng cho xe buýt')}
 else once('median',false,'');
 o.lane=cur;
 if(!ped){const here={x:o.x,y:o.y},inBox=I.some(i=>i.L.box&&Math.abs(o.x-i.x)<hw(i.v)-.3&&Math.abs(o.y-i.y)<hw(i.h)-.3)||S.objs.some(a=>(a.k=='yellowbox'||a.k=='yellowarc')&&hitArea(a,here));
  o.boxT=inBox&&o.sp<.3?(o.boxT||0)+DT:0;once('box',o.boxT>1,'Dừng xe trên vạch mắt võng');
  once('chevron',S.objs.some(a=>a.k=='chevron'&&hitArea(a,here,-.2)),'Đè vạch kênh hóa (xương cá)')}
 // vượt đèn đỏ
 for(const C of CTRL){const d0=stopDist(C,o,px,py,o.h),d1=stopDist(C,o,o.x,o.y,o.h);if(d0===null||d1===null||!(d0>0&&d1<=0))continue;
  if(effState(C,turnOf(o,C,0),T).c=='R'&&!sirenOn(o))violate(ped?'Sang đường khi đèn người đi bộ đỏ':setback(C,o.v.type,C.lo+.1)?'Vượt đèn đỏ (qua vạch dừng ô tô)':'Vượt đèn đỏ')}
 for(const q of sim){if(q===o||!q.visible)continue;const h=overlap(o,q);if(h&&!o.hit[q.v.id])violate('Va chạm với '+q.v.name);o.hit[q.v.id]=h}}
function step(){const m=mainSim(),px=m?m.x:0,py=m?m.y:0,t0=T;for(const o of sim){o.pv=[o.x,o.y,o.h,o.wheel];o.psp=o.sp}T+=DT;cueAudio(t0);for(const o of sim)o.manual?stepManual(o):o.crashed?(o.sp=0):stepAuto(o);judge(m,px,py);detectCrash();popTrackEnd();camStep();cueBlink(t0);cueSiren(t0);cueEnv(t0);trackTrails(t0)}

""")

# ---- vẽ ----
cut("function drawRoads(g){","function drawObj(g,o){")
cut("function drawVehicle(g,o,t){","/* bản ghi cũ không lưu góc lái")
sub("function wantsSpeed(o){const m=VIEW().speed;return o.visible&&(m=='all'||","function wantsSpeed(o){const m=VIEW().speed;return o.visible&&((m=='all'&&o.v.type!='ped')||")
sub("function speedTags(g,W,H,c,k){for(const o of sim){","function speedTags(g,W,H,c,k0){const k=k0*clamp(+VIEW().speedScale||1,.5,2.5);for(const o of sim){")
sub("-(TYPES[o.v.type].l/2+1.6+lift)*c.z-12*k;","-(TYPES[o.v.type].l/2+1.6+lift)*c.z-12*k0-31*(k-k0);")
sub("if(x<-100||x>W+100||y<-50||y>H+50)continue;","if(x<-100||x>W+100||y<-50||y>H+50)continue;x=dodgeLamps(x,y,98*k,31*k,W,H,c);")
sub("const x=W/2+(o.x-c.x)*c.z,hn=","let x=W/2+(o.x-c.x)*c.z;const hn=")
sub("function wantsSpeed(o){","""// nếu bảng tốc độ chạm cụm đèn thì dịch sang ngang
function dodgeLamps(x,y,hwid,hh,W,H,c){const ls=+VIEW().lightScale||LIGHT_DEF,ns=+VIEW().numScale||NUM_DEF;
 for(let pass=0;pass<2;pass++)for(const C of CTRL){if(C.head.hide)continue;const q=C.gantry?gantryLamp(C.gantry,C.panel):{x:C.lx,y:C.ly},k=C.gantry?.75:ls,
   lx=W/2+(q.x-c.x)*c.z,l=lx-1.5*k*c.z,r=lx+(['L','S','R'].some(m=>C.head[m]&&C.head[m].mode!='none')?3.4:1.5)*k*c.z,t=H/2+(q.y-c.y-2.4*k-2.6*ns)*c.z,b=H/2+(q.y-c.y+2.4*k)*c.z;
   if(x+hwid>l&&x-hwid<r&&y+hh>t&&y-hh<b)x=x<(l+r)/2?l-hwid-4:r+hwid+4}
 return x}
function wantsSpeed(o){""")
cut("const LC={G:'#2ee66b',Y:'#ffd21f',R:'#ff3b3b'};\nfunction drawLights","let last=performance.now()",read('render.js'))

# ---- biển báo: nội dung luật ----
sub(" const rv=review()[k]||{};\n"," const rv=review()[k]||{};\n h+=lawBox(d,signUI.variant);\n") if " const rv=review()[k]||{};\n" in src else sub("  const rv=review()[k]||{};\n","  const rv=review()[k]||{};\n  h+=lawBox(d,signUI.variant);\n")
sub("function readImg(file){",r"""function lawBox(d,variant){const k=signKey(d,variant),e=lawEntry(d,variant),box={t:e.text};
 return sec('law','Nội dung luật của biển này',field('',box,'t','area','rows="4" placeholder="Nhập nội dung quy định"',v=>{S.lawEdit=S.lawEdit||{};delete S.lawEdit[k];if(v.trim()&&v.trim()!=lawEntry(d,variant).text)S.lawEdit[k]=v.trim();save();ui()})+`<small>${LAWNOTE[e.src]}</small>`+row(btn('💡 Tạo popup luật từ biển này',()=>popupFromSign(d,variant,'')),e.src=='edit'?btn('↺ Dùng lại nội dung có sẵn',()=>{delete S.lawEdit[k];save();ui()}):''))}
function readImg(file){""")

# ---- hiệu ứng ----
sub("horn:{n:'📢 Bóp còi',dur:.9}};","horn:{n:'📢 Bóp còi',dur:.9},hazard:{n:'⚠ Đèn khẩn cấp',dur:4}};")
sub("runFx.push(f);if(!seeking)playFx(f)}","runFx.push(f);if(!seeking)playFx(f,S.vehicles.find(v=>v.id==vid))}")
sub("v.fx.push({type:val,t:+(T>0?T:+v.start+.5).toFixed(1),dur:FXT[val].dur,snd:''})}","v.fx.push({type:val,t:+(T>0?T:+v.start+.5).toFixed(1),dur:FXT[val].dur,snd:''});if(val=='cam')camFxDef(v.fx.at(-1))}")

# ---- âm thanh ----
cut("function synth(type){","function playBuf(")
cut("function playFx(f){","function playTrack(")
a=src.index("// gọi sau mỗi bước mô phỏng: phát những gì bắt đầu"); b=src.index("function seek(t){",a)
src=src[:a]+src[b:]
cut("/* bảng điều khiển hiệu ứng và âm thanh */","function addAudioFiles(files){",r"""/* bảng điều khiển hiệu ứng */
function fxPanel(v){const ped=v.type=='ped';let h=`<h4>Hiệu ứng đi theo xe này</h4><div class="row">${Object.entries(FXT).filter(([k])=>(!ped||(k!='horn'&&k!='hazard'))&&(k!='siren'||isPrio(v))).map(([k,t])=>`<button data-act="addfx" data-v="${k}">+ ${t.n}</button>`).join('')}</div><small>Hiệu ứng mới bắt đầu tại thời điểm đang xem. Để chọn đúng lúc: bấm Chạy, bấm Dừng, rồi thêm.</small>`;
 const q=()=>{stopAudio();save();ui()};
 (v.fx||[]).forEach((f,i)=>{h+=`<div class="fxbox"><b>${FXT[f.type].n}</b>`+field('Bắt đầu (giây)',f,'t','number','min="0" step="0.1"',x=>{f.t=Math.max(0,x);q()})+field('Kéo dài (giây)',f,'dur','number','min="0.2" step="0.1"',x=>{f.dur=Math.max(.2,x);q()})+(f.type=='hazard'?'':f.type=='siren'?select('Kiểu còi hú',f,'snd',sndFiles(Object.assign({'':'Theo loại xe (tab Âm thanh)'},SIRENS)),q):f.type=='cam'?select('Âm thanh camera',f,'snd',sndFiles({'':'Theo tab Âm thanh',synth:'Tiếng bíp khi quay + tiếng chụp',shutter:'Chỉ tiếng chụp',none:'Tắt tiếng'}),q):select(f.type=='horn'?'Tiếng còi':'Âm thanh',f,'snd',sndFiles(f.type=='horn'?Object.assign({'':'Theo loại xe'},HORNS,{none:'Không tiếng'}):{'':'Mặc định',none:'Không tiếng',synth:'Tiếng có sẵn'}),q))
  +(f.type=='cam'?(camFxDef(f),field('Tên vị trí camera',f,'loc','text','',q)+field('Ngày giờ (dd/mm/yyyy hh:mm:ss)',f,'when','text','',q)+field('Chụp sau (giây)',f,'snap','number','min="0" step="0.1"',q)+field('Chữ trên khung xe (trống = loại xe + tốc độ)',f,'label','text','',q)+field('Chữ sau khi chụp',f,'verdict','text','',q)+field('Hiện chấm đỏ quỹ đạo',f,'dots','check','',q)):'')+(f.type=='flash'?(f.mode=FLASHMODE[f.mode]?f.mode:'two',select('Kiểu đá đèn',f,'mode',FLASHMODE,q)+(f.bright=FLASHBRIGHT[f.bright]?f.bright:'mid',select('Độ sáng',f,'bright',FLASHBRIGHT,q))+'<small>Nháy 1 hoặc 2 cái chỉ dùng khoảng 1 giây đầu. Bật pha liên tục thì sáng suốt thời gian Kéo dài.</small>'):'')+`<div class="row">${pvBtn('fx'+v.id+i,()=>fxClick('viewfx',i))}<button data-act="delfx" data-v="${i}" class="red">Xóa</button></div></div>`});return h}
""")
sub("delete S.audio[val];delete buffers[val];","delete S.audio[val];delete buffers[val];for(const k in S.horns||{})if(S.horns[k]==val)delete S.horns[k];if(S.blink&&S.blink.sound==val)S.blink.sound='tingtong';")

sub("popClosed=new Set();popEnd=null;","popClosed=new Set();popEnd=null;crashes=[];pairHit={};")
sub("g.globalAlpha=al;for(const [lw,col] of [[.3,'#2a2410']","g.globalAlpha=al*clamp(+VIEW().hornAlpha||.6,.1,1);for(const [lw,col] of [[.3,'#2a2410']")
sub("let saveT;function save(){clearTimeout(saveT);","let saveT;function save(){clearTimeout(saveT);if(typeof histQueue=='function')histQueue();")
sub('<button id="bReset">⟲ Về đầu</button>','<button id="bReset">⟲ Về đầu</button><button id="bUndo" title="Hoàn tác (Ctrl+Z)">↶</button><button id="bRedo" title="Làm lại (Ctrl+Y)">↷</button>')
sub('</style>','button:disabled{opacity:.4;cursor:default}\n</style>')
# ---- xe container và người đi bộ lên xe buýt ----
sub("truck:{n:'Xe tải',l:7,w:2.4},","truck:{n:'Xe tải',l:7,w:2.4},container:{n:'Xe container',l:6.2,w:2.5},")
sub("truck:{f:.34,r:.28},bus:{f:.34,r:.28}","truck:{f:.34,r:.28},container:{f:.32,r:.27},bus:{f:.34,r:.28}")
sub("v.type=='bike'?buildPath(v.pts,frontOff(v),.8,4):","v.type=='bike'?buildPath(v.pts,frontOff(v),.8,4):v.type=='container'?buildPath(v.pts,frontOff(v),2,9):")
sub("o.sp+=clamp(target-o.sp,-9*DT,3*DT);","o.sp+=clamp(target-o.sp,(v.type=='container'?-5:-9)*DT,(v.type=='container'?1.4:3)*DT);")
sub("const BR=envBR();","const BR=envBR()*(v.type=='container'?.6:1);")
sub("let acc=keys.up?4:-0.6;if(keys.down)acc=-8;","const heavy=o.v.type=='container';let acc=keys.up?(heavy?1.6:4):-0.6;if(keys.down)acc=heavy?-5:-8;")
sub("if(o.waitLeft>0){o.waitLeft-=DT;o.sp=0;return}","if(o.waitLeft>0){o.waitLeft-=DT;if(v.type=='bus'&&holdBus(o))o.waitLeft=Math.max(o.waitLeft,DT*2);o.sp=0;return}")
sub("for(const q of sim){if(q===o||!q.visible)continue;const ped=q.v.type=='ped';if(walker","for(const q0 of sim){if(q0===o||!q0.visible||aheadSkip(o,q0))continue;for(const q of boxesOf(q0)){const ped=q.v.type=='ped';if(walker")
sub("const B=TYPES[q.v.type],lim=cut","const B=q.dim||TYPES[q.v.type],lim=cut")
sub("best=Math.min(best,f-(A.l+B.l)/2-(crossing?.5:0))}}return best}","best=Math.min(best,f-(A.l+B.l)/2-(crossing?.5:0))}}}return best}")
sub("function corners(o){const A=TYPES[o.v.type],","function corners(o){const A=o.dim||TYPES[o.v.type],")
sub("function overlap(a,b){","function overlap(a,b){return boxesOf(a).some(p=>boxesOf(b).some(q=>overlapBox(p,q)))}\nfunction overlapBox(a,b){")
sub("const h=overlap(o,q);if(h&&!o.hit[q.v.id])","const h=!boardSkip(o,q)&&overlap(o,q);if(h&&!o.hit[q.v.id])")
sub("for(const o of sim)o.manual?stepManual(o):o.crashed?(o.sp=0):stepAuto(o);","for(const o of sim){if(o.boardT!=null){boardStep(o);continue}o.manual?stepManual(o):o.crashed?(o.sp=0):stepAuto(o);if(o.v.type=='container')trailStep(o)}boardCheck();")
sub("if(mode=='drive'){const m=mainSim();if(m){m.manual=true;","for(const o of sim)if(o.v.type=='container')trailInit(o);\n if(mode=='drive'){const m=mainSim();if(m){m.manual=true;")
sub("g.beginPath();g.rect(-w/2,-h/2,w,h)}","g.beginPath();g.rect(-w/2,-h/2,w,h);if(o.v.type=='container'){const z=c.z*scale;g.translate(0,KP*c.z);g.rotate(bendOf(o));g.rect(-(2.5+pad)*z/2,-(FRONT+pad/2)*z,(2.5+pad)*z,(contDim(o.v).len+pad)*z)}}")
# ---- xe bán tải, thoại, vệt đường đi, dấu ✓/✗ trên đèn ----
sub("container:{n:'Xe container',l:6.2,w:2.5},","pickup:{n:'Xe bán tải',l:5.3,w:1.95},container:{n:'Xe container',l:6.2,w:2.5},")
sub("container:{f:.32,r:.27},","container:{f:.32,r:.27},pickup:{f:.31,r:.29},")
sub("if(age>.08)bigMark(g,ty,x,y,size*Math.max(0,backOut((age-.08)/.32))*(1+.035*Math.sin(age*6)));","")
sub("(f.type=='hazard'?'':f.type=='siren'?","(f.type=='hazard'||f.type=='talk'||f.type=='path'||f.type=='flash'?'':f.type=='siren'?")
sub("+(f.type=='cam'?(camFxDef(f),","+fxExtraUI(f,q)+(f.type=='cam'?(camFxDef(f),")
sub("filter(([k])=>(!ped||(k!='horn'&&k!='hazard'))","filter(([k])=>(!ped||(k!='horn'&&k!='hazard'&&k!='path'&&k!='flash'))")
# ---- số P R N D như xe thật; góc lái dùng tốc độ tuyệt đối khi lùi ----
sub("clamp(.6-o.sp*.027,.12,.6)","clamp(.6-Math.abs(o.sp)*.027,.12,.6)")
sub("o.sp=clamp(o.sp+acc*DT,0,(o.v.type=='bike'?25:60)/3.6);","o.pedal=clamp((o.pedal||0)+((keys.up&&!keys.down)?1.5:-3)*DT,0,1);\n const gr=o.gear||'D',mx=(o.v.type=='bike'?25:60)/3.6,mxR=(o.v.type=='bike'?8:12)/3.6,dirG=gr=='D'?1:gr=='R'?-1:0;\n if(gr=='P')o.sp=0;else{if(keys.down)o.sp=o.sp>0?Math.max(0,o.sp-8*DT):Math.min(0,o.sp+8*DT);else if(dirG&&(o.pedal||0)>.02)o.sp+=dirG*(heavy?1.6:4)*o.pedal*DT;else o.sp=o.sp>0?Math.max(0,o.sp-.6*DT):Math.min(0,o.sp+.6*DT);o.sp=clamp(o.sp,-mxR,mx)}")
# ---- ngã tư: bo tròn góc vỉa hè ----
# ---- giao diện v21: thanh công cụ có nhóm, tab lưới, chế độ đơn giản, phím tắt ----
cut('<div id="top">','<div id="main">',r"""<div id="top">
<div class="grp"><button id="bPlay" class="pri" title="Chạy hoặc dừng cảnh (Space)">▶ Chạy</button><button id="bReset" title="Đưa cảnh về giây 0">⟲ Về đầu</button><button id="bDrive" title="Tự lái bằng bàn phím (W A S D, số 1–4)">🎮 Tự lái</button></div>
<div class="grp"><button id="bUndo" title="Hoàn tác (Ctrl+Z)">↶ Hoàn tác</button><button id="bRedo" title="Làm lại (Ctrl+Y)">↷ Làm lại</button></div>
<div class="grp"><button id="bFit" title="Thu toàn bộ map vừa khung hình">⛶ Toàn map</button><button id="bCam" title="Camera bám theo xe đã chọn">🎥 Theo xe</button><select id="camSel" title="Camera theo xe nào"></select><button id="bFrame" title="Xem và sửa đúng khung sẽ xuất">🖼 Khung xuất</button><button id="bSpeed" title="Hiện hoặc ẩn bảng tốc độ">🏷 Tốc độ</button><button id="bTl" title="Hiện hoặc ẩn thanh thời gian">🕒 Thanh thời gian</button></div>
<div class="grp"><button id="bRec" title="Quay video trực tiếp">⏺ Quay video</button></div>
<b id="clock">0.0 giây</b><span id="msg"></span>
<div class="grp end"><button id="bMode" title="Đơn giản: ẩn các tuỳ chỉnh nâng cao. Bấm để đổi">⚙ Đơn giản</button><button id="bHelp" title="Phím tắt (phím ?)">⌨ Phím tắt</button></div>
</div>
""")
sub('</style>', r"""/* ---- giao diện v21 ---- */
#top{gap:6px}
#top .grp{display:flex;gap:5px;align-items:center;padding-right:10px;margin-right:6px;border-right:1px solid #333a48}
#top .grp:last-of-type{border-right:0}
#top .grp.end{margin-left:auto;border-right:0;margin-right:0}
#top button{padding:7px 10px;white-space:nowrap}
#top button.pri{background:#1d8a55;border-color:#35c47d;font-weight:700}
#top #clock{font:600 15px ui-monospace,Consolas,monospace;min-width:104px;text-align:right;padding:0 4px}
#top #msg{flex:1 1 160px;min-width:0;font-size:13px;color:#ffd166;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#side{width:360px}
#tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px}
#tabs button{flex:none;padding:8px 2px;font-size:13px}
#tabs button.on{font-weight:700}
small{font-size:12.5px;color:#bcc3d2}
h4{font-size:15px}
label{font-size:13.5px}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #35c47d;outline-offset:1px}
body:not(.adv) #panel:not(.full) .x-adv{display:none!important}
body:not(.adv) #panel:not(.full) details[data-sec^=ar],body:not(.adv) #panel:not(.full) details[data-sec^=gp],body:not(.adv) #panel:not(.full) details[data-sec=rcenter],body:not(.adv) #panel:not(.full) details[data-sec=rlane],body:not(.adv) #panel:not(.full) details[data-sec=rstop],body:not(.adv) #panel:not(.full) details[data-sec=rbus],body:not(.adv) #panel:not(.full) details[data-sec=rmed],body:not(.adv) #panel:not(.full) details[data-sec=blink],body:not(.adv) #panel:not(.full) details[data-sec=appr]{display:none!important}
#help{position:fixed;inset:0;background:#000b;display:none;align-items:center;justify-content:center;z-index:99;padding:12px}
#help.on{display:flex}
#help>div{background:#1c2029;border:1px solid #444a58;border-radius:12px;padding:14px 18px;width:min(480px,100%);max-height:100%;overflow:auto;line-height:1.5;font-size:14px}
#help table{width:100%;border-collapse:collapse}
#help td{padding:4px 6px;vertical-align:top}
#help td:first-child{white-space:nowrap;width:44%}
#help kbd{background:#2a2e38;border:1px solid #555d6e;border-radius:5px;padding:1px 6px;font:12px ui-monospace,Consolas,monospace}
#help h4{margin-top:6px}
/* ---- nhận diện đô thị Việt Nam đương đại: kem, đá ấm, xanh rêu ---- */
body{background:#e8e5dc;color:#282d2d}
#top{background:#f6f4ee;border-bottom:1px solid #d1ccc0;box-shadow:0 2px 10px #25292312}
#top .grp{border-color:#d8d3c8}
#main{background:#e8e5dc}
#side{background:#f6f4ee;border-color:#d1ccc0;box-shadow:-4px 0 16px #2529230b}
#tabs{background:#eeece5;border-bottom:1px solid #d9d5ca}
#tabs button{background:transparent;border-color:transparent;color:#626862}
#tabs button.on{background:#647867;color:#fff;border-color:#647867}
#panel{color:#303531}
button,input,select,textarea{background:#fdfcf8;color:#303531;border:1px solid #d2cdc1;border-radius:8px}
button:hover{background:#e9e7de;border-color:#a9ae9f}
button.on,#top button.pri{background:#647867;border-color:#526657;color:#fff}
button.red{background:#a45f52;border-color:#8f4c41;color:#fff}
h4,summary{color:#617765}
small{color:#73786f}
details{border-color:#d9d5ca;background:#fbfaf6}
details details{background:#f1efe8}
details details summary{color:#6e7971}
textarea{background:#fdfcf8;color:#303531}
.fxbox{border-color:#d6d1c6}
#help>div{background:#f8f6f0;border-color:#d2cdc1;color:#303531}
#help kbd{background:#eeece5;border-color:#d2cdc1}
button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid #738575}
</style>""")
# ---- biển phụ: có thể lệch ngang/dọc (plateX, plateY tính bằng mét quanh tâm biển) ----
sub(r""" if(o.plate){g.fillStyle=INK;rr(g,-50,76,100,30,3);g.fillStyle='#fff';rr(g,-48,78,96,26,2);txt(g,o.plate,0,92,17,INK,90)}g.restore()}""",
 r""" if(o.plate){const px=(+o.plateX||0)*100/s,py=(+o.plateY||0)*100/s;g.fillStyle=INK;rr(g,-50+px,76+py,100,30,3);g.fillStyle='#fff';rr(g,-48+px,78+py,96,26,2);txt(g,o.plate,px,92+py,17,INK,90)}g.restore()}""")
# ---- mũi tên ga: cập nhật trạng thái mũi tên trong mỗi bước mô phỏng (xem arrowStep trong scenefx.js) ----
sub("if(o.v.type=='container')trailStep(o)}boardCheck();","if(o.v.type=='container')trailStep(o)}boardCheck();arrowStep(mainSim());")
# ---- đèn phanh: đèn đuôi sáng đỏ khi xe đang phanh (psp đã có sẵn trong step()) ----
sub(r"""function lamps(g,w,l){g.fillStyle='#fff3c4';for(const s of [-1,1])rr(g,s*w*.29-w*.11,-l/2+.07,w*.22,.15,.07);g.fillStyle='#b91c26';for(const s of [-1,1])rr(g,s*w*.3-w*.11,l/2-.18,w*.22,.12,.05)}""",
 r"""let lampBrake=false; // đang phanh: đèn đuôi sáng đỏ (drawVehicle đặt trước khi vẽ mẫu xe)
function lamps(g,w,l){g.fillStyle='#fff3c4';for(const s of [-1,1])rr(g,s*w*.29-w*.11,-l/2+.07,w*.22,.15,.07);g.fillStyle=lampBrake?'#ff3434':'#b91c26';for(const s of [-1,1])rr(g,s*w*.3-w*.11,l/2-.18,w*.22,.12,.05);if(lampBrake){g.fillStyle='#ffe0e0';for(const s of [-1,1])rr(g,s*w*.3-w*.07,l/2-.155,w*.14,.04,.02)}}""")
# ---- kéo thanh thời gian mượt (xem timeline.js: scrubRec/scrubOnReset/scrubInval/scrubFinish) ----
sub("cueEnv(t0);trackTrails(t0)}","cueEnv(t0);trackTrails(t0);skidStep();lawStep();brakeStep();scrubRec(t0)}") # skidStep: vệt bánh phanh gấp (skid.js), trước scrubRec để khung ghi có vệt
sub("crashes=[];pairHit={};","crashes=[];pairHit={};scrubOnReset();")
sub("let saveT;function save(){clearTimeout(saveT);","let saveT;function save(){scrubInval();clearTimeout(saveT);")
# ---- nhường đường (yield.js): chỉ chạy khi xe bật v.yPrio / v.yJunc / v.yPed ----
sub("envGap())))}\n o.sp+=clamp(target-o.sp,","envGap())))}\n if(yieldOn(v))target=yieldCap(o,target,BR);\n o.sp+=clamp(target-o.sp,")
# ---- chuyển cảnh (extra3.js): xe bị ẩn bởi mốc chuyển cảnh hoặc v.hideAt không chạy, không vẽ, không va chạm ----
sub("T+=DT;cueAudio(t0);for(const o of sim){if(o.boardT!=null){boardStep(o);continue}","T+=DT;cutStep(t0);cueAudio(t0);for(const o of sim){if(o.gone)continue;if(o.boardT!=null){boardStep(o);continue}")
# ---- tốc độ ban đầu v.v0kmh (km/h; file cũ có v.v0 m/s được đổi trong migrate3) ----
sub("h:-Math.PI/2,sp:0,s:0,","h:-Math.PI/2,sp:v.rec&&v.rec.length?0:Math.max(0,(+v.v0kmh||0)/3.6),s:0,")
# ---- mũi tên quay đầu trên mặt đường: U, SU (thẳng + quay đầu), LU (trái + quay đầu) ----
sub("  if(o.k.includes('R')){path([[-.1,.5],[.6,.5]]);head(.6,.5,Math.PI/2)}}","  if(o.k.includes('R')){path([[-.1,.5],[.6,.5]]);head(.6,.5,Math.PI/2)}\n  if(o.k.includes('U')){const uy=o.k.includes('L')?-2:o.k.includes('S')?.2:-.35;g.beginPath();g.moveTo(0,.45);g.lineTo(0,uy);g.arc(-.55,uy,.55,0,Math.PI,true);g.lineTo(-1.1,uy+.4);g.stroke();head(-1.1,uy+.4,Math.PI)}}")
# ---- "Chờ đến" (05/12/2026, lần 41–43): p.go = giây trên thanh thời gian; xe đứng tại điểm đã tới cho tới giây đó. Dùng cùng "Chờ" (p.wait, số giây đứng tại điểm) ----
sub("o.waitLeft=Math.max(o.waitLeft,DT*2);o.sp=0;return}","o.waitLeft=Math.max(o.waitLeft,DT*2);o.sp=0;return}\n if(+((v.pts[o.i]||{}).go)>T){o.sp=0;return}")
sub(".pt{display:grid;grid-template-columns:24px 1fr 1fr 1.4fr 30px;",".pt{display:grid;grid-template-columns:24px 1fr 1fr 1fr 1.4fr 30px;")
# Chờ đến: phanh dần trước điểm và đứng hẳn khi tới, giống Chờ cũ (chỉ khi giờ chờ còn ở phía trước)
sub("for(let j=o.i+1;j<v.pts.length;j++)if(+v.pts[j].wait>0||","for(let j=o.i+1;j<v.pts.length;j++)if(+v.pts[j].wait>0||+v.pts[j].go>T||")
sub("o.waitLeft=+p.wait;if(+p.wait>0)o.sp=0}","o.waitLeft=+p.wait;if(+p.wait>0||+p.go>T)o.sp=0}")
# ---- chờ sau khi đèn xanh (05/12/2026, lần 44): v.react = số giây xe đang đứng chờ đèn còn đứng sau khi đèn chuyển xanh ----
sub("if(st.c=='R'||(st.c=='Y'&&d>o.sp*o.sp/(2*BR)))target=Math.min(target,Math.sqrt(2*BR*Math.max(0,d-.4)));else if","if(st.c=='R'||(st.c=='Y'&&d>o.sp*o.sp/(2*BR))){target=Math.min(target,Math.sqrt(2*BR*Math.max(0,d-.4)));o.redT=T;o.redC=C}else if(+v.react>0&&o.redC===C&&T-o.redT<+v.react&&o.sp<1)target=Math.min(target,Math.sqrt(2*BR*Math.max(0,d-.4)));else if")
# ---- mũi tên mặt đường (05/12/2026, lần 38): nhỏ lại, nét mảnh hơn, nhánh rẽ xéo 45° thay vì vuông góc ----
sub("g.strokeStyle=g.fillStyle='#eee';g.lineWidth=.35;\n  const head=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-1.1);g.lineTo(.65,.1);g.lineTo(-.65,.1);g.fill();g.restore()};","g.strokeStyle=g.fillStyle='#eee';g.lineWidth=.3;g.scale(.75,.75);\n  const head=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,-.95);g.lineTo(.5,.1);g.lineTo(-.5,.1);g.fill();g.restore()};")
sub("  path([[0,2.4],[0,.4]]);if(o.k.includes('S')){path([[0,.5],[0,-1.2]]);head(0,-1.2,0)}\n  if(o.k.includes('L')){path([[.1,.5],[-.6,.5]]);head(-.6,.5,-Math.PI/2)}\n  if(o.k.includes('R')){path([[-.1,.5],[.6,.5]]);head(.6,.5,Math.PI/2)}\n","  const sq=(o.as||(S.map&&S.map.arrowStyle))=='square';\n  const turn=d=>{if(sq){path([[-.1*d,.5],[.6*d,.5]]);head(.6*d,.5,d*Math.PI/2);return}const y0=o.k.includes('U')?1.3:o.k.includes('S')?.1:.5;path([[0,y0+.12],[d,y0-1]]);head(d,y0-1,d*Math.PI/4)};\n  if(o.k=='L'||o.k=='R'){const d=o.k=='L'?-1:1;if(sq){path([[0,2.4],[0,.5],[.6*d,.5]]);head(.6*d,.5,d*Math.PI/2)}else{path([[0,2.4],[0,.5],[d,-.5]]);head(d,-.5,d*Math.PI/4)}}\n  else{g.lineCap='square';path([[0,2.4],[0,.4]]);g.lineCap='butt';if(o.k.includes('S')){path([[0,.5],[0,-1.2]]);head(0,-1.2,0)}\n  if(o.k.includes('L'))turn(-1);\n  if(o.k.includes('R'))turn(1)}\n")
# ---- dấu ✓/✗: tùy chọn bỏ khung ngắm (khung ngoặc và khung đỏ nhấp nháy quanh xe), f.noFrame ----
sub("  if(age<1.5){const u=clamp(age/.45,0,1)","  if(age<1.5&&!f.noFrame){const u=clamp(age/.45,0,1)")
sub("  if(ty=='x'){const p=.5+.5*Math.sin(age*9);","  if(ty=='x'&&!f.noFrame){const p=.5+.5*Math.sin(age*9);")
# ---- ghép mô-đun mới + bảng điều khiển + sự kiện ----
i=src.index("/* ---------- bảng điều khiển ---------- */"); j=src.index("</script>",i)
mods=''.join(read(n).rstrip()+'\n' for n in ['law.js','signals.js','roads.js','areas.js','actors.js','trailer.js','camera.js','popups.js','audio2.js','env.js','prio.js','yield.js','skid.js','camfx.js','extra.js','extra2.js','more.js','export.js','timeline.js','scenefx.js','extra3.js','lawfx.js','doorfall.js','flash.js','reverse.js','rotate.js','casebar.js','roundabout.js','ramp.js','decor.js','merge.js','identity.js','ui.js','templates.js','events.js'])
src=src[:i]+mods+src[j:]
sub("field('Kéo dài (giây)',f,'dur','number','min=\"0.2\" step=\"0.1\"',x=>{f.dur=Math.max(.2,x);q()})+","field('Kéo dài (giây)',f,'dur','number','min=\"0.2\" step=\"0.1\"',x=>{f.dur=Math.max(.2,x);q()})+(f.type=='x'||f.type=='v'?field('Ẩn khung ngắm quanh xe',f,'noFrame','check','',q):'')+")
sub("$('#bPlay').onclick=()=>{audioInit();","$('#bPlay').onclick=()=>{scrubFinish();audioInit();")
open('app.html','w',encoding='utf-8').write(src)
js=src[src.index('<script>')+8:src.index('</script>')]
open('combined.js','w',encoding='utf-8').write(js)
print('ok',len(src))
