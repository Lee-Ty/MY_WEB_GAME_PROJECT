/* Bỏ qua vật nằm hẳn ngoài khung (22/12/2026): cảnh cao tốc có vài trăm ô ruộng, hộ lan, xe ở ngoài hình mà trước đây khung nào cũng vẽ. Hình ra không đổi.
 Chỉ xét các loại trong NGOAI (hình nằm gọn quanh chân vật); loại khác (cột đèn, nhà, giá long môn, cầu, sông...) luôn vẽ. Vật mới có phần vẽ vươn xa thì đừng thêm vào đây.
 Biển báo cố ý không có trong NGOAI: ảnh biển người dùng nạp chỉ bắt đầu tải ở lần vẽ đầu, bỏ qua thì lúc biển vào khung sẽ trống vài hình. */
const NGOAI=new Set(['field','rail','ramp','parking','roadtext','tree','house']);
// vùng map đang thấy qua phép biến đổi hiện tại của g: [x0,y0,x1,y1]
function vungThay(g){const m=g.getTransform().inverse(),w=g.canvas.width,h=g.canvas.height,X=[],Y=[];for(const [x,y] of [[0,0],[w,0],[0,h],[w,h]]){X.push(m.a*x+m.c*y+m.e);Y.push(m.b*x+m.d*y+m.f)}return[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]}
const chamVung=(V,x0,y0,x1,y1)=>!(x1<V[0]||y1<V[1]||x0>V[2]||y0>V[3])||!V.every(isFinite);
function vatThay(V,o){if(!NGOAI.has(o.k)&&!ARROWK.includes(o.k))return true;if(AREA[o.k]){const b=footprint(o),r=10+(o.k=='roadtext'?String(o.text||'').length*(+o.size||1):0);return chamVung(V,b[0]-r,b[1]-r,b[2]+r,b[3]+r)}const r=10+4*Math.max(1,+o.size||0);return chamVung(V,o.x-r,o.y-r,o.x+r,o.y+r)}
function xeThay(V,o){const r=(reachOf(o)+12)*Math.max(1,+VIEW().actorScale||1);return chamVung(V,o.x-r,o.y-r,o.x+r,o.y+r)}
// khoảng y (toạ độ riêng của vật) đang thấy: vật rất dài như hộ lan chỉ vẽ cột trong khoảng này
const docThay=g=>{const V=vungThay(g);return V.every(isFinite)?[V[1]-2,V[3]+2]:[-1/0,1/0]};
function drawScene(g,W,H,c,editing,mat){styleSync();
 g.setTransform(1,0,0,1,0,0);g.fillStyle=groundCol();g.fillRect(0,0,W,H);g.setTransform(...(mat||[c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z]));
 if(styleCtx(g)&&styleOf().ve.nen)styleOf().ve.nen(g); // hoa văn nền riêng của kiểu hình
 const V=vungThay(g),OB=S.objs.filter(o=>objOn(o)&&vatThay(V,o)); // vật có giờ hiện/ẩn (tOn, tOff)
 // sông rồi cầu (song.js) nằm dưới mặt đường: vẽ trước đường
 for(const k of ['river','bridge'])for(const o of OB)if(o.k==k)hlDraw(g,o,g=>drawArea(g,o));
 drawRoads(g);
 for(const o of OB)if(o.k=='tree')drawTreeShade(g,o);
 // lớp mặt đất: vạch vùng, bãi xe, lối rẽ, trạm, mũi tên
 const ground=o=>(AREA[o.k]&&o.k!='building'&&o.k!='lamp'&&o.k!='river'&&o.k!='bridge')||ARROWK.includes(o.k);
 const order={field:-3,ramp:-2,merge:-2,roundabout:-1,parking:0,driveway:1}; // mặt đường nhánh, vòng xuyến vẽ trước để vạch sơn nằm trên
 for(const o of OB.filter(ground).sort((a,b)=>(order[a.k]??2)-(order[b.k]??2)))hlDraw(g,o,g=>AREA[o.k]?drawArea(g,o):drawObj(g,o),hlBox(o));
 drawYellowZones(g); // vùng phanh khi đèn vàng (lawfx.js), dưới xe
 drawSkids(g); // vệt bánh phanh gấp: trên mặt đường và vạch sơn, dưới xe
 if(editing&&tab=='car')drawPathLine(g);
 for(const o of OB)if(o.k=='lamp')drawLampShadow(g,o);
 drawPathGuides(g);
 drawMotionArrows(g);
 drawWinds(g); // vệt gió sau xe đang chạy (wind.js): trên mặt đường, dưới xe
 drawQuang(g); // quầng sáng xe chính (quang.js): dưới mọi xe nên không che gì
 for(const type of ['ped','other'])for(const o of sim)if(o.visible&&(o.v.type=='ped')==(type=='ped')&&xeThay(V,o))hlDraw(g,o.v,g=>drawVehicle(g,o,T),hlBox(o));
 // đèn đường ở trên cao: nằm trên xe và người đi bộ, dưới nhà
 for(const o of OB)if(o.k=='lamp')hlDraw(g,o,g=>drawLampPost(g,o));
 // cây, nhà và tòa nhà nằm trên xe và người đi bộ
 for(const o of OB){if(o.k=='building')hlDraw(g,o,g=>drawArea(g,o),hlBox(o));else if(o.k=='house')hlDraw(g,o,g=>drawObj(g,o))}
 for(const o of OB)if(o.k=='sign')hlDraw(g,o,g=>drawSign(g,o),hlBox(o));
 for(const o of OB)if(o.k=='gantry')hlDraw(g,o,g=>drawGantry(g,o));
 g.setTransform(1,0,0,1,0,0)}
function drawPathLine(g){const v=S.vehicles.find(v=>v.id==sel.veh);if(v&&v.pts.length){const p=pathOf(v);g.strokeStyle=v.skin?'#e9b32c':v.color;g.lineWidth=.35;g.setLineDash([1,.6]);g.beginPath();(v.rec?v.rec.map(r=>({x:r[0],y:r[1]})):p.pts.filter(q=>q.s<=p.len)).forEach((q,i)=>i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y));g.stroke();g.setLineDash([])}}
// đèn tín hiệu là lớp trên cùng của cảnh: không bị xe, biển hay hiệu ứng che
// lớp trên cùng của cảnh: đèn tín hiệu, rồi cây (cây nằm trên đèn và biển)
// độ tối của hiệu ứng "Highlight xe cần chú ý" (giống drawFx): 0 = không có
function focusDim(){let d=0;for(const e of activeFx())if(e.f.type=='focus')d=Math.max(d,clamp(Math.min(e.age/.25,e.left/.25),0,1));return d}
let treeCv=null;
// cây vẽ sau lớp tối của highlight nên phải tự tối theo: vẽ cây lên lớp riêng, phủ tối đúng chỗ có cây, rồi ghép vào khung
function drawTop(g,W,H,c,mat){const M=mat||[c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z];g.setTransform(...M);drawSignals(g,T);drawTrees(g,W,H,c,mat)}
// cây: lớp trên cùng của cảnh. Đêm, mưa thì cây cũng tối theo và được đèn đường chiếu sáng (envOnTrees, env.js)
function drawTrees(g,W,H,c,mat){const M=mat||[c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z],trees=S.objs.filter(o=>o.k=='tree'&&objOn(o)),dim=trees.length?focusDim():0,env=trees.length&&!mat&&envSame(W,H,c);g.setTransform(...M);
 if(dim>0||env){const cw=g.canvas.width,ch=g.canvas.height;if(!treeCv)treeCv=document.createElement('canvas');if(treeCv.width!=cw||treeCv.height!=ch){treeCv.width=cw;treeCv.height=ch}
  // chỉ xử lý các ô vuông quanh từng cây trong khung hình cho nhanh
  const vung=new Path2D(),k=Math.hypot(M[0],M[1]),hien=trees.filter(o=>{const r=(2.6*(treeK(o)||1)+1.2)*k,x=M[0]*o.x+M[2]*o.y+M[4],y=M[1]*o.x+M[3]*o.y+M[5];if(x+r<0||y+r<0||x-r>cw||y-r>ch)return false;vung.rect(Math.floor(x-r),Math.floor(y-r),Math.ceil(2*r)+1,Math.ceil(2*r)+1);return true});
  if(!hien.length){g.setTransform(1,0,0,1,0,0);return}
  const t=treeCv.getContext('2d');t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-over';t.clip(vung);t.clearRect(0,0,cw,ch);t.setTransform(...M);for(const o of hien)hlDraw(t,o,t=>drawObj(t,o));
  if(env)envOnTrees(t,W,H,c);
  if(dim>0){t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-atop';t.fillStyle=`rgba(6,8,14,${(.55*dim).toFixed(3)})`;t.fillRect(0,0,cw,ch);t.globalCompositeOperation='source-over'}
  t.restore();g.save();g.setTransform(1,0,0,1,0,0);g.clip(vung);g.drawImage(treeCv,0,0);g.restore()}
 else for(const o of trees)hlDraw(g,o,g=>drawObj(g,o));g.setTransform(1,0,0,1,0,0)}
function drawEdit(g,W,H,c){g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);
 const ring=(x,y,r)=>{g.beginPath();g.arc(x,y,r,0,7);g.stroke()};
 if(tab=='car'){const v=S.vehicles.find(v=>v.id==sel.veh);if(v&&!v.rec)v.pts.forEach((p,i)=>{g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,9/c.z,0,7);g.fill();g.fillStyle='#000';g.font=`bold ${12/c.z}px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(i+1,p.x,p.y)})}
 g.strokeStyle='#00e5ff';g.lineWidth=2/c.z;
 if(tab=='map'){const r=S.roads.find(r=>r.id==sel.road);if(r){const w=hw(r);r.dir=='v'?g.strokeRect(r.c-w,r.a,2*w,r.b-r.a):g.strokeRect(r.a,r.c-w,r.b-r.a,2*w)}
  const o=S.objs.find(o=>o.id==sel.obj);if(o){if(o.k=='yellowarc'){const {Ro}=arcDims(o);g.save();g.translate(o.x,o.y);g.rotate((o.r||0)*Math.PI/180);if(o.flip)g.scale(-1,1);g.strokeRect(-Ro-.2,-Ro-.2,Ro+.4,Ro+.4);g.restore()}else if(o.k=='gantry'){const s=+o.span/2+1;gantryAlongX(o)?g.strokeRect(o.x-s,o.y-1.3,2*s,2.6):g.strokeRect(o.x-1.3,o.y-s,2.6,2*s)}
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
 if(flash&&VIEW().flash!='off'&&T-flash.t<2.5){g.fillStyle='#c62832ee';rr(g,W/2-470*k,H*.72,940*k,130*k,30*k);g.fillStyle='#fff';g.font=`bold ${44*k}px system-ui,sans-serif`;g.fillText('✗  '+flash.msg,W/2,H*.72+65*k,900*k)}}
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
function renderVideo(preview,o){const {w:W,h:H}=syncOut(),c=o&&o.cam?{...o.cam}:camPose(),sk=crashShake();c.x+=sk[0];c.y+=sk[1];popView={c,W,H};popRects=[];drawScene(og,W,H,c,false);drawEnv(og,W,H,c,1);drawFx(og,W,H,c,1);drawCrash(og,W,H,c,1);speedTags(og,W,H,c,1);drawTop(og,W,H,c);drawMarks(og,W,H,c,1);drawBubbles(og,W,H,c,1);drawFlash(og,W,H);drawCamFx(og,W,H,c,1);drawZooms(og,W,H,c,1,(preview||(o&&o.edit))&&!playing&&tab=='popup');drawTitle(og,W,H);drawScore(og,W,H);drawHud(og,W,H);drawCut(og,W,H);drawPopups(og,W,H,1,preview);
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
 if(editing){if(tab=='car'){ctx.setTransform(ec.z,0,0,ec.z,W/2-ec.x*ec.z,H/2-ec.y*ec.z);drawPathLine(ctx);ctx.setTransform(1,0,0,1,0,0)}drawEdit(ctx,W,H,ec)}drawSelRing(ctx,W,H,ec);
 ctx.font=`bold ${12*d}px system-ui,sans-serif`;ctx.textAlign='left';ctx.textBaseline='top';ctx.fillStyle=frameFree?'#ffb020':'#22c95a';ctx.fillText(F_.n+(frameFree?' · đang chỉnh góc nhìn':ghostShown?' · đang hiện thêm mẹo đã chọn để chỉnh':' · đúng như video'),8*d,8*d);
 popRects=mapRects(ox,oy,s,d)}
// vị trí khung video trên canvas ở chế độ khung 9:16 (framed), để đổi toạ độ chuột ra toạ độ map
let framedMap=null;
// khung viền xanh quanh xe đang chọn (tab Xe), chỉ ở màn hình xem, không vào video xuất
function drawSelRing(g,W,H,c){if(tab!='car'||mode=='drive')return;const o=sim.find(o=>o.v.id==sel.veh);if(!o||!o.visible)return;const A=TYPES[o.v.type];if(!A)return;
 g.save();g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);g.translate(o.x,o.y);g.rotate(o.h);g.strokeStyle='#00e5ff';g.lineWidth=3/c.z;g.setLineDash([8/c.z,5/c.z]);
 g.strokeRect(-A.l/2-.35,-A.w/2-.35,A.l+.7,A.w+.7);g.restore()}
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
  framedMap={ox,oy,s,c:popView.c,W:ow,H:oh};drawSelRing(ctx,2*ox+ow*s,2*oy+oh*s,{x:popView.c.x,y:popView.c.y,z:popView.c.z*s});
  popRects=mapRects(ox,oy,s,d)}
 else{followCam(r);const sk0=crashShake(),c={x:cam.x+sk0[0],y:cam.y+sk0[1],z:cam.z*d},editing=mode=='edit'&&!playing,running=playing||T>0||mode=='drive';popView={c,W,H};drawScene(ctx,W,H,c,editing);drawEnv(ctx,W,H,c,.5*d);
  if(running){drawFx(ctx,W,H,c,.5*d);drawCrash(ctx,W,H,c,.5*d);speedTags(ctx,W,H,c,.45*d)}
  drawTop(ctx,W,H,c);if(running){drawMarks(ctx,W,H,c,.5*d);drawBubbles(ctx,W,H,c,.5*d)}if(running)drawCamFx(ctx,W,H,c,Math.min(W/1080,.5*d));if(editing)drawEdit(ctx,W,H,c);drawSelRing(ctx,W,H,c);
  if(flash&&T-flash.t<2.5){ctx.fillStyle='#c62832ee';rr(ctx,10,10,W-20,40*d,10*d);ctx.fillStyle='#fff';ctx.font=`bold ${16*d}px system-ui`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('✗ '+flash.msg,W/2,10+20*d,W-40)}
  if(m&&mode=='drive'){const parts=[VIEW().speed=='off'?'':Math.round(m.sp*3.6)+' km/h',userSig=='L'?'⇦ xi nhan':userSig=='R'?'xi nhan ⇨':userSig=='H'?'⚠ khẩn cấp':''].filter(Boolean).join('  ');if(parts){ctx.fillStyle='#000a';rr(ctx,10,60*d,220*d,32*d,8*d);ctx.fillStyle='#fff';ctx.font=`bold ${15*d}px system-ui`;ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(parts,20,76*d)}}
  const k=Math.min(W/1080,H/1350,.62*d);
  popRects=[];drawZooms(ctx,W,H,c,k,!playing&&tab=='popup');if(running)drawCut(ctx,W,H);
  if(tab=='popup'&&!playing){const p=(S.popups||[]).find(p=>p.id==sel.pop);if(p)popCard(ctx,p,W,H,k,9,99,false)}
  else if(running)drawPopups(ctx,W,H,k,true)}
 $('#clock').textContent=(playing?'● ':'')+T.toFixed(1)+' giây';tlDraw()}
