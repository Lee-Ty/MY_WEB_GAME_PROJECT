/* ---------- thao tác trên bảng và thanh công cụ ---------- */
function migrate(){S.popups=S.popups||[];S.map=S.map||{};if(!S.map.sideColor)S.map.sideColor='#c4b296';if(S.tip){S.popups.push(newPopup({atEnd:true,dur:0,bar:false,title:'MẸO GHI NHỚ',body:S.tip}));S.tip=''}
 if(S.popupsOn===undefined)S.popupsOn=true;S.zooms=S.zooms||[];envCfg();recCfg().rate=20;sirenCfg();crashCfg();titleCfg();{let loc=[];try{loc=JSON.parse(localStorage.getItem('sabanPopPresets'))||[]}catch(e){}const L=popPresets();for(const q of loc)if(!L.some(x=>x.name==q.name))L.push(q)}S.map=S.map||{};if(S.map.hideNames===undefined)S.map.hideNames=false;if(S.sfx)delete S.sfx.horn;S.objs=S.objs||[];S.roads.forEach(roadDef);camCfg();hornCfg();blinkCfg();styleCfg();migrate3();skinCfg()}
const keepLib=n=>{for(const k of ['audio','sfx','horns','blink','siren','squeal','nhip','popPresets','signImg','custom','review','lawEdit'])if(S[k]!==undefined)n[k]=S[k];n.view=VIEW();return n};
function changed(){save();reset();ui()}
function stop(){playing=false;if(recording)endRec();if(mode=='drive'){const m=mainSim();if(m&&m.trace.length>10)lastTrace=m.trace.slice();mode='edit'}}
let lastTrace=null;
const NONNEG=['v','wait','start','y','solid','g'];
$('#panel').addEventListener('input',e=>{if(e.target.id=='rnote'){const k=signKey(signDef({sid:signUI.pick}),signUI.variant);review()[k]={s:'bad',note:e.target.value};save();return}
 if(e.target.id=='psq'){popQ=e.target.value;$('#pgrid').innerHTML=popSignResults();return}
 if(e.target.id=='sq'){signUI.q=e.target.value;$('#sgrid').innerHTML=signGrid()}});
$('#panel').addEventListener('toggle',e=>{const id=e.target.dataset&&e.target.dataset.sec;if(id&&e.target.isConnected)e.target.open?openSec.add(id):openSec.delete(id)},true);
$('#panel').addEventListener('change',e=>{const t=e.target;
 if(t.id=='afile'){const f=[...t.files];t.value='';addAudioFiles(f);return}
 if(t.id=='sq'||t.id=='psq')return;
 if(t.id=='sflt'){signUI.filter=t.value;signUI.q='';ui();return}
 if(t.id=='rnote')return;
 if(t.id=='sgrp'){signUI.g=t.value;signUI.q='';signUI.pick=null;if(tool=='sign')tool='';ui();return}
 if(t.id=='svar'){signUI.variant=t.value;ui();return}
 if(['simg','simgs','snew'].includes(t.id)){const f=[...t.files];t.value='';signFiles(t.id,f);return}
 if(t.id=='vsel'){sel.veh=t.value;tool='';ui();return}
 const b=binds[t.dataset.b];if(!b)return;const [o,k,ty,after]=b;
 let v=ty=='check'?t.checked:t.value;if(ty=='number'||k=='lanes'||(k=='r'&&ty=='select')){v=parseFloat(v);if(!isFinite(v))v=0;if(NONNEG.includes(k)&&!(k=='y'&&'x' in o))v=Math.max(0,v); // 'y' là giây đèn vàng; đối tượng có cả x thì y là tọa độ, được âm
  if(k=='gv'||k=='gh')v=Math.max(1,v)}
 o[k]=v;if(after){after(v);return}stop();changed()});
$('#panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.fn){const f=acts[b.dataset.fn];if(f)f();return}
 const a=b.dataset.act,val=b.dataset.v,v=S.vehicles.find(v=>v.id==sel.veh);
 if(a=='popadd'){const p=(S.popups||[]).find(p=>p.id==sel.pop);if(p){p.signs=p.signs||[];p.signs.push({sid:val,variant:b.dataset.var||'',value:''});popQ='';save();ui()}return}
 if(a=='rok'||a=='rbad'){const k=signKey(signDef({sid:signUI.pick}),signUI.variant),s=a=='rok'?'ok':'bad';if(review()[k]&&review()[k].s==s)delete review()[k];else review()[k]={s,note:(review()[k]||{}).note||''};save();const top=$('#sgrid').scrollTop;ui();$('#sgrid').scrollTop=top;return}
 if(a=='rcopy'){const t=reviewText(),o=$('#rout');if(!t){say('Chưa đánh dấu biển nào cần sửa');return}o.style.display='block';o.value=t;o.select();try{navigator.clipboard.writeText(t).then(()=>say('Đã chép danh sách'),()=>say('Hãy chép nội dung trong ô'))}catch(e){say('Hãy chép nội dung trong ô')}return}
 if(a=='pick'){const d=signDef({sid:val}),gt=$('#sgrid').scrollTop;signUI.pick=val;signUI.variant=b.dataset.var||'';tool='sign';sel.obj=null;sel.road=null;ui();$('#sgrid').scrollTop=gt;$('#sgrp').scrollIntoView({block:'start'});return}
 if(a=='signtool'){tool=tool=='sign'?'':'sign';ui();return}
 if(a=='img1'||a=='imgmany'||a=='newsign'){$({img1:'#simg',imgmany:'#simgs',newsign:'#snew'}[a]).click();return}
 if(a=='noimg'){delete S.signImg[signKey(signDef({sid:signUI.pick}),signUI.variant)];thumbCache.clear();save();ui();return}
 if(fxClick(a,val))return;
 if(a=='export'){luuFile();return}
 if(a=='import'){chonFile();return}
 if(a=='tool'){tool=tool==val?'':val;sel.obj=null;if(tool)say('Bấm lên map để đặt. Bấm lại nút đó để thôi.');ui();return}
 if(a=='sell'){sel.light=val;ui();return}
 if(!a)return;
 stop();
 if(a=='delc'&&confirm('Xóa biển tự tạo này khỏi thư viện và map?')){const id=signUI.pick;S.custom=S.custom.filter(c=>c.id!=id);S.objs=S.objs.filter(o=>o.sid!=id);for(const p of S.popups||[])p.signs=(p.signs||[]).filter(s=>s.sid!=id);delete S.signImg[id];signUI.pick=null;thumbCache.clear()}
 if(a=='addv'){const n=V(TYPES[val].n+' '+(S.vehicles.length+1),val,'#'+['e8a020','3770d4','eef0f4','25a95a','555d6c'][S.vehicles.length%5],0,[P(+cam.x.toFixed(1),+cam.y.toFixed(1),DEFSPEED[val]||30)]);if(val=='ped')n.style='adult';if(val=='bike')n.style='helmet';if(val=='army')n.color='#4b5a32';if(isPrio(val)){n.color=PRIOCOL[val];n.beacon='on';n.fx=[{type:'siren',t:0,dur:30,snd:''}]}S.vehicles.push(n);sel.veh=n.id;if(!S.vehicles.some(q=>q.id==S.mainId)){S.mainId=n.id;skinMain(n)}tool='pt';say('Kéo điểm 1 tới nơi xuất phát, rồi bấm map để thêm điểm')}
 if(a=='main'){const cu=S.vehicles.find(q=>q.id==S.mainId);S.mainId=v.id;skinMain(v,cu)}
 if(a=='dupv'){const n=JSON.parse(JSON.stringify(v));n.id=uid();n.name+=' (bản sao)';n.start=+n.start+2;S.vehicles.push(n);sel.veh=n.id}
 if(a=='delv'){S.vehicles=S.vehicles.filter(q=>q!==v);if(S.mainId==v.id)S.mainId=S.vehicles[0]?.id;sel.veh=S.mainId}
 if(a=='addp')tool=tool=='pt'?'':'pt';
 if(a=='clr'){v.pts=v.pts.slice(0,1);tool='pt'}
 if(a=='delp'&&v.pts.length>1)v.pts.splice(+val,1);
 if(a=='norec')v.rec=null;
 if(a=='addr'){const r={id:uid(),dir:val,c:Math.round(val=='v'?cam.x:cam.y),a:Math.round((val=='v'?cam.y:cam.x)-60),b:Math.round((val=='v'?cam.y:cam.x)+60),lanes:2,solid:20};roadDef(r);S.roads.push(r);sel.road=r.id;sel.obj=null}
 if(a=='delr'){S.roads=S.roads.filter(r=>r.id!=sel.road)}
 const o=S.objs.find(o=>o.id==sel.obj);if(a=='rot'&&o)o.r=((+o.r||0)+45)%360;if(a=='delo'){S.objs=S.objs.filter(q=>q!==o);sel.obj=null}
 if(a=='demo'&&confirm('Thay dự án hiện tại bằng cảnh mẫu?')){S=keepLib(demo());migrate()}
 if(a=='blank'&&confirm('Xóa dự án hiện tại và tạo map trống?')){S=keepLib({title:'',tip:'',mainId:null,roads:[],lights:{},objs:[],vehicles:[],popups:[]});migrate()}
 if(a=='userec'){const m=S.vehicles.find(q=>q.id==S.mainId);if(!lastTrace||!m)say('Chưa có lượt lái nào');else{m.rec=lastTrace;m.recHz=60;m.start=0;say('Đã gán lượt lái cho xe chính')}}
 changed()});
$('#tabs').onclick=e=>{const t=e.target.dataset.tab;if(t){tab=t;tool='';ui()}};
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
$('#bPlay').onclick=()=>{audioInit();if(playing){if(recording)endRec();playing=false}else{if(tlHet())reset();playing=true;tool=''}ui()};
$('#bReset').onclick=()=>{stop();reset();ui()};
$('#bDrive').onclick=()=>{if(mode=='drive'){stop();say(lastTrace?'Vào File/Video để dùng lại lượt lái':'')}else{stop();if(!mainSim()){say('Hãy thêm xe chính');return}mode='drive';follow=true;cam.z=Math.max(cam.z,9);tool='';reset();playing=true;say('Q/E: xi nhan · X: đèn khẩn cấp · H: còi · mũi tên: lái')}$('#bDrive').blur();ui()};
$('#bCam').onclick=()=>{if(frameViewOn()){frameFree=false;$('#bCam').blur();ui();return}if(recording){camLive=camLive?null:'hold';say(camLive?'Camera trong video đang đứng yên':'Camera theo tiếp')}else{follow=!follow;if(follow&&!playing)camSnap()}$('#bCam').blur();ui()};
$('#camSel').onchange=e=>{VIEW().followId=e.target.value;follow=true;camLive=null;if(!playing)camSnap();save();e.target.blur();ui()};
function fit(){follow=false;const R=S.roads;if(!R.length){cam={x:0,y:0,z:6}}else{const xs=[],ys=[];for(const r of R){if(r.dir=='v'){xs.push(r.c);ys.push(r.a,r.b)}else{ys.push(r.c);xs.push(r.a,r.b)}}const b=cv.getBoundingClientRect(),w=Math.max(...xs)-Math.min(...xs)+20,h=Math.max(...ys)-Math.min(...ys)+20;cam={x:(Math.max(...xs)+Math.min(...xs))/2,y:(Math.max(...ys)+Math.min(...ys))/2,z:Math.min(b.width/w,b.height/h)}}ui()}
// khung nhìn ban đầu: gần hơn "Toàn map" để thấy rõ vạch và đèn
function fitStart(){fit();cam={x:0,y:12,z:Math.max(cam.z,Math.min(9,cv.getBoundingClientRect().height/80))}}
$('#bFit').onclick=()=>{fit();if(frameViewOn())frameFree=true};
$('#bFrame').onclick=()=>{frameView=!frameView;frameFree=false;follow=false;try{localStorage.setItem('sabanFrameView',frameView?'1':'0')}catch(e){}if(frameView)say('Đang xem đúng khung sẽ xuất. Giữ chuột giữa kéo (hoặc lăn chuột để phóng) để chỉnh góc nhìn');$('#bFrame').blur();ui()};
// lưu góc nhìn đang chỉnh thành lệnh camera, để đúng giây đang xem video có đúng khung này
function saveFrameCue(){if(!frameCam)return;const c=camCfg(),t=Math.round(T*10)/10;if(playing)stop();VIEW().followId='script';
 let start=Math.max(0,t-.8);for(const q of c.cues)if(+q.t>=start-.05&&+q.t<t-.05)start=Math.round((+q.t+.1)*10)/10;start=Math.round(Math.min(start,t)*10)/10;
 c.cues=c.cues.filter(q=>Math.abs(+q.t-start)>.05&&Math.abs(+q.t-t)>.05);
 c.cues.push({t:start,mode:'point',trans:Math.round((t-start)*10)/10,vid:c.vid,x:r1(frameCam.x),y:r1(frameCam.y),zoom:Math.round(clamp(frameCam.z,4,90)*10)/10});
 frameFree=false;soft2();say(`Đã lưu khung nhìn tại giây ${t}. Sửa hoặc xoá ở tab Camera`)}
{const bar=document.createElement('div');bar.id='frameBar';bar.style.cssText='position:absolute;left:0;right:0;top:2px;display:none;gap:8px;justify-content:center;flex-wrap:wrap;z-index:5;pointer-events:none';
 for(const [label,fn,cls] of [['💾 Lưu khung này tại giây đang xem',saveFrameCue,'on'],['↩ Về góc của video',()=>{frameFree=false},'']]){const b=document.createElement('button');b.textContent=label;b.className=cls;b.style.pointerEvents='auto';b.onclick=()=>{b.blur();fn()};bar.appendChild(b)}
 $('#stage').appendChild(bar)}
$('#bTl').onclick=()=>{document.body.classList.toggle('tloff');try{localStorage.setItem('sabanTl',document.body.classList.contains('tloff')?'0':'1')}catch(e){}ui()};
try{if(localStorage.getItem('sabanTl')=='0')document.body.classList.add('tloff')}catch(e){}
$('#bSpeed').onclick=()=>{const v=VIEW();if(v.speed=='off')v.speed=v.speedOn;else{v.speedOn=v.speed;v.speed='off'}save();ui()};
function endRec(){const r=recording;recording=null;frameLock=null;camLive=null;if(r&&r.state!='inactive')r.stop()}
$('#bRec').onclick=async()=>{if(exporting){say('Đang xuất video từng khung');return}if(recording){endRec();playing=false;ui();return}
 if(!window.MediaRecorder||!out.captureStream){say('Trình duyệt này không hỗ trợ quay video');return}
 const hasAudio=audioInit()&&!!recDest;if(hasAudio){try{await AC.resume()}catch(e){}loadAudio();
  for(let i=0;i<50&&Object.keys(S.audio||{}).some(k=>!buffers[k]||!buffers[k].buf);i++)await new Promise(r=>setTimeout(r,100))}
 const RC=recCfg(),startT=RC.restart?Math.max(0,+RC.from):T;stop();reset();if(startT>0)seek(startT);recStop=+RC.to>startT?+RC.to:0;acc=0;render();
 const types=hasAudio?['video/mp4;codecs=avc1.64002A,mp4a.40.2','video/webm;codecs=vp9,opus','video/webm','video/mp4']:['video/mp4;codecs=avc1.64002A','video/mp4','video/webm;codecs=vp9','video/webm'];
 const type=types.find(t=>MediaRecorder.isTypeSupported(t));
 try{frameLock=frameDim();const W_=frameLock.w,H_=frameLock.h;syncOut();const stream=out.captureStream(60);if(hasAudio)for(const t of recDest.stream.getAudioTracks())stream.addTrack(t.clone());
  const rec=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:2e7,audioBitsPerSecond:160000}),chunks=[];rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
  rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());download(new Blob(chunks,{type}),`video-giao-thong${kenhDuoi()}-${W_>H_?'ngang':'doc'}.`+(type.includes('mp4')?'mp4':'webm'));say('Đã xuất video')};
  recording=rec;render();rec.start(500);playing=true;say('Đang quay…')}catch(e){recording=null;frameLock=null;say('Không quay được video trên trình duyệt này')}ui()};

/* ---------- chuột, cảm ứng, bàn phím ---------- */
const ptrs=new Map();let drag=null;
const world=(px,py)=>{const b=cv.getBoundingClientRect();return{x:cam.x+(px-b.left-b.width/2)/cam.z,y:cam.y+(py-b.top-b.height/2)/cam.z}};
const r1=v=>Math.round(v*4)/4;
const objRank=o=>o.k=='sign'?5:o.k=='signal'?4:o.k=='gantry'?3:o.k=='building'||o.k=='house'?1:AREA[o.k]&&o.k!='lamp'?0:2;
function hitObj(o,p){if(o.k=='sign')return Math.hypot(o.x-p.x,o.y-p.y)<Math.max((+o.size||3.2)*.6,10/cam.z);
 if(o.k=='signal')return Math.hypot(o.x-p.x,o.y-p.y)<2.5||CTRL.some(c=>c.obj===o&&Math.hypot(c.lx-p.x,c.ly-p.y)<2.5);
 if(o.k=='gantry'){const along=gantryAlongX(o),u=along?p.x-o.x:p.y-o.y,w=along?p.y-o.y:p.x-o.x;if(Math.abs(u)<=+o.span/2+1&&Math.abs(w)<1.3)return true;return(o.panels||[]).some(q=>{const c=gantryPoint(o,q.u),X=along?c.x:c.x-+q.w/2-.75,Y=along?c.y-+q.h/2-.6:c.y;return Math.abs(p.x-X)<q.w/2&&Math.abs(p.y-Y)<q.h/2})}
 if(AREA[o.k])return o.k=='lamp'?Math.hypot(o.x-p.x,o.y-p.y)<2:hitArea(o,p,.3);
 return Math.hypot(o.x-p.x,o.y-p.y)<(o.k=='tree'?2.2:3)}
const pickObj=p=>{let best=null;for(const o of S.objs)if(hitObj(o,p)&&(!best||objRank(o)>=objRank(best)))best=o;return best};
const roadAt=p=>S.roads.find(r=>r.dir=='v'?Math.abs(p.x-r.c)<hw(r)&&p.y>r.a&&p.y<r.b:Math.abs(p.y-r.c)<hw(r)&&p.x>r.a&&p.x<r.b);
// hướng đi hợp lệ của phần đường tại điểm p (đi bên phải)
function dirAt(p){const r=roadAt(p);if(!r)return null;return{r,dir:r.dir=='v'?(p.x>r.c?'up':'down'):(p.y>r.c?'right':'left')}}
const DEG={up:0,right:90,down:180,left:270};
function placeTool(p){const x=r1(p.x),y=r1(p.y),at_=dirAt(p);let o=null;
 if(tool.startsWith('sig:')){const style=tool.slice(4),ped=style=='ped',head=newHead(style=='1'?'flash':'own');head.style=style;head.main=style=='1'?lamp('flash'):lamp('own',{g:15,y:ped?0:3,r:20});
  let dir='up',width=ped?3.6:7,px=x,py=y;
  if(at_){const r=at_.r,m=medH(r);if(ped){dir=r.dir=='v'?(p.x<r.c?'right':'left'):(p.y<r.c?'down':'up');const edge=r.c+((r.dir=='v'?p.x:p.y)<r.c?-1:1)*(hw(r)+.6);if(r.dir=='v')px=r1(edge);else py=r1(edge)}
   else{dir=at_.dir;width=r.lanes*LW;const side=(r.dir=='v'?p.x:p.y)>r.c?1:-1,mid=r.c+side*(m+r.lanes*LW/2);if(r.dir=='v')px=mid;else py=mid}}
  o={id:uid(),k:'signal',x:px,y:py,r:0,dir,width,head,line:!ped,ctrl:true};S.objs.push(o);sel.sig=o.id;tool='';openSec.add('sigsel');changed();return}
 if(tool=='gantry'){o=newGantry(x,y,at_?at_.dir:'up');S.objs.push(o);if(at_)gantryAuto(o);tool=''}
 else if(AREA[tool]){o=newArea(tool,x,y);if(at_){const k=tool;o.r=k=='crosswalk'?(at_.r.dir=='v'?90:0):k=='lamp'?0:DEG[at_.dir]}S.objs.push(o)}
 else if(OBJ[tool]){o={id:uid(),k:tool,x,y,r:at_&&tool!='tree'&&tool!='house'?DEG[at_.dir]:0};S.objs.push(o)}
 else return;
 sel.obj=o.id;openSec.add('objsel');changed()}
// chọn xe/người bằng cách bấm vào thân (hình chữ nhật theo hướng xe, có lề), lấy cái gần tâm nhất
function pickVeh(p){let best=null,bd=1e9;const pad=Math.max(.4,8/cam.z);
 for(const o of sim){if(!o.visible)continue;const A=TYPES[o.v.type];if(!A)continue;const c=Math.cos(o.h),s=Math.sin(o.h),ex=p.x-o.x,ey=p.y-o.y;
  if(Math.abs(ex*c+ey*s)<=A.l/2+pad&&Math.abs(-ex*s+ey*c)<=A.w/2+pad){const d=Math.hypot(ex,ey);if(d<bd){bd=d;best=o}}}return best}
// rê chuột lên xe: hiện tên (khi đang chạy, đang dừng giữa chừng ở khung 9:16, hoặc đang ở tab Xe)
// toạ độ map tại điểm chuột; ở chế độ khung 9:16 (framed) đổi qua khung video đang vẽ trên canvas
const worldAt=(px,py)=>{const f=framedMap;if(framed()&&f){const b=cv.getBoundingClientRect(),d=cv.width/b.width,X=((px-b.left)*d-f.ox)/f.s,Y=((py-b.top)*d-f.oy)/f.s;return{x:f.c.x+(X-f.W/2)/f.c.z,y:f.c.y+(Y-f.H/2)/f.c.z}}return world(px,py)};
cv.addEventListener('mousemove',e=>{if(ptrs.size||mode=='drive'||recording)return;
 const h=playing||framed()||tab=='car'?pickVeh(worldAt(e.clientX,e.clientY)):null,t=h?h.v.name+(h.v.id==S.mainId?' (xe chính)':'')+' · bấm để chọn':'';
 if(cv.title!==t)cv.title=t;cv.style.cursor=h?'pointer':''});
// chuột: trái = chọn và di chuyển vật; giữa = kéo để dời vùng nhìn map. Cảm ứng vẫn kéo nền để dời như cũ.
cv.addEventListener('mousedown',e=>{if(e.button==1)e.preventDefault()});
cv.addEventListener('auxclick',e=>{if(e.button==1)e.preventDefault()});
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);if(ptrs.size>1){drag=null;return}
 if(e.pointerType=='mouse'&&e.button==1){e.preventDefault();drag={kind:'pan',sx:e.clientX,sy:e.clientY,moved:true};return}
 const b=cv.getBoundingClientRect(),sx=(e.clientX-b.left)*cv.width/b.width,sy=(e.clientY-b.top)*cv.height/b.height,hit=popRects.find(q=>Math.hypot(q.x-sx,q.y-sy)<=q.r);
 if(hit&&!recording){popClosed.add(hit.id);drag=null;return}
 const pb=!recording&&!exporting&&[...popRects].reverse().find(q=>q.box&&sx>=q.box[0]&&sx<=q.box[0]+q.box[2]&&sy>=q.box[1]&&sy<=q.box[1]+q.box[3]);
 if(pb&&pb.title){const st=titleCfg();drag={kind:'title',p:st,sx0:sx,sy0:sy,dx0:+st.dx||0,dy0:+st.dy||0,fw:pb.fw,fh:pb.fh};return}
 if(pb&&pb.zoom){const z=(S.zooms||[]).find(q=>q.id==pb.id);if(z){drag={kind:'zoom',p:z,sx0:sx,sy0:sy,px0:+z.px||70,py0:+z.py||30,fw:pb.fw,fh:pb.fh};sel.zoom=z.id;return}}
 if(pb&&!pb.zoom&&!pb.title){const pp=(S.popups||[]).find(q=>q.id==pb.id);if(pp){drag={kind:'pop',p:pp,sx0:sx,sy0:sy,dx0:+pp.dx||0,dy0:+pp.dy||0,fw:pb.fw,fh:pb.fh};sel.pop=pp.id;return}}
 const p=world(e.clientX,e.clientY);drag={kind:'pan',sx:e.clientX,sy:e.clientY,moved:false,nopan:e.pointerType=='mouse'};
 if(playing&&mode!='drive'&&!recording&&!framed()&&tapSignal(p)){CTRL=buildCtrls();drag=null;return}
 // đang chạy hoặc đang dừng giữa chừng (khung 9:16): bấm vào xe/người để chọn (mở tab Xe), cảnh vẫn chạy tiếp
 if((playing||framed())&&mode!='drive'&&!recording){const h=pickVeh(worldAt(e.clientX,e.clientY));if(h){sel.veh=h.v.id;if(tab!='car')tab='car';ui();drag=null;return}}
 if(mode!='edit'||playing||recording||framed())return;
 if(tab=='car'){const v=S.vehicles.find(v=>v.id==sel.veh);if(v&&!v.rec){const i=v.pts.findIndex(q=>Math.hypot(q.x-p.x,q.y-p.y)<16/cam.z);if(i>=0){drag={kind:'pt',o:v.pts[i]};return}}
  if(tool!='pt'){const h=pickVeh(p);if(h){sel.veh=h.v.id;ui()}}}
 if(tab=='map'&&!tool){const o=pickObj(p);
  if(o){const changedSel=sel.obj!=o.id;sel.obj=o.id;sel.road=null;openSec.add('objsel');drag={kind:'obj',o,dx:o.x-p.x,dy:o.y-p.y,sx:e.clientX,sy:e.clientY,moved:false};if(changedSel){ui();$('#panel').scrollTop=0}return}
  const r=roadAt(p);sel.obj=null;if(r){if(sel.road==r.id)drag={kind:'road',o:r,off:r.c-(r.dir=='v'?p.x:p.y),sx:e.clientX,sy:e.clientY};else{sel.road=r.id;openSec.add('road');ui();$('#panel').scrollTop=0;return}}ui()}
 if(tab=='light'&&!tool){const o=S.objs.find(o=>o.k=='signal'&&hitObj(o,p));if(o){sel.sig=o.id;openSec.add('sigsel');drag={kind:'obj',o,dx:o.x-p.x,dy:o.y-p.y,sx:e.clientX,sy:e.clientY,moved:false};ui();return}
  const c=CTRL.find(c=>c.ap&&Math.hypot(c.lx-p.x,c.ly-p.y)<3);if(c){sel.light=c.ap.I.k;sel.dir=dirKey(c.dx,c.dy);openSec.add('appr');ui();return}
  const i=inters().find(i=>Math.abs(p.x-i.x)<hw(i.v)&&Math.abs(p.y-i.y)<hw(i.h));if(i){sel.light=i.k;ui()}}});
cv.addEventListener('pointermove',e=>{const old=ptrs.get(e.pointerId);if(!old)return;
 if(ptrs.size==2){const before=[...ptrs.values()],d0=Math.hypot(before[0][0]-before[1][0],before[0][1]-before[1][1]);ptrs.set(e.pointerId,[e.clientX,e.clientY]);const q=[...ptrs.values()],d1=Math.hypot(q[0][0]-q[1][0],q[0][1]-q[1][1]);if(frameViewOn())frameFree=true;if(d0>10)cam.z=clamp(cam.z*d1/d0,1.5,60);return}
 ptrs.set(e.pointerId,[e.clientX,e.clientY]);if(!drag)return;
 if(drag.kind=='zoom'){const b=cv.getBoundingClientRect(),sx=(e.clientX-b.left)*cv.width/b.width,sy=(e.clientY-b.top)*cv.height/b.height,z=drag.p;z.px=Math.round(clamp(drag.px0+(sx-drag.sx0)/drag.fw*100,3,97));z.py=Math.round(clamp(drag.py0+(sy-drag.sy0)/drag.fh*100,3,97));say(`Khung phóng to: ngang ${z.px}%, dọc ${z.py}%`);return}
 if(drag.kind=='title'){const b=cv.getBoundingClientRect(),sx=(e.clientX-b.left)*cv.width/b.width,sy=(e.clientY-b.top)*cv.height/b.height,q=drag.p;q.dx=Math.round(clamp(drag.dx0+(sx-drag.sx0)/drag.fw*100,-40,40)*10)/10;q.dy=Math.round(clamp(drag.dy0+(sy-drag.sy0)/drag.fh*100,-80,80)*10)/10;say(`Tiêu đề: ngang ${q.dx}%, dọc ${q.dy}%`);return}
 if(drag.kind=='pop'){const b=cv.getBoundingClientRect(),sx=(e.clientX-b.left)*cv.width/b.width,sy=(e.clientY-b.top)*cv.height/b.height,q=drag.p;if(q.dx===undefined)Object.assign(q,{dx:0,dy:0,wpct:100});q.dx=Math.round(clamp(drag.dx0+(sx-drag.sx0)/drag.fw*100,-60,60)*10)/10;q.dy=Math.round(clamp(drag.dy0+(sy-drag.sy0)/drag.fh*100,-90,90)*10)/10;say(`Mẹo: ngang ${q.dx}%, dọc ${q.dy}%`);return}
 const p=world(e.clientX,e.clientY);
 if(drag.sx!=null&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>5)drag.moved=true;
 if(drag.kind=='pan'){if(drag.moved&&!drag.nopan){if(frameViewOn())frameFree=true;follow=false;cam.x-=(e.clientX-old[0])/cam.z;cam.y-=(e.clientY-old[1])/cam.z}}
 else if(drag.kind=='pt'){drag.o.x=r1(p.x);drag.o.y=r1(p.y);drag.dirty=true;reset()}
 else if(drag.kind=='obj'&&drag.moved){drag.o.x=r1(p.x+drag.dx);drag.o.y=r1(p.y+drag.dy);delete drag.o.gen;drag.dirty=true;if(drag.o.k=='signal'||drag.o.k=='gantry')CTRL=buildCtrls()}
 else if(drag.kind=='road'&&drag.moved){drag.o.c=r1((drag.o.dir=='v'?p.x:p.y)+drag.off);drag.dirty=true;APS=approaches();CTRL=buildCtrls()}});
function up(e){if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);const d=drag;drag=null;if(!d)return;
 if(d.kind=='pop'||d.kind=='zoom'||d.kind=='title'){save();if(tab=='popup'||(d.kind=='title'&&tab=='file'))ui();return}
 if(d.dirty){changed();return}
 if(d.kind=='pan'&&!d.moved&&e.type=='pointerup'&&tool=='zoompt'){const p=world(e.clientX,e.clientY),z=(S.zooms||[]).find(q=>q.id==sel.zoom);if(z){z.x=r1(p.x);z.y=r1(p.y);z.target='point'}tool='';save();ui();return}
 if(d.kind=='pan'&&!d.moved&&e.type=='pointerup'&&mode=='edit'&&!playing&&!framed()&&tool){const p=world(e.clientX,e.clientY);
  if(tool=='pt'&&tab=='car'){const v=S.vehicles.find(v=>v.id==sel.veh);if(v&&!v.rec){const l=v.pts[v.pts.length-1];v.pts.push(P(r1(p.x),r1(p.y),l?l.v||DEFSPEED[v.type]||30:DEFSPEED[v.type]||30,0,''));changed()}}
  else if(tab=='map'&&tool=='sign'&&signUI.pick){const o={id:uid(),k:'sign',sid:signUI.pick,variant:signUI.variant,value:'',plate:'',size:3.2,x:r1(p.x),y:r1(p.y),r:0};S.objs.push(o);sel.obj=o.id;changed()}
  else if(tab=='map'||(tab=='light'&&tool.startsWith('sig:')))placeTool(p)}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();if(frameViewOn())frameFree=true;cam.z=clamp(cam.z*Math.exp(-e.deltaY*.0012),1.5,60)},{passive:false});
const KM={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right'};
const toggleSig=s=>userSig=userSig==s?'':s;
function honk(){const m=mainSim();if(m&&mode=='drive'){m.honk=true;addRunFx(m.v.id,'horn',.8)}}
addEventListener('keydown',e=>{if(mode!='drive'||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(KM[e.code]){keys[KM[e.code]]=true;e.preventDefault()}if(!e.repeat){if(e.code=='KeyH')honk();if(e.code=='KeyQ')toggleSig('L');if(e.code=='KeyE')toggleSig('R');if(e.code=='KeyX')toggleSig('H');if(GEARKEYS[e.code])setGear(GEARKEYS[e.code])}});
addEventListener('keyup',e=>{if(KM[e.code])keys[KM[e.code]]=false});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
for(const b of document.querySelectorAll('#pad button')){const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);if(k)keys[k]=true;else if(b.dataset.h)honk();else toggleSig(b.dataset.s)});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>{if(k)keys[k]=false})}
let seen=0;setInterval(()=>{if(events.length!=seen){seen=events.length;if(tab=='file'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))ui()}},500);
// Mở, lưu file cảnh: nút 📂 💾 trên thanh công cụ và nút trong tab Tệp dùng chung. Ô chọn file #fin nằm trên thanh công cụ.
function luuFile(){download(new Blob([JSON.stringify(S)],{type:'application/json'}),'sa-ban.json')}
function chonFile(){if(exporting||recording){say('Đang xuất hoặc quay video, xong rồi hãy mở file');return}tmMo().then(f=>f?moFile(f):f===null&&$('#fin').click())}
function moFile(f){return f.text().then(x=>{try{const d=JSON.parse(x);if(!Array.isArray(d.roads)||!Array.isArray(d.vehicles)||!Array.isArray(d.objs)||!d.lights)throw 0;
  const old=S,bai=soBai(f.name);S=d;if(bai){S.bai=bai;S.baiTH=laBaiTH(f.name)}thumbCache.clear();signUI.pick=null;try{migrate();loadAudio();stop();changed();render();say('Đã mở file'+(baiNay()?', bài '+baiTen():''))}catch(err){console.error(err);S=old;changed();throw err}}catch(err){say('File không hợp lệ')}})}
$('#fin').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)moFile(f)}; // xoá value để mở lại được đúng file vừa mở
$('#bOpen').onclick=()=>{$('#bOpen').blur();chonFile()};$('#bSave').onclick=()=>{$('#bSave').blur();luuFile()};$('#bExport').onclick=()=>{$('#bExport').blur();exportNut()};
$('#bUndo').onclick=()=>{undo();$('#bUndo').blur()};$('#bRedo').onclick=()=>{redo_();$('#bRedo').blur()};
// Space luôn là chạy/dừng, chỉ trừ lúc đang gõ chữ
const dangGoChu=el=>!!el&&(el.isContentEditable||el.tagName=='TEXTAREA'||el.tagName=='INPUT'&&/^(text|search|url|email|password|tel)$/.test(el.type));
addEventListener('keydown',e=>{if(e.code!='Space'||e.ctrlKey||e.metaKey||e.altKey||exporting||mode=='drive'||dangGoChu(e.target))return;
 e.preventDefault();if(e.repeat)return;const a=document.activeElement;if(a&&a!=document.body)a.blur();$('#bPlay').click()});
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||exporting)return;const ctl=e.ctrlKey||e.metaKey;
 if(ctl&&e.code=='KeyZ'){e.preventDefault();e.shiftKey?redo_():undo();return}if(ctl&&e.code=='KeyY'){e.preventDefault();redo_()}});
// chế độ Đơn giản/Nâng cao (nhớ trong trình duyệt) và bảng phím tắt
try{if(localStorage.getItem('sabanAdv')=='1')document.body.classList.add('adv')}catch(e){}
$('#bMode').onclick=()=>{document.body.classList.toggle('adv');try{localStorage.setItem('sabanAdv',document.body.classList.contains('adv')?'1':'0')}catch(e){}ui()};
document.body.insertAdjacentHTML('beforeend',HELP_HTML);
const helpOff=()=>$('#help').classList.remove('on');
$('#bHelp').onclick=()=>$('#help').classList.toggle('on');
$('#help').onclick=e=>{if(e.target.id=='help'||e.target.id=='helpX')helpOff()};
addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key=='Escape')helpOff();else if(e.key=='?')$('#help').classList.toggle('on')});
migrate();histLast=histSnap();reset();ui();follow=false;requestAnimationFrame(()=>{fitStart();requestAnimationFrame(loop)});
