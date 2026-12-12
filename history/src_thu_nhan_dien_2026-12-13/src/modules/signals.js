/* ---------- đèn tín hiệu ---------- */
// cỡ mặc định của cụm đèn và số đếm giây (người dùng chọn 0,7 ngày 02/12/2026); 1 = cỡ chuẩn cũ
const LIGHT_DEF=.7,NUM_DEF=.7;
const DIRN={up:'Xe đi lên',down:'Xe đi xuống',right:'Xe đi sang phải',left:'Xe đi sang trái'};
const DIRV={up:[0,-1],down:[0,1],right:[1,0],left:[-1,0]};
const dirKey=(dx,dy)=>dy<0?'up':dy>0?'down':dx>0?'right':'left';
const is4w=t=>t!='moto'&&t!='bike'&&t!='ped';
const lamp=(mode,o={})=>Object.assign({mode,g:15,y:3,r:20,off:0,num:mode!='green',plan:[]},o);
const newHead=(mainMode='auto')=>({main:lamp(mainMode),L:lamp('none'),S:lamp('none'),R:lamp('none'),style:'3',orient:'v',ox:0,oy:0,hide:false,dark:'dark'});
const MAINMODE={auto:'Theo pha ngã tư',own:'Hẹn giờ riêng',manual:'Thủ công theo mốc giây',green:'Xanh liên tục',red:'Đỏ liên tục',flash:'Vàng nhấp nháy',off:'Tắt (không sáng)',none:'Không có đèn chính'};
const ARRMODE={none:'Không lắp',green:'Xanh liên tục (đi liên tục)',with:'Cùng màu đèn chính',cross:'Xanh khi hướng cắt ngang xanh',own:'Hẹn giờ riêng',manual:'Thủ công theo mốc giây',red:'Đỏ liên tục (cấm hướng này)'};
const mod=(a,n)=>((a%n)+n)%n;
// trạng thái một bóng/cụm: c = G, Y, R, F (vàng nháy), X (tắt); left = số giây còn lại hoặc null
function lampState(l,t,auto,main,cross){
 switch(l.mode){
  case'auto':return auto?auto(t):{c:'X',left:null};
  case'with':return main;
  case'cross':{const s=cross?cross(t):null;return s&&s.c=='G'?{c:'G',left:s.left}:{c:'R',left:null}}
  case'own':{const g=Math.max(0,+l.g),y=Math.max(0,+l.y),r=Math.max(0,+l.r),C=Math.max(.1,g+y+r),u=mod(t+ +l.off,C);return u<g?{c:'G',left:g-u}:u<g+y?{c:'Y',left:g+y-u}:{c:'R',left:C-u}}
  case'manual':{const p=[...(l.plan||[])].sort((a,b)=>a.t-b.t);if(!p.length)return{c:'R',left:null};let i=0;while(i+1<p.length&&p[i+1].t<=t+1e-9)i++;const nx=p.slice(i+1).find(q=>q.c!=p[i].c);return{c:p[i].c,left:nx?Math.max(0,nx.t-t):null}}
  case'green':return{c:'G',left:null};case'red':return{c:'R',left:null};case'flash':return{c:'F',left:null};
  default:return{c:'X',left:null}}}
function headStates(C,t){const h=C.head,main=lampState(h.main,t,C.auto,null,C.cross),out={main};for(const m of ['L','S','R'])if(h[m]&&h[m].mode!='none')out[m]=lampState(h[m],t,C.auto,main,C.cross);return out}
// tín hiệu có hiệu lực cho một hướng đi (S thẳng, L trái, R phải)
function effState(C,move,t){const st=headStates(C,t),a=st[move];
 if(a){if(a.c=='G')return a;
  if(C.head.main.mode=='none')return a.c=='X'?{c:'R',left:null}:a;
  if(C.head.dark=='red'&&(a.c=='R'||a.c=='Y'))return a}
 if(C.head.main.mode=='none')return{c:'X',left:null};
 return st.main}
// danh sách mọi bộ đèn đang có: đèn ngã tư theo từng hướng, đèn đặt riêng, đèn trên giá long môn
let CTRL=[];
function buildCtrls(){const out=[];
 for(const a of APS){const L=a.I.L,dk=dirKey(a.dx,a.dy),key=a.I.k+':'+dk,head=(L.heads&&L.heads[dk])||newHead('auto');
  if(!L.on)continue;
  out.push({key,ap:a,head,x:a.x,y:a.y,dx:a.dx,dy:a.dy,rx:a.rx,ry:a.ry,lo:0,hi:a.wR??a.w,road:a.road,ped:head.style=='ped',
   auto:t=>lightState(L,a.axis,t),cross:t=>lightState(L,a.axis=='v'?'h':'v',t),
   lx:a.x+a.rx*((a.wR??a.w)+1.4)+ +head.ox,ly:a.y+a.ry*((a.wR??a.w)+1.4)+ +head.oy,num:L.num})}
 const side=(o,head,ax,ay,dir,width,key,extra)=>{const [dx,dy]=DIRV[dir],rx=-dy,ry=dx;
  out.push(Object.assign({key,head,x:ax,y:ay,dx,dy,rx,ry,lo:-width/2,hi:width/2,ped:head.style=='ped',auto:null,cross:null,lx:ax+rx*(width/2+1.4)+ +head.ox,ly:ay+ry*(width/2+1.4)+ +head.oy,num:true},extra))};
 for(const o of S.objs)if(o.k=='signal')side(o,o.head,o.x,o.y,o.dir,+o.width,'s:'+o.id,{obj:o,ctrl:o.ctrl!==false});
 for(const o of S.objs)if(o.k=='gantry')(o.panels||[]).forEach((p,i)=>{if(p.light!='own'||!p.head)return;const q=gantryPoint(o,p.u),[dx,dy]=DIRV[o.dir],back=+o.stopBack||0;
  side(o,p.head,q.x-dx*back,q.y-dy*back,o.dir,LW,'g:'+o.id+':'+i,{gantry:o,panel:p,ctrl:o.ctrl!==false})});
 // đèn ngã tư có thể mượn pha cho đèn đặt riêng đặt ở chế độ "theo pha"
 const first=out.find(c=>c.ap);for(const c of out)if(!c.auto&&first){const same=out.find(q=>q.ap&&q.dx==c.dx&&q.dy==c.dy)||first;c.auto=same.auto;c.cross=same.cross}
 return out}
// hướng xe sẽ đi sau vạch dừng
function turnOf(o,C,d){let delta=0;
 if(o.manual){const s=userSig;return s=='L'?'L':s=='R'?'R':'S'}
 if(o.v.rec&&o.v.rec.length){const r=o.v.rec,k=Math.min(r.length-1,Math.max(0,o.ri)+(o.v.recHz||20)*5);delta=wrapA(r[k][2]-Math.atan2(C.dy,C.dx))}
 else if(o.path){const q=at(o.path,Math.min(o.path.full,o.s+Math.max(0,d)+30));delta=wrapA(q.h-Math.atan2(C.dy,C.dx))}
 return delta>.6?(delta>2.5?'L':'R'):delta<-.6?'L':'S'}
// xe bốn bánh dừng lùi lại sau làn chờ xe máy
function setback(C,type,lat){const r=C.road;if(!C.ap||!r||!is4w(type))return 0;const st=r.stopStyle||'single';
 if(st=='motoBox')return +r.boxLen||4;if(st=='stagger')return lat<hw(r)-.4-LW?+r.boxLen||4:0;return 0}
// xét xe o với bộ đèn C: khoảng cách đầu xe tới vạch dừng, hoặc null nếu không liên quan
function stopDist(C,o,x,y,h){if(C.ctrl===false)return null;if(Math.cos(h)*C.dx+Math.sin(h)*C.dy<.85)return null;if((o.v.type=='ped')!==!!C.ped)return null;
 const f=TYPES[o.v.type].l/2,fx=x+Math.cos(h)*f,fy=y+Math.sin(h)*f,bx=C.ap?C.ap.I.x:C.x,by=C.ap?C.ap.I.y:C.y,lat=(fx-bx)*C.rx+(fy-by)*C.ry;
 if(lat<C.lo||lat>C.hi)return null;return(C.x-fx)*C.dx+(C.y-fy)*C.dy-setback(C,o.v.type,lat)}

/* --- vẽ đèn (luôn nằm trên cùng) --- */
const LC={G:'#2ee66b',Y:'#ffd21f',R:'#ff3b3b'};
const lampColor=(c,t)=>c=='F'?((t*1.2)%1<.55?'Y':null):c=='X'?null:c;
function countBox(g,x,y,st,k){if(st.left==null||!LC[st.c])return;const n=Math.max(0,Math.ceil(st.left-1e-6)),w=Math.max(2.7,1.1*String(n).length+.6)*k,h=2.3*k;
 g.save();g.shadowColor='#000000aa';g.shadowBlur=.5*k;g.shadowOffsetY=.15*k;const gr=g.createLinearGradient(0,y-h,0,y);gr.addColorStop(0,'#1f232a');gr.addColorStop(1,'#050607');g.fillStyle=gr;rr(g,x-w/2,y-h,w,h,.45*k);
 g.shadowColor='transparent';g.beginPath();rrPath(g,x-w/2,y-h,w,h,.45*k);g.lineWidth=.08*k;g.strokeStyle=LC[st.c]+'99';g.stroke();
 g.shadowColor=LC[st.c];g.shadowBlur=.7*k;g.fillStyle=LC[st.c];g.font=`bold ${1.8*k}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(n,x,y-h/2+.06*k,w);g.restore()}
// vỏ đèn: kim loại tối, sáng dần theo chiều của vỏ
function housing(g,x,y,w,h,r,vertical){const gr=vertical?g.createLinearGradient(x,0,x+w,0):g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#252930');gr.addColorStop(.45,'#3e444e');gr.addColorStop(1,'#111317');g.fillStyle=gr;rr(g,x,y,w,h,r);g.strokeStyle='#737b7a';g.lineWidth=.09;g.stroke();g.strokeStyle='#15191b';g.lineWidth=.055;rrPath(g,x+.13,y+.13,w-.26,h-.26,Math.max(.12,r-.08));g.stroke();g.fillStyle='#a9ad9f';for(const [dx,dy] of [[.16,.16],[w-.16,h-.16]]){g.beginPath();g.arc(x+dx,y+dy,.055,0,7);g.fill()}}
// bóng đèn: sáng thì có quầng màu và tâm trắng, tắt thì là kính tối; trên mỗi bóng có mái che
function bulb(g,x,y,on,r=.55){
 if(on){const c=LC[on],gl=g.createRadialGradient(x,y,r*.4,x,y,r*2.4);gl.addColorStop(0,c+'b0');gl.addColorStop(1,c+'00');g.fillStyle=gl;g.beginPath();g.arc(x,y,r*2.4,0,7);g.fill();
  const gr=g.createRadialGradient(x-r*.3,y-r*.3,r*.05,x,y,r);gr.addColorStop(0,'#ffffff');gr.addColorStop(.3,c);gr.addColorStop(1,c);g.fillStyle=gr}
 else{const gr=g.createRadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r);gr.addColorStop(0,'#50565f');gr.addColorStop(.55,'#2b2f36');gr.addColorStop(1,'#15171b');g.fillStyle=gr}
 g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#101416';g.lineWidth=.1;g.stroke();g.beginPath();g.arc(x,y,r*.76,0,7);g.strokeStyle=on?'#ffffffa8':'#707775';g.lineWidth=.045;g.stroke();
 g.fillStyle=on?'#ffffff8c':'#ffffff26';g.beginPath();g.ellipse(x-r*.32,y-r*.4,r*.34,r*.2,-.5,0,7);g.fill();
}
function arrowIcon(g,x,y,move,ang,col){g.save();g.translate(x,y);g.rotate(ang);g.strokeStyle=g.fillStyle=col;g.lineWidth=.24;g.lineJoin='round';g.lineCap='butt';
 const head=(hx,hy,a)=>{g.save();g.translate(hx,hy);g.rotate(a);g.beginPath();g.moveTo(0,-.38);g.lineTo(.36,.1);g.lineTo(-.36,.1);g.fill();g.restore()};
 g.beginPath();if(move=='S'){g.moveTo(0,.52);g.lineTo(0,-.2);g.stroke();head(0,-.2,0)}else{const s=move=='L'?-1:1;g.moveTo(-s*.28,.52);g.lineTo(-s*.28,-.08);g.lineTo(s*.2,-.08);g.stroke();head(s*.2,-.08,s*Math.PI/2)}g.restore()}
function pedIcon(g,x,y,walk,on){g.save();g.translate(x,y);g.strokeStyle=g.fillStyle=on?LC[walk?'G':'R']:'#3b3f46';g.lineCap='round';g.lineWidth=.17;g.beginPath();g.arc(0,-.4,.15,0,7);g.fill();
 const L=(a,b,c,d)=>{g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()};L(0,-.18,0,.13);if(walk){L(0,.13,-.3,.55);L(0,.13,.28,.5);L(0,-.1,-.3,.1);L(0,-.1,.3,0)}else{L(0,.13,-.14,.55);L(0,.13,.14,.55);L(-.24,-.12,-.24,.15);L(.24,-.12,.24,.15)}g.restore()}
function drawHead(g,C,t,x,y,scale,numScale){const h=C.head,st=headStates(C,t),mainOn=lampColor(st.main.c,t),style=h.style||'3';
 g.save();g.translate(x,y);g.scale(scale,scale);const ns=numScale/scale;
 const showNum=(l,s)=>l.num&&C.num!==false&&s.left!=null;
 let right=.8,top=-2.3,bottom=2.3;
 if(h.main.mode!='none'){
  if(style=='ped'){housing(g,-.85,-1.65,1.7,3.3,.35,true);const flashing=st.main.c=='G'&&st.main.left!=null&&st.main.left<=3;pedIcon(g,0,-.75,false,st.main.c=='R'||st.main.c=='Y');pedIcon(g,0,.75,true,st.main.c=='G'&&(!flashing||(t*2.5)%1<.55));right=.85;top=-1.65;bottom=1.65;if(showNum(h.main,st.main))countBox(g,0,top-.15,st.main,ns)}
  else{const cols=style=='2'?['R','G']:style=='1'?['Y']:['R','Y','G'],n=cols.length,len=n*1.45+.25;
   if(h.orient=='h'){housing(g,-len/2,-.8,len,1.6,.4,false);cols.forEach((c,i)=>bulb(g,-(n-1)*.725+i*1.45,0,mainOn==c?c:null));right=len/2;top=-.8;bottom=.8;if(showNum(h.main,st.main))countBox(g,0,-.95,st.main,ns)}
   else{housing(g,-.8,-len/2,1.6,len,.4,true);cols.forEach((c,i)=>bulb(g,0,-(n-1)*.725+i*1.45,mainOn==c?c:null));top=-len/2;bottom=len/2;if(showNum(h.main,st.main))countBox(g,0,top-.25,st.main,ns)}}}
 else{right=-.8;top=-.8;bottom=.8}
 const arrows=['L','S','R'].filter(m=>st[m]),ang=Math.atan2(C.dy,C.dx)+Math.PI/2;
 const lft=h.arrSide=='left',na=arrows.length; // mũi tên đặt bên trái hay bên phải đèn tròn (mặc định bên phải)
 arrows.forEach((m,i)=>{const s=st[m],ax=lft?-(right+.95+(na-1-i)*1.7):right+.95+i*1.7,ay=h.orient=='h'||h.main.mode=='none'?0:bottom-.8;
  housing(g,ax-.8,ay-.8,1.6,1.6,.35,true);let c=lampColor(s.c,t);if(c&&c!='G'&&h.dark!='red'&&h.main.mode!='none')c=null;
  arrowIcon(g,ax,ay,m,ang,c?LC[c]:'#3b3f46');
  if(showNum(h[m],s)&&c)countBox(g,ax,ay-.95,s,ns*.78)});
 g.restore()}
function drawSignals(g,t){const V_=VIEW(),ls=+V_.lightScale||LIGHT_DEF,ns=+V_.numScale||NUM_DEF;
 for(const C of CTRL){if(C.head.hide||C.gantry)continue;hlDraw(g,C.obj||{},g=>drawHead(g,C,t,C.lx,C.ly,ls,ns))}
 for(const C of CTRL)if(C.gantry&&!C.head.hide){const q=gantryLamp(C.gantry,C.panel);drawHead(g,C,t,q.x,q.y,Math.min(ls,1.6)*.72,ns*.74)}
 // đèn trên giá long môn mượn tín hiệu của bộ đèn khác
 for(const o of S.objs)if(o.k=='gantry')for(const p of o.panels||[]){if(!p.light||p.light=='none'||p.light=='own')continue;const src=CTRL.find(c=>c.key==p.light);if(!src)continue;
  const q=gantryLamp(o,p),head=Object.assign({},src.head,{orient:'h'});drawHead(g,Object.assign({},src,{head}),t,q.x,q.y,Math.min(ls,1.6)*.72,ns*.8)}}
// bấm vào đèn thủ công khi đang chạy để đổi màu, ghi thành mốc
function tapSignal(p){let best=null,bd=3.5*Math.max(1,+VIEW().lightScale||LIGHT_DEF);for(const C of CTRL){const d=Math.hypot(C.lx-p.x,C.ly-p.y);if(d<bd){bd=d;best=C}}
 if(!best)return false;const keys=['main','L','S','R'].filter(k=>best.head[k]&&best.head[k].mode=='manual');if(!keys.length)return false;
 const k=keys[0],cur=lampState(best.head[k],T).c,next={R:'G',G:'Y',Y:'R'}[cur]||'G';
 storeHead(best);const l=best.head[k];l.plan=(l.plan||[]).filter(q=>q.t<T-.05);l.plan.push({t:+T.toFixed(1),c:next});save();say('Đã ghi mốc '+T.toFixed(1)+'s: '+({G:'xanh',Y:'vàng',R:'đỏ'})[next]);return true}
// đầu đèn của hướng ngã tư chỉ được lưu khi người dùng chỉnh
function storeHead(C){if(!C.ap)return;const L=C.ap.I.L,dk=dirKey(C.dx,C.dy);L.heads=L.heads||{};if(!L.heads[dk])L.heads[dk]=C.head}
