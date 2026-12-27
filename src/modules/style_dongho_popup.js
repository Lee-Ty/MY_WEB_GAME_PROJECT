/* Kiểu "Tranh Đông Hồ": thẻ mẹo, popup, khung phóng to. Nạp sau style_dongho.js, gắn hàm vào DH.ve.
 Giữ đúng mọi số đo của bố cục gốc (popups.js) nên thẻ cao bằng thẻ gốc, vị trí và vùng bấm không đổi; chỉ thay cách tô.
 Nền thẻ (giấy, viền khắc, sóng ở góc) vẽ theo đơn vị 1/100 thẻ rồi lưu sẵn bằng DH.sp; chữ vẽ thẳng nên luôn nét. */
// POP_KIEU(BO): BO.pop thay bảng màu (KENH, THE, NEN, CHU…) và cách tô nền, viền, đầu thẻ, nhãn, khung phóng to; không có thì theo Đông Hồ.
const POP_KIEU=BO=>{
const {box,ell,fill,edge,dash,moved,ln,put,shape}=STK,{I,hat,song,sp,ve}=BO,PK=BO.pop||{};
const NEN=PK.NEN||'#faf2dc',CHU=PK.CHU||'#2a1f17',CHU2=PK.CHU2||'#4a3b2e',SANG='#fff6e0',DUT=PK.netKe||[26,7,12,7];
// thẻ giấy: c màu chính, soft nền ô luật
const THE=PK.THE||{tip:{c:'#4b6a2a',soft:'#e6e9c4'},law:{c:'#2f5570',soft:'#dbe4e2'},warn:{c:'#b83a26',soft:'#f6dcc8'}};
// thẻ Kênh: bg nền, bd viền, kb/kt nhãn, ti tiêu đề, bo nội dung, rf dòng luật, ac vạch nhấn, ft dòng chân, dv đường kẻ, bar nền thanh đếm
const KENH=PK.KENH||{dark:{bg:'#1d1612',bd:'#e3a92f',kb:'#e3a92f',kt:'#21170f',ti:SANG,bo:'#f5ecd8',rf:'#d6c8ad',ac:'#e3a92f',ft:'#b9d06a',dv:'#f2e6c640',bar:'#f2e6c633'},
 chSai:{bg:'#24120e',bd:'#e2583f',kb:'#c8452e',kt:'#ffffff',ti:SANG,bo:'#f8e9dd',rf:'#dcc3b4',ac:'#ee7058',ft:'#f0c25a',dv:'#f2e6c640',bar:'#f2e6c633'},
 chDung:{bg:'#161d0f',bd:'#9cbc4f',kb:'#9cbc4f',kt:'#17200a',ti:SANG,bo:'#eff0d9',rf:'#c9cfae',ac:'#9cbc4f',ft:'#f0c25a',dv:'#f2e6c640',bar:'#f2e6c633'},
 chHoi:{bg:'#142a3a',bd:'#82b6d2',kb:'#82b6d2',kt:'#0d2130',ti:SANG,bo:'#eaf0ea',rf:'#bccdd2',ac:'#f0c25a',ft:'#b9d06a',dv:'#f2e6c647',bar:'#f2e6c63b'},
 chSang:{bg:'#fffaeb',bd:'#dfa32c',kb:'#dfa32c',kt:'#21170f',ti:CHU,bo:'#33271d',rf:'#5d4c3c',ac:'#dfa32c',ft:'#4b6a2a',dv:'#2b211a40',bar:'#2b211a26'}};
const kenh=p=>KENH[p&&p.theme]||null,the=p=>THE[p.theme]||THE.tip,mauBar=p=>(kenh(p)||{bd:the(p).c}).bd;
const R=.2; // bo góc thẻ (1/100 thẻ)
// nét khắc màu c: dày mỏng không đều, lệch nhẹ
const khac=(g,p,c,w)=>{edge(g,p,c,w*.7);dash(g,moved(p,w*.16,w*.18),c,w,[w*14,w*7,w*6,w*10],w*3)};
const giay=(g,p,c,a)=>{g.save();g.globalAlpha*=a;hat(g,p,c,1.3,1.5);g.restore()};
// vẽ theo đơn vị 1/100 thẻ và lưu sẵn
const nen=(g,key,w,h,f)=>put(g,0,0,0,g=>sp(g,key,[-.3,-.3,w+.4,h+.45],f),100);

/* ---- phần đầu thẻ giấy: mảng màu lệch nét, sóng ở góc phải ---- */
const dauThe=PK.dauThe||dauTheG,huyHieu=PK.huyHieu||huyHieuG;
function dauTheG(g,th,hh){const q=new Path2D();q.moveTo(0,hh);q.lineTo(0,R);q.arcTo(0,0,R,0,R);q.arcTo(10,0,10,R,R);q.lineTo(10,hh);q.closePath();q.b=[0,0,10,hh];
 g.save();g.clip(q);fill(g,box(.045,.05,10,hh,0),th.c);giay(g,q,th.c,.35);const s=ell(9.75,-.05,2.1,Math.min(1.75,hh*1.02));g.globalAlpha=.2;song(g,s,.62,'#fff3cf',.075);g.restore();
 ln(g,.05,hh,9.95,hh,.045,I);dash(g,(()=>{const l=new Path2D();l.moveTo(.1,hh+.012);l.lineTo(9.9,hh+.012);return l})(),I,.075,[1.5,.5,.7,.9])}
function huyHieuG(g,p,th,x,y,s){const r=.4*s;fill(g,ell(x+.03,y+.04,r),I);fill(g,ell(x,y,r),NEN);edge(g,ell(x,y,r),I,.045*s);
 if(p.theme=='law'||p.theme=='warn')return;put(g,x,y-.03*s,0,g=>{for(const a of [-2.62,-2.1,-1.57,-1.04,-.52])ln(g,Math.cos(a)*.245,-.045+Math.sin(a)*.245,Math.cos(a)*.315,-.045+Math.sin(a)*.315,.035,th.c);
  const b=shape([[0,-.2],[.13,-.15],[.165,-.02],[.085,.1],[.07,.155],[-.07,.155],[-.085,.1],[-.165,-.02],[-.13,-.15]]);fill(g,b,'#f0b92e');edge(g,b,I,.035);ln(g,-.055,.205,.055,.205,.045,I);ln(g,-.03,.26,.03,.26,.04,I)},s)}

/* ---- bố cục thẻ giấy (mẹo, luật, cảnh báo): số đo như popLayout gốc ---- */
ve.popLayout=function(g,p,s,draw){if(kenh(p))return popLayoutDark(g,p,s,draw);const th=the(p),T0=PTHEME[p.theme]||PTHEME.tip,PAD=44,W=1000;let y=0;
 const text=(t,x,yy,color)=>{if(draw){g.fillStyle=color;g.fillText(t,x,yy)}};g.textAlign='left';g.textBaseline='middle';
 const TX=PAD+104,top=26*s,kick=24*s,LH=58*s;
 F(g,46*s,'bold');const tl=wrapLines(g,p.title||'',W-TX-120),hh=Math.max(136*s,top+kick+12*s+tl.length*LH+28*s);
 if(draw){nen(g,['dau',p.theme,hh.toFixed(1),s.toFixed(3)].join('_'),10,hh/100,g=>{dauThe(g,th,hh/100);huyHieu(g,p,th,(PAD+36)/100,hh/200,s)});
  if(p.theme=='law'||p.theme=='warn'){g.textAlign='center';F(g,44*s,'800');g.fillStyle=th.c;g.fillText(T0.icon,PAD+36,hh/2+2*s)}g.textAlign='left'}
 F(g,kick,'bold');text(T0.label,TX,top+kick/2,'#fff0c4');
 F(g,46*s,'bold');tl.forEach((t,i)=>text(t,TX,top+kick+12*s+LH/2+i*LH,'#ffffff'));y=hh;
 const label=t=>{y+=30*s;if(draw){g.fillStyle=th.c;g.beginPath();g.moveTo(PAD,y+2*s);g.lineTo(PAD+9*s,y);g.lineTo(PAD+8*s,y+30*s);g.lineTo(PAD+1*s,y+28*s);g.closePath();g.fill()}F(g,26*s,'bold');text(t,PAD+22*s,y+15*s,th.c);y+=46*s};
 let first=true;const sep=()=>{if(!first){y+=20*s;if(draw)line(g,PAD,y,W-PAD,y,2.5,PK.mauKe||'#2b211a4d',DUT)}first=false};
 const signs=popSigns(p);
 if(signs.length){sep();label(signs.length>1?'BIỂN BÁO LIÊN QUAN':'BIỂN BÁO');
  const img=(q,cx,cy,sz)=>{if(!draw)return;g.save();g.translate(cx,cy);g.scale(sz/100,sz/100);paintSign(g,q.d,q.s.variant,q.s.value||'');g.restore();g.textAlign='left';g.textBaseline='middle'};
  if(signs.length==1){const q=signs[0],sz=180*s;img(q,PAD+sz/2+6,y+sz/2,sz);F(g,38*s,'bold');const code=signCode(q.d,q.s.variant);F(g,34*s);const nm=wrapLines(g,vname(q.d,q.s.variant),W-2*PAD-sz-50),cy=y+sz/2-(nm.length*42*s+48*s)/2;F(g,38*s,'bold');text(code,PAD+sz+36,cy+22*s,CHU);F(g,34*s);nm.forEach((t,i)=>text(t,PAD+sz+36,cy+74*s+i*42*s,CHU2));y+=sz+8*s}
  else{const per=Math.min(4,signs.length),cw=(W-2*PAD)/per,sz=Math.min(150*s,cw-30);for(let i=0;i<signs.length&&i<8;i++){const cx=PAD+cw*(i%per)+cw/2,cy=y+Math.floor(i/per)*(sz+58*s);img(signs[i],cx,cy+sz/2,sz);if(draw){g.textAlign='center';F(g,28*s,'bold');g.fillStyle=CHU;g.fillText(signCode(signs[i].d,signs[i].s.variant),cx,cy+sz+24*s,cw-10);g.textAlign='left'}}y+=Math.ceil(Math.min(8,signs.length)/per)*(sz+58*s)}}
 const law=popLawText(p);
 if(law){sep();label(signs.length||p.theme=='law'?'NỘI DUNG LUẬT':'QUY ĐỊNH');F(g,34*s);const ls=wrapLines(g,law,W-2*PAD-56),h=ls.length*46*s+36*s;
  if(draw){const q=box(PAD,y,W-2*PAD,h,10);fill(g,q,th.soft);edge(g,q,PK.mauKhung||'#2b211a73',2.5);g.fillStyle=th.c;g.fillRect(PAD+1,y+12*s,8*s,h-24*s)}
  F(g,34*s);ls.forEach((t,i)=>text(t,PAD+30,y+18*s+23*s+i*46*s,CHU));y+=h+4*s}
 if(String(p.body||'').trim()){const hasLabel=signs.length||law;if(hasLabel){sep();label(T0.label)}else{y+=34*s;first=false}F(g,36*s,'500');const ls=wrapLines(g,p.body,W-2*PAD);ls.forEach((t,i)=>text(t,PAD,y+24*s+i*50*s,CHU));y+=ls.length*50*s+4*s}
 return y+44*s};

/* ---- bố cục thẻ Kênh: số đo như popLayoutDark gốc ---- */
ve.popLayoutDark=function(g,p,s,draw){const PAD=50,W=1000,C=kenh(p)||KENH.dark;let y=42*s;
 const text=(t,x,yy,color)=>{if(draw){g.fillStyle=color;g.fillText(t,x,yy)}};g.textAlign='left';g.textBaseline='middle';
 const kick=String(p.kicker||'').trim();
 if(kick){F(g,30*s,'800');const kw=Math.min(W-2*PAD,g.measureText(kick).width+40*s),kh=52*s;if(draw&&PK.nhan){PK.nhan(g,PAD,y,kw,kh,s,C);g.fillStyle=C.kt;g.fillText(kick,PAD+20*s,y+kh/2+1*s,kw-40*s)}else if(draw){ // nhãn như con dấu: mảng màu lệch khỏi nét viền
   fill(g,box(PAD,y,kw,kh,7*s),C.kb);const q=box(PAD+5*s,y+5*s,kw-10*s,kh-10*s,4*s);g.globalAlpha*=.55;edge(g,q,C.kt,2*s);g.globalAlpha/=.55;g.fillStyle=C.kt;g.fillText(kick,PAD+20*s,y+kh/2+1*s,kw-40*s)}y+=kh+24*s}
 F(g,54*s,'800');const tl=wrapLines(g,p.title||'',W-2*PAD),LH=66*s;tl.forEach((t,i)=>text(t,PAD,y+LH/2+i*LH,C.ti));y+=tl.length*LH;
 const signs=popSigns(p);
 if(signs.length){y+=24*s;const per=Math.min(4,signs.length),cw=(W-2*PAD)/per,sz=Math.min(150*s,cw-40);
  for(let i=0;i<signs.length&&i<8;i++){const cx=PAD+cw*(i%per)+cw/2,cy=y+Math.floor(i/per)*(sz+70*s),q=signs[i];
   if(draw){const b=box(cx-sz/2-10*s,cy-10*s,sz+20*s,sz+20*s,8*s);fill(g,b,'#fffdf5');edge(g,b,p.theme=='chSang'?I:C.bd,3*s);g.save();g.translate(cx,cy+sz/2);g.scale(sz/100,sz/100);paintSign(g,q.d,q.s.variant,q.s.value||'');g.restore();
    g.textAlign='center';g.textBaseline='middle';F(g,28*s,'bold');g.fillStyle=C.rf;g.fillText(signCode(q.d,q.s.variant),cx,cy+sz+36*s,cw-10);g.textAlign='left'}}
  y+=Math.ceil(Math.min(8,signs.length)/per)*(sz+70*s)-14*s}
 if(String(p.body||'').trim()){y+=24*s;F(g,38*s,'500');const ls=wrapLines(g,p.body,W-2*PAD);ls.forEach((t,i)=>text(t,PAD,y+27*s+i*54*s,C.bo));y+=ls.length*54*s}
 const law=popLawText(p);
 if(law){y+=20*s;F(g,27*s,'italic 500');const ls=wrapLines(g,law,W-2*PAD-26*s);if(draw){g.fillStyle=C.ac;g.fillRect(PAD,y+6*s,6*s,ls.length*38*s-6*s)}ls.forEach((t,i)=>text(t,PAD+22*s,y+19*s+i*38*s,C.rf));y+=ls.length*38*s}
 const foot=String(p.footer||'').trim();
 if(foot){y+=26*s;if(draw)line(g,PAD,y,W-PAD,y,2.5,C.dv,DUT);y+=12*s;F(g,31*s,'700');const ls=wrapLines(g,foot,W-2*PAD);ls.forEach((t,i)=>text(t,PAD,y+24*s+i*42*s,C.ft));y+=ls.length*42*s}
 return y+(p.bar&&+p.dur>0?58:44)*s};

/* ---- khung thẻ: vị trí, co cỡ, hiện/ẩn, vùng bấm như popCard gốc ---- */
function nenThe(g,p,h){const C=kenh(p),H=h/100;if(PK.nenThe)return PK.nenThe(g,p,h,C);nen(g,['the',C?p.theme:'giay',h.toFixed(1)].join('_'),10,H,g=>{const b=box(0,0,10,H,R);fill(g,moved(b,.1,.13),'#1a120c66');fill(g,b,C?C.bg:NEN);giay(g,b,C?C.bg:NEN,C&&p.theme!='chSang'?.1:.3);
  if(C){const q=ell(9.9,0,1.75,Math.min(1.45,H*.5));g.save();g.clip(b);g.globalAlpha=p.theme=='chSang'?.42:.24;song(g,q,.56,C.bd,.075);g.restore()}})}
function vienThe(g,p,h){const C=kenh(p),H=h/100;if(PK.vienThe)return PK.vienThe(g,p,h,C);nen(g,['vien',C?p.theme:'giay',h.toFixed(1)].join('_'),10,H,g=>{const b=box(0,0,10,H,R);if(C){edge(g,b,I,.15);khac(g,b,C.bd,.085)}else khac(g,b,I,.085)})}
ve.popCard=function(g,p,W,H,k,age,left,preview){const PAD0=44;k*=clamp((+p.wpct||100)/100,.5,1.2);const s=clamp(+p.size||1,.7,1.4);let fit=s,h=popLayout(g,p,fit,false);const maxH=H/k*.66;for(let i=0;i<8&&h>maxH&&fit>.55;i++){fit*=.92;h=popLayout(g,p,fit,false)}
 let pos=p.pos;if(pos=='auto'){pos='bottom';const m=mainSim();if(m&&popView&&popView.W==W){const sy=H/2+(m.y-popView.c.y)*popView.c.z;pos=sy>H*.52?'top':'bottom'}}
 const w=1000*k;let x=(W-w)/2+(+p.dx||0)*W/100;let y=pos=='top'?(W==FRAMES.ngang.w&&H==FRAMES.ngang.h?H*.235:Math.min(H*.14,280*W/1080)):pos=='middle'?(H-h*k)/2:H-h*k-Math.min(90*W/1080,H*.05);y+=(+p.dy||0)*H/100;y=clamp(y,6,Math.max(6,H-h*k-6));x=clamp(x,-w*.4,W-w*.6);popRects.push({id:p.id,box:[x,y,w,h*k],fw:W,fh:H});
 const e=u=>{u=clamp(u,0,1);return 1-Math.pow(1-u,3)},al=Math.min(e(age/.35),e(left/.25)),C=kenh(p);
 g.save();g.globalAlpha=al;g.translate(x,y+(1-al)*90*k);g.scale(k,k);nenThe(g,p,h);popLayout(g,p,fit,true);vienThe(g,p,h);
 if(p.bar&&+p.dur>0&&left<90){const q=clamp(left/ +p.dur,0,1),L=1000-2*PAD0;fill(g,box(PAD0,h-28,L,10,3),C?C.bar:'#2b211a26');fill(g,box(PAD0,h-28,Math.max(8,L*q),10,3),mauBar(p));if(!C||p.theme=='chSang')edge(g,box(PAD0,h-28,L,10,3),'#2b211a8c',2)}
 if(preview){g.fillStyle='#2b211ad9';g.beginPath();g.arc(955,50,30,0,7);g.fill();edge(g,ell(955,50,30),'#fff6e0',3);line(g,943,38,967,62,6,'#fff');line(g,967,38,943,62,6,'#fff');popRects.push({id:p.id,x:x+955*k,y:y+50*k,r:Math.max(18,36*k)})}
 g.restore()};

/* ---- khung phóng to: ảnh bên trong như drawZooms gốc, thay viền, đường nối, nhãn, chú thích ---- */
const hinh=(shape,x,y,r)=>shape=='rect'?box(x-r,y-r*.75,2*r,1.5*r,Math.min(14,r*.1)):ell(x,y,r);
ve.drawZooms=function(g,W,H,c,k,preview){for(const z of S.zooms||[]){if(!z.on)continue;let age=T-z.t,dur=+z.dur||3;const sel_=preview&&sel.zoom==z.id;if(!(age>=0&&age<=dur)&&!sel_)continue;if(sel_&&!(age>=0&&age<=dur)){age=9;dur=99}
 let tx=+z.x,ty=+z.y;if(z.target&&z.target!='point'){const o=sim.find(o=>o.v.id==z.target);if(o&&o.visible){tx=o.x;ty=o.y}}
 const ap=clamp(Math.min(age/.3,(dur-age)/.3),0,1),e=1-Math.pow(1-ap,3),mag=clamp(+z.mag||3,1,8);
 const bx=(+z.px||70)/100*W,by=(+z.py||30)/100*H,r=Math.max(10,(+z.size||34)/100*Math.min(W,H)/2*(.4+.6*e)),sx=W/2+(tx-c.x)*c.z,sy=H/2+(ty-c.y)*c.z,rs=Math.max(8*k,r/mag),khung=hinh(z.shape,bx,by,r),hh=z.shape=='rect'?r*.75:r;
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;
 if(z.line){const d=Math.hypot(bx-sx,by-sy)||1,ux=(bx-sx)/d,uy=(by-sy)/d,P=[sx+ux*rs,sy+uy*rs,bx-ux*r,by-uy*r];for(const [w,m] of [[10,I],[5,z.color]]){g.setLineDash(w>6?[]:[16*k,9*k]);g.strokeStyle=m;g.lineWidth=w*k;g.lineCap='butt';g.beginPath();g.moveTo(P[0],P[1]);g.lineTo(P[2],P[3]);g.stroke();g.setLineDash([]);g.lineWidth=w*k;g.beginPath();g.arc(sx,sy,rs,0,7);g.stroke()}}
 fill(g,moved(khung,10*k,13*k),'#1a120c66');fill(g,khung,'#2b211a');
 g.save();g.clip(khung);const zc=c.z*mag,cz={x:tx-(bx-W/2)/zc,y:ty-(by-H/2)/zc,z:zc};drawScene(g,W,H,cz,false);drawEnv(g,W,H,cz,k);if(z.noLamps)drawTrees(g,W,H,cz);else drawTop(g,W,H,cz);g.restore();
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;if(PK.zoom)PK.zoom(g,khung,z.color,k);else{edge(g,khung,I,17*k);edge(g,khung,z.color,8*k);dash(g,moved(khung,1.5*k,2*k),z.color,10.5*k,[90*k,60*k,50*k,80*k],20*k)}
 g.textAlign='center';g.textBaseline='middle';
 if(!z.noTag){g.font=`800 ${26*k}px system-ui,sans-serif`;const tag='×'+mag,tw=g.measureText(tag).width+62*k,y0=by-hh,q=box(bx-tw/2,y0-20*k,tw,40*k,7*k);if(PK.tam)PK.tam(g,bx-tw/2,y0-20*k,tw,40*k,k);else{fill(g,moved(q,3*k,4*k),'#1a120c66');fill(g,q,NEN);edge(g,q,I,4*k)}const lx=bx-tw/2+24*k;edge(g,ell(lx-2*k,y0-2*k,7.5*k),I,3.6*k);ln(g,lx+4*k,y0+4*k,lx+9.5*k,y0+9.5*k,4.5*k,I);g.fillStyle=CHU;g.fillText(tag,bx+14*k,y0+1*k)}
 if(z.caption){g.font=`800 ${32*k}px system-ui,sans-serif`;const cw=Math.min(W-20,g.measureText(z.caption).width+44*k),cy=by+hh+34*k,q=box(bx-cw/2,cy-28*k,cw,56*k,8*k);if(PK.tam)PK.tam(g,bx-cw/2,cy-28*k,cw,56*k,k);else{fill(g,moved(q,5*k,6*k),'#1a120c66');fill(g,q,NEN);edge(g,q,I,4.5*k)}g.fillStyle=CHU;g.fillText(z.caption,bx,cy+1*k,cw-20*k)}
 g.restore();popRects.push({id:z.id,zoom:true,box:[bx-r,by-hh,2*r,2*hh],fw:W,fh:H})}};
};
POP_KIEU(DH);
