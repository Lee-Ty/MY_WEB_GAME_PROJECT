/* ---------- người đi bộ, xe đạp, đèn khẩn cấp ---------- */
const PEDSTYLE={adult:'Người lớn',nonla:'Đội nón lá',child:'Trẻ em',helmet:'Đội mũ bảo hiểm'};
function headTop(g,y,style,r=.17){if(style=='nonla'){g.fillStyle='#e6cf97';g.beginPath();g.arc(0,y,r*1.38,0,7);g.fill();g.strokeStyle='#a98f57';g.lineWidth=.025;g.stroke();for(let i=0;i<8;i++)line(g,0,y,Math.cos(i*.785)*r*1.33,y+Math.sin(i*.785)*r*1.33,.014,'#b59b62');g.fillStyle='#caa96a';g.beginPath();g.arc(0,y,r*.35,0,7);g.fill();return}
 g.fillStyle='#e8b48f';g.beginPath();g.arc(0,y-r*.12,r,0,7);g.fill();g.fillStyle=style=='helmet'?'#f2f3f5':'#2a2320';g.beginPath();g.arc(0,y+r*.1,r*.96,0,7);g.fill();g.strokeStyle='#0006';g.lineWidth=.025;g.stroke();
 if(style=='helmet'){g.fillStyle='#1d2838';g.beginPath();g.arc(0,y+r*.1,r*.75,Math.PI*1.15,Math.PI*1.85);g.fill()}}
MODEL.ped=(g,w,l,col,a,o)=>{const st=o&&o.v.style||'adult',k=st=='child'?.82:1.18,ph=((o&&o.s)||0)/1.3*Math.PI*2,sw=o&&o.sp>.08?Math.sin(ph):0;g.save();g.scale(k,k);
 for(const s of [-1,1]){const y=-s*sw*.3;line(g,s*.11,0,s*.11,y,.13,'#2f3a52');g.fillStyle='#1b1d22';g.beginPath();g.ellipse(s*.11,y-.06,.085,.14,0,0,7);g.fill()}
 for(const s of [-1,1]){const y=s*sw*.22+.02;line(g,s*.24,0,s*.31,y,.11,shade(col,-.2));g.fillStyle='#e8b48f';g.beginPath();g.arc(s*.31,y,.065,0,7);g.fill()}
 g.fillStyle=col;g.beginPath();g.ellipse(0,.12,.27,.31,0,0,7);g.fill();g.strokeStyle='#3f4843';g.lineWidth=.045;g.stroke();
 g.fillStyle=shade(col,.2);g.beginPath();g.moveTo(-.18,-.08);g.lineTo(0,-.22);g.lineTo(.18,-.08);g.lineTo(.08,.02);g.lineTo(-.08,.02);g.closePath();g.fill();
 line(g,-.2,.08,.2,.08,.035,'#e8e1d0');
 for(const s of [-1,1]){g.fillStyle='#3a3831';rr(g,s*.1,.38,.14,.18,.055)}
 if(st=='child'){g.fillStyle='#9b795f';rr(g,.2,.02,.1,.21,.045)}
 g.strokeStyle='#3f4843';g.lineWidth=.035;g.stroke();headTop(g,-.25,st,.16);g.restore()};
MODEL.bike=(g,w,l,col,a,o)=>{const R=AXLE.bike.r*l,F=-AXLE.bike.f*l,st=o&&o.v.style||'helmet',ph=((o&&o.s)||0)/3.2*Math.PI*2,moving=o&&o.sp>.08;
 const wheel=(y,ang)=>{g.save();g.translate(0,y);g.rotate(ang);tyre(g,0,0,.1,.66);line(g,0,-.28,0,.28,.02,'#8b929b');g.restore()};
 wheel(R,0);wheel(F,a);
 line(g,0,R,0,-.05,.07,col);line(g,0,-.05,0,F+.22,.07,col);line(g,-.09,.17,.09,.17,.05,'#444a55');
 for(const s of [-1,1]){const y=.17+(moving?s*Math.sin(ph)*.19:s*.07);line(g,s*.09,.2,s*.19,y-.05,.12,'#33405c');g.fillStyle='#1b1d22';g.beginPath();g.ellipse(s*.17,y-.1,.07,.11,0,0,7);g.fill()}
 g.fillStyle='#191b20';rr(g,-.08,.22,.16,.28,.07);
 g.save();g.translate(0,F);g.rotate(a);line(g,0,0,0,.2,.06,col);line(g,-.34,.18,.34,.18,.06,'#23262d');for(const s of [-1,1])line(g,s*.24,.18,s*.35,.18,.1,'#101114');g.restore();
 const hand=s=>{const x=s*.29,y=.18;return[x*Math.cos(a)-y*Math.sin(a),F+x*Math.sin(a)+y*Math.cos(a)]},shirt=st=='child'?'#a96d5b':'#65766e';
 for(const s of [-1,1]){const h=hand(s);line(g,s*.2,.1,h[0],h[1],.09,shirt)}
 g.fillStyle=shirt;g.beginPath();g.ellipse(0,.15,.27,.18,0,0,7);g.fill();g.strokeStyle='#0006';g.lineWidth=.03;g.stroke();headTop(g,.02,st,.16)};
// vị trí đèn xi nhan một bên trong toạ độ vẽ của xe
function blinkLocal(o,sx){const t=o.v.type,A=TYPES[t];if(t=='moto'||t=='bike')return[[sx*.24,-A.l/2+.14],[sx*.24,A.l/2-.14]];
 const front=[sx*A.w*.44,-A.l/2+.2];return[front,t=='container'?contLocal(o,sx*1.1,contDim(o.v).len-FRONT-.2):[sx*A.w*.44,A.l/2-.2]]}
const hazardOn=o=>!!(o.v.hazAlways||(o.v.fx||[]).some(f=>f.type=='hazard'&&T>=f.t&&T<f.t+ +f.dur)||runFx.some(f=>f.type=='hazard'&&f.vid==o.v.id&&T>=f.t&&T<f.t+ +f.dur));
const sigOf=o=>o.v.type=='ped'?'':hazardOn(o)?'H':o.sig;
const blinkRate=v=>clamp(+v.blinkRate||1.5,.5,4);
const blinkLit=(v,t)=>(t*blinkRate(v))%1<.5;
// đang phanh: giảm tốc hơn 1,2 m/s² so với bước trước (ga nhả hoặc giảm chậm thì không tính).
// Bộ điều khiển tốc độ phanh kiểu răng cưa (phanh rồi nhả từng bước), nên giữ đèn sáng thêm BRAKE_HOLD giây
// sau lần phanh cuối: đèn sáng liền suốt lúc giảm tốc, không nhấp nháy. brakeStep chạy mỗi bước trong step().
const BRAKE_HOLD=.6;
// v.stopLamp (mặc định bật): xe đứng yên thì đèn phanh sáng liên tục (trừ xe tự lái đang ở số P)
const stopLampOn=o=>o.v.stopLamp!==false&&o.v.type!='ped'&&o.sp<.05&&!(o.manual&&o.gear=='P');
function brakeStep(){for(const o of sim){if(o.psp!=null&&(o.psp-o.sp)/DT>1.2)o.brkT=T;o.brkLit=(o.brkT!=null&&T-o.brkT<BRAKE_HOLD)||stopLampOn(o)}}
const brakingOf=o=>!!o.brkLit;
function drawVehicle(g,o,t){const A=TYPES[o.v.type],l=A.l,w=A.w,col=o.v.color,a=clamp(o.wheel||0,-.75,.75),ty=o.v.type;
 g.save();if(o.fade!=null)g.globalAlpha*=o.fade;drawShadow(g,o);g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);
  // người đi bộ và xe đạp được vẽ to hơn kích thước thật một chút cho dễ nhìn (chỉ ảnh hưởng hình vẽ)
 lampBrake=brakingOf(o);
 if(ty=='ped'||ty=='bike'){const k=clamp(+VIEW().actorScale||1.3,.8,2.2);g.save();g.scale(k,k);MODEL[ty](g,w,l,col,a,o);g.restore()}else MODEL[ty](g,w,l,col,a,o);
 if(o.v.id&&isPrio(o.v))drawBeaconGlow(g,o,w,l);
 const sg=o.v.id?sigOf(o):o.sig;
 if(sg&&ty!='ped'&&blinkLit(o.v,t)){const k=clamp(+o.v.blinkGlow||1,.5,2.5),narrow=ty=='moto'||ty=='bike';for(const sx of [-1,1])if(sg=='H'||sg==(sx<0?'L':'R'))for(const [x,y] of blinkLocal(o,sx)){g.fillStyle='#ffaa0055';g.beginPath();g.arc(x,y,(narrow?.2:.42)*k,0,7);g.fill();g.fillStyle=narrow?'#ff9a00':'#ffb814';g.beginPath();g.arc(x,y,(narrow?.09:.17)*Math.sqrt(k),0,7);g.fill()}}
 g.restore();
 if(sg=='H'&&o.v.hzIcon&&o.v.id&&blinkLit(o.v,t)){g.save();g.translate(o.x+w/2+1.1,o.y-.4);poly(g,[[0,-.85],[.95,.75],[-.95,.75]],'#ffcf1f','#c62832',.2);txt(g,'!',0,.2,1,'#111');g.restore()}}
