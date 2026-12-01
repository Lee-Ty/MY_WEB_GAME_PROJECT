function drawScene(g,W,H,c,editing,mat){
 g.setTransform(1,0,0,1,0,0);g.fillStyle='#8dbb7f';g.fillRect(0,0,W,H);g.setTransform(...(mat||[c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z]));
 drawRoads(g);
 for(const o of S.objs)if(o.k=='tree')drawTreeShade(g,o);
 // lớp mặt đất: vạch vùng, bãi xe, lối rẽ, trạm, mũi tên
 const ground=o=>(AREA[o.k]&&o.k!='building'&&o.k!='lamp')||['S','L','R','SL','SR'].includes(o.k);
 const order={parking:0,driveway:1};
 for(const o of S.objs.filter(ground).sort((a,b)=>(order[a.k]??2)-(order[b.k]??2)))AREA[o.k]?drawArea(g,o):drawObj(g,o);
 if(editing&&tab=='car')drawPathLine(g);
 for(const o of S.objs)if(o.k=='lamp')drawLampPost(g,o);
 drawPathGuides(g);
 drawMotionArrows(g);
 for(const type of ['ped','other'])for(const o of sim)if(o.visible&&(o.v.type=='ped')==(type=='ped'))drawVehicle(g,o,T);
 // cây, nhà và tòa nhà nằm trên xe và người đi bộ
 for(const o of S.objs){if(o.k=='building')drawArea(g,o);else if(o.k=='house')drawObj(g,o)}
 for(const o of S.objs)if(o.k=='sign')drawSign(g,o);
 for(const o of S.objs)if(o.k=='gantry')drawGantry(g,o);
 g.setTransform(1,0,0,1,0,0)}
function drawPathLine(g){const v=S.vehicles.find(v=>v.id==sel.veh);if(v&&v.pts.length){const p=pathOf(v);g.strokeStyle=v.color;g.lineWidth=.35;g.setLineDash([1,.6]);g.beginPath();(v.rec?v.rec.map(r=>({x:r[0],y:r[1]})):p.pts.filter(q=>q.s<=p.len)).forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.stroke();g.setLineDash([])}}
// đèn tín hiệu là lớp trên cùng của cảnh: không bị xe, biển hay hiệu ứng che
// lớp trên cùng của cảnh: đèn tín hiệu, rồi cây (cây nằm trên đèn và biển)
function drawTop(g,W,H,c,mat){g.setTransform(...(mat||[c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z]));drawSignals(g,T);for(const o of S.objs)if(o.k=='tree')drawObj(g,o);g.setTransform(1,0,0,1,0,0)}
// gương hai bên xe (trái, phải), như gương hông thật: nhìn về phía sau và lệch sang bên của gương.
// Mặt đất được nén theo chiều dọc (KY) để có cảm giác nhìn chếch từ phía sau, không từ trên cao.
// Cỡ và vị trí tính theo phần trăm khung hình (VIEW().mirrorSize, mirrorLX, mirrorRX, mirrorY).
const pctView=(k,d)=>VIEW()[k]==null||VIEW()[k]===''?d:+VIEW()[k];
function drawMirror(g,W,H){const m=mainSim();if(!m||!m.visible)return;
 const sz=clamp(pctView('mirrorSize',22),8,40),mw=W*sz/100,mh=mw*.5,r=mh*.2,my=H*pctView('mirrorY',3)/100;
 if(VIEW().mirrorL=='on')drawSideMirror(g,W,H,m,-1,W*pctView('mirrorLX',22)/100-mw/2,my,mw,mh,r);
 if(VIEW().mirrorR=='on')drawSideMirror(g,W,H,m,1,W*pctView('mirrorRX',78)/100-mw/2,my,mw,mh,r)}
function drawSideMirror(g,W,H,m,side,mx,my,mw,mh,r){
 const KY=.6,LAT=2*side,D=6,fx=Math.cos(m.h),fy=Math.sin(m.h),rx=-fy,ry=fx,
  Px=m.x-fx*D+rx*LAT,Py=m.y-fy*D+ry*LAT,z=mw/16,cx=mx+mw/2,cy=my+mh/2;
 // ma trận: trục phải màn hình là phải xe; trục xuống là hướng tiến (phía sau ở trên), nén theo KY
 const mat=[z*rx,z*KY*fx,z*ry,z*KY*fy,cx-z*(Px*rx+Py*ry),cy-z*KY*(Px*fx+Py*fy)];
 g.save();g.beginPath();rrPath(g,mx,my,mw,mh,r);g.clip();
 drawScene(g,W,H,null,false,mat);drawTop(g,W,H,null,mat);
 // ánh kính nhẹ ở nửa trên
 g.setTransform(1,0,0,1,0,0);const gr=g.createLinearGradient(0,my,0,my+mh*.5);gr.addColorStop(0,'#ffffff24');gr.addColorStop(1,'#ffffff00');g.fillStyle=gr;g.fillRect(mx,my,mw,mh*.5);
 g.restore();
 // viền khung gương
 g.save();g.beginPath();rrPath(g,mx,my,mw,mh,r);g.lineWidth=Math.max(2,mw*.02);g.strokeStyle='#1b1f27';g.stroke();g.restore()}
function drawEdit(g,W,H,c){g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);
 const ring=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
 if(tab=='car'){const v=S.vehicles.find(v=>v.id==sel.veh);if(v&&!v.rec)v.pts.forEach((p,i)=>{g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,9/c.z,0,7);g.fill();g.fillStyle='#000';g.font=`bold ${12/c.z}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(i+1,p.x,p.y)})}
 g.strokeStyle='#00e5ff';g.lineWidth=2/c.z;
 if(tab=='map'){const r=S.roads.find(r=>r.id==sel.road);if(r){const w=hw(r);r.dir=='v'?g.strokeRect(r.c-w,r.a,2*w,r.b-r.a):g.strokeRect(r.a,r.c-w,r.b-r.a,2*w)}
  const o=S.objs.find(o=>o.id==sel.obj);if(o){if(o.k=='gantry'){const s=+o.span/2+1;gantryAlongX(o)?g.strokeRect(o.x-s,o.y-1.3,2*s,2.6):g.strokeRect(o.x-1.3,o.y-s,2.6,2*s)}
   else if(AREA[o.k]&&o.k!='lamp'){g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);const w=o.k=='chevron'?Math.max(+o.w,+o.w2):+o.w;g.strokeRect(-w/2-.2,-o.len/2-.2,w+.4,+o.len+.4);g.restore()}
   else ring(o.x,o.y,o.k=='sign'?(+o.size||3.2)*.65:2.4)}}
 if(tab=='light'){const i=inters().find(i=>i.k==sel.light);if(i)ring(i.x,i.y,9);const q=CTRL.find(c=>c.obj&&c.obj.id==sel.sig);if(q){ring(q.obj.x,q.obj.y,1.6);g.setLineDash([.6,.5]);g.beginPath();g.moveTo(q.x+q.rx*q.lo,q.y+q.ry*q.lo);g.lineTo(q.x+q.rx*q.hi,q.y+q.ry*q.hi);g.stroke();g.setLineDash([]);
   const ax=q.obj.x+q.dx*3.2,ay=q.obj.y+q.dy*3.2;g.beginPath();g.moveTo(q.obj.x,q.obj.y);g.lineTo(ax,ay);g.lineTo(ax-q.dx+q.rx*.7,ay-q.dy+q.ry*.7);g.moveTo(ax,ay);g.lineTo(ax-q.dx-q.rx*.7,ay-q.dy-q.ry*.7);g.stroke()}}
 g.setTransform(1,0,0,1,0,0)}
function wrap(g,text,x,y,maxW,lh){const lines=[];for(const para of String(text).split('\n')){let l='';for(const w of para.split(' ')){const t=l?l+' '+w:w;if(g.measureText(t).width>maxW&&l){lines.push(l);l=w}else l=t}lines.push(l)}lines.forEach((l,i)=>g.fillText(l,x,y+i*lh));return lines.length}
// khung hình đăng: dọc 9:16 hoặc ngang 16:9 (S.rec.frame); cỡ chữ tính theo cạnh ngắn (1080 ở cả hai khung)
const FRAMES={doc:{w:1080,h:1920,n:'Dọc 9:16',use:'1080×1920 · TikTok, YouTube Shorts, Facebook Reels.'},ngang:{w:1920,h:1080,n:'Ngang 16:9',use:'1920×1080 · YouTube, Facebook, TikTok.'}};
let frameLock=null; // giữ nguyên cỡ khung trong lúc xuất hoặc quay
const frameDim=()=>frameLock||FRAMES[recCfg().frame]||FRAMES.doc;
function syncOut(){const F_=frameDim();if(out.width!=F_.w||out.height!=F_.h){out.width=F_.w;out.height=F_.h}return F_}
// tiêu đề, thông báo lỗi trên khung video
function drawTitle(g,W,H){const k=Math.min(W,H)/1080;if(!S.title||(+S.titleDur>0&&T>=+S.titleDur))return;const st=titleCfg(),sz=clamp(+st.size||1,.6,1.8);g.textAlign='center';g.textBaseline='middle';g.font=`bold ${46*k*sz}px system-ui,sans-serif`;
 const lines=wrapLines(g,S.title,900*k),lh=58*k*sz,bh=Math.max(150*k*sz,lines.length*lh+60*k*sz),bw=960*k;let y=st.pos=='middle'?(H-bh)/2:st.pos=='bottom'?H-bh-120*k:90*k;y=clamp(y+(+st.dy||0)*H/100,4,Math.max(4,H-bh-4));const cx=W/2+(+st.dx||0)*W/100;
 g.fillStyle='#0f1116dd';rr(g,cx-bw/2,y,bw,bh,34*k);g.fillStyle='#fff';lines.forEach((t,i)=>g.fillText(t,cx,y+bh/2+(i-(lines.length-1)/2)*lh));popRects.push({title:true,box:[cx-bw/2,y,bw,bh],fw:W,fh:H})}
function drawFlash(g,W,H){const k=Math.min(W,H)/1080;g.textAlign='center';g.textBaseline='middle';
 if(flash&&T-flash.t<2.5){g.fillStyle='#c62832ee';rr(g,W/2-470*k,H*.72,940*k,130*k,30*k);g.fillStyle='#fff';g.font=`bold ${44*k}px system-ui,sans-serif`;g.fillText('✗  '+flash.msg,W/2,H*.72+65*k,900*k)}}
const overlay=(g,W,H)=>{drawTitle(g,W,H);drawFlash(g,W,H)};
const out=document.createElement('canvas');out.width=1080;out.height=1920;const og=out.getContext('2d');
// chế độ "Khung xuất": sửa cảnh ngay trên khung sẽ xuất. frameFree = đang chỉnh góc nhìn, chưa theo camera của video
let frameView=false,frameFree=false,frameCam=null,ghostShown=false;
try{frameView=localStorage.getItem('sabanFrameView')=='1'}catch(e){}
const frameViewOn=()=>frameView&&mode!='drive'&&!recording;
// vị trí và cỡ riêng cho từng khung: trường đang dùng luôn là của khung đang chọn, khung kia cất trong .layouts
const LAYKEYS={pop:['pos','dx','dy','wpct','size'],zoom:['px','py','size'],title:['pos','dx','dy','size']};
function swapLayout(o,keys,from,to){const L=o.layouts||(o.layouts={}),cur={};for(const k of keys)if(o[k]!==undefined)cur[k]=o[k];L[from]=cur;const n=L[to];if(n){for(const k of keys)delete o[k];Object.assign(o,n)}}
function switchFrame(from,to){if(from==to)return;for(const p of S.popups||[])swapLayout(p,LAYKEYS.pop,from,to);for(const z of S.zooms||[])swapLayout(z,LAYKEYS.zoom,from,to);swapLayout(titleCfg(),LAYKEYS.title,from,to)}
// xem trước đúng khung video
const framed=()=>!frameViewOn()&&!recording&&!!VIEW().frame916&&mode!='drive'&&(playing||T>0);
let popView=null;
function renderVideo(preview,o){const {w:W,h:H}=syncOut(),c=o&&o.cam?{...o.cam}:camPose(),sk=crashShake();c.x+=sk[0];c.y+=sk[1];popView={c,W,H};popRects=[];drawScene(og,W,H,c,false);drawEnv(og,W,H,c,1);drawFx(og,W,H,c,1);drawCrash(og,W,H,c,1);speedTags(og,W,H,c,1);drawTop(og,W,H,c);drawMirror(og,W,H);drawMarks(og,W,H,c,1);drawBubbles(og,W,H,c,1);drawFlash(og,W,H);drawCamFx(og,W,H,c,1);drawZooms(og,W,H,c,1,(preview||(o&&o.edit))&&!playing&&tab=='popup');drawTitle(og,W,H);drawHud(og,W,H);drawPopups(og,W,H,1,preview);
 ghostShown=false;
 if(o&&o.edit&&!playing&&tab=='popup'&&!(S.zooms||[]).some(z=>z.on&&T>=z.t&&T<=z.t+(+z.dur||3))){const p=(S.popups||[]).find(p=>p.id==sel.pop);if(p&&!popActive().some(a=>a.p===p)){popCard(og,p,W,H,1,9,99,false);ghostShown=true}}}
// đổi vùng bấm từ toạ độ khung video sang toạ độ canvas xem trước
const mapRects=(ox,oy,s,d)=>popRects.map(q=>q.box?{...q,box:[ox+q.box[0]*s,oy+q.box[1]*s,q.box[2]*s,q.box[3]*s],fw:q.fw*s,fh:q.fh*s}:{id:q.id,x:ox+q.x*s,y:oy+q.y*s,r:Math.max(18*d,q.r*s)});
// bên trong khung là đúng hình sẽ xuất, bên ngoài là map làm mờ
function renderFrameView(W,H,d){const F_=frameDim(),s=Math.min(W*.94/F_.w,H*.9/F_.h),ox=(W-F_.w*s)/2,oy=(H-F_.h*s)/2,editing=mode=='edit'&&!playing;
 if(playing)frameFree=false;
 if(!frameFree&&!drag){const q=camPose();cam.x=q.x;cam.y=q.y;cam.z=q.z*s/d}
 frameCam={x:cam.x,y:cam.y,z:cam.z*d/s};renderVideo(false,{cam:frameFree||drag?frameCam:null,edit:editing});
 const ec={x:popView.c.x,y:popView.c.y,z:popView.c.z*s};drawScene(ctx,W,H,ec,false);drawTop(ctx,W,H,ec);ctx.fillStyle='rgba(8,10,14,.62)';ctx.fillRect(0,0,W,H);
 ctx.drawImage(out,ox,oy,F_.w*s,F_.h*s);ctx.strokeStyle=frameFree?'#ffb020':'#22c95a';ctx.lineWidth=2*d;ctx.strokeRect(ox-d,oy-d,F_.w*s+2*d,F_.h*s+2*d);
 if(editing){if(tab=='car'){ctx.setTransform(ec.z,0,0,ec.z,W/2-ec.x*ec.z,H/2-ec.y*ec.z);drawPathLine(ctx);ctx.setTransform(1,0,0,1,0,0)}drawEdit(ctx,W,H,ec)}
 ctx.font=`bold ${12*d}px system-ui,sans-serif`;ctx.textAlign='left';ctx.textBaseline='top';ctx.fillStyle=frameFree?'#ffb020':'#22c95a';ctx.fillText(F_.n+(frameFree?' · đang chỉnh góc nhìn':ghostShown?' · đang hiện thêm mẹo đã chọn để chỉnh':' · đúng như video'),8*d,8*d);
 popRects=mapRects(ox,oy,s,d)}
let camZ0=null;
function followCam(rect){if(!follow)return;
 if(mode=='drive'){const m=mainSim();if(m){cam.x=m.x;cam.y=m.y}return}
 const f=VIEW().followId||'script';
 if(f!='script'){const o=sim.find(o=>o.v.id==(f=='main'?S.mainId:f))||mainSim();if(o){cam.x=o.x;cam.y=o.y}return}
 const q=camPose(),cue=camRT&&camRT.cue;cam.x=q.x;cam.y=q.y+(cue&&cue.mode=='follow'&&!playing&&T==0?+camCfg().offY:0);
 // lệnh "chuyển tới khung đã chọn" có độ phóng riêng; hết lệnh thì trả lại độ phóng đang dùng
 if(cue&&cue.mode=='point'){if(camZ0==null)camZ0=cam.z;const F_=frameDim();cam.z=q.z*Math.min(rect.width/F_.w,rect.height/F_.h)}else if(camZ0!=null&&cue&&cue.mode=='follow'){cam.z=camZ0;camZ0=null}}
function render(){const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*d),H=Math.round(r.height*d);if(cv.width!=W||cv.height!=H){cv.width=W;cv.height=H}
 const m=mainSim(),bar=$('#frameBar');if(bar)bar.style.display=frameViewOn()&&frameFree&&!playing?'flex':'none';
 if(frameViewOn())renderFrameView(W,H,d);
 else if(recording||framed()){renderVideo(!recording);ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);const ow=out.width,oh=out.height,s=Math.min(W/ow,H/oh),ox=(W-ow*s)/2,oy=(H-oh*s)/2;ctx.drawImage(out,ox,oy,ow*s,oh*s);
  popRects=mapRects(ox,oy,s,d)}
 else{followCam(r);const sk0=crashShake(),c={x:cam.x+sk0[0],y:cam.y+sk0[1],z:cam.z*d},editing=mode=='edit'&&!playing,running=playing||T>0||mode=='drive';popView={c,W,H};drawScene(ctx,W,H,c,editing);drawEnv(ctx,W,H,c,.5*d);
  if(running){drawFx(ctx,W,H,c,.5*d);drawCrash(ctx,W,H,c,.5*d);speedTags(ctx,W,H,c,.45*d)}
  drawTop(ctx,W,H,c);drawMirror(ctx,W,H);if(running){drawMarks(ctx,W,H,c,.5*d);drawBubbles(ctx,W,H,c,.5*d)}if(running)drawCamFx(ctx,W,H,c,Math.min(W/1080,.5*d));if(editing)drawEdit(ctx,W,H,c);
  if(flash&&T-flash.t<2.5){ctx.fillStyle='#c62832ee';rr(ctx,10,10,W-20,40*d,10*d);ctx.fillStyle='#fff';ctx.font=`bold ${16*d}px system-ui`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✗ '+flash.msg,W/2,10+20*d,W-40)}
  if(m&&mode=='drive'){const parts=[VIEW().speed=='off'?'':Math.round(m.sp*3.6)+' km/h',userSig=='L'?'⇦ xi nhan':userSig=='R'?'xi nhan ⇨':userSig=='H'?'⚠ khẩn cấp':''].filter(Boolean).join('  ');if(parts){ctx.fillStyle='#000a';rr(ctx,10,60*d,220*d,32*d,8*d);ctx.fillStyle='#fff';ctx.font=`bold ${15*d}px system-ui`;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(parts,20,76*d)}}
  const k=Math.min(W/1080,H/1350,.62*d);
  popRects=[];drawZooms(ctx,W,H,c,k,!playing&&tab=='popup');
  if(tab=='popup'&&!playing){const p=(S.popups||[]).find(p=>p.id==sel.pop);if(p)popCard(ctx,p,W,H,k,9,99,false)}
  else if(running)drawPopups(ctx,W,H,k,true)}
 $('#clock').textContent=(playing?'● ':'')+T.toFixed(1)+' giây';tlDraw()}
