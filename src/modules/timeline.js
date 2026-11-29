/* ---------- thanh thời gian kéo thả ---------- */
const tlC=$('#tl'),tlG=tlC.getContext('2d');let tlItems=[],tlDrag=null,tlSeekT=null,tlLenV=30;
const TLROWS=['Camera','Mẹo','Hiệu ứng','Âm thanh'],TLCOL={focus:'#e8ecf2',x:'#ff4d57',v:'#36d56a',horn:'#ffd23a',hazard:'#ff9b1f',cam:'#35e0c8',siren:'#4f7dff'};
const tlLabelW=62,tlRuler=16;
function tlLen(){let m=20;const R=recCfg();for(const v of S.vehicles)for(const f of v.fx||[])m=Math.max(m,+f.t+ +f.dur);for(const p of S.popups||[])if(!p.atEnd)m=Math.max(m,+p.t+(+p.dur||4));if(popEnd!=null)m=Math.max(m,popEnd+6);
 for(const q of camCfg().cues)m=Math.max(m,+q.t);for(const tr of S.tracks||[])m=Math.max(m,+tr.t+2);m=Math.max(m,+R.to,+R.from,T)+3;return Math.ceil(m/5)*5}
const tlX=t=>tlLabelW+t/tlLenV*(tlC.clientWidth-tlLabelW-10),tlT=x=>clamp((x-tlLabelW)/(tlC.clientWidth-tlLabelW-10)*tlLenV,0,tlLenV);
function tlDraw(){if(document.body.classList.contains('tloff'))return;const d=Math.min(2,devicePixelRatio||1),W=tlC.clientWidth,H=tlC.clientHeight;if(!W)return;if(tlC.width!=Math.round(W*d)||tlC.height!=Math.round(H*d)){tlC.width=Math.round(W*d);tlC.height=Math.round(H*d)}
 if(!tlDrag)tlLenV=tlLen();const g=tlG;g.setTransform(d,0,0,d,0,0);g.fillStyle='#181b22';g.fillRect(0,0,W,H);const rowH=(H-tlRuler)/TLROWS.length;
 g.font='11px system-ui,sans-serif';g.textBaseline='middle';
 // vùng quay video
 const R=recCfg(),rf=R.restart?+R.from:null,rt=+R.to>0?+R.to:null;
 if(rf!=null){g.fillStyle='rgba(53,196,125,.12)';g.fillRect(tlX(rf),tlRuler,(rt!=null?tlX(rt):W-10)-tlX(rf),H-tlRuler)}
 TLROWS.forEach((n,i)=>{const y=tlRuler+i*rowH;g.fillStyle=i%2?'#1c2029':'#20242e';g.fillRect(tlLabelW,y,W-tlLabelW,rowH);g.fillStyle='#9aa1b2';g.textAlign='left';g.fillText(n,6,y+rowH/2)});
 const step_=tlLenV>90?10:tlLenV>40?5:tlLenV>15?2:1;g.textAlign='center';for(let t=0;t<=tlLenV+1e-6;t+=step_){const x=tlX(t);g.fillStyle='#3a4050';g.fillRect(x,tlRuler-4,1,4);g.fillStyle='#8a92a3';g.fillText(t+'s',x,7)}
 tlItems=[];const add=(row,t0,t1,col,label,obj,kind,lane=0,lanes=1)=>{const y=tlRuler+row*rowH+lane*rowH/lanes+1.5,h=rowH/lanes-3,x0=tlX(t0),x1=Math.max(x0+7,tlX(t1));g.fillStyle=col;rr(g,x0,y,x1-x0,h,3);
  if(x1-x0>26&&label){g.fillStyle='#111';g.textAlign='left';g.save();g.beginPath();g.rect(x0,y,x1-x0,h);g.clip();g.font=`${Math.min(11,h)}px system-ui,sans-serif`;g.fillText(label,x0+3,y+h/2+.5);g.restore()}tlItems.push({x0,x1,y,h,obj,kind,label})};
 const cues=camCfg().cues;for(const q of cues)add(0,+q.t,+q.t+.1,'#5ec8ff',{follow:'Theo xe',hold:'Dừng theo',point:'Khung'}[q.mode],q,'cue');
 for(const p of S.popups||[]){const s=p.atEnd?popEnd:+p.t;if(s==null)continue;add(1,s,s+(+p.dur||4),p.on?(PTHEME[p.theme]||PTHEME.tip).c:'#555b66',(p.atEnd?'cuối: ':'')+(p.title||''),p,p.atEnd?'popEnd':'pop')}
 for(const z of S.zooms||[])add(1,+z.t,+z.t+(+z.dur||3),z.on?'#ffb020':'#555b66','🔍 '+(z.caption||'Phóng to'),z,'zoom');
 const fx=[];for(const v of S.vehicles)for(const f of v.fx||[])fx.push({v,f});fx.sort((a,b)=>a.f.t-b.f.t);const laneEnd=[-1,-1];
 for(const {v,f} of fx){let l=laneEnd[0]<=+f.t?0:laneEnd[1]<=+f.t?1:0;laneEnd[l]=+f.t+ +f.dur;add(2,+f.t,+f.t+ +f.dur,TLCOL[f.type]||'#ccc',(FXT[f.type]?.n||'').replace(/^\S+\s/,'')+' · '+v.name,{f,v},'fx',l,2)}
 for(const tr of S.tracks||[]){const a=(S.audio||{})[tr.a];add(3,+tr.t,+tr.t+((buffers[tr.a]&&buffers[tr.a].buf)?buffers[tr.a].buf.duration:2),'#c792ea',a?a.name:'(chưa chọn tệp)',tr,'track')}
 if(rf!=null){for(const [t,k] of [[rf,'recFrom'],...(rt!=null?[[rt,'recTo']]:[])]){const x=tlX(t);g.fillStyle='#35c47d';g.beginPath();g.moveTo(x,tlRuler);g.lineTo(x-6,2);g.lineTo(x+6,2);g.closePath();g.fill();g.fillRect(x-.5,tlRuler,1,H-tlRuler);tlItems.push({x0:x-7,x1:x+7,y:0,h:tlRuler,kind:k})}}
 const px=tlX(T);g.fillStyle='#ff4d57';g.fillRect(px-1,0,2,H);g.beginPath();g.moveTo(px-5,0);g.lineTo(px+5,0);g.lineTo(px,6);g.fill()}
function tlHit(x,y){for(let i=tlItems.length-1;i>=0;i--){const it=tlItems[i];if(x>=it.x0-2&&x<=it.x1+2&&y>=it.y&&y<=it.y+it.h)return it}return null}
const tlPos=e=>{const b=tlC.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
const tlGet=it=>it.kind=='fx'?+it.obj.f.t:it.kind=='recFrom'?+recCfg().from:it.kind=='recTo'?+recCfg().to:+it.obj.t;
function tlSet(it,t){t=Math.max(0,Math.round(t*10)/10);if(it.kind=='fx')it.obj.f.t=t;else if(it.kind=='recFrom')recCfg().from=t;else if(it.kind=='recTo')recCfg().to=Math.max(t,+recCfg().from+.5);else it.obj.t=t;return t}
function tlScrub(t){tlSeekT=t;if(tlScrub.q)return;tlScrub.q=requestAnimationFrame(()=>{tlScrub.q=0;if(tlSeekT!=null){seek(tlSeekT);tlSeekT=null}})}
tlC.addEventListener('pointerdown',e=>{if(exporting||recording)return;tlC.setPointerCapture(e.pointerId);const [x,y]=tlPos(e),it=tlHit(x,y);if(playing){playing=false;ui()}
 if(it&&it.kind!='popEnd'){tlDrag={it,dx:tlT(x)-tlGet(it),sx:x,moved:false}}else{tlDrag={scrub:true};tlScrub(tlT(x))}});
tlC.addEventListener('pointermove',e=>{const [x,y]=tlPos(e);if(!tlDrag){const it=tlHit(x,y);tlC.style.cursor=it?(it.kind=='popEnd'?'help':'ew-resize'):'pointer';tlC.title=it?(it.kind=='popEnd'?'Popup hiện khi xe chính đi hết lịch trình':it.label||'Vùng quay video'):'Bấm hoặc kéo để tua';return}
 if(tlDrag.scrub){tlScrub(tlT(x));return}if(Math.abs(x-tlDrag.sx)>3)tlDrag.moved=true;if(!tlDrag.moved)return;const t=tlSet(tlDrag.it,tlT(x)-tlDrag.dx);say((tlDrag.it.label||{recFrom:'Bắt đầu quay',recTo:'Kết thúc quay'}[tlDrag.it.kind]||'')+': '+t.toFixed(1)+'s');tlDraw()});
function tlUp(){const d=tlDrag;tlDrag=null;if(!d||d.scrub)return;const it=d.it;
 if(d.moved){if(it.kind=='cue')camRefresh();save();ui();return}
 if(it.kind=='fx'){tab='car';sel.veh=it.obj.v.id;openSec.add('fx')}else if(it.kind=='pop'){tab='popup';sel.pop=it.obj.id}else if(it.kind=='zoom'){tab='popup';sel.zoom=it.obj.id;openSec.add('zoom')}else if(it.kind=='cue')tab='camera';else if(it.kind=='track')tab='sound';else tab='file';seek(tlGet(it));ui()}
tlC.addEventListener('pointerup',tlUp);tlC.addEventListener('pointercancel',tlUp);
