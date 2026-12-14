// BẢN NHÁP 4 mẫu thước đo (A-D) để người dùng chọn, chưa đưa vào app. Nạp sau app, đặt MAU='A'..'D'.
window.MAU='A';
drawGaps=function(g,W,H,c,k){
 const z=c.z,INK='#1b120c',KEM='#fff6dc',SX=x=>W/2+(x-c.x)*z,SY=y=>H/2+(y-c.y)*z,FN=(s,w=900)=>`${w} ${s*k}px system-ui,"Segoe UI",Arial,sans-serif`;
 g.save();g.setTransform(1,0,0,1,0,0);g.lineJoin=g.lineCap='round';
 const ln3=(pts,w,col,dash)=>{for(const [a,cc] of [[w+9,INK],[w+4,KEM],[w,col]]){g.setLineDash([]);if(dash&&a!=w)continue;if(dash)g.setLineDash(dash);g.lineWidth=a*k;g.strokeStyle=cc;g.beginPath();for(const p of pts){g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1])}g.stroke()}g.setLineDash([])};
 const pill=(x,y,cap,num,col,ink,s=1)=>{g.font=FN(60*s);let w=g.measureText(num).width;g.font=FN(25*s,800);w=Math.max(w,g.measureText(cap).width)+34*k*s;const h=108*k*s;x+=w/2;
  for(const [d,cc] of [[8,INK],[4,KEM],[0,col]]){g.fillStyle=cc;rr(g,x-w/2-d*k,y-h/2-d*k,w+2*d*k,h+2*d*k,(16+d)*k)}g.fillStyle=ink;g.textAlign='center';g.textBaseline='middle';g.font=FN(25*s,800);g.fillText(cap,x,y-h/2+25*k*s);g.font=FN(60*s);g.fillText(num,x,y+h/2-39*k*s);return w};
 const big=(x,y,cap,num,col)=>{g.textAlign='left';g.textBaseline='middle';for(const [t,f,yy] of [[cap,FN(32,800),y-66*k],[num,FN(104),y+8*k]]){g.font=f;g.lineWidth=16*k;g.strokeStyle=INK;g.strokeText(t,x,yy);g.lineWidth=8*k;g.strokeStyle=KEM;g.strokeText(t,x,yy);g.fillStyle=col;g.fillText(t,x,yy)}};
 const E=gapNow().map(e=>({...e,G:(gapDef(e.f),gapOf(e.o,e.f))})).filter(e=>e.G),that=E.find(e=>!(+e.f.len>0)),can=E.find(e=>+e.f.len>0);
 const X=e=>SX(e.o.x),C={do:'#cf2a1c',xanh:'#23803a',vang:'#ffc72e'};
 if(that){const x=X(that),a=SY(that.G.y),b=SY(that.G.Y),m=(a+b)/2,col=C[that.f.mau]||C.do,num=Math.round(that.G.g)+' m',cw=TYPES.car.w/2*z,d=Math.max(1.75*z,50*k),L=a-b,t=Math.min(20*k,L*.3);
  const yc=can?SY(can.G.Y):0,M=window.MAU;
  if(M=='A'){const r=x+d;ln3([[x+cw*.2,a,r+14*k,a],[x+cw*.2,b,r+14*k,b]],4,col);ln3([[r,a,r,b],[r-t*.7,a-t,r,a,r+t*.7,a-t],[r-t*.7,b+t,r,b,r+t*.7,b+t]],7,col);pill(r+34*k,m,that.f.cap,num,col,'#fff');
   if(can){const q=x+262*k;ln3([[r+60*k,a,q+14*k,a]],4,C.vang,[14*k,14*k]);ln3([[q,a,q,yc],[q-24*k,a,q+24*k,a],[q-24*k,yc,q+24*k,yc]],7,C.vang);pill(q-92*k,a+(yc-a)*.72,'PHẢI CÁCH','70 m',C.vang,'#2b211a')}}
  if(M=='B'){const w=Math.max(1.5*z,34*k),stp=5*z,P=[];for(let i=0;i*5<that.G.g-.2;i++){const y=a-i*stp;P.push([x-w-9*k,y,x-w+9*k,y],[x+w-9*k,y,x+w+9*k,y])}
   ln3([[x-w,a,x-w,b],[x+w,a,x+w,b],...P,[x-w,b,x-w+16*k,b],[x+w,b,x+w-16*k,b],[x-w,a,x-w+16*k,a],[x+w,a,x+w-16*k,a]],7,col);pill(x+w+38*k,m,that.f.cap,num,col,'#fff');
   if(can){const P=[];for(let i=0;i<=14;i++){const y=a-i*stp;if(y<b-8*k)P.push([x-w-9*k,y,x-w+9*k,y],[x+w-9*k,y,x+w+9*k,y])}ln3([[x-w,b-34*k,x-w,yc,x+w,yc,x+w,b-34*k],...P],5,C.vang);pill(x+w+38*k,a+(yc-a)*.72,'PHẢI CÁCH','70 m',C.vang,'#2b211a')}}
  if(M=='C'){const w=cw*1.25;ln3([[x-w,a,x+w,a],[x-w,b,x+w,b]],6,col);const gx=W-150*k,gh=820*k,gy=H*.28+gh,gw=64*k,fr=clamp(that.G.g/70,0,1);
   for(const [e,cc] of [[12,INK],[6,KEM],[0,'#3a322c']]){g.fillStyle=cc;rr(g,gx-gw/2-e*k,gy-gh-e*k,gw+2*e*k,gh+2*e*k,(20+e)*k)}g.save();g.beginPath();g.roundRect(gx-gw/2,gy-gh,gw,gh,20*k);g.clip();g.fillStyle=col;g.fillRect(gx-gw/2,gy-gh*fr,gw,gh*fr);for(let i=1;i<7;i++){g.fillStyle='#ffffff66';g.fillRect(gx-gw/2,gy-gh*i/7-1.5*k,gw*.4,3*k)}g.restore();
   g.font=FN(25,800);pill(gx-84*k,gy-gh-84*k,'PHẢI CÁCH','70 m',C.vang,'#2b211a',.92);pill(gx-gw/2-196*k,Math.min(gy-60*k,gy-gh*fr),'CÒN CÁCH',num,col,'#fff')}
  if(M=='D'){const r=x+Math.max(1.3*z,34*k),A=(y,cc,q=r)=>{for(const [e,c2] of [[7,INK],[3.5,KEM],[0,cc]]){g.fillStyle=g.strokeStyle=c2;g.lineWidth=2*e*k;g.beginPath();g.moveTo(q,y);g.lineTo(q+46*k,y-24*k);g.lineTo(q+46*k,y+24*k);g.closePath();if(e)g.stroke();g.fill()}};
   ln3([[r+60*k,a,r+60*k,b]],4,col,[4*k,15*k]);A(a,col);A(b,col);big(r+92*k,m+16*k,that.f.cap,num,col);if(can){A(yc,C.vang);ln3([[r+60*k,b-20*k,r+60*k,yc]],4,C.vang,[4*k,15*k]);big(r+92*k,a+(yc-a)*.76,'PHẢI CÁCH','70 m',C.vang)}}
 }
 // xe trước phanh gấp
 for(const o of sim){if(!o.visible||!/_f$/.test(o.v.id)||!brakeHold(o.v)||o.crashed)continue;const x=SX(o.x),y=SY(o.y),l=TYPES.car.l/2*z,w=TYPES.car.w/2*z,p=(T*2.2)%1;
  for(const s of [-1,1]){const q=g.createRadialGradient(x+s*w*.72,y+l,0,x+s*w*.72,y+l,w*1.5);q.addColorStop(0,'#ff3a20');q.addColorStop(.3,'#ff2a14b0');q.addColorStop(1,'#ff200000');g.fillStyle=q;g.beginPath();g.arc(x+s*w*.72,y+l,w*1.5,0,7);g.fill()}
  g.globalAlpha=1;g.font=FN(36);const tx='PHANH GẤP!',tw=g.measureText(tx).width+80*k,h=62*k,bx=x+w+34*k,by=y-h/2;for(const [e,cc] of [[8,INK],[4,KEM],[0,'#cf2a1c']]){g.fillStyle=cc;rr(g,bx-e*k,by-e*k,tw+2*e*k,h+2*e*k,(16+e)*k)}
  g.fillStyle=KEM;g.beginPath();g.moveTo(bx+34*k,y-21*k);g.lineTo(bx+56*k,y+17*k);g.lineTo(bx+12*k,y+17*k);g.fill();g.fillStyle='#cf2a1c';g.font=FN(28);g.textAlign='center';g.textBaseline='middle';g.fillText('!',bx+34*k,y+4*k);g.fillStyle='#fff';g.font=FN(36);g.fillText(tx,bx+tw/2+26*k,y+2*k)}
 g.restore()};
