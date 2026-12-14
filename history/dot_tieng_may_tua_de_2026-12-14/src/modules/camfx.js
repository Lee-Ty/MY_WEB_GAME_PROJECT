/* ---------- camera phạt nguội ---------- */
Object.assign(FXT,{cam:{n:'📸 Camera phạt nguội',dur:3.5},siren:{n:'🚨 Còi hú xe ưu tiên',dur:12}});
const camFxDef=f=>{const d={loc:'NGÃ TƯ CAMERA SỐ 01',when:'29/11/2026 07:30:00',snap:1.2,label:'',verdict:'ĐÃ GHI HÌNH VI PHẠM',dots:true};for(const k in d)if(f[k]===undefined)f[k]=d[k];return f};
const pad2=n=>String(n).padStart(2,'0');
function camClock(when,age){const m=/(\d+)\/(\d+)\/(\d+)\s+(\d+):(\d+):(\d+)/.exec(when||'');if(!m)return when||'';const d=new Date(+m[3],+m[2]-1,+m[1],+m[4],+m[5],+m[6]+Math.floor(age));
 return`${pad2(d.getDate())}/${pad2(d.getMonth()+1)}/${d.getFullYear()} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`}
function trackTrails(t0){const P=.12;if(Math.floor(T/P)==Math.floor(t0/P))return;for(const o of sim){if(!o.visible)continue;(o.trail||(o.trail=[])).push([o.x,o.y,T]);if(o.trail.length>120)o.trail.shift()}}
function drawCamFx(g,W,H,c,k){const A=activeFx().filter(e=>e.f.type=='cam');if(!A.length)return;
 const S_=(x,y)=>[W/2+(x-c.x)*c.z,H/2+(y-c.y)*c.z];g.save();g.setTransform(1,0,0,1,0,0);
 for(const {o,f,age,left} of A){camFxDef(f);const fade=clamp(Math.min(age/.2,left/.25),0,1),sa=age- +f.snap,snapped=sa>=0,col=snapped?'#ff3b3b':'#35f06a';g.globalAlpha=fade;
  // khung hình camera
  g.fillStyle='rgba(18,36,28,.12)';g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.05)';for(let y=0;y<H;y+=4*k)g.fillRect(0,y,W,1.2*k);
  g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4*k;const m=26*k,L=70*k;for(const [x,y,sx,sy] of [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]]){g.beginPath();g.moveTo(x,y+sy*L);g.lineTo(x,y);g.lineTo(x+sx*L,y);g.stroke()}
  g.font=`bold ${34*k}px "Courier New",monospace`;g.textAlign='left';g.textBaseline='middle';const t1=String(f.loc||''),t2=camClock(f.when,age),bw=Math.max(g.measureText(t1).width,g.measureText(t2).width)+40*k;
  const hy=Math.min(H*.16,262*k);g.fillStyle='rgba(0,0,0,.55)';g.fillRect(m+8*k,hy,bw,96*k);g.fillStyle='#fff';g.fillText(t1,m+28*k,hy+30*k);g.fillStyle='#ffe066';g.fillText(t2,m+28*k,hy+68*k);
  if((age*2)%1<.6){g.fillStyle='#ff2d2d';g.beginPath();g.arc(W-m-110*k,hy+30*k,11*k,0,7);g.fill()}g.fillStyle='#fff';g.fillText('REC',W-m-88*k,hy+31*k);
  // vệt chấm đỏ quỹ đạo
  if(f.dots)for(const [x,y,t] of o.trail||[]){if(t<+f.t-.05)continue;const [sx,sy]=S_(x,y);g.fillStyle='#ff2b2b';g.beginPath();g.arc(sx,sy,6*k,0,7);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=1.5*k;g.stroke()}
  // khung bám xe
  const P=boxesOf(o).flatMap(corners).map(([x,y])=>S_(x,y)),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),p=12*k,x0=Math.min(...xs)-p,x1=Math.max(...xs)+p,y0=Math.min(...ys)-p,y1=Math.max(...ys)+p;
  g.strokeStyle=col;g.lineWidth=4*k;g.strokeRect(x0,y0,x1-x0,y1-y0);g.lineWidth=8*k;const q=Math.min(26*k,(x1-x0)/3);for(const [x,y,sx,sy] of [[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){g.beginPath();g.moveTo(x,y+sy*q);g.lineTo(x,y);g.lineTo(x+sx*q,y);g.stroke()}
  const lab=(f.label||`${TYPES[o.v.type].n.toUpperCase()}  ${Math.round(o.sp*3.6)} KM/H`);g.font=`bold ${30*k}px system-ui,sans-serif`;const lw=g.measureText(lab).width+24*k;g.fillStyle=col;g.fillRect(x0,y0-40*k,lw,36*k);g.fillStyle=snapped?'#fff':'#062b12';g.fillText(lab,x0+12*k,y0-21*k);
  if(snapped&&f.verdict){g.font=`bold ${30*k}px system-ui,sans-serif`;const vw=g.measureText(f.verdict).width+36*k,vx=clamp((x0+x1)/2-vw/2,10,W-vw-10),vy=y1+16*k,pop=1+.25*Math.max(0,1-sa/.25);g.save();g.translate(vx+vw/2,vy+26*k);g.scale(pop,pop);g.fillStyle='#d91e2a';rr(g,-vw/2,-26*k,vw,52*k,10*k);g.fillStyle='#fff';g.textAlign='center';g.fillText(f.verdict,0,1*k);g.restore();g.textAlign='left'}
  // đèn flash lúc chụp
  if(sa>=0&&sa<.45){g.globalAlpha=Math.pow(1-sa/.45,2)*.92;g.fillStyle='#fff';g.fillRect(0,0,W,H)}
  g.globalAlpha=1}
 g.restore()}
function playCamSound(f,phase){const id=f.snd||(S.sfx||{}).cam||'synth';if(id=='none')return;if((S.audio||{})[id]){if(phase=='snap'){const b=buffers[id]&&buffers[id].buf;if(b)playBuf(b)}return}
 if(phase=='start'&&id=='synth')playBuf(synth('cambeep'),{vol:.8});if(phase=='snap')playBuf(synth('shutter'))}
