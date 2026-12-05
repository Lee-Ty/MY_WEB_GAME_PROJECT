/* ---------- hoàn tác, làm lại ---------- */
const HIST={u:[],r:[]};let histT=null,histLast=null;
const histSnap=()=>{const o={};for(const k in S)if(k!='audio'&&k!='signImg')o[k]=S[k];return JSON.stringify(o)};
function histQueue(){clearTimeout(histT);histT=setTimeout(histCommit,350)}
function histCommit(){clearTimeout(histT);const s=histSnap();if(histLast==null||s==histLast){histLast=s;return}HIST.u.push(histLast);if(HIST.u.length>50)HIST.u.shift();HIST.r=[];histLast=s;histBtns()}
function histBtns(){const u=$('#bUndo'),r=$('#bRedo');if(u)u.disabled=!HIST.u.length;if(r)r.disabled=!HIST.r.length}
function histApply(from,to,label){if(exporting||recording)return;histCommit();if(!from.length){say('Không còn thao tác để '+label);return}to.push(histLast);const s=from.pop(),keep={audio:S.audio,signImg:S.signImg};
 stop();S=Object.assign(JSON.parse(s),keep);thumbCache.clear();migrate();histLast=s;save();reset();ui();histLast=histSnap();histBtns();say('Đã '+label)}
const undo=()=>histApply(HIST.u,HIST.r,'hoàn tác'),redo_=()=>histApply(HIST.r,HIST.u,'làm lại');

/* ---------- khung phóng to ---------- */
const newZoom=()=>({id:uid(),on:true,t:Math.round(T*10)/10,dur:3,target:'point',x:Math.round(cam.x),y:Math.round(cam.y),mag:3,shape:'circle',size:34,px:72,py:32,color:'#ffd21f',line:true,caption:''});
function zoomPath(g,shape,x,y,r){g.beginPath();if(shape=='rect'){const w=r*2,h=r*1.5,q=Math.min(24,r*.15),x0=x-w/2,y0=y-h/2;g.moveTo(x0+q,y0);g.arcTo(x0+w,y0,x0+w,y0+h,q);g.arcTo(x0+w,y0+h,x0,y0+h,q);g.arcTo(x0,y0+h,x0,y0,q);g.arcTo(x0,y0,x0+w,y0,q);g.closePath()}else g.arc(x,y,r,0,7)}
function drawZooms(g,W,H,c,k,preview){for(const z of S.zooms||[]){if(!z.on)continue;let age=T-z.t,dur=+z.dur||3;const sel_=preview&&sel.zoom==z.id;if(!(age>=0&&age<=dur)&&!sel_)continue;if(sel_&&!(age>=0&&age<=dur)){age=9;dur=99}
 let tx=+z.x,ty=+z.y;if(z.target&&z.target!='point'){const o=sim.find(o=>o.v.id==z.target);if(o&&o.visible){tx=o.x;ty=o.y}}
 const ap=clamp(Math.min(age/.3,(dur-age)/.3),0,1),e=1-Math.pow(1-ap,3),mag=clamp(+z.mag||3,1.5,8);
 const bx=(+z.px||70)/100*W,by=(+z.py||30)/100*H,r=Math.max(10,(+z.size||34)/100*Math.min(W,H)/2*(.4+.6*e)),sx=W/2+(tx-c.x)*c.z,sy=H/2+(ty-c.y)*c.z,rs=Math.max(8*k,r/mag);
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;
 if(z.line){const d=Math.hypot(bx-sx,by-sy)||1,ux=(bx-sx)/d,uy=(by-sy)/d;g.strokeStyle=z.color;g.lineWidth=4*k;g.setLineDash([12*k,8*k]);g.beginPath();g.moveTo(sx+ux*rs,sy+uy*rs);g.lineTo(bx-ux*r,by-uy*r);g.stroke();g.setLineDash([]);g.lineWidth=5*k;g.beginPath();g.arc(sx,sy,rs,0,7);g.stroke()}
 g.shadowColor='#000a';g.shadowBlur=24*k;zoomPath(g,z.shape,bx,by,r);g.fillStyle='#222';g.fill();g.shadowColor='transparent';
 g.save();zoomPath(g,z.shape,bx,by,r);g.clip();const zc=c.z*mag,cz={x:tx-(bx-W/2)/zc,y:ty-(by-H/2)/zc,z:zc};drawScene(g,W,H,cz,false);drawEnv(g,W,H,cz,k);if(z.noLamps){g.setTransform(cz.z,0,0,cz.z,W/2-cz.x*cz.z,H/2-cz.y*cz.z);for(const o of S.objs)if(o.k=='tree'&&objOn(o))drawObj(g,o)}else drawTop(g,W,H,cz);g.restore();
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;g.strokeStyle=z.color;g.lineWidth=8*k;zoomPath(g,z.shape,bx,by,r);g.stroke();
 g.fillStyle=z.color;g.font=`bold ${26*k}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';if(!z.noTag){const tag='🔍 ×'+mag;const tw=g.measureText(tag).width+24*k,ty0=by-(z.shape=='rect'?r*.75:r);rr(g,bx-tw/2,ty0-18*k,tw,36*k,18*k);g.fillStyle='#111';g.fillText(tag,bx,ty0+1*k)}
 if(z.caption){g.font=`bold ${32*k}px system-ui,sans-serif`;const cw=Math.min(W-20,g.measureText(z.caption).width+40*k),cy=by+(z.shape=='rect'?r*.75:r)+34*k;g.fillStyle='#0f1116e6';rr(g,bx-cw/2,cy-28*k,cw,56*k,16*k);g.fillStyle='#fff';g.fillText(z.caption,bx,cy+1*k,cw-20*k)}
 g.restore();const hh=z.shape=='rect'?r*.75:r;popRects.push({id:z.id,zoom:true,box:[bx-r,by-hh,2*r,2*hh],fw:W,fh:H})}}
function zoomPanel(){S.zooms=S.zooms||[];const L=S.zooms;let h=row(btn('+ Khung phóng to tại giây đang xem',keep(()=>{L.push(newZoom());sel.zoom=L.at(-1).id;openSec.add('zoom')})));
 if(L.length){if(!L.some(z=>z.id==sel.zoom))sel.zoom=L[0].id;const z=L.find(z=>z.id==sel.zoom);
  h+=`<div class="row">${L.map((q,i)=>btn(`🔍 ${i+1}. ${(+q.t).toFixed(1)}s`,()=>{sel.zoom=q.id;ui()},q.id==sel.zoom?'on':'')).join('')}</div>`;
  const veh=Object.fromEntries([['point','Điểm cố định trên map'],...S.vehicles.map(v=>[v.id,'Bám theo: '+esc(v.name)])]);
  h+=field('Bật khung này',z,'on','check','',soft)+select('Phóng to vào',z,'target',veh,soft)+(z.target=='point'?field('Tọa độ x (m)',z,'x','number','step="0.5"',soft)+field('Tọa độ y (m)',z,'y','number','step="0.5"',soft)+row(btn(tool=='zoompt'?'✓ Bấm lên map để chọn điểm':'📍 Chọn điểm trên map',()=>{tool=tool=='zoompt'?'':'zoompt';if(tool)say('Bấm vào đúng chỗ cần phóng to trên map');ui()},tool=='zoompt'?'on':'')):'')+
   field('Bắt đầu (giây)',z,'t','number','min="0" step="0.1"',v=>{z.t=Math.max(0,v);soft()})+field('Thời lượng (giây)',z,'dur','number','min="0.5" step="0.5"',v=>{z.dur=Math.max(.5,v);soft()})+field('Mức phóng (2–8 lần)',z,'mag','number','min="2" max="8" step="0.5"',soft)+select('Hình khung',z,'shape',{circle:'Tròn',rect:'Chữ nhật'},soft)+field('Cỡ khung (% cạnh ngắn)',z,'size','number','min="15" max="80" step="1"',soft)+field('Tâm khung ngang (%)',z,'px','number','min="5" max="95" step="1"',soft)+field('Tâm khung dọc (%)',z,'py','number','min="5" max="95" step="1"',soft)+field('Màu viền',z,'color','color','',soft)+field('Đường nối tới chỗ phóng to',z,'line','check','',soft)+field('Chú thích dưới khung',z,'caption','text','',soft)+field('Ẩn nhãn 🔍 ×N',z,'noTag','check','',soft)+field('Không vẽ đèn tín hiệu trong khung phóng',z,'noLamps','check','',soft)+
   row(pvBtn('zm'+z.id,()=>{seek(Math.max(0,+z.t-.5));follow=true;playing=true;ui()}),btn('Nhân bản',keep(()=>{const n=JSON.parse(JSON.stringify(z));n.id=uid();n.t=+n.t+(+n.dur||3);L.push(n);sel.zoom=n.id})),btn('Xóa',keep(()=>{S.zooms=L.filter(q=>q!==z)}),'red'))+'<small>Kéo khung trên màn hình xem trước để đổi vị trí. Khung cũng hiện trên thanh thời gian, hàng Mẹo.</small>'}
 return sec('zoom',`🔍 Khung phóng to (${L.length})`,h)}
