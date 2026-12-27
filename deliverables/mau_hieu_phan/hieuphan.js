/* ---------- BẢN XEM TRƯỚC: bộ nhận diện Hiếu Phan (chưa nằm trong app) ---------- */
const HPD='#bf1a2b',HPK='#15161a',HPW='#fffdf6';
const HPTEN={hp1:'Vòng cung',hp2:'Hai nửa đỏ đen',hp3:'Hai sọc chữ H',hp4:'Nóc đen đĩa trắng',hp5:'Xe Thầy Hiếu'};
const HPGU={hp1:HPD,hp2:HPK,hp3:HPK,hp4:HPD,hp5:HPK};
const hpLa=s=>/^hp[1-5]$/.test(s||'');
// logo dạng nét, lần theo ảnh gốc 480 px: tâm (240,237), bán kính ngoài 213, trong 178,5
const HPL_DO=new Path2D('M134 52.3A213 213 0 0 1 361 412.3V368.2A178.5 178.5 0 0 0 181 68.5V212H249L201 261H181V354Q136 312 134 262Z');
const HPL_DEN=new Path2D('M119.5 61.4A213 213 0 0 0 95 393H153A178.5 178.5 0 0 1 119.5 105.3ZM299 120Q344 162 346 212V420Q330 437 299 441V261H230L278 212H299Z');
function hpLogo(g,x,y,D,o={}){g.save();g.translate(x,y);if(o.nen){g.fillStyle=o.nen;g.beginPath();g.arc(0,0,D/2*(o.le||1.12),0,7);g.fill();if(o.vien){g.strokeStyle=o.vien;g.lineWidth=D*.035;g.stroke()}}
 g.scale(D/426,D/426);g.translate(-240,-237);g.fillStyle=o.do||HPD;g.fill(HPL_DO);g.fillStyle=o.den||HPK;g.fill(HPL_DEN);
 if(o.chu){g.font='800 33px "Segoe UI",Arial,sans-serif';g.textAlign='center';g.textBaseline='alphabetic';g.fillText('HIEUPHAN',205,432,186)}g.restore()}
// Z: X nửa bề ngang thân; a đầu xe; h hết ca-pô; t đầu cốp; b đuôi; cy tâm logo. Gọi khi đã cắt theo thân xe
function hpThan(g,k,Z){const {X,a,h,t,b,cy}=Z,R=(x,y,w,H,c)=>{g.fillStyle=c;g.fillRect(x,y,w,H)},P=(L,c)=>{g.fillStyle=c;g.beginPath();L.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()};
 R(-X-.3,a-.3,2*X+.6,b-a+.6,HPW);
 if(k=='hp1'){const r0=(cy-h),r1=(t-cy),A=(r,w,c,s)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.beginPath();s?g.arc(0,cy,r,Math.PI*1.02,Math.PI*1.98):g.arc(0,cy,r,.02*Math.PI,.98*Math.PI);g.stroke()};
  A(r0+.52,.5,HPD,1);A(r0+.95,.13,HPK,1);A(r1+.08,.26,HPK,0)}
 if(k=='hp2'){R(-X-.3,a-.3,X+.3-.07,b-a+.6,HPK);R(.07,a-.3,X+.3,b-a+.6,HPD);P([[-.07,a-.3],[.07,a-.3],[.07,b],[-.07,b]],HPW);const m=(a+h)/2;P([[-X,m+.42],[X,m-.42],[X,m-.2],[-X,m+.64]],HPW);R(-X-.3,b-.24,2*X+.6,.6,HPW)}
 if(k=='hp3'){const x0=X*.2,w=X*.42;R(-x0-w,a-.3,w,b-a+.6,HPD);R(x0,a-.3,w,b-a+.6,HPK);R(-X-.3,b-.24,2*X+.6,.6,HPW)}
 if(k=='hp4'){const m=h-.42;P([[-X-.3,a-.3],[X+.3,a-.3],[X+.3,m-.5],[-X-.3,m+.3]],HPD);P([[-X-.3,m+.5],[X+.3,m-.3],[X+.3,h+.45],[-X-.3,h+.45]],HPK);const c=(b-t)/.68,y=t-.1*c;P([[-X-.3,y+.24*c],[X+.3,y],[X+.3,y+.2*c],[-X-.3,y+.44*c]],HPK)}
 if(k=='hp5'){R(-X-.3,a-.3,2*X+.6,h-a+.45,HPD);R(-X-.3,t-.1,2*X+.6,.36,HPK)}}
const HPCAPO=[ // chữ trên ca-pô mẫu 5
 (g,y,co,w)=>{STK.chu(g,'THẦY',0,y-co*.6,co*.86,'#ffffff',{max:w});STK.chu(g,'HIẾU',0,y+co*.6,co*1.0,'#ffffff',{max:w})}];
function hpNoc(g,k,cy,D){hpLogo(g,0,cy,k=='hp4'?D*.95:D,k=='hp4'?{nen:'#ffffff',le:1.1}:{})}
// thùng xe tải, nóc xe buýt: chỗ rộng nên có cả tên
function hpThung(g,k,X,y0,y1,w,vien){const cy=(y0+y1)/2-.55,D=w*(k=='hp2'?.66:k=='hp3'?.72:.86),tw=w*(k=='hp2'||k=='hp3'?.68:.8),sz=Math.min(.5,tw*.235),den=k=='hp4',B=STK.box(-w/2,y0,w,y1-y0,.12);g.save();g.clip(B);g.fillStyle=den?HPK:HPW;g.fillRect(-w,y0,2*w,y1-y0);
 const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},H=y1-y0;
 if(k=='hp1'){for(const [r,W,c,s] of [[w*.78,.3,HPD,1],[w*.78,.3,HPK,0]]){g.strokeStyle=c;g.lineWidth=W;g.beginPath();s?g.arc(0,cy,r,Math.PI,Math.PI*2):g.arc(0,cy+.95,r,0,Math.PI);g.stroke()}}
 if(k=='hp2'){R(-w/2,y0,w*.13,H,HPK);R(w*.37,y0,w*.13,H,HPD)}
 if(k=='hp3'){R(-w*.5,y0,w*.07,H,HPD);R(w*.43,y0,w*.07,H,HPK);R(-w*.4,y0,w*.035,H,HPD);R(w*.365,y0,w*.035,H,HPK)}
 if(k=='hp5'){R(-w/2,y0,w,H*.09,HPD);R(-w/2,y1-H*.15,w,H*.15,HPK)}if(w>2&&k!='hp1')R(-w/2,y1-.34,w,.4,HPW);g.restore();if(vien)vien(B);
 hpLogo(g,0,cy,D,den?{nen:'#ffffff',le:1.08}:{});STK.chu(g,'THẦY HIẾU',0,cy+D/2+sz,sz,den?'#ffffff':HPD,{max:tw});STK.chu(g,'DẠY LÁI XE',0,cy+D/2+sz*1.9,sz*.62,den?'#ffffff':HPK,{max:tw})}
const HPMOTO={hp1:['#ffffff',HPK,HPD],hp2:['',HPK,HPD],hp3:['',HPD,HPD],hp4:['',HPK,HPK],hp5:['',HPD,HPD]}; // [_, nửa áo trái, nửa áo phải]
function hpDuoiXM(g,k,P){g.save();g.clip(P);const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};R(-.5,-.6,1,2,HPW);
 if(k=='hp1'){for(const [y,c] of [[.52,HPD],[.68,HPK]]){g.strokeStyle=c;g.lineWidth=.1;g.beginPath();g.arc(0,y-.42,.42,0,Math.PI);g.stroke()}}
 if(k=='hp2'){R(-.5,-.6,.48,2,HPK);R(.02,-.6,.5,2,HPD)}if(k=='hp3'){R(-.17,-.6,.12,2,HPD);R(.05,-.6,.12,2,HPK)}
 if(k=='hp4'){R(-.5,.3,1,.2,HPK);R(-.5,.55,1,.4,HPD)}if(k=='hp5'){R(-.5,-.6,1,1.2,HPD);R(-.5,.6,1,.3,HPK)}g.restore()}
/* ---- kiểu Gốc: vẽ đè lên thân, chừa kính và đèn ---- */
const hpDa=(L)=>{const p=new Path2D();L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.closePath();return p};
function hpVo(w,l,f,r,dy=0){const p=new Path2D();shell(w,l,f,r)(shiftY(p,dy));p.closePath();return p}
function hpBong(g,bw,a,b){const q=g.createLinearGradient(-bw/2,0,bw/2,0);for(const [i,c] of [[0,'#00000038'],[.2,'#00000000'],[.45,'#ffffff24'],[.8,'#00000000'],[1,'#0000003c']])q.addColorStop(i,c);g.fillStyle=q;g.fillRect(-bw/2,a,bw,b-a)}
function hpGuongGoc(g,k,bw,y,d=.22){g.fillStyle=HPGU[k];for(const s of [-1,1])rr(g,s*(bw/2+.09)-d/2,y,d,.19,.06)}
function hpGocXe(g,k,bw,l,vo,kinh,Z){g.save();g.clip(vo);const n=new Path2D();n.rect(-5,-9,10,18);for(const p of kinh)n.addPath(p);g.clip(n,'evenodd');hpThan(g,k,Z);if(k=='hp5')HPCAPO[0](g,(Z.a+Z.h)/2+.08,(Z.h-Z.a)*.35,bw*.6);hpBong(g,bw,Z.a,Z.b);g.restore();g.strokeStyle='#00000066';g.lineWidth=.045;g.stroke(vo);lamps(g,bw,l)}
const HPGOC={
 car(g,k,w,l){const bw=w*.9,s2=(s)=>hpDa([[s*bw*.45,-l*.09],[s*bw*.39,-l*.03],[s*bw*.39,l*.32],[s*bw*.45,l*.36]]),q=STK.box(-bw*.36,-l*.04,bw*.72,l*.37,.17);
  hpGuongGoc(g,k,bw,-l*.15);hpGocXe(g,k,bw,l,hpVo(bw,l,.42,.34),[hpDa([[-bw*.4,-l*.12],[-bw*.2,-l*.185],[bw*.2,-l*.185],[bw*.4,-l*.12],[bw*.36,-l*.045],[-bw*.36,-l*.045]]),hpDa([[-bw*.36,l*.34],[bw*.36,l*.34],[bw*.32,l*.405],[-bw*.32,l*.405]]),s2(1),s2(-1)],{X:bw/2,a:-l/2,h:-l*.185,t:l*.405,b:l/2,cy:l*.145});
  g.fillStyle=k=='hp4'?HPK:'#fffefa';g.fill(q);g.strokeStyle='#00000030';g.lineWidth=.03;g.stroke(q);hpNoc(g,k,l*.145,1.16)},
 pickup(g,k,w,l){const bw=w*.9,s2=(s)=>hpDa([[s*bw*.46,-l*.13],[s*bw*.4,-l*.09],[s*bw*.4,l*.085],[s*bw*.46,l*.11]]),q=STK.box(-bw*.39,-l*.11,bw*.78,l*.19,.16),B=STK.box(-bw*.45,l*.145,bw*.9,l*.315,.1);
  hpGuongGoc(g,k,bw,-l*.17);hpGocXe(g,k,bw,l,hpVo(bw,l,.36,.14),[hpDa([[-bw*.42,-l*.17],[-bw*.2,-l*.225],[bw*.2,-l*.225],[bw*.42,-l*.17],[bw*.38,-l*.11],[-bw*.38,-l*.11]]),hpDa([[-bw*.38,l*.085],[bw*.38,l*.085],[bw*.35,l*.125],[-bw*.35,l*.125]]),s2(1),s2(-1)],{X:bw/2,a:-l/2,h:-l*.225,t:l*.44,b:l/2,cy:l*.1});
  const den=k=='hp4';g.fillStyle=den?HPK:'#fffefa';g.fill(q);g.fillStyle=den?HPK:'#fffefa';g.fill(B);g.strokeStyle='#00000055';g.lineWidth=.04;g.stroke(B);g.stroke(q);hpNoc(g,k,l*.302,1.42)},
 truck(g,k,w,l){const bw=w*.9,C=hpVo(bw,l*.28,.35,.12,-l*.36),q=STK.box(-bw*.37,-l*.385,bw*.74,l*.14,.15);g.save();g.clip(C);const n=new Path2D();n.rect(-5,-9,10,18);n.addPath(hpDa([[-bw*.42,-l*.455],[-bw*.3,-l*.472],[bw*.3,-l*.472],[bw*.42,-l*.455],[bw*.39,-l*.4],[-bw*.39,-l*.4]]));g.clip(n,'evenodd');hpCabin(g,k,bw/2,-l/2,-l*.22);hpBong(g,bw,-l/2,-l*.2);g.restore();g.strokeStyle='#00000066';g.lineWidth=.045;g.stroke(C);
  hpThung(g,k,bw/2,-l*.21,l*.49,bw*1.03,B=>{g.strokeStyle='#00000066';g.lineWidth=.045;g.stroke(B)});lamps(g,bw,l)},
 bus(g,k,w,l){const bw=w*.9,V=hpVo(bw,l,.4,.25),n=[hpDa([[-bw*.43,-l*.462],[-bw*.3,-l*.485],[bw*.3,-l*.485],[bw*.43,-l*.462],[bw*.4,-l*.44],[-bw*.4,-l*.44]]),STK.box(-bw*.36,l*.452,bw*.72,.2)];for(const s of [-1,1])for(let i=0;i<7;i++)n.push(STK.box(s*bw*.43-.08,-l*.3+i*l*.105,.16,l*.086));
  g.save();g.clip(V);const m=new Path2D();m.rect(-5,-9,10,18);for(const p of n)m.addPath(p);g.clip(m,'evenodd');hpCabin(g,k,bw/2,-l/2,l/2);hpBong(g,bw,-l/2,l/2);g.restore();g.strokeStyle='#00000066';g.lineWidth=.045;g.stroke(V);hpThung(g,k,bw/2,-l*.36,l*.43,bw*.7,B=>{g.strokeStyle='#00000066';g.lineWidth=.05;g.stroke(B)});lamps(g,bw,l)},
 moto(g,k){const p=new Path2D('M-.17 .3L.17 .3L.23 .46Q.18 .72 0 .76Q-.18 .72 -.23 .46Z');hpDuoiXM(g,k,p);g.fillStyle='#b91c26';rr(g,-.08,.72,.16,.09,.04);const A=STK.ell(0,.2,.35,.21);g.save();g.clip(A);g.fillStyle=HPMOTO[k][1];g.fillRect(-.4,-.1,.4,.6);g.fillStyle=HPMOTO[k][2];g.fillRect(0,-.1,.4,.6);g.restore();
  g.fillStyle='#fffdf6';g.beginPath();g.arc(0,.1,.235,0,7);g.fill();g.strokeStyle='#00000077';g.lineWidth=.035;g.stroke();hpLogo(g,0,.1,.4)}};
function hpCabin(g,k,X,a,b){const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};R(-X-.3,a-.3,2*X+.6,b-a+.6,k=='hp5'||k=='hp4'?HPD:HPW);if(k=='hp1'){R(-X-.3,a-.3,2*X+.6,.3+1.5,HPD);R(-X-.3,a+1.5,2*X+.6,.16,HPW)}if(k=='hp2'){R(-X-.3,a-.3,X+.3,b-a+.6,HPK);R(0,a-.3,X+.3,b-a+.6,HPD);R(-.06,a-.3,.12,b-a+.6,HPW)}if(k=='hp3'){R(-X*.62,a-.3,X*.42,b-a+.6,HPD);R(X*.2,a-.3,X*.42,b-a+.6,HPK)}if(b-a>4)R(-X-.3,b-.42,2*X+.6,.8,HPW)}
for(const t of Object.keys(HPGOC)){const f=MODEL[t];MODEL[t]=(g,w,l,col,a,o)=>{const s=o&&o.v&&o.v.skin;if(!hpLa(s))return f(g,w,l,col,a,o);f(g,w,l,HPW,a,{...o,v:{...o.v,skin:''}});HPGOC[t](g,s,w,l)}}
/* ---- tên kênh trên khung video: nhãn góc trái trên, dưới thanh tiến độ, trên thẻ mẹo ---- */
function hpNhan(g,W,H,al=1){const k=Math.min(W,H)/1080;g.save();g.setTransform(k,0,0,k,0,0);g.globalAlpha=al;const tde=popRects.find(q=>q.title),y0=tde?(tde.box[1]+tde.box[3])/k+20:0,x=36,y=Math.max(126,y0),D=124,cy=y+D/2;
 g.font='800 43px "Segoe UI",Arial,sans-serif';const tw=g.measureText('THẦY HIẾU').width,X1=x+D+18+tw+34;
 g.fillStyle='#101218d9';g.beginPath();g.roundRect(x+D/2,cy-50,X1-x-D/2,100,50);g.fill();
 g.shadowColor='#0007';g.shadowBlur=10;g.fillStyle='#ffffff';g.beginPath();g.arc(x+D/2,cy,D/2,0,7);g.fill();g.shadowBlur=0;hpLogo(g,x+D/2,cy,D*.9);
 const tx=x+D+16;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#ffffff';g.fillText('THẦY HIẾU',tx,cy-16);
 g.fillStyle=HPD;g.beginPath();g.roundRect(tx,cy+10,tw,32,7);g.fill();g.fillStyle='#ffffff';g.font='700 24px "Segoe UI",Arial,sans-serif';g.textAlign='center';try{g.letterSpacing='3px'}catch(e){}g.fillText('DẠY LÁI XE',tx+tw/2+1,cy+27);g.restore();return[x,y,X1-x,D].map(v=>v*k)}
