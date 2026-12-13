/* ---------- mặt đường, vạch kẻ, dải phân cách ---------- */
const medH=r=>r.median&&r.median!='none'?Math.max(.2,+r.medW||(r.median=='large'?3:.6))/2:0;
const hw=r=>r.lanes*LW+.4+medH(r);
// số làn thật của một chiều (side > 0: chiều A, bên phải đường dọc / phía dưới đường ngang). 0 hoặc trống = bằng r.lanes.
const laneN=(r,side)=>{const n=+(side>0?r.lanesA:r.lanesB)||0;return n>0&&n<r.lanes?n:r.lanes};
// nửa bề rộng mặt đường của một chiều: chiều ít làn hơn thì mép đường lùi vào (cả trong giao lộ). Hai chiều cùng số làn: đúng bằng hw(r)
const hwS=(r,side)=>hw(r)-(r.lanes-laneN(r,side))*LW;
const roadDef=r=>{const d={center:'double',centerNear:false,lane:'auto',median:'none',medW:.6,medStyle:'concrete',medOpen:'',openW:7,stopStyle:'single',boxLen:4,boxText:true,busA:'none',busB:'none',busLine:'solid',busFill:true};for(const k in d)if(r[k]===undefined)r[k]=d[k];return r};
let YELLOW='#f4c232',WH='#eef0f0',ASPHALT='#53565d'; // styles.js đổi theo kiểu hình đang chọn
// chỗ cắt ngang của đường khác: d0 về phía toạ độ nhỏ (chiều B của đường cắt), d1 về phía toạ độ lớn (chiều A)
const roadCuts=(r,I)=>I.filter(i=>i.v==r||i.h==r).map(i=>{const q=r.dir=='v'?i.h:i.v;return{c:r.dir=='v'?i.y:i.x,d:hw(q)+CW,d0:hwS(q,-1)+CW,d1:hwS(q,1)+CW,I:i}}).sort((a,b)=>a.c-b.c);
function roadSegs(r,cuts){let from=r.a;const segs=[];for(const k of cuts){segs.push([from,Math.max(from,k.c-(k.d0??k.d))]);from=Math.max(from,k.c+(k.d1??k.d))}segs.push([from,r.b]);return segs.filter(s=>s[1]-s[0]>.05)}
// đoạn trước vạch dừng, phía xe chiều side đi tới
const approachZone=(r,k,side,len)=>{const sg=r.dir=='v'?-side:side,e=sg>0?k.c-(k.d0??k.d):k.c+(k.d1??k.d),s=e-sg*len;return[Math.min(e,s),Math.max(e,s)]};
const nearJunction=(r,cuts,w)=>cuts.some(k=>{const d=Math.abs(w-k.c),kd=w<k.c?(k.d0??k.d):(k.d1??k.d);return d>=kd-.1&&d<=kd+ +r.solid});
const openings=r=>String(r.medOpen||'').split(/[,;\s]+/).map(Number).filter((v,i,a)=>isFinite(v)&&String(r.medOpen).trim()!=='');
function medSegs(r,cuts){let segs=roadSegs(r,cuts);for(const o of openings(r)){const h=+r.openW/2;segs=segs.flatMap(([a,b])=>o+h<=a||o-h>=b?[[a,b]]:[[a,Math.max(a,o-h)],[Math.min(b,o+h),b]].filter(s=>s[1]-s[0]>.3))}return segs}
const busBand=(r,side)=>{const c=side>0?r.busA:r.busB;if(!c||c=='none')return null;const idx=c=='inner'?0:laneN(r,side)-1;return{idx,u0:medH(r)+idx*LW,u1:medH(r)+(idx+1)*LW}};
// vạch tim: xe đang ở phía side có được đè qua tại vị trí w không
function centerAllows(r,cuts,side,w){if(r.centerNear&&nearJunction(r,cuts,w))return false;const c=r.center||'double';return c=='dash'||c=='none'||(c=='mixR'&&side>0)||(c=='mixL'&&side<0)}
const laneSolidAt=(r,cuts,side,w)=>r.lane=='solid'||((r.lane||'auto')=='auto'&&cuts.some(k=>{const [a,b]=approachZone(r,k,side,+r.solid);return w>=a&&w<=b}));
function roadText(g,x,y,ang,text,size,color,stretch=1.35){g.save();g.translate(x,y);g.rotate(ang);g.scale(1,stretch);g.fillStyle=color;g.font=`bold ${size}px Arial,system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';String(text).split('\n').forEach((s,i,a)=>g.fillText(s,0,(i-(a.length-1)/2)*size*1.1));g.restore()}
function roadMoto(g,x,y,ang,s,c){g.save();g.translate(x,y);g.rotate(ang);g.scale(s/50,s/50*1.35);bike(g,c,true);g.restore()}
function drawMedian(g,r,a,b){const h=medH(r),st=r.medStyle||'concrete';g.save();g.translate(r.dir=='v'?r.c:0,r.dir=='v'?0:r.c);if(r.dir=='h')g.transform(0,1,1,0,0,0);
 // sau phép biến đổi: trục x là bề ngang dải, trục y chạy dọc đường
 g.fillStyle='#00000033';rr(g,-h+.18,a+.2,2*h,b-a,Math.min(h,.8));
 if(st=='fence'){g.fillStyle='#8f959e';rr(g,-h,a,2*h,b-a,Math.min(h,.4));line(g,0,a+.4,0,b-.4,.16,'#e9edf2');for(let y=a+.5;y<b-.3;y+=1.6){g.fillStyle='#f4f6f8';g.beginPath();g.arc(0,y,.17,0,7);g.fill()}}
 else{g.fillStyle='#d8d9d4';rr(g,-h,a,2*h,b-a,Math.min(h,.8));
  if(st!='concrete'&&h>.45){g.fillStyle='#6fa65a';rr(g,-h+.25,a+.35,2*h-.5,b-a-.7,Math.min(h,.6));if(st=='hedge')for(let y=a+1.2,i=0;y<b-1;y+=2.4,i++){const R=Math.min(.62,h*.5),x=(i%2?.22:-.22)*Math.min(1,h);g.fillStyle=i%3?'#3f7f3a':'#4a8c41';g.beginPath();g.arc(x,y,R,0,7);g.fill();g.fillStyle='#69a857';g.beginPath();g.arc(x-R*.25,y-R*.25,R*.5,0,7);g.fill()}
  if(st=='tree')for(let y=a+2.4,i=0;y<b-1.8;y+=4.2,i++){const R=Math.min(1.5,h*.9);g.fillStyle=i%2?'#3f7f3a':'#4a8c41';g.beginPath();g.arc(0,y,R,0,7);g.fill();g.fillStyle='#69a857';g.beginPath();g.arc(-R*.25,y-R*.25,R*.55,0,7);g.fill()}}
  else line(g,0,a+.4,0,b-.4,Math.min(.2,h*.5),'#b9bbb4')}
 for(const y of [a+.35,b-.35]){g.fillStyle=YELLOW;g.beginPath();g.arc(0,y,Math.min(.28,h*.7),0,7);g.fill()}
 g.restore()}
function hatchRect(g,x,y,w,h,col,gap=1.5){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();for(let d=-h;d<w+h;d+=gap){line(g,x+d,y,x+d+h,y+h,.13,col);line(g,x+d,y+h,x+d+h,y,.13,col)}g.restore();g.strokeStyle=col;g.lineWidth=.28;g.strokeRect(x,y,w,h)}
// bo tròn góc vỉa hè: góc ngoài của khối vỉa hè và góc mép đường đều là cung tròn, giống vỉa hè thật
const GROUND_COL='#8dbb7f',SIDE_W=2.2;
// Bo góc: tô phần ô vuông nằm giữa góc đích (tx,ty) và góc đối diện (ox,oy), trừ hình tròn bán kính SIDE_W có tâm ở góc đối diện.
// Cung tròn tiếp tuyến với hai mép nên nối liền với vỉa hè và mép đường; ô vuông không bao giờ tràn vào lòng đường.
function cornerPatch(g,tx,ty,ox,oy,col){const x0=Math.min(tx,ox),y0=Math.min(ty,oy),w=Math.abs(ox-tx),h=Math.abs(oy-ty);
 g.save();g.beginPath();g.rect(x0,y0,w,h);g.clip();
 g.beginPath();g.rect(x0,y0,w,h);g.moveTo(ox+SIDE_W,oy);g.arc(ox,oy,SIDE_W,0,Math.PI*2);g.fillStyle=col;g.fill('evenodd');g.restore()}
// tại mỗi góc giao: mép đường (góc lồi của vỉa hè) bo bằng nhựa, góc ngoài của khối vỉa hè bo bằng màu vỉa hè
// lưới gạch vỉa hè: ô vuông cạnh SIDE_W/3; lưới của hai dải đường nối đúng nhau ở góc
const TILE_N=3,TILE_A=SIDE_W/TILE_N;
// các đoạn đường nằm ngoài ngã tư; e là phần thêm vào nửa bề rộng đường cắt ngang
function crossCuts(r,I,e){return I.filter(i=>i.v==r||i.h==r).map(i=>{const q=r.dir=='v'?i.h:i.v;return{c:r.dir=='v'?i.y:i.x,d:hw(q)+e,d0:hwS(q,-1)+e,d1:hwS(q,1)+e}}).sort((a,b)=>a.c-b.c)}
// lưới của một đường: đường kẻ dọc đường, và đường kẻ ngang lấy từ hai đầu đoạn (gặp nhau ở giữa đoạn)
function tileGrid(g,r,I,TILE){const W_=s=>hwS(r,s),A=TILE_A,dv=r.dir=='v';
 const L=(u,s0,s1)=>dv?line(g,r.c+u,s0,r.c+u,s1,.06,TILE):line(g,s0,r.c+u,s1,r.c+u,.06,TILE);
 const X=(t,u0,u1)=>dv?line(g,r.c+u0,t,r.c+u1,t,.06,TILE):line(g,t,r.c+u0,t,r.c+u1,.06,TILE);
 for(const [a,b] of roadSegs(r,crossCuts(r,I,0))){
  for(const s of [-1,1])for(let m=1;m<TILE_N;m++)L(s*(W_(s)+m*A),a,b);
  const mid=(a+b)/2;
  // bỏ đường kẻ ngang ở m = TILE_N (cách ngã tư đúng SIDE_W): hai đường này tạo thành hình vuông ở góc
  for(let m=1;a+m*A<mid;m++)if(m!==TILE_N)for(const s of [-1,1])X(a+m*A,s*W_(s),s*(W_(s)+SIDE_W));
  for(let m=1;b-m*A>mid;m++)if(m!==TILE_N)for(const s of [-1,1])X(b-m*A,s*W_(s),s*(W_(s)+SIDE_W));
 }
 // mép ngoài của vỉa hè (m = TILE_N): dừng cách ngã tư 2×SIDE_W, đúng điểm tiếp tuyến của cung bo góc, không chạy vào cung
 for(const [a,b] of roadSegs(r,crossCuts(r,I,2*SIDE_W)))for(const s of [-1,1])L(s*(W_(s)+SIDE_W),a,b);
}
// góc ngoài khối vỉa hè: tô màu vỉa hè vào phần cung (vẽ trước lưới gạch)
function cornerOuter(g,I,SIDE,SC){for(const i of I){const v=i.v,h=i.h,X=v.c,Y=h.c;
 for(const sx of [-1,1])for(const sy of [-1,1]){if(SC&&SC.has(i.k+sx+sy))continue;const hv=hwS(v,sx),hh=hwS(h,sy),qx=X+sx*(hv+SIDE_W),qy=Y+sy*(hh+SIDE_W);cornerPatch(g,qx,qy,qx+sx*SIDE_W,qy+sy*SIDE_W,SIDE)}}}
// góc mép đường: tô nhựa vào phần cung ở góc vỉa hè (vẽ sau lòng đường)
function cornerRoad(g,I,SC){for(const i of I){const v=i.v,h=i.h,X=v.c,Y=h.c;
 for(const sx of [-1,1])for(const sy of [-1,1]){if(SC&&SC.has(i.k+sx+sy))continue;const hv=hwS(v,sx),hh=hwS(h,sy),rx=X+sx*hv,ry=Y+sy*hh;cornerPatch(g,rx,ry,rx+sx*SIDE_W,ry+sy*SIDE_W,ASPHALT)}}}
// bờ trắng ở góc: cung nối hai mép đường trắng, tâm ở góc vỉa hè, bán kính SIDE_W
function cornerCurbs(g,I,SC){for(const i of I){const v=i.v,h=i.h,X=v.c,Y=h.c;
 for(const sx of [-1,1])for(const sy of [-1,1]){if(SC&&SC.has(i.k+sx+sy))continue;const hv=hwS(v,sx),hh=hwS(h,sy),rx=X+sx*hv,ry=Y+sy*hh,qx=rx+sx*SIDE_W,qy=ry+sy*SIDE_W;
  const a1=Math.atan2(ry-qy,0),a2=Math.atan2(0,rx-qx);let d=a2-a1;d=Math.atan2(Math.sin(d),Math.cos(d));
  g.save();g.strokeStyle=WH;g.lineWidth=.32;g.beginPath();g.arc(qx,qy,SIDE_W,a1,a1+d,d<0);g.stroke();g.restore()}}}
function drawRoads(g){
 const SIDE=styleSide(),TILE=shade(SIDE,-.25),I=inters(),SC=slipCorners(I),tiles=!!(S.map&&S.map.tiles);
 // mặt vỉa hè và mặt đường: mỗi chiều rộng theo số làn của chiều đó (hwS)
 for(const r of S.roads){roadDef(r);const w0=hwS(r,-1)+2.2,w1=hwS(r,1)+2.2;g.fillStyle=SIDE;r.dir=='v'?g.fillRect(r.c-w0,r.a,w0+w1,r.b-r.a):g.fillRect(r.a,r.c-w0,r.b-r.a,w0+w1)}
 cornerOuter(g,I,SIDE,SC);
 if(tiles)for(const r of S.roads)tileGrid(g,r,I,TILE); // lưới chỉ nằm trong vỉa hè, không kẻ ra phần cung ngoài
 slipSide(g,SC,SIDE,tiles?TILE:null);
 for(const r of S.roads){const w0=hwS(r,-1),w1=hwS(r,1);g.fillStyle=ASPHALT;r.dir=='v'?g.fillRect(r.c-w0,r.a,w0+w1,r.b-r.a):g.fillRect(r.a,r.c-w0,r.b-r.a,w0+w1)}
 cornerRoad(g,I,SC);
 // viền trắng dọc mép đường (mép vỉa hè), dừng ở đầu cung bờ góc
 for(const r of S.roads){const segs=roadSegs(r,crossCuts(r,I,SIDE_W));for(const [a,b] of segs)for(const s of [-1,1]){const u=s*hwS(r,s);r.dir=='v'?line(g,r.c+u,a,r.c+u,b,.32,WH):line(g,a,r.c+u,b,r.c+u,.32,WH)}}
 slipRoad(g,SC);
 cornerCurbs(g,I,SC);
 for(const i of I)if(i.L.box){const w0=hwS(i.v,-1),w1=hwS(i.v,1),h0=hwS(i.h,-1),h1=hwS(i.h,1);hatchRect(g,i.x-w0+.25,i.y-h0+.25,w0+w1-.5,h0+h1-.5,YELLOW,2.1)}
 for(const r of S.roads){
  const L=(u,s0,s1,w,c,d)=>{if(s1-s0<.05)return;r.dir=='v'?line(g,r.c+u,s0,r.c+u,s1,w,c,d):line(g,s0,r.c+u,s1,r.c+u,w,c,d)};
  const RECT=(u0,u1,s0,s1,c)=>{g.fillStyle=c;r.dir=='v'?g.fillRect(r.c+u0,s0,u1-u0,s1-s0):g.fillRect(s0,r.c+u0,s1-s0,u1-u0)};
  const cuts=roadCuts(r,I),segs=roadSegs(r,cuts),m=medH(r);
  for(const [a,b] of segs){
   for(const side of [-1,1]){const bb=busBand(r,side);if(bb&&r.busFill)RECT(Math.min(side*bb.u0,side*bb.u1),Math.max(side*bb.u0,side*bb.u1),a,b,'#a8483a66')}
   // vạch tim
   if(!m){const c=r.center,dash=[3,2];
    if(c=='double'){L(-.18,a,b,.14,YELLOW);L(.18,a,b,.14,YELLOW)}else if(c=='solid')L(0,a,b,.16,YELLOW);else if(c=='dash')L(0,a,b,.16,YELLOW,dash);
    else if(c=='mixR'){L(-.18,a,b,.14,YELLOW);L(.18,a,b,.14,YELLOW,dash)}else if(c=='mixL'){L(.18,a,b,.14,YELLOW);L(-.18,a,b,.14,YELLOW,dash)}
    if(r.centerNear&&c!='double')for(const k of cuts)for(const side of [-1,1]){const [p,q]=approachZone(r,k,side,+r.solid),lo=Math.max(a,p),hi=Math.min(b,q);if(hi>lo){L(0,lo,hi,.5,ASPHALT);L(-.18,lo,hi,.14,YELLOW);L(.18,lo,hi,.14,YELLOW)}}}
   else for(const side of [-1,1])L(side*(m+.17),a,b,.13,YELLOW);
   // mép đường và vạch phân làn
   for(const side of [-1,1]){const nS=laneN(r,side);L(side*(hw(r)-.35-(r.lanes-nS)*LW),a,b,.13,WH);const bb=busBand(r,side);
    for(let n=1;n<nS;n++){const u=side*(m+n*LW);if(bb&&(n==bb.idx||n==bb.idx+1))continue;L(u,a,b,.13,WH,r.lane=='solid'?null:[2.5,2.5]);
     if((r.lane||'auto')=='auto')for(const k of cuts){const [p,q]=approachZone(r,k,side,+r.solid),lo=Math.max(a,p),hi=Math.min(b,q);if(hi>lo){L(u,lo,hi,.24,ASPHALT);L(u,lo,hi,.17,'#fff')}}}
    if(bb){for(const [u,edge] of [[bb.u0,bb.idx==0],[bb.u1,bb.idx==nS-1]])if(!edge)L(side*u,a,b,.26,YELLOW,r.busLine=='dash'?[2.5,2]:null);
     const mid=side*(bb.u0+bb.u1)/2,sg=r.dir=='v'?-side:side,ang=r.dir=='v'?(sg<0?0:Math.PI):(sg>0?Math.PI/2:-Math.PI/2);
     for(let s=a+9;s<b-5;s+=26)roadText(g,r.dir=='v'?r.c+mid:s,r.dir=='v'?s:r.c+mid,ang,'XE\nBUÝT',1.25,YELLOW,1.7)}}}
  if(m)for(const [a,b] of medSegs(r,cuts))drawMedian(g,r,a,b)}
 for(const a of APS){const r=a.road,st=r.stopStyle||'single',len=+r.boxLen||4,m=medH(r),
  // vạch dừng nối liền: bắt đầu đúng mép ngoài vạch tim (vạch vàng cạnh dải phân cách ở m+.17 dày .13; vạch đôi ở .18 dày .14; vạch đơn ở 0 dày .16),
  // kết thúc phủ hết vạch mép trắng (ở hw-.35 dày .13), vuông góc với đường
  u0=m?m+.235:(r.center||'double')=='solid'||r.center=='dash'?.08:.25,u1=(a.wR??a.w)-.285,ang=Math.atan2(a.dy,a.dx)+Math.PI/2;
  const bar=(from,to,back,w=.45)=>line(g,a.x+a.rx*from-a.dx*back,a.y+a.ry*from-a.dy*back,a.x+a.rx*to-a.dx*back,a.y+a.ry*to-a.dy*back,w,'#f2f2f2');
  const P_=(u,back)=>[a.x+a.rx*u-a.dx*back,a.y+a.ry*u-a.dy*back];
  if(st=='motoBox'){bar(u0,u1,0);bar(u0,u1,len);
   if(r.boxText){const mid=(u0+u1)/2,wid=u1-u0;if(wid>5){roadText(g,...P_(mid,len*.28),ang,'LÀN CHỜ',Math.min(1.05,wid/6),'#e8e8e8');roadText(g,...P_(mid,len*.68),ang,'XE 02 BÁNH',Math.min(1.05,wid/6.6),'#e8e8e8')}else roadMoto(g,...P_(mid,len/2),ang,2.4,'#e8e8e8')}}
  else if(st=='stagger'){const split=Math.max(u0,(a.wR??a.w)-.4-LW);bar(split,u1,0);if(split>u0+.3){bar(u0,split,len);bar(split,split+.001,0)}line(g,...P_(split,0),...P_(split,len),.16,'#f2f2f2');
   if(r.boxText){roadMoto(g,...P_((split+u1)/2,len*.5),ang,2.2,'#e8e8e8');if(split>u0+2)roadText(g,...P_((u0+split)/2,len+2),ang,'Ô TÔ',1,'#e8e8e8')}}
  else bar(u0,u1,0);
  for(let u=-(a.wL??a.w)+.8;u<(a.wR??a.w)-.5;u+=1.3){const bx=a.I.x+a.rx*u,by=a.I.y+a.ry*u,off=(a.x-a.I.x)*a.dx+(a.y-a.I.y)*a.dy;
   line(g,bx+a.dx*(off+.7),by+a.dy*(off+.7),bx+a.dx*(off+3.5),by+a.dy*(off+3.5),.62,'#f2f2f2')}}
 // vạch dừng của đèn đặt riêng
 for(const C of CTRL)if(!C.ap&&C.ctrl&&((C.obj&&C.obj.line!==false)||C.gantry))line(g,C.x+C.rx*C.lo,C.y+C.ry*C.lo,C.x+C.rx*C.hi,C.y+C.ry*C.hi,.45,'#f2f2f2')}
// góc bo rộng cho nhánh rẽ phải có tiểu đảo (o.curbR > 0): tìm góc giao lộ gần tiểu đảo nhất, cùng phần tư với tiểu đảo.
// Trả về Map khoá i.k+sx+sy -> {rx,ry,sx,sy,R}. Cảnh không có tiểu đảo: Map rỗng, vẽ y như cũ.
function slipCorners(I){const M=new Map();
 for(const o of S.objs||[]){if(o.k!='island')continue;const R=Math.min(30,+o.curbR||0);if(!(R>SIDE_W))continue;let best=null,bd=1e9;
  for(const i of I)for(const sx of [-1,1])for(const sy of [-1,1]){if(Math.sign(o.x-i.x)!=sx||Math.sign(o.y-i.y)!=sy)continue;
   const rx=i.x+sx*hwS(i.v,sx),ry=i.y+sy*hwS(i.h,sy),d=Math.hypot(o.x-rx,o.y-ry);if(d<bd&&d<R+12){bd=d;best={key:i.k+sx+sy,rx,ry,sx,sy,R}}}
  if(best){const old=M.get(best.key);if(!old||old.R<best.R)M.set(best.key,best)}}
 return M}
// vỉa hè cong quanh góc bo rộng: tô màu vỉa hè cả ô R×R, rồi tô màu nền phần bên trong cung ngoài (cùng tâm, bán kính R − SIDE_W)
function slipSide(g,SC,SIDE,TILE){for(const c of SC.values()){const {rx,ry,sx,sy,R}=c,cx=rx+sx*R,cy=ry+sy*R,x0=Math.min(rx,cx),y0=Math.min(ry,cy);
 g.fillStyle=SIDE;g.fillRect(x0,y0,R,R);g.save();g.beginPath();g.rect(x0,y0,R,R);g.clip();g.fillStyle=groundCol();g.beginPath();g.arc(cx,cy,R-SIDE_W,0,Math.PI*2);g.fill();
 if(TILE){g.strokeStyle=TILE;g.lineWidth=.06;for(let m=1;m<=TILE_N;m++){g.beginPath();g.arc(cx,cy,R-m*TILE_A,0,Math.PI*2);g.stroke()}}
 g.restore()}}
// mặt đường phần góc bo rộng (phủ cả bờ trắng thẳng cũ ở hai mép) và bờ trắng cong bán kính R
function slipRoad(g,SC){for(const c of SC.values()){const {rx,ry,sx,sy,R}=c,cx=rx+sx*R,cy=ry+sy*R,e=.25,x0=Math.min(rx-sx*e,cx),y0=Math.min(ry-sy*e,cy),L=R+e;
 g.save();g.beginPath();g.rect(x0,y0,L,L);g.clip();g.beginPath();g.rect(x0,y0,L,L);g.moveTo(cx+R,cy);g.arc(cx,cy,R,0,Math.PI*2);g.fillStyle=ASPHALT;g.fill('evenodd');g.restore();
 const a1=Math.atan2(0,-sx),a2=Math.atan2(-sy,0);let d=a2-a1;d=Math.atan2(Math.sin(d),Math.cos(d));
 g.save();g.strokeStyle=WH;g.lineWidth=.32;g.beginPath();g.arc(cx,cy,R,a1,a1+d,d<0);g.stroke();g.restore()}}
