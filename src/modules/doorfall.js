/* ---------- mở cửa xe, ngã xe máy, hiệu ứng quan sát, chuyển cảnh chớp đỏ (08/12/2026) ----------
 v.door = [{t,side:'left'|'right',pos:'front'|'rear',open,hold,angle,hit,warn}]  (xe 4 bánh; t = 0 là không mở)
   t: giây bắt đầu mở; open: số giây mở hết (cũng là thời gian đóng); hold: giữ mở (giây); angle: góc mở (độ);
   he, heGiu: mở hé tới phần he (0–1 của góc mở) rồi dừng heGiu giây mới mở hẳn (kiểu Hà Lan); không có thì mở một mạch như cũ.
   hit: cánh cửa là vật va chạm; warn: viền đỏ nhấp nháy khi cửa vừa mở.
 v.fall = {mode:'off'|'crash'|'time',t,dx,dy,slide,spin,rider}  (xe máy, xe đạp)
   crash: ngã ngay khi xe va chạm; time: ngã lúc t. Người lái văng theo (dx,dy) mét (toạ độ bản đồ, y hướng xuống)
   trong slide giây, xoay spin nửa vòng; xe trượt theo 30% quãng đó. rider: màu áo người lái.
   Người nằm trên đường vẫn là vật va chạm (xe khác chạm vào thì tính va chạm).
 fx {type:'look',side}: hình nón tầm nhìn quét từ ghế lái ra phía sau, kèm biểu tượng con mắt.
 cuts[].style = 'redflash': chớp đỏ trước khi tối; cuts[].snd = 'brake': tiếng phanh rít khi bắt đầu tối.
 Không có trường nào thì như cũ, nên file JSON cũ mở bình thường. */
FXT.look={n:'👀 Quan sát gương, điểm mù',dur:2.2};
const DOORDEF={t:0,side:'left',pos:'front',open:.25,hold:99,angle:70,hit:true,warn:true,he:0,heGiu:0};
const FALLDEF={mode:'off',t:0,dx:-2.5,dy:-1.5,slide:.6,spin:1,rider:'#3d7e8c'};
const twoWheel=v=>v.type=='moto'||v.type=='bike';
const fourWheel=v=>!twoWheel(v)&&v.type!='ped'&&!!TYPES[v.type];
function doorList(v){if(!fourWheel(v)||!Array.isArray(v.door))return[];return v.door.map(d=>Object.assign({},DOORDEF,d)).filter(d=>+d.t>0)}
// độ mở 0–1 của cửa tại thời điểm T (mở dần, giữ, đóng dần)
function doorU(d){let a=T-d.t;const op=Math.max(.05,+d.open||.25),hd=Math.max(0,+d.hold),he=clamp(+d.he||0,0,.95),hg=he>0?Math.max(0,+d.heGiu||0):0;
 if(hg&&a>op*he)a=Math.max(op*he,a-hg);if(a<=0)return 0;if(a<op)return a/op;if(a<op+hd)return 1;return clamp(1-(a-op-hd)/op,0,1)}
// bản lề và chiều dài cửa trong toạ độ vẽ của xe (đầu xe hướng lên: y âm là phía trước)
function doorGeo(o,d){const A=TYPES[o.v.type],sd=d.side=='right'?1:-1,rear=d.pos=='rear';
 return{sd,hx:sd*A.w/2,hy:rear?A.l*.08:-A.l*.17,L:rear?Math.min(.95,A.l*.2):Math.min(1.1,A.l*.24)}}
const doorDir=(d,G,u)=>{const th=u*clamp(+d.angle||70,10,90)*Math.PI/180;return[G.sd*Math.sin(th),Math.cos(th)]};
// đổi toạ độ vẽ của xe sang toạ độ bản đồ
function localToWorld(o,lx,ly){const f=o.h+Math.PI/2,c=Math.cos(f),s=Math.sin(f);return[o.x+lx*c-ly*s,o.y+lx*s+ly*c]}
function doorBoxes(o){if(!o.visible||o.fallT!=null)return[];const out=[];
 for(const d of doorList(o.v)){if(d.hit===false)continue;const u=doorU(d);if(u<.3)continue;const G=doorGeo(o,d),[dx,dy]=doorDir(d,G,u);
  const [x,y]=localToWorld(o,G.hx+dx*G.L/2,G.hy+dy*G.L/2),[x2,y2]=localToWorld(o,G.hx+dx,G.hy+dy),[x1,y1]=localToWorld(o,G.hx,G.hy);
  out.push({x,y,h:Math.atan2(y2-y1,x2-x1),sp:0,v:o.v,dim:{l:G.L,w:.14}})}return out}
function drawDoors(g,o){const D=doorList(o.v);if(!D.length)return;
 g.save();g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);
 for(const d of D){const u=doorU(d);if(u<=0)continue;const G=doorGeo(o,d),[dx,dy]=doorDir(d,G,u),ex=G.hx+dx*G.L,ey=G.hy+dy*G.L;
  // khe hở trên thân xe chỗ cửa vừa rời ra
  g.fillStyle='#14161b';g.fillRect(G.sd<0?G.hx:G.hx-.07,G.hy,.07,G.L*u);
  g.lineCap='round';line(g,G.hx,G.hy,ex,ey,.15,'#1b1e24');line(g,G.hx,G.hy,ex,ey,.1,o.v.color||'#888888');
  line(g,G.hx+dx*G.L*.3,G.hy+dy*G.L*.3,G.hx+dx*G.L*.88,G.hy+dy*G.L*.88,.05,'#2a3340');g.lineCap='butt';
  const age=T-d.t;if(d.warn!==false&&age>0&&age<2.6){const p=.5+.5*Math.sin(age*14);g.globalAlpha=clamp((2.6-age)/.4,0,1)*(.5+.5*p);
   g.lineCap='round';g.shadowColor='#ff2d2d';g.shadowBlur=12;line(g,G.hx,G.hy,ex,ey,.34,'#ff3b30aa');g.shadowBlur=0;g.lineCap='butt';g.globalAlpha=1}}
 g.restore()}
/* ---------- ngã xe ---------- */
function fallCfg(v){if(!twoWheel(v)||!v.fall)return null;const F=Object.assign({},FALLDEF,v.fall);return F.mode=='off'?null:F}
function fallStep(){for(const o of sim){if(o.gone||!o.visible)continue;const F=fallCfg(o.v);if(!F)continue;
  if(o.fallT==null){if(F.mode=='crash'?!o.crashed:!(+F.t>0&&T>=+F.t-DT/2))continue;o.fallT=T;o.fx0=o.x;o.fy0=o.y;o.fh0=o.h}
  const p=clamp((T-o.fallT)/Math.max(.1,+F.slide||.6),0,1),u=1-(1-p)*(1-p),sg=(+F.dx||0)>=0?1:-1;
  o.x=o.fx0+F.dx*.3*u;o.y=o.fy0+F.dy*.3*u;o.h=o.fh0+.55*sg*u;o.sp=0;o.done=true;o.wheel=0;
  o.rx=o.fx0+F.dx*u;o.ry=o.fy0+F.dy*u;o.rh=o.fh0+(+F.spin||0)*Math.PI*u}}
// hộp va chạm của người nằm trên đường
const riderBox=o=>({x:o.rx,y:o.ry,h:o.rh,sp:0,v:o.v,dim:{l:1.5,w:.6}});
function riderCrash(){const C=crashCfg();for(let a=0;a<sim.length;a++){const A=sim[a];if(A.fallT==null||!A.visible||A.gone)continue;const R=riderBox(A);
  for(let b=0;b<sim.length;b++){const B=sim[b];if(b===a||!B.visible||B.gone)continue;if(Math.hypot(R.x-B.x,R.y-B.y)>reachOf(B)+2)continue;
   const k='nga:'+A.v.id+'|'+B.v.id,h=boxesOf(B).some(q=>overlapBox(R,q));
   if(h&&!pairHit[k]){crashes.push({t:T,x:(R.x+B.x)/2,y:(R.y+B.y)/2,seed:crashes.length+1});if(C.stop)B.crashed=true;if(!seeking&&C.on)playCrash()}pairHit[k]=h}}}
function drawFallen(g,o){const F=fallCfg(o.v)||FALLDEF,col=o.v.color||'#1f7a4d',k=clamp(+VIEW().actorScale||1.3,.8,2.2);
 // vệt cày trên mặt đường
 g.save();g.lineCap='round';line(g,o.fx0,o.fy0,o.x,o.y,.16,'#00000030');line(g,o.fx0,o.fy0,o.rx,o.ry,.1,'#0000001f');g.restore();
 // xe nằm nghiêng: nhìn từ trên thấy cạnh bên, hai bánh tròn
 g.save();g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);
 for(const y of [-.62,.6]){g.fillStyle='#16181d';g.beginPath();g.ellipse(0,y,.12,.33,0,0,7);g.fill();g.fillStyle='#6b7280';g.beginPath();g.ellipse(0,y,.05,.14,0,0,7);g.fill()}
 g.fillStyle=col;g.beginPath();g.moveTo(.05,-.52);g.quadraticCurveTo(.32,-.2,.28,.25);g.quadraticCurveTo(.22,.55,.06,.6);g.lineTo(-.08,.5);g.lineTo(-.1,-.45);g.closePath();g.fill();g.strokeStyle='#0007';g.lineWidth=.035;g.stroke();
 g.fillStyle='#191b20';rr(g,.02,-.05,.2,.5,.08);line(g,-.05,-.7,.42,-.62,.06,'#23262d');g.restore();
 // người lái nằm trên đường
 g.save();g.translate(o.rx,o.ry);g.rotate(o.rh+Math.PI/2);g.scale(k,k);const sh=F.rider||'#3d7e8c';g.lineCap='round';
 for(const s of [-1,1]){line(g,s*.1,.22,s*.24,.72,.13,'#2f3a52');g.fillStyle='#1b1d22';g.beginPath();g.ellipse(s*.25,.78,.07,.1,0,0,7);g.fill()}
 for(const s of [-1,1]){line(g,s*.2,-.18,s*.5,-.02+s*.12,.1,sh);g.fillStyle='#e8b48f';g.beginPath();g.arc(s*.5,-.02+s*.12,.06,0,7);g.fill()}
 g.fillStyle=sh;g.beginPath();g.ellipse(0,0,.24,.34,0,0,7);g.fill();g.strokeStyle='#0006';g.lineWidth=.03;g.stroke();
 headTop(g,-.47,o.v.style||'helmet',.16);g.lineCap='butt';g.restore()}
/* ---------- hiệu ứng quan sát ---------- */
/* Dải quét (13/12/2026), góc tính bằng độ: 0 = thẳng ra sau xe, 90 = ngang xe, 180 = phía trước.
 f.side left|right|both, f.a0 → f.a1: quét từ đâu tới đâu, f.wide: độ rộng chùm nhìn, f.far: tầm nhìn (m), f.spd: tốc độ quét, f.band: tô mờ cả dải.
 lookArc dùng chung cho mọi kiểu hình.
 f.kieu (15/12/2026, người dùng yêu cầu): 'guong' = nhìn gương: chùm nhìn xuất phát NGAY CHIẾC GƯƠNG bên đó, đứng yên, ôm dọc thân xe ra sau;
  'ngoai' = ngoái lại nhìn điểm mù: từ ghế lái, đứng yên; 'truoc' = nhìn phía trước: từ ghế lái, có quét. Chỉ 'truoc' mới quét.
  File cũ chưa có kieu: nhìn ra sau (cả hai góc ≤ 90) thành 'guong', còn lại 'truoc' (lookDoi, gọi trong migrate). */
const LOOKK={guong:'Nhìn gương chiếu hậu (đứng yên)',ngoai:'Ngoái lại nhìn điểm mù (đứng yên)',truoc:'Nhìn phía trước (quét qua lại)'};
const LOOKDEF={side:'left',kieu:'guong',a0:14,a1:14,wide:28,far:14,spd:1,band:false},lookDef=f=>{for(const k in LOOKDEF)if(f[k]===undefined)f[k]=LOOKDEF[k];return f};
const LOOKPRE=[['Nhìn gương',14,14,28,14,'guong'],['Ngoái lại',50,50,50,9,'ngoai'],['Phía trước chéo',115,165,34,12,'truoc'],['Quét rộng phía trước',95,175,40,12,'truoc']];
function lookDoi(){for(const v of S.vehicles||[])for(const f of v.fx||[])if(f.type=='look'&&!LOOKK[f.kieu]){const n=(k,d)=>f[k]==null||f[k]===''||!isFinite(+f[k])?d:+f[k];f.kieu=Math.max(n('a0',11),n('a1',54))<=90?'guong':'truoc';if(f.kieu=='guong'){f.a0=f.a1=14;f.wide=28;f.far=Math.max(12,n('far',14))}}}
{const mig0=migrate;migrate=function(){const r=mig0.apply(this,arguments);lookDoi();return r}}
// gốc của chùm nhìn trong toạ độ vẽ của xe: ngay chiếc gương, hoặc ghế lái
const lookMat=(A,kieu,sd)=>kieu!='guong'?[sd*A.w*.18,-A.l*.02]:A.w<1?[sd*.46,-A.l*.23]:[sd*(A.w/2+.14),-A.l*.16];
function lookArc(f,age){const D=Math.PI/180,n=(k,d,a,b)=>f[k]==null||f[k]===''||!isFinite(+f[k])?d:clamp(+f[k],a,b),a0=n('a0',14,0,180)*D,a1=n('a1',14,0,180)*D,half=n('wide',28,4,180)*D/2,R=n('far',14,2,40),yen=f.kieu!='truoc';
 return{kieu:f.kieu,a:yen?(a0+a1)/2:a0+(a1-a0)*(.5-.5*Math.cos(age*3.2*n('spd',1,.1,4))),lo:Math.min(a0,a1)-half,hi:Math.max(a0,a1)+half,half,R,band:!!f.band,sides:f.side=='both'?[-1,1]:[f.side=='right'?1:-1]}}
// một chùm nhìn (sd: −1 trái, 1 phải), gốc là tâm xe, đầu xe hướng lên; mau: 'r,g,b'
function lookCone(g,A,L,sd,al,mau){const [ex,ey]=lookMat(A,L.kieu,sd),quat=(b0,b1,k)=>{const q=g.createRadialGradient(ex,ey,0,ex,ey,L.R);q.addColorStop(0,`rgba(${mau},${k*al})`);q.addColorStop(1,`rgba(${mau},0)`);g.fillStyle=q;g.beginPath();g.moveTo(ex,ey);g.arc(ex,ey,L.R,b0,b1);g.closePath();g.fill()},b=Math.PI/2-sd*L.a;
 if(L.band)quat(...[Math.PI/2-sd*L.lo,Math.PI/2-sd*L.hi].sort((a,b)=>a-b),.26);quat(b-L.half,b+L.half,.6)}
function lookUI(f,q){lookDef(f);
 // đang dừng ngoài khoảng hiệu ứng thì nhảy vào giữa để thấy ngay kết quả
 const s=()=>{if(!playing&&!(T>=+f.t&&T<+f.t+ +f.dur))seek(+f.t+ +f.dur/2);q()};
 return select('Nhìn bên',f,'side',{left:'Trái',right:'Phải',both:'Cả hai bên'},s)+select('Kiểu nhìn',f,'kieu',LOOKK,()=>{const p=LOOKPRE.find(p=>p[5]==f.kieu);Object.assign(f,{a0:p[1],a1:p[2],wide:p[3],far:p[4]});s()})+row(...LOOKPRE.map(([n,a0,a1,wide,far,kieu])=>btn(n,()=>{Object.assign(f,{a0,a1,wide,far,kieu});s()})))
  +row(btn('✋ Kéo chỉnh trên bản đồ',()=>{if(playing)stop();s();say('Kéo các nút quanh xe: Từ, Tới, ↔ độ rộng, ⤢ tầm nhìn, ✥ xoay cả dải')}))
  +(f.kieu=='truoc'?field('Quét từ góc (độ)',f,'a0','number','min="0" max="180" step="5"',s)+field('Quét tới góc (độ)',f,'a1','number','min="0" max="180" step="5"',s):field('Hướng nhìn (độ)',f,'a0','number','min="0" max="180" step="2"',()=>{f.a1=f.a0;s()}))+'<small>0 = thẳng ra sau xe, 90 = ngang xe, 180 = phía trước.</small>'
  +field('Độ rộng chùm nhìn (độ)',f,'wide','number','min="4" max="180" step="2"',s)+field('Tầm nhìn xa (m)',f,'far','number','min="2" max="40" step="1"',s)+(f.kieu=='truoc'?field('Tốc độ quét (1 = chuẩn)',f,'spd','number','min="0.1" max="4" step="0.1"',s)+field('Tô mờ cả dải quét',f,'band','check','',s):'')}
function drawLook(g,W,H,c,k){for(const {o,f,age,left} of activeFx()){if(f.type!='look')continue;const A=TYPES[o.v.type],L=lookArc(f,age),al=clamp(Math.min(age/.25,left/.3),0,1);
  g.save();g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);for(const sd of L.sides)lookCone(g,A,L,sd,al,'255,230,90');g.restore();
  // con mắt trên nóc xe (toạ độ màn hình)
  const sx=W/2+(o.x-c.x)*c.z,sy=H/2+(o.y-c.y)*c.z,r=Math.max(34*k,.9*c.z),lx=L.sides.length>1?0:L.sides[0]*Math.sin(L.a)*r*.35;
  g.save();g.globalAlpha=al;g.translate(sx,sy-Math.max(A.l*c.z*.55,70*k));g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=5*k;
  g.beginPath();g.moveTo(-r,0);g.quadraticCurveTo(0,-r*.95,r,0);g.quadraticCurveTo(0,r*.95,-r,0);g.closePath();g.fill();g.stroke();
  g.fillStyle='#1c6dd0';g.beginPath();g.arc(lx,0,r*.36,0,7);g.fill();g.fillStyle='#111';g.beginPath();g.arc(lx,0,r*.17,0,7);g.fill();g.restore()}}
/* ---------- âm thanh phanh rít ---------- */
let brakeBuf=null;
function brakeSound(){if(!AC)return null;if(brakeBuf)return brakeBuf;const sr=AC.sampleRate,dur=1.3,b=AC.createBuffer(1,Math.round(sr*dur),sr),d=b.getChannelData(0),R=rng('brake');let lp=0;
 for(let i=0;i<d.length;i++){const t=i/sr,env=Math.min(1,t/.05)*Math.min(1,(dur-t)/.25),f=2350+180*Math.sin(t*23)+90*Math.sin(t*61);lp+=((R()*2-1)-lp)*.25;
  d[i]=(Math.sin(2*Math.PI*f*t)*.3+Math.sin(2*Math.PI*f*1.51*t)*.1+lp*.22)*env*.8}
 return brakeBuf=b}
function cutSounds(t0){if(seeking)return;for(const c of S.cuts||[]){if(c.snd!='brake')continue;const t=+c.t-Math.max(.05,+c.fade||.6)/2-.5;if(t>t0&&t<=T+1e-9)playBuf(brakeSound(),{vol:.8})}}
// lớp đỏ chớp trước mốc chuyển cảnh kiểu redflash
function drawRedFlash(g,W,H){let a=0;for(const c of S.cuts||[]){if(c.style!='redflash')continue;const h=Math.max(.05,+c.fade||.6)/2,d=T-+c.t;if(d<-h-.6||d>.05)continue;
  const p=clamp((d+h+.6)/(h+.6),0,1);a=Math.max(a,(.25+.35*Math.abs(Math.sin(p*Math.PI*3)))*clamp(1-p*.6,0,1))}
 if(a<=0)return;g.save();g.setTransform(1,0,0,1,0,0);const gr=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.2,W/2,H/2,Math.max(W,H)*.75);
 gr.addColorStop(0,`rgba(255,40,30,${(a*.35).toFixed(3)})`);gr.addColorStop(1,`rgba(200,0,0,${a.toFixed(3)})`);g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
/* ---------- bọc các hàm sẵn có ---------- */
{const boxes0=boxesOf;boxesOf=function(o){const b=boxes0(o);const d=doorBoxes(o);return d.length?b.concat(d):b}}
{const draw0=drawVehicle;drawVehicle=function(g,o,t){if(o.fallT!=null&&o.rx!=null){drawFallen(g,o);return}draw0(g,o,t);if(o.v&&o.v.id)drawDoors(g,o)}}
{const step0=step;step=function(){const t0=T;step0();fallStep();riderCrash();cutSounds(t0)}}
{const fx0=drawFx;drawFx=function(g,W,H,c,k){fx0(g,W,H,c,k);drawLook(g,W,H,c,k)}}
{const cut0=drawCut;drawCut=function(g,W,H){drawRedFlash(g,W,H);return cut0(g,W,H)}}
{const pf0=playFx;playFx=function(f,v){if(f&&f.type=='look'&&!f.snd)return;return pf0(f,v)}}
/* ---------- ô chỉnh trong tab Xe ---------- */
function doorFallUI(v){if(fourWheel(v)){if(!Array.isArray(v.door)||!v.door.length)v.door=[Object.assign({},DOORDEF)];const D=v.door[0];for(const k in DOORDEF)if(D[k]===undefined)D[k]=DOORDEF[k];
  return'<h4>Mở cửa xe</h4>'+field('Mở cửa lúc (giây, 0 = không mở)',D,'t','number','min="0" step="0.1"')+select('Cửa',D,'side',{left:'Bên trái (tài xế)',right:'Bên phải'})+select('Vị trí',D,'pos',{front:'Cửa trước',rear:'Cửa sau'})
   +field('Mở hé trước tới (0–0,9 của góc mở, 0 = mở một mạch)',D,'he','number','min="0" max="0.9" step="0.05"')+field('Dừng ở nấc mở hé (giây)',D,'heGiu','number','min="0" step="0.1"')+field('Giữ mở (giây)',D,'hold','number','min="0" step="0.5"')+field('Cánh cửa gây va chạm',D,'hit','check')+field('Viền đỏ nhấp nháy khi mở',D,'warn','check','',soft)}
 if(twoWheel(v)){if(!v.fall)v.fall=Object.assign({},FALLDEF);const F=v.fall;for(const k in FALLDEF)if(F[k]===undefined)F[k]=FALLDEF[k];
  return'<h4>Ngã xe</h4>'+select('Ngã xe',F,'mode',{off:'Không',crash:'Ngay khi va chạm',time:'Theo giờ'})+(F.mode=='time'?field('Ngã lúc (giây)',F,'t','number','min="0" step="0.1"'):'')
   +(F.mode=='off'?'':field('Người văng ngang (m, âm = sang trái)',F,'dx','number','step="0.1"')+field('Người văng dọc (m, âm = lên trên)',F,'dy','number','step="0.1"')+field('Thời gian trượt (giây)',F,'slide','number','min="0.1" step="0.1"')+field('Xoay người (nửa vòng)',F,'spin','number','step="0.1"')+field('Màu áo người lái',F,'rider','color'))}
 return''}
