/* ---------- mô hình xe (đầu xe hướng lên, đơn vị mét) ---------- */
const VIEW=()=>{const v=S.view||(S.view={});if(!v.speed)v.speed='main';if(!v.speedOn)v.speedOn='main';if(!v.wheel)v.wheel=1.5;return v};
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
const wheelBase=o=>TYPES[o.v.type].l*.65;
function shade(hex,k){const n=parseInt(String(hex).slice(1),16)||0;return'rgb('+[16,8,0].map(b=>{const c=n>>b&255;return Math.round(k>0?c+(255-c)*k:c*(1+k))}).join(',')+')'}
function qp(g,pts,fill){g.fillStyle=fill;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()}
// một bánh xe: lốp đen viền sáng, vạch giữa cho thấy hướng
function tyre(g,x,y,w,len,a=0,steer=false){g.save();g.translate(x,y);g.rotate(a);
 g.fillStyle=steer?'#f4f6f8':'#9aa0a8';rr(g,-w/2-.045,-len/2-.045,w+.09,len+.09,Math.min(.13,w/2));
 g.fillStyle='#101114';rr(g,-w/2,-len/2,w,len,Math.min(.1,w/2.2));
 g.fillStyle=steer?'#ffd84a':'#5c626b';g.fillRect(-.035,-len*.38,.07,len*.76);g.restore()}
function lamps(g,w,l){g.fillStyle='#fff3be';for(const s of [-1,1])rr(g,s*w*.28-w*.1,-l/2+.03,w*.2,.17,.07);g.fillStyle='#c81d1d';for(const s of [-1,1])rr(g,s*w*.29-w*.1,l/2-.19,w*.2,.15,.05)}
const MODEL={
 car(g,w,l,col,a){
  for(const s of [-1,1])tyre(g,s*w*.47,l*.29,.32,.74);
  // thân xe thu eo ở hốc bánh trước để lộ bánh dẫn hướng
  g.fillStyle=col;g.beginPath();g.moveTo(-w*.28,-l/2);g.lineTo(w*.28,-l/2);g.quadraticCurveTo(w*.48,-l*.49,w*.47,-l*.41);
  g.lineTo(w*.25,-l*.39);g.lineTo(w*.25,-l*.2);g.lineTo(w*.48,-l*.17);g.lineTo(w*.48,l*.43);g.quadraticCurveTo(w*.46,l/2,w*.3,l/2);
  g.lineTo(-w*.3,l/2);g.quadraticCurveTo(-w*.46,l/2,-w*.48,l*.43);g.lineTo(-w*.48,-l*.17);g.lineTo(-w*.25,-l*.2);g.lineTo(-w*.25,-l*.39);g.lineTo(-w*.47,-l*.41);g.quadraticCurveTo(-w*.48,-l*.49,-w*.28,-l/2);g.fill();
  for(const s of [-1,1]){g.fillStyle=shade(col,-.2);rr(g,s*w*.55-.17,-l*.15,.34,.17,.07);line(g,s*w*.13,-l*.44,s*w*.18,-l*.22,.05,shade(col,-.22))}
  qp(g,[[-w*.39,-l*.16],[w*.39,-l*.16],[w*.31,-l*.02],[-w*.31,-l*.02]],'#1b2531');
  qp(g,[[-w*.31,l*.24],[w*.31,l*.24],[w*.37,l*.34],[-w*.37,l*.34]],'#1b2531');
  for(const s of [-1,1])qp(g,[[s*w*.43,-l*.11],[s*w*.35,-l*.01],[s*w*.35,l*.23],[s*w*.43,l*.29]],'#273342');
  g.fillStyle=shade(col,.18);rr(g,-w*.31,-l*.02,w*.62,l*.26,.22);
  line(g,-w*.1,-l*.125,-w*.28,-l*.055,.07,'#ffffff55');
  lamps(g,w,l);
  for(const s of [-1,1])tyre(g,s*w*.48,-l*.295,.34,.78,a,true)},
 moto(g,w,l,col,a){
  tyre(g,0,l*.33,.24,.62);
  g.fillStyle=col;g.beginPath();g.moveTo(-.2,-.34);g.quadraticCurveTo(0,-.5,.2,-.34);g.lineTo(.17,.12);g.lineTo(.26,.42);g.quadraticCurveTo(.2,.74,0,.78);g.quadraticCurveTo(-.2,.74,-.26,.42);g.lineTo(-.17,.12);g.closePath();g.fill();
  g.fillStyle='#17191e';rr(g,-.14,.12,.28,.56,.12);g.fillStyle='#c81d1d';rr(g,-.09,.74,.18,.1,.04);
  // cụm đầu xe: bánh trước, chắn bùn, ghi đông cùng xoay
  const piv=-.42;g.save();g.translate(0,piv);g.rotate(a);
  tyre(g,0,-.42,.24,.72,0,true);g.fillStyle=col;rr(g,-.075,-.5,.15,.22,.07);
  g.fillStyle=col;rr(g,-.18,-.15,.36,.26,.11);g.fillStyle='#fff3be';rr(g,-.11,-.19,.22,.09,.04);
  line(g,-.5,.07,.5,.07,.09,'#cfd3da');for(const s of [-1,1]){line(g,s*.36,.07,s*.52,.07,.14,'#15171b');line(g,s*.33,.03,s*.47,-.16,.04,'#15171b');g.fillStyle='#15171b';g.beginPath();g.ellipse(s*.5,-.19,.1,.065,0,0,7);g.fill()}
  g.restore();
  // người lái, hai tay đi theo ghi đông
  const hand=s=>{const x=s*.4,y=.07;return[x*Math.cos(a)-y*Math.sin(a),piv+x*Math.sin(a)+y*Math.cos(a)]};
  g.lineCap='round';for(const s of [-1,1]){const h=hand(s);line(g,s*.25,.1,h[0],h[1],.13,'#37445e')}g.lineCap='butt';
  g.fillStyle='#46546f';g.beginPath();g.ellipse(0,.18,.36,.22,0,0,7);g.fill();
  g.fillStyle='#f4f5f7';g.beginPath();g.arc(0,.08,.24,0,7);g.fill();g.fillStyle='#1b2531';g.beginPath();g.arc(0,.06,.19,Math.PI*1.12,Math.PI*1.88);g.fill()},
 truck(g,w,l,col,a){
  for(const y of [.24,.37])for(const s of [-1,1])tyre(g,s*w*.47,l*y,.4,.82);
  g.fillStyle='#2b2f36';rr(g,-w*.28,-l*.3,w*.56,l*.62,.1);
  g.fillStyle=col;g.beginPath();g.moveTo(-w*.4,-l/2);g.lineTo(w*.4,-l/2);g.lineTo(w*.46,-l*.45);g.lineTo(w*.24,-l*.44);g.lineTo(w*.24,-l*.3);g.lineTo(w*.47,-l*.29);g.lineTo(w*.47,-l*.22);g.lineTo(-w*.47,-l*.22);g.lineTo(-w*.47,-l*.29);g.lineTo(-w*.24,-l*.3);g.lineTo(-w*.24,-l*.44);g.lineTo(-w*.46,-l*.45);g.closePath();g.fill();
  qp(g,[[-w*.38,-l*.47],[w*.38,-l*.47],[w*.34,-l*.4],[-w*.34,-l*.4]],'#1b2531');
  g.fillStyle=shade(col,.2);rr(g,-w*.34,-l*.38,w*.68,l*.13,.15);
  for(const s of [-1,1]){line(g,s*w*.4,-l*.42,s*w*.62,-l*.42,.07,'#222');g.fillStyle='#222';rr(g,s*w*.62-.09,-l*.45,.18,.42,.06)}
  g.fillStyle='#d9dde3';rr(g,-w/2,-l*.19,w,l*.69-.04,.1);g.strokeStyle='#7e8794';g.lineWidth=.08;g.strokeRect(-w/2+.12,-l*.19+.12,w-.24,l*.69-.28);
  for(let i=1;i<6;i++)line(g,-w/2+.18,-l*.19+i*l*.113,w/2-.18,-l*.19+i*l*.113,.05,'#aab1bc');
  lamps(g,w,l);
  for(const s of [-1,1])tyre(g,s*w*.48,-l*.37,.42,.9,a,true)},
 bus(g,w,l,col,a){
  for(const s of [-1,1])tyre(g,s*w*.47,l*.28,.4,.92);
  g.fillStyle=col;g.beginPath();g.moveTo(-w*.38,-l/2);g.lineTo(w*.38,-l/2);g.quadraticCurveTo(w/2,-l/2,w/2,-l*.455);g.lineTo(w*.26,-l*.445);g.lineTo(w*.26,-l*.325);g.lineTo(w/2,-l*.315);g.lineTo(w/2,l*.47);g.quadraticCurveTo(w/2,l/2,w*.4,l/2);g.lineTo(-w*.4,l/2);g.quadraticCurveTo(-w/2,l/2,-w/2,l*.47);g.lineTo(-w/2,-l*.315);g.lineTo(-w*.26,-l*.325);g.lineTo(-w*.26,-l*.445);g.lineTo(-w/2,-l*.455);g.quadraticCurveTo(-w/2,-l/2,-w*.38,-l/2);g.fill();
  qp(g,[[-w*.4,-l*.485],[w*.4,-l*.485],[w*.36,-l*.445],[-w*.36,-l*.445]],'#1b2531');
  for(const s of [-1,1]){for(let i=0;i<7;i++){g.fillStyle='#1b2531';g.fillRect(s*w*.43-.09,-l*.28+i*l*.103,.18,l*.082)}line(g,s*w*.4,-l*.47,s*w*.65,-l*.49,.07,'#222');g.fillStyle='#222';rr(g,s*w*.65-.09,-l*.52,.18,.4,.06)}
  g.fillStyle=shade(col,.28);rr(g,-w*.34,-l*.28,w*.68,l*.72,.25);
  g.fillStyle=shade(col,-.15);for(const y of [-.18,.14])rr(g,-w*.23,l*y,w*.46,l*.16,.15);
  g.fillStyle='#1b2531';g.fillRect(-w*.36,l*.455,w*.72,.22);
  lamps(g,w,l);
  for(const s of [-1,1])tyre(g,s*w*.48,-l*.385,.42,.94,a,true)}
};
function drawVehicle(g,o,t){const A=TYPES[o.v.type],l=A.l,w=A.w,col=o.v.color,a=clamp((o.wheel||0)*+VIEW().wheel,-.7,.7);
 g.save();g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);
 g.fillStyle='#0004';o.v.type=='moto'?(g.beginPath(),g.ellipse(.18,.2,.34,l*.5,0,0,7),g.fill()):rr(g,-w/2+.2,-l/2+.28,w,l,.45);
 MODEL[o.v.type](g,w,l,col,a);
 if(o.sig&&(t*2.6)%1<.55)for(const sx of [-1,1])if(o.sig=='H'||o.sig==(sx<0?'L':'R'))for(const y of [-l/2+.2,l/2-.2]){const x=sx*(o.v.type=='moto'?.34:w/2);g.fillStyle='#ffaa0066';g.beginPath();g.arc(x,y,.46,0,7);g.fill();g.fillStyle='#ffb814';g.beginPath();g.arc(x,y,.19,0,7);g.fill()}
 g.restore()}
/* góc lái của xe chạy theo lịch, suy từ độ cong đường phía trước */
function pathSteer(o){const L=wheelBase(o),s1=Math.min(o.s,Math.max(0,o.path.len-.3)),s2=Math.min(o.path.len,s1+L);
 return s2-s1<.2?0:clamp(Math.atan(L*wrapA(at(o.path,s2).h-at(o.path,s1+.02).h)/(s2-s1)),-.6,.6)}
/* bản ghi cũ không lưu góc lái: suy từ thay đổi hướng */
function recSteer(o,r,i){const a=r[Math.max(0,i-2)],b=r[Math.min(r.length-1,i+6)],d=Math.hypot(b[0]-a[0],b[1]-a[1]);return d<.25?null:clamp(Math.atan(wheelBase(o)*wrapA(b[2]-a[2])/d),-.6,.6)}
const turnWheel=(o,target)=>{o.wheel+=clamp(target-o.wheel,-1.8*DT,1.8*DT)};
/* popup tốc độ */
function wantsSpeed(o){const m=VIEW().speed;return o.visible&&(m=='all'||(m=='main'&&o.v.id==S.mainId)||(m=='each'&&!!o.v.showSpeed))}
function speedTags(g,W,H,c,k){for(const o of sim){if(!wantsSpeed(o))continue;const x=W/2+(o.x-c.x)*c.z,y=H/2+(o.y-c.y)*c.z-(TYPES[o.v.type].l/2+1.6)*c.z-12*k;if(x<-100||x>W+100||y<-50||y>H+50)continue;
 g.fillStyle='#0f1116e6';rr(g,x-98*k,y-31*k,196*k,62*k,28*k);g.fillStyle=o.v.id==S.mainId?'#fff':'#cfe4ff';g.font=`bold ${32*k}px system-ui,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(Math.round(o.sp*3.6)+' KM/H',x,y)}}
