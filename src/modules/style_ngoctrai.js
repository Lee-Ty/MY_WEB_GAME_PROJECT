/* ---------- kiểu hình "Sa bàn ngọc trai" của kênh Thầy Hiếu (19/12/2026) ----------
 Cảnh như mô hình sa bàn cao cấp ở trung tâm đào tạo lái xe: nhà trắng ngọc viền vàng, cây khối tròn bóng mềm, nhựa đường xám than, nền có lưới sa bàn.
 KHÔNG dùng nét mực (đó là chất của Tranh Đông Hồ). Nắng từ góc trên trái, bóng mềm đổ xuống phải. Vạch sơn, biển báo, đèn tín hiệu giữ màu chuẩn.
 Không đặt logo lên cảnh vật (người dùng chốt: logo chỉ trên xe chính, nhãn góc video và tựa đề).
 NT: đồ nghề riêng. Phần chữ, thẻ, popup dùng chung bố cục với Đông Hồ qua CHU_KIEU, POP_KIEU (style_dongho_chu.js, style_dongho_popup.js), chỉ thay chất liệu.
 NT.gk: bộ màu cho khung gương (guong.js). tdVeTH, TDTH: tựa đề mở đầu (hai mẫu, chọn trong bảng Tựa đề) (tuade.js gọi khi ở kênh Thầy Hiếu). Nạp sau style_dongho_*.js. */
const NT=(()=>{
const {mix,sh,lum,ban,shape,box,ell,moved,fill,edge,ln,flat,put,chu,sp}=STK,GOC=STYLE_GOC,ve={};
const THAN='#20242c',NGOC='#f7f4ec',NGOC2='#e6dfd0',DO='#bf1a2b',VANG='#c99a3e',VANGS='#f0d48d',VANGD='#8a6222',LUC='#2f6f5b',BONG='#10182433';
const KIM=['#8a6222','#fbe6a8','#c99a3e','#fff0c2','#94692a'],BAC=['#7c838c','#f7f9fb','#aab0b8','#ffffff','#6f767f'];
const G=(g,x,y,X,Y,L)=>{const q=g.createLinearGradient(x,y,X,Y);L.forEach((c,i)=>Array.isArray(c)?q.addColorStop(c[0],c[1]):q.addColorStop(i/(L.length-1),c));return q};
const R_=(g,x,y,r,L,dx=0,dy=0)=>{const q=g.createRadialGradient(x+dx,y+dy,0,x,y,r);L.forEach(([p,c])=>q.addColorStop(p,c));return q};
const trong=(g,p,f)=>{g.save();g.clip(p);f();g.restore()};
const kim=(g,p,M=KIM)=>G(g,p.b[0],p.b[1],p.b[2],p.b[3],M);
const tile=g=>{const m=g.getTransform();return Math.hypot(m.a,m.b)};
// tô kèm bóng mềm: mo độ mờ, dx dy độ lệch (cùng đơn vị với hình); goc: góc xoay của vật trên map, để bóng luôn đổ về phải dưới
function noi(g,p,c,mo=.5,dx=.3,dy=.36,al=.34,goc=0){const k=tile(g),C=Math.cos(goc),Q=Math.sin(goc);g.save();g.shadowColor=`rgba(14,20,32,${al})`;g.shadowBlur=mo*k;g.shadowOffsetX=(dx*C+dy*Q)*k;g.shadowOffsetY=(-dx*Q+dy*C)*k;fill(g,p,c);g.restore()}
// khối ngọc: sáng trên trái, tối dưới phải, mép sáng
const khoi=(g,p,c)=>{const [x,y,X,Y]=p.b;fill(g,p,G(g,x,y,X,Y,[sh(c,.5),c,sh(c,-.14)]))};

/* ---- nền sa bàn: lưới 5 m rất nhạt và dấu cộng 10 m (render.js gọi ve.nen ngay sau khi tô nền) ---- */
ve.nen=function(g){const m=g.getTransform(),k=Math.hypot(m.a,m.b);if(k<3)return;const q=m.inverse(),P=[[0,0],[g.canvas.width,0],[0,g.canvas.height],[g.canvas.width,g.canvas.height]].map(([x,y])=>[q.a*x+q.c*y+q.e,q.b*x+q.d*y+q.f]),f=(i,h)=>(h?Math.ceil:Math.floor)(Math[h?'max':'min'](...P.map(p=>p[i]))/5)*5,x0=f(0),x1=f(0,1),y0=f(1),y1=f(1,1);
 if((x1-x0)*(y1-y0)>4e5)return;g.save();g.strokeStyle='#ffffff30';g.lineWidth=.05;g.beginPath();for(let x=x0;x<=x1;x+=5){g.moveTo(x,y0);g.lineTo(x,y1)}for(let y=y0;y<=y1;y+=5){g.moveTo(x0,y);g.lineTo(x1,y)}g.stroke();
 g.strokeStyle='#ffffff80';g.lineWidth=.09;g.beginPath();for(let x=Math.ceil(x0/10)*10;x<=x1;x+=10)for(let y=Math.ceil(y0/10)*10;y<=y1;y+=10){g.moveTo(x-.45,y);g.lineTo(x+.45,y);g.moveTo(x,y-.45);g.lineTo(x,y+.45)}g.stroke();g.restore()};
/* ---- đường: hè đá ngọc có viền vàng mảnh ở mép ngoài, bóng bó vỉa đổ vào lòng đường ---- */
ve.drawRoads=function(g){const I=inters(),SC=[...slipCorners(I).values()];GOC.drawRoads(g);for(const r of S.roads){const dv=r.dir=='v',L=(u,a,b,w,c)=>dv?line(g,r.c+u,a,r.c+u,b,w,c):line(g,a,r.c+u,b,r.c+u,w,c);
  for(const [a,b] of roadSegs(r,crossCuts(r,I,2*SIDE_W)))for(const s of [-1,1]){let p=a,q=b;for(const k of SC)if((dv?k.sx:k.sy)==s&&Math.abs((dv?k.rx:k.ry)-r.c-s*hwS(r,s))<.1){const z=dv?k.ry:k.rx,e=(dv?k.sy:k.sx);if(e>0&&Math.abs(p-z)<2*SIDE_W+.1)p=z+k.R;else if(e<0&&Math.abs(q-z)<2*SIDE_W+.1)q=z-k.R}if(q>p)L(s*(hwS(r,s)+SIDE_W-.06),p,q,.12,VANG)} // góc bo rộng có tiểu đảo: viền dừng ở đầu cung
  for(const [a,b] of roadSegs(r,crossCuts(r,I,SIDE_W)))L(-(hwS(r,-1)-.3),a,b,.28,'#0b101830')}};

/* ---- cây: cụm khối tròn bóng mềm. loai 0 ngọc lục, 1 lục sáng, 2 cọ, 3 mai vàng ---- */
const MC=[['#1f5143','#3d8a6b','#8fcfa6'],['#3f6f45','#6ba566','#bfe0a0'],['#1f5143','#3d8a6b','#a5d8a8'],['#8a6a1c','#dba93a','#ffe9a6']];
function cayVe(g,loai){const [d,c,s]=MC[loai];if(loai==2){noi(g,ell(0,0,.5),d,.3,.1,.12,.3);
  for(let v=0;v<2;v++)for(let i=0;i<9;i++)put(g,0,0,i*Math.PI*2/9+v*.35,g=>{const L=v?.74:1.02,w=v?.12:.15,p=shape([[0,-w*.4],[L*.45,-w],[L*.85,-w*.5],[L,0],[L*.85,w*.5],[L*.45,w],[0,w*.4]]);noi(g,p,G(g,0,-w,0,w,v?[s,c]:[c,d]),.08,.03,.04,.35);ln(g,.1,0,L*.9,0,.022,v?'#eaf7d8':'#8fcfa6');for(let j=1;j<6;j++){const x=L*j/6.5;ln(g,x,0,x+.05,-w*.75,.012,'#12382c55');ln(g,x,0,x+.05,w*.75,.012,'#12382c55')}});
  fill(g,ell(0,0,.13),R_(g,0,0,.14,[[0,'#fff0c2'],[1,VANG]],-.04,-.04));return}
 const cum=(n,R,r,c0,c1)=>{for(let i=0;i<n;i++){const a=i*Math.PI*2/n+R*3,x=Math.cos(a)*R,y=Math.sin(a)*R,q=r*(.9+.2*ban(i,n,loai));fill(g,ell(x,y,q),R_(g,x,y,q,[[0,c1],[.55,c0],[1,mix(c0,d,.55)]],-q*.4,-q*.45))}};
 fill(g,ell(0,0,.8),d);cum(9,.66,.34,mix(c,d,.4),c);cum(7,.4,.33,c,mix(c,s,.5));cum(3,.13,.28,mix(c,s,.25),s);
 if(loai==3)for(let i=0;i<26;i++){const a=ban(i,1)*7,q=.9*Math.sqrt(ban(i,2));fill(g,ell(Math.cos(a)*q,Math.sin(a)*q,.045),i%3?'#fff6cf':'#f7c948')}
 fill(g,ell(0,0,1),R_(g,0,0,1,[[0,'#ffffff38'],[.45,'#ffffff00'],[1,'#0a1f1a30']],-.35,-.4))}
const cay=(g,x,y,R,loai=0)=>put(g,x,y,0,g=>sp(g,'cay'+loai,[-1.12,-1.12,1.15,1.15],g=>cayVe(g,loai)),R);
const bui=(g,x,y,r)=>put(g,x,y,0,g=>sp(g,'bui',[-1.1,-1.1,1.4,1.4],g=>{noi(g,ell(0,0,.95),'#2b6a53',.3,.12,.15,.35);fill(g,ell(0,0,.95),R_(g,0,0,.95,[[0,'#a5d8a8'],[.5,'#4f9c77'],[1,'#25604b']],-.35,-.4))}),r);
const loaiCay=o=>{const h=hash('cay'+o.id)%10;return h<4?0:h<7?1:h<9?2:3};
ve.drawTreeShade=function(g,o){const a=shadowAlpha();if(!a)return;const k=treeK(o)||1;put(g,o.x+.85*k,o.y+1.05*k,0,g=>{g.globalAlpha*=Math.min(.6,a*1.35);sp(g,'ramcay',[-2.6,-2.6,2.6,2.6],g=>fill(g,ell(0,0,2.5),R_(g,0,0,2.5,[[0,'#101824'],[.68,'#101824'],[1,'#10182400']])))},k)};

/* ---- nhà: các khối mái ---- */
const W=4.6,H=6;
// mái ngói 4 mặt (hip) hoặc 2 mặt: c màu ngói
function maiNgoi(g,w,h,c,hip){const doc=h>=w,X=w/2,Y=h/2,t=hip?Math.min(X,Y):0,M=(P,k)=>{const q=shape(P,.001);fill(g,q,sh(c,k));trong(g,q,()=>{const ngang=P.n;g.globalAlpha=.16;for(let s=-Math.max(w,h);s<Math.max(w,h);s+=.34)ngang?ln(g,-X,s,X,s,.05,'#000000'):ln(g,s,-Y,s,Y,.05,'#000000');g.globalAlpha=1})},mat=(P,k,n)=>{P.n=n;M(P,k)};
 const A=doc?[0,-Y+t]:[-X+t,0],B=doc?[0,Y-t]:[X-t,0];
 if(doc){mat([[-X,-Y],A,B,[-X,Y]],.2,0);mat([[X,-Y],A,B,[X,Y]],-.2,0);if(hip){mat([[-X,-Y],[X,-Y],A],.06,1);mat([[-X,Y],[X,Y],B],-.3,1)}}
 else{mat([[-X,-Y],[X,-Y],B,A],.2,1);mat([[-X,Y],[X,Y],B,A],-.22,1);if(hip){mat([[-X,-Y],[-X,Y],A],.06,0);mat([[X,-Y],[X,Y],B],-.3,0)}}
 const song=(p,q)=>{ln(g,p[0],p[1],q[0],q[1],.17,sh(c,-.45));ln(g,p[0]-.02,p[1]-.03,q[0]-.02,q[1]-.03,.09,mix(c,'#ffffff',.6))};song(A,B);if(hip)for(const s of [-1,1]){song(A,doc?[s*X,-Y]:[-X,s*Y]);song(B,doc?[s*X,Y]:[X,s*Y])}
 edge(g,box(-X+.04,-Y+.04,w-.08,h-.08,.04),NGOC,.14);edge(g,box(-X,-Y,w,h,.05),sh(c,-.5),.04)}
const mayLanh=(g,x,y,k=1)=>{const p=box(x-.6*k,y-.45*k,1.2*k,.9*k,.1*k);noi(g,p,G(g,x,y-.45*k,x,y+.45*k,['#ffffff','#cfd3d8']),.22,.12,.15,.4);const q=ell(x+.1*k,y,.31*k);fill(g,q,'#2b313b');for(let i=0;i<4;i++)put(g,x+.1*k,y,i*Math.PI/4,g=>ln(g,-.25*k,0,.25*k,0,.035*k,'#8e97a3'));edge(g,q,'#aeb4bc',.04*k)};
const bonNuoc=(g,x,y,r)=>{noi(g,ell(x,y,r),'#b9bfc7',.3,.2,.25,.4);fill(g,ell(x,y,r),R_(g,x,y,r,[[0,'#ffffff'],[.5,'#d3d8de'],[1,'#8f98a3']],-r*.35,-r*.4));edge(g,ell(x,y,r*.55),'#ffffffaa',.05);fill(g,ell(x,y,r*.2),VANG)};
const pin=(g,x,y,w,h)=>{const p=box(x-w/2,y-h/2,w,h,.05);noi(g,p,G(g,x-w/2,y-h/2,x+w/2,y+h/2,['#3b5f96','#16294a','#2c4a78']),.25,.14,.18,.4);for(let i=1;i<4;i++)flat(g,x-w/2+w*i/4,y-h/2,x-w/2+w*i/4,y+h/2,.035,'#9db4d6');flat(g,x-w/2,y,x+w/2,y,.035,'#9db4d6');edge(g,p,'#e8ecf1',.06)};
const beBoi=(g,x,y,w,h)=>{const p=box(x-w/2,y-h/2,w,h,.22);edge(g,p,NGOC,.26);fill(g,p,G(g,x-w/2,y-h/2,x+w/2,y+h/2,['#9fe3ea','#3aa6bd','#1f7f9b']));trong(g,p,()=>{for(let i=0;i<6;i++){const X=x-w/2+w*ban(i,3),Y=y-h/2+h*ban(i,5);g.strokeStyle='#ffffff75';g.lineWidth=.045;g.beginPath();g.arc(X,Y,.4,.3,1.6);g.stroke()}});edge(g,box(x-w/2-.13,y-h/2-.13,w+.26,h+.26,.32),VANG,.035)};
const kinhMai=(g,x,y,w,h,o=1.1)=>{const p=box(x-w/2,y-h/2,w,h,.06);fill(g,p,G(g,x-w/2,y-h/2,x+w/2,y+h/2,['#5f7f9c','#243a52','#16263a','#3d5c79']));trong(g,p,()=>{const n=Math.max(1,Math.round(w/o)),m=Math.max(1,Math.round(h/o));for(const [X,q,al] of [[.08,.16,'26'],[.34,.07,'1c'],[.62,.2,'14']]){const a=x-w/2+X*w;fill(g,shape([[a+h*.3,y-h/2],[a+q*w+h*.3,y-h/2],[a+q*w-h*.3,y+h/2],[a-h*.3,y+h/2]],.001),'#ffffff'+al)}
  for(let i=1;i<n;i++)flat(g,x-w/2+w*i/n,y-h/2,x-w/2+w*i/n,y+h/2,.06,'#d9e3ec8c');for(let i=1;i<m;i++)flat(g,x-w/2,y-h/2+h*i/m,x+w/2,y-h/2+h*i/m,.06,'#d9e3ec8c')});edge(g,p,kim(g,p),.09)};
const lanCan=(g,w,h,c=NGOC)=>{const p=box(-w/2,-h/2,w,h,.14);khoi(g,p,c);edge(g,box(-w/2+.05,-h/2+.05,w-.1,h-.1,.1),'#ffffffb0',.06)};
// lòng mái: thấp hơn lan can nên có bóng ở mép trên, trái
const longMai=(g,x,y,w,h,c)=>{const p=box(x-w/2,y-h/2,w,h,.08);fill(g,p,G(g,x-w/2,y-h/2,x+w/2,y+h/2,[sh(c,.12),sh(c,-.05)]));trong(g,p,()=>{fill(g,box(x-w/2,y-h/2,w,.5),G(g,0,y-h/2,0,y-h/2+.5,['#1018244d','#10182400']));fill(g,box(x-w/2,y-h/2,.45,h),G(g,x-w/2,0,x-w/2+.45,0,['#1018243d','#10182400']))});edge(g,p,VANG,.05)};
const co=(g,x,y,w,h)=>{const p=box(x-w/2,y-h/2,w,h,.18);fill(g,p,G(g,x-w/2,y-h/2,x+w/2,y+h/2,['#8cc39a','#4f936f']));trong(g,p,()=>{for(let q=x-w/2,i=0;q<x+w/2;q+=.6,i++)if(i%2)fill(g,box(q,y-h/2,.6,h),'#ffffff1c')});edge(g,p,NGOC,.1)};
const NHA=[g=>{noi(g,box(-W/2,-H/2,W,H,.08),'#4a5362',.9,.5,.6,.42);maiNgoi(g,W,H,'#4a5362',true);const p=box(.95,-1.5,.6,.6,.05);noi(g,p,NGOC,.2,.14,.18,.4);fill(g,box(1.1,-1.35,.3,.3,.03),THAN)},
 g=>{noi(g,box(-W/2,-H/2,W,H,.1),NGOC,.9,.5,.6,.42);lanCan(g,W,H);longMai(g,0,0,W-.7,H-.7,'#dcd2be');beBoi(g,-.75,1.3,1.6,2.1);const t=box(-1.7,-2.4,3.4,2.4,.1);noi(g,t,NGOC,.4,.2,.26,.36);khoi(g,t,NGOC);kinhMai(g,0,-1.2,2.5,1.5,.8);for(const y of [.8,1.75])bui(g,1.25,y,.42)},
 g=>{noi(g,box(-W/2,-H/2,W,H,.08),'#b2553f',.9,.5,.6,.42);maiNgoi(g,W,H,'#b86a50',true);pin(g,-1.25,.25,1.1,1.9)},
 g=>{noi(g,box(-W/2,-H/2,W,H,.1),NGOC,.9,.5,.6,.42);lanCan(g,W,H);co(g,-.95,0,1.9,H-.8);for(const y of [-1.9,-.4,1.2])bui(g,-.95,y,.5);longMai(g,1.05,0,1.75,H-.8,'#cdb891');for(let y=-2.4;y<2.5;y+=.32)flat(g,.25,y,1.85,y,.03,'#8a622255');mayLanh(g,1.05,1.7,.9);const d=ell(1.05,-1.1,.6);noi(g,d,DO,.25,.1,.14,.4);for(let i=0;i<4;i++)put(g,1.05,-1.1,i*Math.PI/4,g=>ln(g,-.58,0,.58,0,.05,'#ffffffb0'));fill(g,ell(1.05,-1.1,.09),VANGS)}];
ve.drawObj=function(g,o){if(o.k!='tree'&&o.k!='house')return GOC.drawObj(g,o);put(g,o.x,o.y,(o.r||0)*Math.PI/180,g=>{if(o.k=='tree')cay(g,0,0,2.05*(treeK(o)||1),loaiCay(o));else{const i=String(o.id).charCodeAt(0)%4;sp(g,'nha'+i,[-W/2-.6,-H/2-.5,W/2+1.4,H/2+1.6],NHA[i])}})};

/* ---- tòa nhà: kích thước, màu, biển hiệu theo vật của người dùng ---- */
const MAI=['#e9e2d2','#d7dde0','#dcd2be','#e4d9c6','#cfd8d2'];
const bac=(g,w,h,c,goc,al=.36)=>{const p=box(-w/2,-h/2,w,h,.14);noi(g,p,c,.5,.3,.36,al,goc);khoi(g,p,c);edge(g,p,sh(c,-.22),.04);edge(g,box(-w/2+.07,-h/2+.07,w-.14,h-.14,.1),'#ffffffc0',.06)};
ve.drawBuilding=function(g,o){const w=+o.w,h=+o.len,R=rng('nt'+o.id),goc=(o.r||0)*Math.PI/180,rieng=/^#[0-9a-f]{6}$/i.test(o.color||''),c=rieng?mix(o.color,NGOC,.5):NGOC,mai=rieng?mix(o.color,NGOC,.28):MAI[R()*5|0],n=Math.min(w,h),ten=o.sign&&!(S.map||{}).hideNames?o.sign:'',kieu=o.style=='plain'||n<3.2?9:hash('kieu'+o.id)%6,cao=n<2.4?.35:1,hien=[DO,'#3a4350','#2f6f5b','#c99a3e','#3a4350'][hash('hien'+o.id)%5];
 sp(g,['toa',o.id,w,h,o.color||'',o.style||'',o.front||0,ten,o.r||0].join('_'),[-w/2-1.6,-h/2-1.6,w/2+1.6,h/2+1.6],g=>{const p=box(-w/2,-h/2,w,h,.16);noi(g,p,c,1.1*cao,.65*cao,.75*cao,.45,goc);
  if(o.front){const x=o.front>0?w/2-.05:-w/2-.75,q=box(x,-h/2+.2,.8,h-.4,.08);noi(g,q,NGOC,.25,.1,.14,.35,goc);trong(g,q,()=>{for(let y=-h/2+.2,i=0;y<h/2;y+=.6,i++)fill(g,box(x,y,.8,.6),i%2?NGOC:hien);fill(g,box(x,-h/2,.8,h),G(g,x,0,x+.8,0,o.front>0?['#00000022','#ffffff30']:['#ffffff30','#00000022']))})}
  lanCan(g,w,h,c);if(n<2.4){edge(g,box(-w/2+.18,-h/2+.18,w-.36,h-.36,.06),VANG,.05);return}
  const d=Math.min(.55,n*.11),a=w-2*d,b=h-2*d;
  if(kieu==0){kinhMai(g,0,0,a,b,1.5);if(n>6){bac(g,a*.34,b*.3,c,goc);mayLanh(g,0,0,Math.min(1,a*.16))}}
  else if(kieu==1){longMai(g,0,0,a,b,mai);const s=h>=w,A=s?a*.86:a*.5,B=s?b*.5:b*.86,X=s?0:-a*.2,Y=s?b*.2:0;co(g,X,Y,A,B);const m=Math.max(2,Math.round(Math.max(A,B)/1.7));for(let i=0;i<m;i++){const u=(i+.5)/m-.5;bui(g,X+(A>=B?u*A*.9:-A*.3),Y+(A>=B?-B*.28:u*B*.9),.46)}if(n>5.5)beBoi(g,s?-a*.14:a*.3,s?-b*.28:0,s?a*.46:a*.2,s?b*.2:b*.5);mayLanh(g,s?a*.32:a*.3,s?-b*.28:-b*.38,.85)}
  else if(kieu==2){longMai(g,0,0,a,b,mai);bac(g,a*.74,b*.74,c,goc);bac(g,a*.5,b*.5,c,goc);kinhMai(g,0,0,a*.36,b*.36,.8)}
  else if(kieu==3){longMai(g,0,0,a,b,mai);if(n>6.5&&hash('san'+o.id)%4==0){const r=Math.min(n*.27,2.6),y=-b/2+r+.7;noi(g,ell(0,y,r),'#59606c',.3,.1,.14,.3,goc);fill(g,ell(0,y,r),G(g,-r,y-r,r,y+r,['#6b7380','#474e59']));edge(g,ell(0,y,r*.86),VANGS,.1);chu(g,'H',0,y+.04,r*1.05,'#ffffff')}else{bac(g,a*.6,b*.3,c,goc);kinhMai(g,0,0,a*.42,b*.17,.8)}const m=Math.max(1,Math.floor(a/2.6));for(let i=0;i<m;i++)pin(g,-a/2+a*(i+.5)/m,b*.34,Math.min(2.1,a/m-.4),Math.min(1.5,b*.22))}
  else if(kieu==4){const n4=rieng?mix(o.color,'#59483f',.2):['#4a5362','#b86a50','#4c7a6b'][R()*3|0];put(g,0,0,0,g=>maiNgoi(g,w-.3,h-.3,n4,true))}
  else{longMai(g,0,0,a,b,mai);if(kieu!=9)for(const [x,y,t] of [[-.27,-.3,0],[.27,-.28,1],[-.25,.3,2],[.28,.28,0]]){const X=x*a,Y=y*b;if(t==0)mayLanh(g,X,Y);else if(t==1)bonNuoc(g,X,Y,Math.min(.85,n*.14));else pin(g,X,Y,Math.min(2.2,a*.4),Math.min(1.4,b*.2))}else if(n>4)edge(g,box(-a*.32,-b*.32,a*.64,b*.64,.08),'#ffffffa0',.1)}
  if(ten)put(g,0,0,-goc,g=>{g.font='800 1px "Segoe UI",Arial,sans-serif';const D=Math.abs(Math.cos(goc))>.7?w:h,tw=Math.min(D-.5,g.measureText(ten).width*.95+1.3),p=box(-tw/2,-.85,tw,1.7,.5);noi(g,p,THAN,.4,.14,.2,.5);fill(g,p,G(g,0,-.85,0,.85,['#333944','#171a20']));edge(g,box(-tw/2+.1,-.75,tw-.2,1.5,.42),kim(g,p),.07);chu(g,ten,0,.04,.95,'#fff6dd',{max:tw-.8})})})};

/* ---- đèn đường, hộ lan, ruộng, dải phân cách, đảo ---- */
ve.drawLampPost=function(g,o){put(g,o.x,o.y,(o.r||0)*Math.PI/180,g=>sp(g,'cot'+(o.arms=='two'?2:1),[-3.1,-.6,3.1,.6],g=>{for(const k of o.arms=='two'?[1,-1]:[1]){ln(g,0,0,k*2.1,0,.17,'#2c323c');ln(g,0,-.03,k*2.1,-.03,.06,'#aab2bd');const p=k>0?box(1.8,-.25,1.05,.5,.25):box(-2.85,-.25,1.05,.5,.25);noi(g,p,NGOC,.15,.05,.07,.4);fill(g,p,G(g,0,-.25,0,.25,['#ffffff','#c9ced6']));edge(g,p,VANG,.045);const q=box(k*2.36-.3,-.12,.6,.24,.12);fill(g,q,'#fff1bd')}const b=ell(0,0,.36);fill(g,b,R_(g,0,0,.36,[[0,'#5b6472'],[1,'#1c2027']],-.1,-.12));edge(g,b,VANG,.08);fill(g,ell(0,0,.12),VANGS)}))};
ve.drawRail=function(g,o){const L=Math.max(1,+o.len||30),pg=Math.max(.8,+o.post||2);fill(g,box(.02,-L/2+.1,.34,L),'#10182430');const p=box(-.15,-L/2,.3,L,.08);fill(g,p,G(g,-.15,0,.15,0,['#8b939e','#ffffff','#c5cbd3','#eef1f4','#7f8792']));const [ya,yb]=docThay(g);for(let y=-L/2+.3;y<=L/2-.2;y+=pg)if(y>=ya&&y<=yb)fill(g,ell(0,y,.1),VANG)};
ve.drawField=function(g,o){const w=Math.max(1,+o.w||12),h=Math.max(1,+o.len||11),dk=clamp(+o.dike||.4,0,2),s=+o.shade==1,iw=Math.max(.1,w-2*dk),ih=Math.max(.1,h-2*dk),x=-iw/2,y=-ih/2,M=s?['#d6c88f','#d0c084','#bfad6c']:['#88ba96','#81b38f','#689c79'];
 fill(g,box(-w/2,-h/2,w,h),'#e0d7c1');const q=box(x,y,iw,ih,Math.min(.5,iw/4,ih/4));fill(g,q,M[0]);g.save();g.clip(q);g.fillStyle=M[1];g.beginPath();if(o.rows=='v')for(let a=x;a<-x;a+=2.1)g.rect(a,y,1.05,ih);else for(let a=y;a<-y;a+=2.1)g.rect(x,a,iw,1.05);g.fill();
 g.strokeStyle=M[2];g.lineWidth=.06;g.setLineDash([.32,.16]);g.beginPath();if(o.rows=='v')for(let a=x;a<-x;a+=1.05){g.moveTo(a,y);g.lineTo(a,-y)}else for(let a=y;a<-y;a+=1.05){g.moveTo(x,a);g.lineTo(-x,a)}g.stroke();g.setLineDash([]);g.fillStyle='#10182426';g.fillRect(x,y,iw,.28);g.fillRect(x,y,.24,ih);g.restore()};
ve.drawMedian=function(g,r,a,b){const h=medH(r),st=r.medStyle||'concrete',L=b-a;g.save();g.translate(r.dir=='v'?r.c:0,r.dir=='v'?0:r.c);if(r.dir=='h')g.transform(0,1,1,0,0,0);const p=box(-h,a,2*h,L,Math.min(h,.6));fill(g,moved(p,.2,.22),'#10182433');
 if(st=='fence'){fill(g,p,G(g,-h,0,h,0,['#4b5360','#2c323c']));flat(g,0,a+.4,0,b-.4,.18,'#e9edf2');for(let y=a+.9;y<b-.6;y+=1.6){fill(g,ell(0,y,.17),VANG);fill(g,ell(-.04,y-.05,.07),'#fff3cf')}}
 else{fill(g,p,G(g,-h,0,h,0,['#ffffff',NGOC2,'#cfc6b2']));if(st!='concrete'&&h>.45){const q=box(-h+.26,a+.4,2*h-.52,L-.8,Math.min(h,.4));fill(g,q,G(g,-h,0,h,0,['#5f9d78','#8cc39a','#5f9d78']));edge(g,q,VANG,.05);
   if(st=='hedge'){const z=Math.min(.62,h*.56);for(let y=a+1;y<b-1.2;y+=3.2){const e=Math.min(2.6,b-1-y),c=box(-z,y,2*z,e,z*.5);fill(g,moved(c,.1,.13),'#10182440');fill(g,c,G(g,-z,0,z,0,['#79bd92','#3f8767','#25604b']));if(y+e+.3<b-1)bui(g,0,y+e+.3,Math.min(.3,z*.5))}}
   if(st=='tree')for(let y=a+2.2,i=0;y<b-1.6;y+=3.8,i++)cay(g,0,y,Math.min(1.5,h*.95),i%2)}
  else flat(g,0,a+.5,0,b-.5,.07,VANG)}
 for(const y of [a+.35,b-.35]){const q=ell(0,y,Math.min(.27,h*.7));fill(g,q,'#ffc21a');edge(g,q,'#8a6222',.04)}g.restore()};
ve.drawIsland=function(g,o){const {P0,P1,P2,Q}=islandPts(o),cx=(P0[0]+P1[0]+P2[0])/3,cy=(P0[1]+P1[1]+P2[1])/3,D=s=>{const t=p=>[cx+(p[0]-cx)*s,cy+(p[1]-cy)*s],p=new Path2D();p.moveTo(...t(P0));p.lineTo(...t(P1));p.quadraticCurveTo(...t(Q),...t(P2));p.closePath();p.b=[-Math.abs(P0[0]),-Math.abs(P0[1]),Math.abs(P0[0]),Math.abs(P0[1])];return p},A=D(1);
 fill(g,moved(A,.2,.24),'#10182433');khoi(g,A,NGOC2);edge(g,A,'#ffffff',.22);if(o.grass){const C=D(.64);khoi(g,C,'#7fb98f');edge(g,C,VANG,.08);if(Math.min(+o.w,+o.len)>2.6)bui(g,cx,cy,.5)}};
ve.drawRoundabout=function(g,o){GOC.drawRoundabout(g,o);const R=rbR(o),r=clamp(+o.isl||7,1,R-3),O=ell(0,0,r);fill(g,moved(O,.32,.4),'#1018243d');khoi(g,O,NGOC2);edge(g,O,'#ffffff',.2);if(o.grass===false)return;
 const C=ell(0,0,r*.89);fill(g,C,'#7fb98f');trong(g,C,()=>{for(let i=0;i<24;i+=2){g.beginPath();g.moveTo(0,0);g.arc(0,0,r,i*Math.PI/12,(i+1)*Math.PI/12);g.closePath();g.fillStyle='#93c9a1';g.fill()}});edge(g,C,VANG,.12);
 const n=Math.max(4,Math.min(10,Math.round(r*1.15)));for(let i=0;i<n;i++)cay(g,Math.cos(i*2*Math.PI/n+.39)*r*.67,Math.sin(i*2*Math.PI/n+.39)*r*.67,Math.min(1.15,r*.17),i%2?3:0);
 sp(g,'phun'+r,[-r*.5,-r*.5,r*.55,r*.55],g=>{const q=r*.38,M=ell(0,0,q);noi(g,M,NGOC,r*.06,r*.03,r*.04,.4);khoi(g,M,NGOC);fill(g,ell(0,0,q*.84),R_(g,0,0,q*.84,[[0,'#d6f4f6'],[.5,'#58b7c9'],[1,'#237f9a']],-q*.2,-q*.25));edge(g,ell(0,0,q*.84),VANG,q*.05);for(const u of [.62,.42])edge(g,ell(0,0,q*u),'#ffffff8c',q*.025);const T2=ell(0,0,q*.22);noi(g,T2,VANG,q*.08,q*.03,q*.04,.4);fill(g,T2,R_(g,0,0,q*.22,[[0,'#fff6d6'],[1,VANG]],-q*.06,-q*.07))})};

/* ---- sông ngả ngọc lam có bờ kè đá; trạm buýt mái kính ---- */
ve.drawRiver=function(g,o){GOC.drawRiver(g,o);const w=Math.max(4,+o.w||80),L=Math.max(4,+o.len||30);fill(g,box(-w/2,-L/2,w,L),'#1f8f8a2e');for(const s of [-1,1]){const y=s*L/2-(s>0?.9:0);fill(g,box(-w/2,y,w,.9),G(g,0,y,0,y+.9,['#ffffff',NGOC2]));fill(g,box(-w/2,s>0?y:y+.8,w,.1),VANG);fill(g,box(-w/2,s>0?y-.35:y+.9,w,.35),'#10182433')}};
ve.drawArea=function(g,o){if(o.k!='busstop'||!o.shelter)return GOC.drawArea(g,o);GOC.drawArea(g,{...o,shelter:false});put(g,o.x,o.y,(o.r||0)*Math.PI/180,g=>{const w=+o.w,h=+o.len,A=Math.min(7,h*.55),x=w/2+.55;fill(g,box(w/2+.2,-h/2,2.2,h),styleC('side'));for(let y=-h/2+1.1;y<h/2;y+=1.1)flat(g,w/2+.25,y,w/2+2.4,y,.05,'#cbbf9f');
 sp(g,['nhacho',A.toFixed(2),o.name||'',w,o.r||0].join('_'),[x-.7,-A/2-.7,x+2.7,A/2+.8],g=>{const p=box(x,-A/2,1.7,A,.2);noi(g,p,NGOC,.45,.2,.26,.42,(o.r||0)*Math.PI/180);khoi(g,p,NGOC);const q=box(x+.16,-A/2+.16,1.38,A-.32,.1);fill(g,q,G(g,x,-A/2,x+1.7,A/2,['#3f7fa8','#1d4a6e','#2f6f98']));edge(g,q,VANG,.05);chu(g,o.name||'',x+.85,0,.66,'#ffffff',{r:Math.PI/2,max:A-.8})});
 put(g,x+.85,A/2+1.3,-(o.r||0)*Math.PI/180,g=>{const d=SIGNS.find(s=>s.code=='I.434a');if(d){g.scale(.022,.022);paintSign(g,d,'','')}})})};

/* ---- đèn tín hiệu, giá long môn ---- */
const voDen=(g,w,h,r,k=1)=>{const p=box(-w/2,-h/2,w,h,r);noi(g,p,THAN,.25*k,.08*k,.1*k,.45);fill(g,p,G(g,-w/2,-h/2,w/2,h/2,['#4a515d','#1b1f26','#0f1216']));edge(g,box(-w/2+.07*k,-h/2+.07*k,w-.14*k,h-.14*k,r*.8),VANG,.05*k)};
ve.housing=function(g,x,y,w,h){put(g,x+w/2,y+h/2,0,g=>sp(g,['vo',w.toFixed(2),h.toFixed(2)].join('_'),[-w/2-.3,-h/2-.3,w/2+.45,h/2+.45],g=>voDen(g,w,h,Math.min(w,h)*.3)))};
ve.bulb=function(g,x,y,on,r=.55){const p=ell(x,y,r*.96),c=on?LC[on]:'#171a1f';if(on){const q=R_(g,x,y,r*1.9,[[0,c+'cc'],[.5,c+'66'],[1,c+'00']]);fill(g,ell(x,y,r*1.9),q)}fill(g,p,on?R_(g,x,y,r,[[0,'#ffffff'],[.3,mix(c,'#ffffff',.35)],[.75,c],[1,sh(c,-.2)]],-r*.2,-r*.25):R_(g,x,y,r,[[0,'#3c424c'],[1,'#12151a']],-r*.3,-r*.35));edge(g,p,on?'#ffffffa0':'#4a515d',.05)};
ve.countBox=function(g,x,y,st,k){if(st.left==null||!LC[st.c])return;const n=Math.max(0,Math.ceil(st.left-1e-6)),w=Math.max(2.7,1.1*String(n).length+.6)*k,h=2.3*k,c=LC[st.c];put(g,x,y-h/2,0,g=>{sp(g,['so',w.toFixed(2),h.toFixed(2)].join('_'),[-w/2-.3,-h/2-.3,w/2+.5,h/2+.5],g=>voDen(g,w,h,.45*k,k));chu(g,String(n),0,.06*k,1.8*k,c,{max:w-.5*k})})};
ve.drawGantry=function(g,o){const vert=!gantryAlongX(o),S2=+o.span/2;g.save();g.translate(o.x,o.y);if(vert)g.transform(0,1,1,0,0,0);line(g,-S2+.7,.95,S2+.7,.95,.55,'#10182433');
 const q=box(-S2,-.34,2*S2,.68,.1);fill(g,q,G(g,0,-.34,0,.34,['#f4f6f8','#b7bec8','#7e8794']));trong(g,q,()=>{for(let x=-S2;x<S2;x+=1){ln(g,x+.5,-.24,x,.24,.07,'#3a424e');ln(g,x+.5,-.24,x+1,.24,.07,'#3a424e')}});edge(g,q,'#3a424e',.05);
 for(const s of [-1,1]){if(o.arch){g.strokeStyle='#b7bec8';g.lineWidth=.2;g.lineCap='round';g.beginPath();g.moveTo(s*S2,1.5);g.quadraticCurveTo(s*S2,.28,s*(S2-1.4),.28);g.stroke();g.lineCap='butt'}fill(g,ell(s*S2+.35,.45,.7),'#10182433');const p=ell(s*S2,0,.64);fill(g,p,R_(g,s*S2,0,.64,[[0,'#ffffff'],[1,'#b9ad94']],-.2,-.25));edge(g,p,VANG,.09);fill(g,ell(s*S2,0,.2),THAN)}g.restore();
 for(const p of o.panels||[]){const q=gantryPoint(o,p.u),X=vert?q.x-+p.w/2-.75:q.x,Y=vert?q.y:q.y-+p.h/2-.6;line(g,q.x,q.y,X,Y,.2,'#3a424e');line(g,q.x,q.y,X,Y,.08,'#dfe4ea');drawPanelBoard(g,o,p,X,Y)}};
ve.drawBeaconGlow=DH.ve.drawBeaconGlow;

/* ==================== chữ, bong bóng, dấu, thẻ: bố cục chung, chất ngọc trai ==================== */
const pxu=100,DAM=c=>lum(c)<.5;
// miếng ngọc hoặc miếng màu: bóng mềm, ánh sáng mép trên, viền vàng
function mieng(g,x,y,w,h,k,o={}){const A=Math.round(w/k),B=Math.round(h/k),c=o.c||NGOC,n=o.net||7,r=Math.min(B/2,(o.r??14)*1.7+4),d=34;if(!(A>0&&B>0&&k>0))return;
 put(g,x,y,0,g=>sp(g,['mieng',A,B,c,n,r,o.goc?1:0,o.bong===0?0:1].join('_'),[-d/pxu,-d/pxu,(A+d)/pxu,(B+d)/pxu],g=>{g.scale(1/pxu,1/pxu);const P=box(0,0,A,B,r),toi_=DAM(c);if(o.bong!==0)noi(g,P,c,18,4,8,.45);
  fill(g,P,toi_?G(g,0,0,0,B,[mix(c,'#ffffff',.2),c,sh(c,-.22)]):G(g,0,0,0,B,['#ffffff',c,sh(c,-.07)]));trong(g,P,()=>fill(g,box(0,0,A,B*.46),toi_?'#ffffff12':'#ffffff80'));
  if(o.goc){edge(g,box(17,17,A-34,B-34,Math.max(4,r-12)),VANG,2);for(const [X,Y] of [[17,B/2],[A-17,B/2]]){const q=shape([[X-9,Y],[X,Y-9],[X+9,Y],[X,Y+9]],.1);fill(g,q,c);fill(g,shape([[X-6,Y],[X,Y-6],[X+6,Y],[X,Y+6]],.1),DO)}}
  edge(g,box(n*.3,n*.3,A-n*.6,B-n*.6,r-n*.3),G(g,0,0,A,B,c=='#d5e2e0'?BAC:KIM),n*.62);edge(g,P,'#0d121a59',1.6)}),pxu*k)}
function inBong(g,u,parts,nen,vien){const all=f=>{for(const p of parts){g.beginPath();p();f()}};g.save();g.lineJoin='round';g.lineCap='round';g.save();g.shadowColor='rgba(14,20,32,.5)';g.shadowBlur=20*u;g.shadowOffsetX=5*u;g.shadowOffsetY=9*u;g.fillStyle=THAN;all(()=>g.fill());g.restore();
 g.strokeStyle=THAN;g.lineWidth=11*u;all(()=>g.stroke());g.strokeStyle=vien||VANG;g.lineWidth=6.5*u;all(()=>g.stroke());g.fillStyle=nen;all(()=>g.fill());g.restore()}
const conDau=(g,x,y,r,ty)=>put(g,x,y,0,g=>sp(g,'dau'+ty,[-1.5,-1.5,1.6,1.7],g=>{const c=ty=='x'?'#d21f32':'#1f9a68';noi(g,ell(0,0,1.12),NGOC,.35,.05,.13,.55);fill(g,ell(0,0,1.12),G(g,-1,-1,1,1,KIM));fill(g,ell(0,0,1.03),'#ffffff');fill(g,ell(0,0,.9),R_(g,0,0,.9,[[0,mix(c,'#ffffff',.3)],[.6,c],[1,sh(c,-.25)]],-.25,-.35));
 trong(g,ell(0,0,.9),()=>fill(g,ell(0,-.75,1.05,.72),'#ffffff26'));g.save();g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=.12*tile(g);g.shadowOffsetY=.05*tile(g);g.strokeStyle='#ffffff';g.lineWidth=.25;g.lineCap=g.lineJoin='round';g.beginPath();if(ty=='x'){g.moveTo(-.36,-.36);g.lineTo(.36,.36);g.moveTo(.36,-.36);g.lineTo(-.36,.36)}else{g.moveTo(-.44,.04);g.lineTo(-.13,.35);g.lineTo(.47,-.33)}g.stroke();g.restore()}),r);
const BO={laChinh:v=>laXeChinh(v),I:'#1b1f27',GIAY:NGOC,HOE:VANG,CHAM:'#2b3a55',KEM:'#ffffff',TR:'#ffffff',sp,ve,mieng,inBong,conDau,SOND:'#b3182a',LAD:'#1c7a56',CHAMD:'#2b3a55',NHAT:'#fdfbf5',vienDau:'#00000038',toi:'#0f1217',ray:'#ffffff70',chay:'#ffffff',rayVien:'#151921',rayDung:'#24a06d',raySai:'#d8283b',khungCat:VANG,gocBong:'#ffe9b8',nghi:'#eef1f6'};
CHU_KIEU(BO);

// thẻ mẹo: nền sâu có ánh, vân vô lăng mờ ở góc, viền vàng hai lớp
const KENH={dark:{bg:'#191d24',bd:'#d8ab52',kb:'#d8ab52',kt:'#1a1408',ti:'#ffffff',bo:'#edeae2',rf:'#bdb8ab',ac:'#d8ab52',ft:'#f3d48c',dv:'#d8ab5259',bar:'#ffffff26'},
 chSai:{bg:'#2b1016',bd:'#e4566a',kb:'#c41f33',kt:'#ffffff',ti:'#ffffff',bo:'#f6e9ea',rf:'#d9bcc0',ac:'#e4566a',ft:'#f3d48c',dv:'#e4566a59',bar:'#ffffff26'},
 chDung:{bg:'#0d2620',bd:'#4fbd93',kb:'#1f8360',kt:'#ffffff',ti:'#ffffff',bo:'#e6f2ec',rf:'#b2cdc1',ac:'#4fbd93',ft:'#f3d48c',dv:'#4fbd9359',bar:'#ffffff26'},
 chHoi:{bg:'#121f3a',bd:'#8ab0e8',kb:'#2d61b3',kt:'#ffffff',ti:'#ffffff',bo:'#e8eef8',rf:'#b3c1d8',ac:'#f3d48c',ft:'#f3d48c',dv:'#8ab0e859',bar:'#ffffff2e'},
 chSang:{bg:'#fbf8f1',bd:'#c99a3e',kb:'#1f242d',kt:'#f3d48c',ti:'#1b1f27',bo:'#2e343e',rf:'#5f6470',ac:'#bf1a2b',ft:'#a3172a',dv:'#c99a3e66',bar:'#1b1f2724'}};
const THE={tip:{c:'#1c7a56',soft:'#e3f1ea'},law:{c:'#27507f',soft:'#e4ebf4'},warn:{c:'#b3182a',soft:'#f9e5e6'}};
const R=.34,nen=(g,key,w,h,f)=>put(g,0,0,0,g=>sp(g,key,[-.5,-.5,w+.5,h+.7],f),100);
const voLang=(g,x,y,r,c)=>{g.strokeStyle=c;g.lineCap='butt';g.lineWidth=r*.13;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.lineWidth=r*.03;g.beginPath();g.arc(x,y,r*.86,0,7);g.stroke();g.beginPath();g.arc(x,y,r*.26,0,7);g.fillStyle=c;g.fill();for(const a of [Math.PI,0,Math.PI/2]){g.lineWidth=r*.16;g.beginPath();g.moveTo(x+Math.cos(a)*r*.24,y+Math.sin(a)*r*.24);g.lineTo(x+Math.cos(a)*r*.93,y+Math.sin(a)*r*.93);g.stroke()}};
const POP={KENH,THE,NEN:'#fbf8f1',CHU:'#1b1f27',CHU2:'#3c434f',netKe:[],mauKe:'#c99a3e66',mauKhung:'#c99a3e80',
 nenThe(g,p,h,C){const B=h/100;nen(g,['the',C?p.theme:'ngoc',B.toFixed(1)].join('_'),10,B,g=>{const b=box(0,0,10,B,R),c=C?C.bg:'#fbf8f1',t=DAM(c);noi(g,b,c,.34,.05,.13,.5);fill(g,b,t?G(g,0,0,4,B+3,[mix(c,'#ffffff',.14),c,sh(c,-.3)]):G(g,0,0,4,B+3,['#ffffff',c,'#efe8d8']));if(C)trong(g,b,()=>{g.globalAlpha=t?.13:.16;const r=Math.min(1.9,B*.62);put(g,9.1,r*.35,.45,g=>voLang(g,0,0,r,C.bd))})})},
 vienThe(g,p,h,C){const B=h/100;nen(g,['vien',C?p.theme:'ngoc',B.toFixed(1)].join('_'),10,B,g=>{const c=C?C.bd:VANG,M=c==VANG||c=='#d8ab52'?KIM:[sh(c,-.3),mix(c,'#ffffff',.6),c,mix(c,'#ffffff',.7),sh(c,-.3)];edge(g,box(0,0,10,B,R),G(g,0,0,10,B,M),.075);edge(g,box(.125,.125,9.75,B-.25,R-.1),c+'70',.018)})},
 dauThe(g,th,hh){const q=new Path2D();q.moveTo(0,hh);q.lineTo(0,R);q.arcTo(0,0,R,0,R);q.arcTo(10,0,10,R,R);q.lineTo(10,hh);q.closePath();q.b=[0,0,10,hh];fill(g,q,G(g,0,0,7,hh+3,[mix(th.c,'#ffffff',.16),th.c,sh(th.c,-.35)]));trong(g,q,()=>{g.globalAlpha=.16;put(g,9.2,hh*.5,.45,g=>voLang(g,0,0,Math.min(1.5,hh),'#ffffff'))});fill(g,box(0,hh-.05,10,.06),G(g,0,0,10,0,KIM))},
 huyHieu(g,p,th,x,y,s){const r=.42*s;noi(g,ell(x,y,r),'#ffffff',.12,.02,.04,.45);edge(g,ell(x,y,r-.03*s),G(g,x-r,y-r,x+r,y+r,KIM),.05*s);if(p.theme=='law'||p.theme=='warn')return;put(g,x,y-.02*s,0,g=>{const b=shape([[0,-.22],[.14,-.16],[.175,-.02],[.09,.1],[.07,.15],[-.07,.15],[-.09,.1],[-.175,-.02],[-.14,-.16]]);fill(g,b,R_(g,0,-.03,.25,[[0,'#fff6cf'],[1,'#e8b03a']],-.05,-.07));ln(g,-.055,.2,.055,.2,.045,th.c);ln(g,-.03,.26,.03,.26,.04,th.c)},s)},
 nhan(g,x,y,w,h,s,C){const p=box(x,y,w,h,h/2);fill(g,p,G(g,x,y,x,y+h,[mix(C.kb,'#ffffff',.18),C.kb,sh(C.kb,-.12)]));edge(g,box(x+3*s,y+3*s,w-6*s,h-6*s,h/2-3*s),C.kt+'66',1.6*s)},
 tam:(g,x,y,w,h,k)=>mieng(g,x,y,w,h,k,{c:'#fdfbf5',net:6,r:14}),
 zoom(g,khung,c,k){edge(g,khung,THAN,15*k);edge(g,khung,'#ffffff',11*k);edge(g,khung,c,6.5*k)}};
POP_KIEU({...BO,pop:POP});

/* ---- bộ màu cho khung gương, camera lùi ---- */
const gk=(()=>{const K=(g,p,c)=>{const [x,y,X,Y]=p.b,t=DAM(c);fill(g,p,G(g,x,y,X,Y,[mix(c,'#ffffff',t?.22:.6),c,sh(c,-.28)]));edge(g,p,sh(c,-.6),.022)};return{I:'#1b1f27',KEM:'#fdfbf5',TR:'#ffffff',KINH:'#1d2a3a',SKIN:'#edbe98',LOP:'#17191e',tone:c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#b4bbc4',K,nho:f=>f,
 may:(g,x,y,k,fy=1)=>{g.save();g.translate(x,y);g.scale(k,k*fy);for(const [a,b,r] of [[-.6,.1,.35],[0,-.1,.5],[.55,.08,.38]])fill(g,ell(a,b,r,r*.72),'#ffffffc8');g.restore()},manh:.42,troi:['#8fb6d8','#eef1ec'],ruong:'#86b894',tan:'#3d8a6b',xa:['#b3c3bd','#93aaa3'],nha:['#f3efe4','#dcd2be','#cfd8d2','#e6dfd0'],dai:['#c99a3e','#f0d48d'],vo:'#f8f7f3'}})();

addStyle('ngoctrai',{n:'Sa bàn ngọc trai',mo:'Nhà trắng ngọc viền vàng, cây khối bóng mềm, lưới sa bàn',kenh:'thayhieu',mau:{asphalt:'#4c515b',yellow:'#f6c445',white:'#ffffff',lot:'#59606b',drive:'#59606b',side:'#e8e1d2',ground:'#a3bfa5',wind:'#ffffff'},ve,gk});
return{THAN,NGOC,DO,VANG,KIM,G,R_,noi,kim,trong,voLang,gk,ve}})();

/* ---------- tựa đề mở đầu kênh Thầy Hiếu (19/12/2026, bản 3) ----------
 Người dùng chê bản vòng tròn và bản vô lăng hoạt hình, xem 10 mẫu (deliverables/mau_hieu_phan/10_mau_mo_dau/) rồi chọn thử mẫu 1 và 10, sau đó CHỐT mẫu 10 'Đèn tín hiệu' (mặc định). Mẫu 1 giữ lại để đổi khi cần.
 Nguyên tắc: ít màu (ngọc, than, đỏ logo), chữ lớn canh trái, không viền chữ, không viền vàng, một hình chủ đạo, chuyển động gọn.
 THTD: 'vanh' hai cung của logo quét ra thành khung tròn, bên trong là tình huống thật của clip; 'den' đèn tín hiệu đỏ, vàng, xanh sáng lần lượt, dừng ở xanh.
 Mẫu là cài đặt của kênh, nhớ theo máy (localStorage 'sabanTuaTH2') để mọi clip cùng một nhận diện. c.mauTH: màu nền riêng từng clip (chỉ mẫu 'vanh'), trống thì trắng ngọc. Đồng hồ tdT như kênh Chính. */
const THTD={den:['Đèn tín hiệu','Đỏ, vàng, xanh rồi hiện tiêu đề'],vanh:['Vành logo','Khung tròn nhìn vào tình huống của clip']};
const THMAU={ngoc:{n:'Trắng ngọc',nen:'#f4f1ea',chu:'#15181d',nhan:'#bf1a2b',den:'#15181d'},than:{n:'Than đen',nen:'#14171c',chu:'#ffffff',nhan:'#ff4a5c',den:'#ffffff'},do:{n:'Đỏ logo',nen:'#b3182a',chu:'#ffffff',nhan:'#ffd9c9',den:'#ffffff'},lam:{n:'Lam đêm',nen:'#10213f',chu:'#ffffff',nhan:'#ff6b78',den:'#ffffff'}};
let mauTuaTH='den';try{const k=localStorage.getItem('sabanTuaTH2');if(THTD[k])mauTuaTH=k}catch(e){}
function setTuaTH(k){if(!THTD[k])return;mauTuaTH=k;try{localStorage.setItem('sabanTuaTH2',k)}catch(e){}ui()}
const TDTH=(()=>{const {box,ell,shape,fill,ln,put,ban,sh,mix}=STK,{G,R_}=NT,FO='system-ui,"Segoe UI",Arial,sans-serif',DO='#bf1a2b';
 const c01=x=>clamp(x,0,1),ex=x=>{x=c01(x);return x>=1?1:1-Math.pow(2,-10*x)};
 const phong=(g,sz,w=900,ls=0)=>{g.font=`${w} ${sz}px ${FO}`;g.letterSpacing=(sz*ls).toFixed(2)+'px'};
 // chia dòng kiểu áp phích: chữ càng lớn càng tốt, tối đa 4 dòng, không bỏ lửng từ đi liền
 const NHO=new Map();function xep(g,s,W,H,max){const id=[s,W,H,max].join('|');if(NHO.has(id))return NHO.get(id);if(NHO.size>40)NHO.clear();phong(g,100,900,-.025);const w=s.split(' '),n=w.length,LH=1.12;let tot={L:[s],sz:10,d:0};
  const thu=L=>{const sz=Math.min(max,W/Math.max(...L.map(q=>g.measureText(q).width))*100,H/(L.length*LH)),xau=L.slice(0,-1).some(q=>/(^| )(NGÃ|BAO|CÓ|KHÔNG|ĐƯỢC|CAO|XE|ĐÈN|LÀN|QUAY|RẼ|NHẬP|VẠCH|BIỂN|DỪNG|Ô|VÒNG|VƯỢT|MỞ|Ở|ĐỂ|LÀM)$/.test(q))?.8:1,ngan=L.length>1&&L[L.length-1].length<4?.8:1,d=ngan*sz*Math.pow(.95,L.length-1)*xau;if(d>tot.d+.01)tot={L,sz,d}};
  const di=(i,L)=>{if(i==n){thu(L);return}di(i+1,[...L.slice(0,-1),L[L.length-1]+' '+w[i]]);if(L.length<4)di(i+1,[...L,w[i]])};if(n>14){for(let k=1;k<5;k++){const m=Math.ceil(n/k),L=[];for(let i=0;i<n;i+=m)L.push(w.slice(i,i+m).join(' '));thu(L)}}else di(1,[w[0]]);g.letterSpacing='0px';NHO.set(id,tot);return tot}
 // tiêu đề canh trái, từng dòng trượt lên sau mép che. Trả về đáy khối chữ
 function tieu(g,s,x,y,W,H,max,m,t){const q=xep(g,s,W,H,max),lh=q.sz*1.12;q.L.forEach((d,i)=>{const e=ex((t-.06-i*.06)/.42),Y=y+i*lh;if(e<=0)return;g.save();g.beginPath();g.rect(x-20,Y-q.sz*.12,W+60,lh+q.sz*.14);g.clip();phong(g,q.sz,900,-.025);g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=m;g.fillText(d,x-q.sz*.04,Y+q.sz*.93+(1-e)*lh*1.1);g.restore()});g.letterSpacing='0px';return y+q.L.length*lh}
 // nhãn nhỏ trên tiêu đề: gạch đỏ và chữ thưa
 const nhan=(g,s,x,y,sz,m,v,t,max)=>{const e=ex((t-.02)/.4);fill(g,box(x,y-sz*.1,sz*1.5*e,sz*.2),v);g.save();g.globalAlpha*=e;phong(g,sz,800,.03);sz=Math.min(sz,max/(g.measureText(s).width+sz*2)*sz);phong(g,sz,800,.03);g.textAlign='left';g.textBaseline='middle';g.fillStyle=m;g.fillText(s,x+sz*1.95+(1-e)*-40,y+sz*.04);g.restore();g.letterSpacing='0px'};
 // chữ ký thương hiệu: logo đủ chữ trên đĩa trắng (nền tối) hoặc đặt thẳng (nền sáng), cạnh là tên
 const ky=(g,x,y,D,m,v,sang,t)=>{const e=ex(t/.4);g.save();g.globalAlpha*=c01(t/.12);put(g,x+D/2,y+D/2,0,g=>{if(!sang)fill(g,ell(0,0,D/2),'#ffffff');logoTH(g,0,0,D*(sang?.98:.8))},.86+.14*e);phong(g,D*.27,900,-.01);g.textAlign='left';g.textBaseline='middle';g.fillStyle=m;const X=x+D*1.2+(1-e)*-30;g.fillText('THẦY HIẾU',X,y+D*.21);phong(g,D*.165,700,.16);g.fillStyle=v;g.fillText('DẠY LÁI XE',X+2,y+D*.49);phong(g,D*.215,800,.02);g.fillStyle=m;g.fillText(SDT_TH,X+1,y+D*.8);g.restore();g.letterSpacing='0px'};

 /* ---- 1. Vành logo: hai cung đỏ, đen của logo quét ra thành khung tròn, bên trong là tình huống thật ---- */
 function vanh(g,W,H,ng,M,a,b,t,c){const sang=STK.lum(M.nen)>.6;fill(g,box(0,0,W,H),M.nen);const cx=ng?1440:640,cy=ng?560:1440,r=ng?430:520,d=r*.135,e=ex(t/.55),mx=ng?110:84;
  const w=r*(.5+.5*e);g.save();const p=ell(cx,cy,w);g.shadowColor='rgba(10,14,22,.35)';g.shadowBlur=60*tile(g);g.shadowOffsetY=24*tile(g);fill(g,p,'#4c515b');g.restore();canh(g,p,cx,cy,(ng?.86:1)*(1.16-.16*e));g.save();g.clip(p);fill(g,ell(cx,cy,w),R_(g,cx,cy,w,[[0,'#00000000'],[.8,'#00000000'],[1,'#00000045']]));g.restore();
  const R=r+d*.95,xoay=(1-e)*-1.1,cung=(x,y,m)=>{g.strokeStyle=m;g.lineWidth=d;g.lineCap='butt';g.beginPath();g.arc(cx,cy,R,x+xoay,x+xoay+(y-x)*e);g.stroke()};cung(-2.07,.98,M.nen==DO||M.n=='Đỏ logo'?'#ffffff':DO);cung(2.28,4.12,M.n=='Đỏ logo'?'#14171c':M.den);
  const y0=ng?330:400;if(c.logo)ky(g,mx,ng?96:118,ng?130:164,M.chu,M.nhan,sang,t);if(a)nhan(g,a,mx,y0,ng?38:46,M.chu,M.nhan,t,ng?800:900);tieu(g,b,mx,y0+(a?(ng?44:50):-30),ng?760:W-mx*2,ng?520:420,ng?190:235,M.chu,t)}

 // cảnh thật của clip, đặt tâm máy quay vào (cx,cy), phóng z0
 const canh=(g,p,cx,cy,z0)=>{g.save();g.clip(p);const m=g.getTransform(),q=camPose(),z=q.z*z0*m.a,tx=m.e+cx*m.a,ty=m.f+cy*m.d,A=g.canvas.width,B=g.canvas.height,C={x:q.x-(tx-A/2)/z,y:q.y-(ty-B/2)/z,z};g.save();drawScene(g,A,B,C,false);drawEnv(g,A,B,C,m.a);drawTop(g,A,B,C);g.restore();g.restore()};
 const bong=(g,p,c,mo,dy,al)=>{const k=tile(g);g.save();g.shadowColor=`rgba(8,11,18,${al})`;g.shadowBlur=mo*k;g.shadowOffsetY=dy*k;fill(g,p,c);g.restore()};
 const tam=(g,s,x,y,sz,m,w=700,ls=.14,al='left')=>{phong(g,sz,w,ls);g.textAlign=al;g.textBaseline='middle';g.fillStyle=m;g.fillText(s,x,y);g.letterSpacing='0px'};
 /* ---- đèn tín hiệu: ba mắt đèn LED, sáng đỏ, vàng, xanh rồi tiêu đề hiện ---- */
 function den(g,W,H,ng,M,a,b,t,c){const on=t<.15?0:t<.3?1:2,C=['#ff2b35','#ffb020','#19e08a'],r=ng?132:165,X=ng?1600:850,bc=ng?304:440,Y=[-1,0,1].map(i=>(ng?540:960)+i*bc),w=r*2+80,y0=Y[0]-r-55,h=bc*2+r*2+110,moi=c01(.55+(t-[0,.15,.3][on])/.1);fill(g,box(0,0,W,H),'#0b0d11');
  const toa=(al)=>R_(g,X,Y[on],ng?1250:1150,[[0,C[on]+al],[.5,C[on]+'12'],[1,C[on]+'00']]);g.globalAlpha=moi;fill(g,box(0,0,W,H),toa('48'));g.globalAlpha=1;
  const p=box(X-w/2,y0,w,h,80);bong(g,p,'#15181d',90,30,.8);fill(g,p,G(g,X-w/2,0,X+w/2,0,['#2d333e','#191d24','#0f1216']));g.strokeStyle=G(g,0,y0,0,y0+h,['#ffffff40','#ffffff12','#ffffff08']);g.lineWidth=3;g.stroke(p);
  Y.forEach((y,i)=>{const s=i==on?moi:0,k=r/190;fill(g,ell(X,y,r+16),'#07080a');g.save();g.clip(ell(X,y,r));fill(g,ell(X,y,r),R_(g,X,y,r,[[0,mix('#14171c',C[i],.16)],[1,'#0b0d10']]));if(s){g.globalAlpha=s;fill(g,ell(X,y,r),R_(g,X,y,r,[[0,mix(C[i],'#ffffff',.55)],[.5,C[i]],[1,sh(C[i],-.35)]]));g.globalAlpha=1}
   for(let u=-10;u<=10;u++)for(let v=-10;v<=10;v++){const x=X+(u+(v&1)/2)*21*k,z=y+v*18.5*k;if(Math.hypot(x-X,z-y)<r-6)fill(g,ell(x,z,7.2*k),s?mix(mix('#1b1f25',C[i],.25),mix(C[i],'#ffffff',.72),s):mix('#1b1f25',C[i],.25))}fill(g,ell(X,y-r*.55,r*1.05,r*.6),s?'#ffffff1f':'#ffffff0d');g.restore();
   if(s){g.save();g.globalCompositeOperation='lighter';g.globalAlpha=s;fill(g,ell(X,y,r*2.3),R_(g,X,y,r*2.3,[[0,C[i]+'50'],[.45,C[i]+'2a'],[1,C[i]+'00']]));g.restore()}
   // mái che từng mắt đèn
   const v=new Path2D();v.arc(X,y,r+32,Math.PI*1.04,Math.PI*1.96);v.arc(X,y+24,r+11,Math.PI*1.96,Math.PI*1.04,true);v.closePath();fill(g,v,G(g,0,y-r-32,0,y,['#414956','#0e1014']))});
  const mx=ng?110:84,WC=ng?1180:530;ky(g,mx,ng?96:118,ng?130:164,'#ffffff','#b9c0ca',false,t);
  const q=xep(g,b,WC,ng?560:900,ng?250:225),hh=q.L.length*q.sz*1.12,y=(ng?610:1000)-hh/2;if(a)nhan(g,a,mx,y-(ng?52:56),ng?44:42,'#ffffff',C[on],t,WC);tieu(g,b,mx,y,WC,ng?560:900,ng?250:225,'#ffffff',t-.1)}
 const tile=g=>{const m=g.getTransform();return Math.hypot(m.a,m.b)};
 return{vanh,den}})();
function tdVeTH(g,W0,H0,D){const c=tuaDeCfg(),k=Math.min(W0,H0)/1080,W=W0/k,H=H0/k,ng=W>H,[a,b]=D.tach(tdChu()),t=tdT,E=clamp((t-(tdDai()-.12))/.12,0,1),M=THMAU[c.mauTH]||THMAU.ngoc;
 g.save();g.setTransform(k,0,0,k,0,0);TDTH[mauTuaTH](g,W,H,ng,M,a,b,t,c);g.setTransform(1,0,0,1,0,0);if(E>0){g.globalAlpha=E*E;g.fillStyle='#0f1217';g.fillRect(0,0,W0,H0)}g.restore()}
/* ---- ô chọn mẫu trong bảng Tựa đề: ảnh xem trước vẽ bằng chính tiêu đề của clip ---- */
const tuaAnh={};
function tuaThumb(k){const c=tuaDeCfg(),id=[k,c.mauTH,c.logo,c.chu||S.title].join('|');if(tuaAnh[id])return tuaAnh[id];const o=document.createElement('canvas'),g=o.getContext('2d'),t0=tdT,m0=mauTuaTH;o.width=270;o.height=480;mauTuaTH=k;tdT=.8;try{tdVe(g,270,480)}finally{tdT=t0;mauTuaTH=m0}for(const i in tuaAnh)if(i.startsWith(k+'|'))delete tuaAnh[i];return tuaAnh[id]=o.toDataURL('image/jpeg',.85)}
const tuaTHUI=c=>`<div class="styles">${Object.entries(THTD).map(([k,[n,s]])=>btn(`<img src="${tuaThumb(k)}" alt=""><b>${n}</b><span>${s}</span>`,()=>{setTuaTH(k);say('Mẫu mở đầu: '+n)},k==mauTuaTH?'on':'')).join('')}</div>`+(mauTuaTH=='vanh'?select('Màu nền',c,'mauTH',{'':'Trắng ngọc (chuẩn)',...Object.fromEntries(Object.entries(THMAU).filter(([k])=>k!='ngoc').map(([k,q])=>[k,q.n]))},()=>{save();ui()}):'')+'<small>Mẫu áp cho mọi clip của kênh Thầy Hiếu; app nhớ lựa chọn này.</small>';
