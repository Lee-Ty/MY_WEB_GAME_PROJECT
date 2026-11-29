/* ---------- mô hình xe (đầu xe hướng lên, đơn vị mét): bánh vẽ trước, thân xe che lên ---------- */
function tyre(g,x,y,w,len,a=0){g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#141518';rr(g,-w/2,-len/2,w,len,Math.min(.09,w/2.4));g.restore()}
function paint(g,w,col){const q=g.createLinearGradient(-w/2,0,w/2,0);q.addColorStop(0,shade(col,-.22));q.addColorStop(.28,shade(col,.02));q.addColorStop(.52,shade(col,.12));q.addColorStop(.78,shade(col,0));q.addColorStop(1,shade(col,-.26));return q}
function body(g,pts,fill){g.fillStyle=fill;g.beginPath();pts(g);g.closePath();g.fill();g.strokeStyle='#00000055';g.lineWidth=.045;g.stroke()}
const shell=(w,l,fr,rr_)=>g=>{g.moveTo(-w/2+fr,-l/2);g.lineTo(w/2-fr,-l/2);g.quadraticCurveTo(w/2,-l/2,w/2,-l/2+fr);g.lineTo(w/2,l/2-rr_);g.quadraticCurveTo(w/2,l/2,w/2-rr_,l/2);g.lineTo(-w/2+rr_,l/2);g.quadraticCurveTo(-w/2,l/2,-w/2,l/2-rr_);g.lineTo(-w/2,-l/2+fr);g.quadraticCurveTo(-w/2,-l/2,-w/2+fr,-l/2)};
function lamps(g,w,l){g.fillStyle='#fff3c4';for(const s of [-1,1])rr(g,s*w*.29-w*.11,-l/2+.07,w*.22,.15,.07);g.fillStyle='#b91c26';for(const s of [-1,1])rr(g,s*w*.3-w*.11,l/2-.18,w*.22,.12,.05)}
function wheels(g,t,w,l,a,tw,tl,rears){const X=w*.5-tw*.18;for(const s of [-1,1]){for(const y of rears)tyre(g,s*X,y*l,tw,tl);tyre(g,s*X,-AXLE[t].f*l,tw,tl,a)}}
const MODEL={
 car(g,w,l,col,a){const bw=w*.9;
  wheels(g,'car',bw,l,a,.3,.74,[AXLE.car.r]);
  for(const s of [-1,1]){g.fillStyle=shade(col,-.3);rr(g,s*(bw/2+.08)-.11,-l*.15,.22,.18,.06)}
  body(g,shell(bw,l,.42,.34),paint(g,bw,col));
  for(const s of [-1,1])line(g,s*bw*.3,-l*.43,s*bw*.34,-l*.22,.035,'#00000030');
  qp(g,[[-bw*.4,-l*.12],[-bw*.2,-l*.185],[bw*.2,-l*.185],[bw*.4,-l*.12],[bw*.36,-l*.045],[-bw*.36,-l*.045]],'#1d2838');
  qp(g,[[-bw*.36,l*.34],[bw*.36,l*.34],[bw*.32,l*.405],[-bw*.32,l*.405]],'#1d2838');
  for(const s of [-1,1])qp(g,[[s*bw*.45,-l*.09],[s*bw*.39,-l*.03],[s*bw*.39,l*.32],[s*bw*.45,l*.36]],'#1d2838');
  g.fillStyle=shade(col,.2);rr(g,-bw*.36,-l*.04,bw*.72,l*.37,.17);
  for(const s of [-1,1])line(g,s*bw*.27,-l*.01,s*bw*.27,l*.3,.045,'#00000038');
  lamps(g,bw,l)},
 moto(g,w,l,col,a){const R=AXLE.moto.r*l,F=-AXLE.moto.f*l;
  tyre(g,0,R,.2,.6);
  g.save();g.translate(0,F);g.rotate(a);tyre(g,0,0,.19,.66);g.restore();
  body(g,g=>{g.moveTo(-.19,-.36);g.quadraticCurveTo(0,-.5,.19,-.36);g.lineTo(.16,.1);g.lineTo(.25,.42);g.quadraticCurveTo(.2,.74,0,.78);g.quadraticCurveTo(-.2,.74,-.25,.42);g.lineTo(-.16,.1)},paint(g,.5,col));
  g.fillStyle='#191b20';rr(g,-.13,.12,.26,.54,.12);g.fillStyle='#b91c26';rr(g,-.08,.72,.16,.09,.04);
  // đầu xe che phần lớn bánh trước, cùng xoay quanh cổ lái
  g.save();g.translate(0,F);g.rotate(a);
  body(g,g=>{g.moveTo(-.09,-.17);g.quadraticCurveTo(0,-.27,.09,-.17);g.lineTo(.1,.12);g.lineTo(-.1,.12)},paint(g,.22,col));
  line(g,-.47,.2,.47,.2,.075,'#23262d');for(const s of [-1,1]){line(g,s*.34,.2,s*.49,.2,.12,'#101114');g.fillStyle='#101114';g.beginPath();g.ellipse(s*.47,-.01,.085,.055,0,0,7);g.fill();line(g,s*.37,.17,s*.45,.02,.03,'#101114')}
  body(g,shell(.3,.28,.1,.08),paint(g,.3,col));g.fillStyle='#fff3c4';rr(g,-.085,-.15,.17,.08,.04);
  g.restore();
  const hand=s=>{const x=s*.38,y=.2;return[x*Math.cos(a)-y*Math.sin(a),F+x*Math.sin(a)+y*Math.cos(a)]};
  g.lineCap='round';for(const s of [-1,1]){const h=hand(s);line(g,s*.26,.13,h[0],h[1],.12,'#37445e')}g.lineCap='butt';
  g.fillStyle='#48566f';g.beginPath();g.ellipse(0,.2,.35,.21,0,0,7);g.fill();
  g.fillStyle='#f2f3f5';g.beginPath();g.arc(0,.1,.23,0,7);g.fill();g.strokeStyle='#00000055';g.lineWidth=.04;g.stroke();g.fillStyle='#1d2838';g.beginPath();g.arc(0,.08,.18,Math.PI*1.12,Math.PI*1.88);g.fill()},
 truck(g,w,l,col,a){const bw=w*.9;
  wheels(g,'truck',bw,l,a,.38,.84,[AXLE.truck.r-.065,AXLE.truck.r+.065]);
  g.fillStyle='#2b2f36';rr(g,-bw*.3,-l*.3,bw*.6,l*.7,.1);
  for(const s of [-1,1]){line(g,s*bw*.45,-l*.42,s*(bw/2+.26),-l*.43,.06,'#222');g.fillStyle='#222';rr(g,s*(bw/2+.26)-.08,-l*.465,.16,.4,.06)}
  body(g,g=>shell(bw,l*.28,.35,.12)(shiftY(g,-l*.36)),paint(g,bw,col));
  qp(g,[[-bw*.42,-l*.455],[w*0-bw*.3,-l*.472],[bw*.3,-l*.472],[bw*.42,-l*.455],[bw*.39,-l*.4],[-bw*.39,-l*.4]],'#1d2838');
  g.fillStyle=shade(col,.2);rr(g,-bw*.37,-l*.385,bw*.74,l*.14,.15);
  const q=g.createLinearGradient(-bw/2,0,bw/2,0);q.addColorStop(0,'#bcc2cb');q.addColorStop(.5,'#eef0f3');q.addColorStop(1,'#b4bac4');
  body(g,g=>shell(bw*1.03,l*.7,.12,.12)(shiftY(g,l*.14)),q);
  for(let i=1;i<6;i++)line(g,-bw*.43,-l*.21+i*l*.117,bw*.43,-l*.21+i*l*.117,.045,'#00000025');
  lamps(g,bw,l)},
 bus(g,w,l,col,a){const bw=w*.9;
  wheels(g,'bus',bw,l,a,.38,.96,[AXLE.bus.r]);
  for(const s of [-1,1]){line(g,s*bw*.4,-l*.47,s*(bw/2+.28),-l*.49,.06,'#222');g.fillStyle='#222';rr(g,s*(bw/2+.28)-.08,-l*.515,.16,.38,.06)}
  body(g,shell(bw,l,.4,.25),paint(g,bw,col));
  qp(g,[[-bw*.43,-l*.462],[-bw*.3,-l*.485],[bw*.3,-l*.485],[bw*.43,-l*.462],[bw*.4,-l*.44],[-bw*.4,-l*.44]],'#1d2838');
  for(const s of [-1,1])for(let i=0;i<7;i++){g.fillStyle='#1d2838';g.fillRect(s*bw*.43-.08,-l*.3+i*l*.105,.16,l*.086)}
  g.fillStyle=shade(col,.26);rr(g,-bw*.34,-l*.31,bw*.68,l*.74,.24);
  g.fillStyle=shade(col,-.12);for(const y of [-.2,.13])rr(g,-bw*.22,l*y,bw*.44,l*.16,.14);
  g.fillStyle='#1d2838';g.fillRect(-bw*.36,l*.452,bw*.72,.2);
  lamps(g,bw,l)}
};
// vẽ một khối thân ở vị trí lệch theo trục dọc
function shiftY(g,dy){return{moveTo:(x,y)=>g.moveTo(x,y+dy),lineTo:(x,y)=>g.lineTo(x,y+dy),quadraticCurveTo:(a,b,c,d)=>g.quadraticCurveTo(a,b+dy,c,d+dy)}}
function drawVehicle(g,o,t){const A=TYPES[o.v.type],l=A.l,w=A.w,col=o.v.color,a=clamp(o.wheel||0,-.75,.75);
 g.save();g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);
 g.fillStyle='#00000042';o.v.type=='moto'?(g.beginPath(),g.ellipse(.16,.18,.3,l*.5,0,0,7),g.fill()):rr(g,-w*.45+.17,-l/2+.22,w*.9,l,.4);
 MODEL[o.v.type](g,w,l,col,a);
 if(o.sig&&(t*2.6)%1<.55)for(const sx of [-1,1])if(o.sig=='H'||o.sig==(sx<0?'L':'R'))for(const y of [-l/2+.2,l/2-.2]){const x=sx*(o.v.type=='moto'?.3:w*.44);g.fillStyle='#ffaa0055';g.beginPath();g.arc(x,y,.42,0,7);g.fill();g.fillStyle='#ffb814';g.beginPath();g.arc(x,y,.17,0,7);g.fill()}
 g.restore()}
/* bản ghi cũ không lưu góc lái: suy từ thay đổi hướng */
function recSteer(o,r,i){const a=r[Math.max(0,i-2)],b=r[Math.min(r.length-1,i+6)],d=Math.hypot(b[0]-a[0],b[1]-a[1]);return d<.25?null:clamp(Math.atan(wheelBase(o)*wrapA(b[2]-a[2])/d),-.6,.6)}
const turnWheel=(o,target,rate=1.8)=>{o.wheel+=clamp(target-o.wheel,-rate*DT,rate*DT)};
