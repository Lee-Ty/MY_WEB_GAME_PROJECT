/* ---------- thời tiết, ngày đêm ---------- */
const envCfg=()=>{S.env=S.env||{};const e=S.env,d={signGlow:true,time:'day',rain:'none',lights:true,lamps:true,slow:true,rainSound:true,thunder:true,windows:true,rainVol:.6};for(const k in d)if(e[k]===undefined)e[k]=d[k];return e};
const DARK={day:0,dusk:.42,night:.72};
const envDark=()=>DARK[envCfg().time]||0;
const envSpeed=v=>{if(brakeHold(v))return 0;const e=envCfg();if(!e.slow||v.type=='ped')return 1;return(e.rain=='heavy'?.78:e.rain=='light'?.9:1)*(e.time=='night'?.9:e.time=='dusk'?.96:1)};
const envBR=()=>{const e=envCfg();return!e.slow?4:e.rain=='heavy'?3:e.rain=='light'?3.5:4};
const envGap=()=>{const e=envCfg();return!e.slow?0:e.rain=='heavy'?2:e.rain=='light'?1:0};
const lightsOn=o=>{if(!o.v||o.v.type=='ped')return false;if(o.v.lights=='on')return true;if(o.v.lights=='off')return false;const e=envCfg();return e.lights&&(envDark()>0||e.rain!='none')};
const frac=x=>x-Math.floor(x),h1=i=>frac(Math.sin(i*127.1+311.7)*43758.5453);
const lightningAt=t=>{const e=envCfg();if(e.rain!='heavy'||!e.thunder)return 0;const u=mod(t,11);return u>6&&u<6.07?.6:u>6.18&&u<6.3?.45:0};
let envC=null;
function frontPt(o,extra=0){const l=TYPES[o.v.type].l/2+extra;return[o.x+Math.cos(o.h)*l,o.y+Math.sin(o.h)*l]}
function cone(g,o,len,spread,inner,outer){const [fx,fy]=frontPt(o,-.1),gr=g.createRadialGradient(fx,fy,0,fx,fy,len);gr.addColorStop(0,inner);gr.addColorStop(1,outer);g.fillStyle=gr;g.beginPath();g.moveTo(fx,fy);g.arc(fx,fy,len,o.h-spread,o.h+spread);g.closePath();g.fill()}
function blob(g,x,y,r,inner,outer){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,inner);gr.addColorStop(1,outer);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
const lampHead=o=>{const a=(o.r||0)*Math.PI/180;return[o.x+Math.cos(a)*2.5,o.y+Math.sin(a)*2.5]};
const coneLen=t=>t=='bike'?7:t=='moto'?12:18;
// cảnh tối/mưa vừa vẽ bằng camera nào: drawTrees dùng để phủ đúng lớp tối và ánh đèn đó lên cây (cây vẽ sau, ở lớp trên)
let envLast=null;
const envSame=(W,H,c)=>!!envLast&&envLast.W==W&&envLast.H==H&&envLast.x==c.x&&envLast.y==c.y&&envLast.z==c.z;
// t: ngữ cảnh đang chứa riêng hình cây. Chỉ tô lên chỗ có cây (source-atop): tối như cảnh, sáng lên trong quầng đèn đường
function envOnTrees(t,W,H,c){const e=envCfg(),L=envLast;t.save();t.setTransform(1,0,0,1,0,0);t.globalCompositeOperation='source-atop';
 if(L.rain!='none'){t.fillStyle=`rgba(38,52,78,${L.rain=='heavy'?.24:.13})`;t.fillRect(0,0,W,H)}
 if(L.dark>0){t.imageSmoothingEnabled=true;t.drawImage(envC,0,0,envC.width,envC.height,0,0,W,H);
  if(e.lamps){t.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);for(const o of S.objs)if(o.k=='lamp'&&objOn(o)){const [x,y]=lampHead(o);blob(t,x,y,8.5,'rgba(255,226,160,.34)','rgba(255,214,140,0)')}t.setTransform(1,0,0,1,0,0)}}
 const fl=lightningAt(T);if(fl){t.fillStyle=`rgba(235,240,255,${fl})`;t.fillRect(0,0,W,H)}t.restore()}
// ban đêm: vẽ lại cột đèn lên trên quầng sáng của nó, bóng đèn rực. Cột khuất dưới nhà thì thôi.
function drawLampsLit(g,near){const nha=near.filter(o=>o.k=='building'&&objOn(o)).map(footprint);
 for(const o of near){if(o.k!='lamp'||!objOn(o)||nha.some(b=>o.x>b[0]&&o.x<b[2]&&o.y>b[1]&&o.y<b[3]))continue;const [x,y]=lampHead(o);blob(g,x,y,1.5,'rgba(255,240,190,.8)','rgba(255,226,150,0)');hlDraw(g,o,g=>drawLampPost(g,o));blob(g,x,y,.42,'rgba(255,252,232,1)','rgba(255,240,190,0)')}}
// tâm quầng đỏ của đèn hậu, đèn phanh (kiểu hình có thể dời ra sau đuôi xe)
function tailGlow(g,o){return tailPt(o)}
function drawEnv(g,W,H,c,k){const e=envCfg(),dark=envDark(),rain=e.rain,world=x=>x.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z),hwV=W/2/c.z+20,hhV=H/2/c.z+20,inV=(x,y,m=0)=>Math.abs(x-c.x)<hwV+m&&Math.abs(y-c.y)<hhV+m,vis=sim.filter(o=>o.visible&&o.v.type!='ped'&&inV(o.x,o.y)),near=S.objs.filter(o=>(o.k=='lamp'||o.k=='building'||o.k=='house'||o.k=='sign'||o.k=='gantry')&&inV(o.x,o.y,10));
 envLast=dark>0||rain!='none'?{W,H,x:c.x,y:c.y,z:c.z,dark,rain}:null;
 g.save();g.setTransform(1,0,0,1,0,0);
 if(rain!='none'){g.fillStyle=`rgba(38,52,78,${rain=='heavy'?.24:.13})`;g.fillRect(0,0,W,H)}
 if(dark>0){if(!envC)envC=document.createElement('canvas');const q=.4,w2=Math.ceil(W*q),h2=Math.ceil(H*q);if(envC.width!=w2||envC.height!=h2){envC.width=w2;envC.height=h2}const d=envC.getContext('2d');
  d.globalCompositeOperation='source-over';d.setTransform(1,0,0,1,0,0);d.clearRect(0,0,w2,h2);d.fillStyle=`rgba(5,9,26,${dark})`;d.fillRect(0,0,w2,h2);
  d.globalCompositeOperation='destination-out';d.setTransform(c.z*q,0,0,c.z*q,(W/2-c.x*c.z)*q,(H/2-c.y*c.z)*q);
  for(const o of vis)if(lightsOn(o)){const t=o.v.type;beam(d,o,coneLen(t),'rgba(0,0,0,.92)','rgba(0,0,0,0)');blob(d,o.x,o.y,TYPES[t].l*.55,'rgba(0,0,0,.35)','rgba(0,0,0,0)')}
  if(e.lamps)for(const o of near)if(o.k=='lamp'){const [x,y]=lampHead(o);blob(d,x,y,9,'rgba(0,0,0,.8)','rgba(0,0,0,0)')}
  if(e.windows)for(const o of near)if(o.k=='building'||o.k=='house'){const R=rng('w'+o.id);if(R()<.55){blob(d,o.x+(R()-.5)*2,o.y+(R()-.5)*2,3.2,'rgba(0,0,0,.45)','rgba(0,0,0,0)')}}
  for(const C of CTRL)if(!C.head.hide&&inV(C.lx,C.ly))blob(d,C.lx,C.ly,3.2,'rgba(0,0,0,.7)','rgba(0,0,0,0)');
  for(const o of vis)for(const [x,y] of blinkPts(o))blob(d,x,y,1.33,'rgba(0,0,0,.9)','rgba(0,0,0,0)');
  if(e.signGlow)for(const o of near){if(o.k=='sign')blob(d,o.x,o.y,(+o.size||3.2)*.85,'rgba(0,0,0,.85)','rgba(0,0,0,0)');else if(o.k=='building'&&o.sign&&!(S.map||{}).hideNames)blob(d,o.x,o.y,3.4,'rgba(0,0,0,.8)','rgba(0,0,0,0)');
   else if(o.k=='gantry')for(const p of o.panels||[]){const q=gantryPoint(o,p.u),al=gantryAlongX(o);blob(d,al?q.x:q.x-p.w/2-.75,al?q.y-p.h/2-.6:q.y,Math.max(+p.w,+p.h)*.8,'rgba(0,0,0,.85)','rgba(0,0,0,0)')}}
  for(const o of vis)if(beaconOn(o))blob(d,o.x,o.y,7,'rgba(0,0,0,.5)','rgba(0,0,0,0)');
  g.imageSmoothingEnabled=true;g.drawImage(envC,0,0,w2,h2,0,0,W,H)}
 // ánh đèn cộng sáng
 world(g);g.globalCompositeOperation='lighter';const night=dark>0;
 // đèn pha khi bật; đèn phanh sáng đỏ ngay cả khi đèn xe tắt (ban ngày)
 for(const o of vis){const on=lightsOn(o),br=brakingOf(o);if(!on&&!br)continue;const t=o.v.type;if(on)beam(g,o,coneLen(t),`rgba(255,236,170,${night?.28:.07})`,'rgba(255,236,170,0)');
  const [bx,by]=tailGlow(g,o),r=br?1.5:1.3;
  blob(g,bx,by,r,br?'rgba(255,40,40,.42)':`rgba(255,40,40,${.3*(night?1:.55)})`,'rgba(255,40,40,0)')}
 if(night||rain!='none')for(const o of vis)for(const [x,y] of blinkPts(o))blob(g,x,y,(1.4+1.8*dark)*.7,`rgba(255,170,30,${.3+.45*dark})`,'rgba(255,170,30,0)');
 if(night&&e.lamps)for(const o of near)if(o.k=='lamp'){const [x,y]=lampHead(o);blob(g,x,y,7.5,'rgba(255,214,140,.22)','rgba(255,214,140,0)')}
 g.globalCompositeOperation='source-over';if(night&&e.lamps)drawLampsLit(g,near);g.setTransform(1,0,0,1,0,0);
 // mưa: vệt mưa và tia nước bắn, tính theo thời gian để video xuất ra giống hệt khi xem
 if(rain!='none'){const area=W*H/(1080*1920),n=Math.min(1400,Math.round((rain=='heavy'?620:260)*area)),s=Math.min(W,H)/1080;
  g.strokeStyle=`rgba(214,226,246,${rain=='heavy'?.42:.34})`;g.lineWidth=1.7*s;g.beginPath();
  for(let i=0;i<n;i++){const sp=.75+h1(i*3+1)*.6,y=mod(h1(i)*H*1.25+T*H*1.5*sp,H*1.25)-H*.12,x=mod(h1(i*7+2)*W*1.1+y*.16,W*1.1)-W*.05,len=(rain=='heavy'?36:24)*s*sp;g.moveTo(x,y);g.lineTo(x-len*.16,y-len)}g.stroke();
  const m=Math.round((rain=='heavy'?150:60)*area);g.strokeStyle='rgba(225,235,250,.5)';g.lineWidth=1.3*s;g.beginPath();
  for(let j=0;j<m;j++){const off=h1(j*5+3),u=T/.55+off,cy=Math.floor(u),ph=u-cy,x=h1(j*13+cy*7.1)*W,y=h1(j*17+cy*3.3)*H,r=(2+ph*10)*s;g.moveTo(x+r,y);g.arc(x,y,r,0,Math.PI*2)}g.stroke()}
 const fl=lightningAt(T);if(fl){g.fillStyle=`rgba(235,240,255,${fl})`;g.fillRect(0,0,W,H)}
 g.restore()}
// tiếng mưa, sấm
function cueEnv(t0){const e=envCfg();if(seeking||!AC)return;
 if(e.rain!='none'&&e.rainSound&&(Math.floor(T/2)>Math.floor(t0/2)||t0<=0))playBuf(synth(e.rain=='heavy'?'rain2':'rain1'),{vol:+e.rainVol});
 if(e.rain=='heavy'&&e.thunder){const n=Math.floor((T-6.5)/11);if(n>=0&&Math.floor((t0-6.5)/11)<n)playBuf(synth('thunder'),{vol:.9})}}
