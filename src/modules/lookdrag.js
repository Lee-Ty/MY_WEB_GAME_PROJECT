/* ---------- chỉnh dải quét quan sát ngay trên bản đồ (14/12/2026) ----------
 Tab Xe, đang dừng, xe đang chọn có hiệu ứng look ở đúng giây đang xem: hiện các nút kéo quanh xe.
  Từ / Tới: hai đầu dải quét (f.a0, f.a1) · ↔: độ rộng chùm nhìn (f.wide) · ⤢: tầm nhìn (f.far) · ✥: xoay cả dải.
 Góc nhảy mỗi 5°, giữ Shift thì từng 1°. Chỉ vẽ trên màn hình xem (gắn vào drawSelRing), không vào video xuất.
 Ghép sau doorfall.js, trước events.js (phải nghe chuột trên cv trước events.js). Công thức góc giống lookArc, lookCone. */
let lookView=null,lookDrag=null; // lookView: camera của lần vẽ gần nhất, để đổi toạ độ chuột ở mọi chế độ xem
const lookOn=()=>tab=='car'&&!tool&&mode=='edit'&&!playing&&!recording&&!exporting;
const lookSel=()=>lookOn()?activeFx().find(e=>e.f.type=='look'&&e.o.v.id==sel.veh)||null:null;
const lookEye=(o,sd,kieu)=>localToWorld(o,...lookMat(TYPES[o.v.type],kieu,sd)); // gốc chùm nhìn: gương hoặc ghế lái (doorfall.js)
// điểm trên bản đồ ở góc a (rad, 0 = sau xe), cách mắt nhìn r mét, bên sd
function lookPt(o,sd,a,r,kieu){const [x,y]=lookMat(TYPES[o.v.type],kieu,sd);return localToWorld(o,x+sd*Math.sin(a)*r,y+Math.cos(a)*r)}
// các nút kéo; u = số mét ứng với 1 điểm ảnh màn hình, để nút không chụm vào nhau khi thu nhỏ
function lookHandles(e,u){const L=lookArc(e.f,e.age),D=Math.PI/180,f=e.f,a0=f.a0==null?14*D:+f.a0*D,a1=f.a1==null?14*D:+f.a1*D,out=[];
 for(const sd of L.sides){const r=Math.max(L.R*.8,92*u),gan=Math.abs(a1-a0)*r<34*u,add=(k,a,d)=>{const [x,y]=lookPt(e.o,sd,a,d,f.kieu);out.push({k,sd,a,x,y})};
  add('far',(a0+a1)/2,L.R);add('all',(a0+a1)/2,Math.max(L.R*.45,50*u));add('wide',L.a+(L.a>Math.PI/2?-1:1)*L.half,Math.max(L.R*.62,70*u));if(f.kieu=='truoc'){add('a0',a0,r);add('a1',a1,gan?r+36*u:r)}} // đứng yên thì không có hai đầu dải quét
 return{L,a0,a1,H:out}}
const LOOKH={a0:['Từ','#ffb020'],a1:['Tới','#ff7a3c'],wide:['↔','#7ee0a0'],far:['⤢','#8fc7ff'],all:['✥','#ffffff']};
function drawLookHandles(g,W,H,c){lookView=null;const e=lookSel();if(!e)return;const d=cv.width/Math.max(1,cv.getBoundingClientRect().width),u=d/c.z,{L,a0,a1,H:hs}=lookHandles(e,u),o=e.o;lookView={W,H,c:{...c},u};
 g.save();g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);g.lineCap='round';
 const duong=(P,w,col,ds)=>{g.setLineDash(ds||[]);g.strokeStyle=col;g.lineWidth=w*u;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.setLineDash([])};
 for(const sd of L.sides){const cung=[];for(let i=0;i<=24;i++)cung.push(lookPt(o,sd,L.lo+(L.hi-L.lo)*i/24,L.R,L.kieu));const m=lookEye(o,sd,L.kieu);
  duong([m,...cung,m],4,'#0009');duong([m,...cung,m],1.8,'#ffe27a',[7*u,5*u]);
  for(const k of ['a0','a1']){const h=hs.find(h=>h.k==k&&h.sd==sd);if(h)duong([m,[h.x,h.y]],2,LOOKH[k][1])}}
 g.textAlign='center';g.textBaseline='middle';
 for(const h of hs){const [t,col]=LOOKH[h.k],r=(h.k=='a0'||h.k=='a1'?15:13)*u,on=lookDrag&&lookDrag.k==h.k&&lookDrag.sd==h.sd;g.fillStyle='#0d1117';g.beginPath();g.arc(h.x,h.y,r+2.5*u,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(h.x,h.y,r,0,7);g.fill();
  g.save();g.translate(h.x,h.y);g.scale(u,u);g.fillStyle='#14181d';g.font=`900 ${t.length>1?12:17}px system-ui,Arial,sans-serif`;g.fillText(t,0,.5);
  if(on){const s=lookDrag.txt||'';g.font='800 14px system-ui,Arial,sans-serif';const w=g.measureText(s).width+16;g.fillStyle='#0d1117f0';rr(g,-w/2,-46,w,24,6);g.fillStyle='#fff';g.fillText(s,0,-33.5)}g.restore()}
 g.restore()}
{const f=drawSelRing;drawSelRing=function(g,W,H,c){f(g,W,H,c);drawLookHandles(g,W,H,c)}}
// chuột → toạ độ bản đồ theo đúng camera đang hiện
function lookWorld(e){const b=cv.getBoundingClientRect(),d=cv.width/b.width,V=lookView;return[V.c.x+((e.clientX-b.left)*d-V.W/2)/V.c.z,V.c.y+((e.clientY-b.top)*d-V.H/2)/V.c.z]}
function lookHit(e){const s=lookView&&lookSel();if(!s)return null;const [x,y]=lookWorld(e);let best=null,bd=20*lookView.u;for(const h of lookHandles(s,lookView.u).H){const q=Math.hypot(h.x-x,h.y-y);if(q<bd){bd=q;best=h}}return best&&{...best,e:s}}
// góc (độ, 0 sau xe → 180 phía trước) và khoảng cách từ mắt nhìn tới con trỏ
function lookPolar(o,sd,[x,y],kieu){const [mx,my]=lookEye(o,sd,kieu),t=-(o.h+Math.PI/2),dx=x-mx,dy=y-my,lx=dx*Math.cos(t)-dy*Math.sin(t),ly=dx*Math.sin(t)+dy*Math.cos(t);let a=Math.atan2(sd*lx,ly)*180/Math.PI;if(a<0)a=a<-90?180:0;return{a,r:Math.hypot(dx,dy)}}
cv.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'&&e.button!=0)return;const h=lookHit(e);if(!h)return;e.stopImmediatePropagation();e.preventDefault();cv.setPointerCapture(e.pointerId);
 const f=lookDef(h.e.f);lookDrag={k:h.k,sd:h.sd,id:e.pointerId,f,o:h.e.o,p0:lookPolar(h.e.o,h.sd,lookWorld(e),f.kieu).a,a0:+f.a0,a1:+f.a1,txt:''}});
cv.addEventListener('pointermove',e=>{if(!lookDrag){if(lookView&&!e.buttons)cv.style.cursor=lookHit(e)?'grab':'';return}
 if(e.pointerId!==lookDrag.id||!lookView)return;e.stopImmediatePropagation();const D=lookDrag,f=D.f,p=lookPolar(D.o,D.sd,lookWorld(e),f.kieu),st=e.shiftKey?1:5,n=v=>Math.round(v/st)*st;
 if(D.k=='a0'||D.k=='a1'){f[D.k]=clamp(n(p.a),0,180);D.txt=`${D.k=='a0'?'Quét từ':'Quét tới'} ${f[D.k]}°`}
 else if(D.k=='all'){const q=clamp(n(p.a-D.p0),-Math.min(D.a0,D.a1),180-Math.max(D.a0,D.a1));f.a0=D.a0+q;f.a1=D.a1+q;D.txt=f.kieu=='truoc'?`Quét ${f.a0}° → ${f.a1}°`:`Hướng ${f.a0}°`}
 else if(D.k=='far'){f.far=clamp(Math.round(p.r*2)/2,2,40);D.txt=`Tầm nhìn ${String(f.far).replace('.',',')} m`}
 else{const a=lookArc(f,T-f.t).a*180/Math.PI;f.wide=clamp(Math.round(Math.abs(p.a-a)*2/(e.shiftKey?1:2))*(e.shiftKey?1:2),4,180);D.txt=`Độ rộng ${f.wide}°`}});
for(const ev of ['pointerup','pointercancel'])cv.addEventListener(ev,e=>{if(!lookDrag||e.pointerId!==lookDrag.id)return;e.stopImmediatePropagation();lookDrag=null;save();ui()});
