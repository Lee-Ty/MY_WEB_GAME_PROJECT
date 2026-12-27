/* ---------- đèn lùi (10/12/2026) ----------
 Xe 4 bánh tự sáng đèn lùi khi đang chạy lùi (vị trí dịch ngược hướng đầu xe), cả xe chạy theo lịch trình lẫn bản ghi rec.
 v.revLamp = 'auto' (mặc định: sáng khi lùi) | 'on' (luôn sáng) | 'off'
 v.revTag  = 'on' (mặc định: chữ LÙI sau đuôi xe khi đèn sáng) | 'off'
 v.revBeep = 'off' (mặc định) | 'on': tiếng bíp lùi, đi qua playBuf nên có trong video xuất ra
 v.revVol  = độ to tiếng bíp (1 = như cũ, nên .3 để ngang các tiếng khác). Bảng tổng kết cuối hiện lên thì thôi bíp, cùng lúc tắt tiếng máy.
 Không có trường nào thì dùng mặc định, nên file JSON cũ mở bình thường (chỉ khác: xe lùi giờ có đèn). */
const REVDEF={revLamp:'auto',revTag:'on',revBeep:'off'};
const revCfg=v=>({revLamp:v.revLamp||REVDEF.revLamp,revTag:v.revTag||REVDEF.revTag,revBeep:v.revBeep||REVDEF.revBeep});
function revOn(o){if(!o||!o.visible||o.gone||!fourWheel(o.v))return false;const m=revCfg(o.v).revLamp;
 return m=='on'||(m=='auto'&&o.revT!=null&&T-o.revT<.3)}
// sau mỗi bước mô phỏng: xe dịch ngược hướng đầu xe hơn 0,08 m/s thì ghi lại lúc đang lùi
function revStep(before){for(const o of sim){const p=before.get(o);if(!p||!o.visible||o.crashed||o.fallT!=null)continue;
  const d=(o.x-p[0])*Math.cos(o.h)+(o.y-p[1])*Math.sin(o.h);if(d<-.08*DT){o.revT=T;
   if(!seeking&&AC&&revCfg(o.v).revBeep=='on'&&(o.revBeepT==null||T-o.revBeepT>=.75)){o.revBeepT=T;if(!mayHet())playBuf(revSound(),{vol:.45*(v_rev(o.v))})}}}}
const v_rev=v=>v.revVol==null||v.revVol===''?1:clamp(+v.revVol||0,0,2);
let revBeepBuf=null;
function revSound(){if(revBeepBuf)return revBeepBuf;const sr=AC.sampleRate,dur=.32,b=AC.createBuffer(1,Math.round(sr*dur),sr),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++){const t=i/sr,env=Math.min(1,t/.01)*Math.min(1,Math.max(0,(.28-t)/.03));d[i]=(Math.sin(2*Math.PI*1180*t)*.55+Math.sin(2*Math.PI*2360*t)*.12)*env}
 return revBeepBuf=b}
// đèn trắng ở đuôi xe và quầng sáng hắt xuống mặt đường phía sau
function drawRevLamps(g,o){const A=TYPES[o.v.type],l=A.l,w=A.w,fl=.75+.25*Math.sin(T*9);
 g.save();g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);
 const gr=g.createRadialGradient(0,l/2+.6,.2,0,l/2+.6,2.6);gr.addColorStop(0,'rgba(255,255,245,.42)');gr.addColorStop(1,'rgba(255,255,245,0)');
 g.fillStyle=gr;g.beginPath();g.moveTo(-w*.45,l/2);g.lineTo(w*.45,l/2);g.lineTo(w*1.1,l/2+2.8);g.lineTo(-w*1.1,l/2+2.8);g.closePath();g.fill();
 g.shadowColor='#ffffff';g.shadowBlur=14;g.fillStyle=`rgba(255,255,255,${fl.toFixed(3)})`;
 for(const s of [-1,1])rr(g,s*w*.3-.17,l/2-.16,.34,.18,.05);
 g.shadowBlur=0;g.restore()}
// chữ LÙI sau đuôi xe (toạ độ màn hình, lớp hiệu ứng)
function drawRevTags(g,W,H,c,k){for(const o of sim){if(!revOn(o)||revCfg(o.v).revTag=='off')continue;const A=TYPES[o.v.type],[x,y]=localToWorld(o,0,A.l/2+1.6);
  const sx=W/2+(x-c.x)*c.z,sy=H/2+(y-c.y)*c.z;if(sx<-80||sx>W+80||sy<-60||sy>H+60)continue;
  g.save();g.setTransform(1,0,0,1,0,0);g.font=`900 ${28*k}px system-ui,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';
  const tw=g.measureText('LÙI').width+64*k,th=44*k;g.fillStyle='#fffffff0';g.strokeStyle='#111';g.lineWidth=4*k;g.beginPath();rrPath(g,sx-tw/2,sy-th/2,tw,th,th/2);g.fill();g.stroke();
  g.fillStyle='#111';g.beginPath();g.arc(sx-tw/2+th/2,sy,th*.32,0,7);g.fill();g.fillStyle='#fff';g.font=`900 ${20*k}px system-ui,Arial,sans-serif`;g.fillText('R',sx-tw/2+th/2,sy+k);
  g.fillStyle='#111';g.font=`900 ${28*k}px system-ui,Arial,sans-serif`;g.fillText('LÙI',sx+th*.28,sy+2*k);g.restore()}}
/* ---------- bọc các hàm sẵn có (ghép sau doorfall.js) ---------- */
{const step0=step;step=function(){const before=new Map(sim.map(o=>[o,[o.x,o.y]]));step0();revStep(before)}}
{const draw0=drawVehicle;drawVehicle=function(g,o,t){draw0(g,o,t);if(o.v&&revOn(o))drawRevLamps(g,o)}}
{const fx0=drawFx;drawFx=function(g,W,H,c,k){fx0(g,W,H,c,k);drawRevTags(g,W,H,c,k)}}
{const ui0=doorFallUI;doorFallUI=function(v){return ui0(v)+revUI(v)}}
function revUI(v){if(!fourWheel(v))return'';for(const k in REVDEF)if(!v[k])v[k]=REVDEF[k];
 return'<h4>Đèn lùi</h4>'+select('Đèn lùi',v,'revLamp',{auto:'Tự sáng khi xe chạy lùi',on:'Luôn sáng',off:'Tắt'},soft)
  +select('Chữ "LÙI" sau đuôi xe',v,'revTag',{on:'Hiện khi đèn lùi sáng',off:'Ẩn'},soft)+select('Tiếng bíp lùi',v,'revBeep',{off:'Tắt',on:'Bật'},soft)+(v.revBeep=='on'?field('Độ to tiếng bíp (1 = chuẩn)',v,'revVol','number','min="0" max="2" step="0.1" placeholder="1"',soft):'')}
