/* BẢN XEM TRƯỚC: 5 phong cách ô tô con chính Hiếu Phan. Đơn vị mét, đầu xe hướng lên (−y), khung 4,4 × 1,9 như xe trong app. Cần hpLogo (hieuphan.js), STK. */
const X5=(()=>{const {shape,box,ell,fill,edge,ln}=STK,DO='#bf1a2b',DEN='#15161a';
const G=(g,x0,y0,x1,y1,L)=>{const q=g.createLinearGradient(x0,y0,x1,y1);L.forEach(([p,c])=>q.addColorStop(p,c));return q};
const doi=H=>shape(H.concat(H.filter(q=>q[0]>0).map(([x,y])=>[-x,y]).reverse()));       // nửa phải, cong mượt
const da=(H,r)=>shape(H.concat(H.filter(q=>q[0]>0).map(([x,y])=>[-x,y]).reverse()),r);  // nửa phải, góc bo r
const hai=f=>{f(1);f(-1)};
const da1=L=>shape(L,.04);
const trong=(g,P,f)=>{g.save();g.clip(P);f();g.restore()};
const cong=(g,s,P,w,c)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(s*P[0],P[1]);g.bezierCurveTo(s*P[2],P[3],s*P[4],P[5],s*P[6],P[7]);g.stroke()};
const banh=(g,X,yf,yr,w,h,a,mam)=>hai(s=>{for(const [y,r] of [[yf,a],[yr,0]]){g.save();g.translate(s*X,y);g.rotate(r);fill(g,box(-w/2,-h/2,w,h,.09),'#101114');for(let i=-3;i<=3;i++)ln(g,-w*.4,i*h/8,w*.4,i*h/8,.012,'#33363c');if(mam)fill(g,box(-w*.12,-h*.4,w*.24,h*.8,.03),mam);g.restore()}});
// đèn: kính trước vàng nhạt, kính sau đỏ; phanh thì sáng bừng và hắt đỏ ra sau
const quangPhanh=(g,X,y,r=.85)=>{if(lampBrake)hai(s=>{const x=s*X,q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,50,40,.9)');q.addColorStop(.45,'rgba(255,50,40,.4)');q.addColorStop(1,'rgba(255,50,40,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)})};
const hau=(g,P,x,y)=>{fill(g,P,lampBrake?'#ff3527':'#a5121c');if(lampBrake){g.save();g.clip(P);g.globalAlpha*=.75;fill(g,ell(x,y-.06,.2,.05),'#ffe9e2');g.restore()}};
const kinhBong=(g,P,v=[])=>{const [x0,y0,x1,y1]=P.b;fill(g,P,G(g,x0,y0,x1,y1,[[0,'#3a4b5f'],[.4,'#18222f'],[1,'#0c1119']]));trong(g,P,()=>{for(const [x,w,a] of v){g.fillStyle=`rgba(210,230,250,${a})`;g.beginPath();g.moveTo(x,y1);g.lineTo(x+w,y1);g.lineTo(x+w+(y1-y0)*.7,y0);g.lineTo(x+(y1-y0)*.7,y0);g.fill()}})};

/* 1. SANG TRỌNG: sedan trắng ngọc, viền kính crôm, đèn mảnh, chỉ đỏ chạy dọc vai xe */
function sang(g,a){quangPhanh(g,.6,2.1);banh(g,.79,-1.36,1.37,.22,.64,a,'#8f959e');
 hai(s=>{const m=shape([[s*.84,-.72],[s*1.0,-.76],[s*1.07,-.66],[s*1.03,-.57],[s*.85,-.6]]);fill(g,m,G(g,s*.84,0,s*1.07,0,[[0,'#c9ccd1'],[1,'#ffffff']]));edge(g,m,'#5c6169',.02)});
 const B=doi([[0,-2.19],[.42,-2.15],[.72,-2.0],[.85,-1.66],[.875,-1.1],[.855,-.3],[.86,.6],[.875,1.3],[.84,1.8],[.7,2.08],[.4,2.17],[0,2.19]]);
 fill(g,B,G(g,-.88,0,.88,0,[[0,'#a9adb4'],[.1,'#e4e6e9'],[.3,'#ffffff'],[.7,'#fbfbfa'],[.9,'#dcdee2'],[1,'#989da5']]));
 trong(g,B,()=>{fill(g,box(-1,-2.3,2,.5),G(g,0,-2.25,0,-1.8,[[0,'#7d838c88'],[1,'#ffffff00']]));fill(g,box(-1,1.8,2,.5),G(g,0,1.8,0,2.25,[[0,'#ffffff00'],[1,'#7d838c99']]));
  hai(s=>{cong(g,s,[.3,-2.02,.46,-1.7,.55,-1.3,.6,-.86],.028,'#9499a1');cong(g,s,[.33,-2.0,.49,-1.7,.58,-1.3,.63,-.86],.02,'#ffffff');
   cong(g,s,[.74,-1.72,.8,-.9,.775,.7,.77,1.72],.045,DO);for(const y of [-.28,.62])ln(g,s*.8,y,s*.87,y,.016,'#8d929a')});
  ln(g,-.36,-2.04,.36,-2.04,.02,'#9499a1');ln(g,-.6,1.63,.6,1.63,.018,'#8d929a')});
 fill(g,box(-.26,-2.17,.52,.075,.03),'#23262c');
 const K=doi([[0,-1.0],[.4,-.96],[.64,-.82],[.7,-.45],[.69,.5],[.66,1.15],[.52,1.42],[0,1.5]]);edge(g,K,'#c7ccd3',.06);kinhBong(g,K,[[-.75,.16,.2],[-.5,.06,.16]]);
 const N=doi([[0,-.42],[.38,-.4],[.53,-.28],[.56,.1],[.55,.65],[.48,.92],[0,.98]]);hai(s=>{for(const P of [[.66,-.8,.6,-.6,.56,-.45,.5,-.3],[.6,1.3,.56,1.15,.52,1.02,.46,.88]])cong(g,s,P,.07,'#eceef0');ln(g,s*.56,.3,s*.69,.3,.05,'#0b0e13')});
 fill(g,N,G(g,-.55,0,.55,0,[[0,'#d3d6da'],[.25,'#ffffff'],[.8,'#fdfdfc'],[1,'#cdd0d5']]));edge(g,N,'#9ba0a8',.018);
 trong(g,B,()=>hai(s=>{const f=shape([[s*.4,-2.12],[s*.68,-2.0],[s*.81,-1.74],[s*.83,-1.56],[s*.75,-1.76],[s*.62,-1.93]]);fill(g,f,'#fff1b8');edge(g,f,'#5c6169',.018);const t=da1([[s*.34,2.06],[s*.64,2.0],[s*.78,1.76],[s*.95,1.74],[s*.95,2.3],[s*.34,2.3]]);hau(g,t,s*.58,2.11);edge(g,t,'#5c0a10',.018)}));
 fill(g,box(-.36,2.11,.72,.035,.01),lampBrake?'#ff3527':'#a5121c');edge(g,B,'#4b5058',.025);hpLogo(g,0,.28,1.0)}

/* 2. THỂ THAO: coupe đỏ, vè nở, hốc gió ca-pô, cánh gió sau, nóc đĩa trắng kiểu số báo danh xe đua */
function thethao(g,a){quangPhanh(g,.56,2.02);banh(g,.83,-1.34,1.3,.27,.68,a,'#d9b13c');
 hai(s=>{const m=shape([[s*.7,-.42],[s*.98,-.56],[s*1.06,-.46],[s*1.0,-.36],[s*.72,-.32]]);fill(g,m,DEN)});
 fill(g,box(-.74,-2.2,1.48,.2,.06),DEN);
 const B=doi([[0,-2.17],[.34,-2.14],[.62,-2.02],[.82,-1.78],[.93,-1.4],[.88,-1.0],[.76,-.45],[.77,.3],[.92,.95],[.945,1.4],[.86,1.85],[.66,2.06],[0,2.1]]);
 fill(g,B,G(g,-.95,0,.95,0,[[0,'#6d0a15'],[.14,'#b41526'],[.3,'#e6394b'],[.42,'#c81e31'],[.72,'#bf1a2b'],[.88,'#a01222'],[1,'#5f0711']]));
 trong(g,B,()=>{hai(s=>{cong(g,s,[.2,-2.1,.36,-1.6,.5,-1.0,.5,-.6],.03,'#7a0c18');cong(g,s,[.86,-1.5,.82,-1.1,.72,-.8,.66,-.5],.05,'#f2707c66');
   const h=shape([[s*.17,-1.5],[s*.38,-1.36],[s*.42,-1.02],[s*.2,-1.14]],.05);fill(g,h,'#15161a');for(const y of [-1.33,-1.2])ln(g,s*.2,y,s*.39,y+.1,.02,'#565a62');
   const c=shape([[s*.77,.36],[s*.9,.86],[s*.8,.94],[s*.7,.62]],.04);fill(g,c,DEN)});
  g.fillStyle='#fffdf6';g.fillRect(-.12,-2.3,.07,4.6);g.fillRect(.05,-2.3,.07,4.6)});
 const K=doi([[0,-.72],[.34,-.68],[.58,-.5],[.63,-.1],[.6,.6],[.5,1.12],[.3,1.36],[0,1.4]]);kinhBong(g,K,[[-.62,.12,.26],[-.4,.05,.2]]);edge(g,K,'#15161a',.04);
 const N=doi([[0,-.2],[.36,-.18],[.5,-.05],[.53,.3],[.5,.72],[.4,.94],[0,.98]]);hai(s=>{cong(g,s,[.56,-.5,.52,-.35,.48,-.2,.44,-.08],.07,'#a51525');cong(g,s,[.5,1.12,.46,1.02,.42,.94,.38,.86],.07,'#a51525')});fill(g,N,'#1b1d22');edge(g,N,'#000',.02);
 hai(s=>{const f=shape([[s*.48,-2.02],[s*.74,-1.82],[s*.86,-1.5],[s*.8,-1.52],[s*.6,-1.8]]);fill(g,f,'#fff4c9');edge(g,f,'#2a0508',.03)});
 trong(g,B,()=>fill(g,box(-1,1.87,2,.4),'#15161a'));hai(s=>{hau(g,box(s*.52-.22,1.91,.44,.11,.05),s*.52,1.98);if(!lampBrake)fill(g,box(s*.52-.2,1.93,.4,.03,.01),'#ff5a50')});
 // cánh gió: bóng đổ rồi tấm cánh
 fill(g,box(-.84,1.58,1.68,.22,.06),'#00000055');fill(g,box(-.9,1.5,1.8,.22,.05),G(g,0,1.5,0,1.72,[[0,'#3a3d45'],[.5,'#17181c'],[1,'#0c0d10']]));hai(s=>{const q=box(s*.89-.035,1.46,.07,.31,.03);fill(g,q,'#fffdf6');edge(g,q,'#15161a',.02);ln(g,s*.45,1.43,s*.45,1.52,.06,'#111')});
 edge(g,B,'#3a040b',.025);hpLogo(g,0,.4,.94,{nen:'#ffffff',le:1.1})}

/* 3. ĐỊA HÌNH: SUV vuông vức màu ghi xám, nóc trắng có giá nóc, ốp vè đen, đèn trợ sáng, bánh dự phòng, móc kéo đỏ */
function diahinh(g,a){quangPhanh(g,.68,1.9);banh(g,.83,-1.34,1.22,.3,.8,a);
 hai(s=>{fill(g,box(s*.97-.1,-.74,.2,.2,.04),DEN)});
 fill(g,box(-.8,-2.2,1.6,.32,.07),'#202227');hai(s=>{fill(g,box(s*.42-.05,-2.24,.1,.16,.03),DO)});
 fill(g,box(-.78,1.78,1.56,.2,.05),'#202227');
 const B=da([[0,-2.04],[.74,-2.04],[.82,-1.9],[.85,-.8],[.85,1.82],[.78,1.9],[0,1.9]],.1);
 fill(g,B,G(g,-.85,0,.85,0,[[0,'#3d4149'],[.12,'#5a5f69'],[.3,'#7b818c'],[.6,'#6d737e'],[.88,'#545963'],[1,'#34373e']]));
 edge(g,B,'#16181c',.03);hai(s=>{for(const y of [-1.34,1.22]){const v=box(s*.86-.13,y-.5,.26,1,.1);fill(g,v,'#1d1f24');edge(g,v,'#0c0d10',.02);for(const d of [-.36,0,.36])fill(g,ell(s*.86,y+d,.022),'#6b7079')}});
 const C=da([[0,-1.9],[.46,-1.9],[.5,-1.8],[.54,-1.02],[0,-1.02]],.06);fill(g,C,DO);edge(g,C,'#5f0711',.025);ln(g,-.2,-1.8,-.22,-1.1,.02,'#7d0d1a');ln(g,.2,-1.8,.22,-1.1,.02,'#7d0d1a');
 hai(s=>fill(g,box(s*.62-.06,-1.5,.1,.26,.02),'#24262b'));
 const KT=da([[0,-.98],[.6,-.98],[.7,-.64],[0,-.6]],.04);kinhBong(g,KT,[[-.5,.1,.25],[-.34,.04,.2]]);
 hai(s=>{for(const [y,h] of [[-.56,.6],[.1,.62],[.78,.72]])fill(g,box(s*.765-.045,y,.09,h,.02),'#141a23')});
 const N=box(-.69,-.6,1.38,2.22,.12);fill(g,N,G(g,-.69,0,.69,0,[[0,'#cfd1d4'],[.2,'#ffffff'],[.8,'#fbfaf6'],[1,'#c5c8cc']]));edge(g,N,'#33363c',.03);
 for(const y of [-.36,1.08,1.36]){ln(g,-.6,y+.035,.6,y+.035,.05,'#0000002e');ln(g,-.6,y,.6,y,.055,'#26282e')}hai(s=>{ln(g,s*.62,-.46,s*.62,1.5,.075,'#17181c');ln(g,s*.61,-.44,s*.61,1.48,.018,'#6b7079')});
 const L=box(-.5,-.68,1,.15,.05);fill(g,L,'#17181c');for(let i=0;i<6;i++)fill(g,box(-.46+i*.155,-.655,.135,.1,.03),'#fff0b5');
 hai(s=>{const f=box(s*.64-.13,-2.06,.26,.17,.05);fill(g,f,'#fff0b5');edge(g,f,'#17181c',.035);const t=box(s*.67-.12,1.7,.24,.15,.03);hau(g,t,s*.67,1.83);edge(g,t,'#17181c',.035)});
 fill(g,box(-.36,1.86,.72,.3,.1),'#101114');for(let i=-5;i<=5;i++)ln(g,i*.06,1.9,i*.06,2.12,.014,'#3a3d44');fill(g,box(-.2,2.1,.4,.05,.02),DO);
 hpLogo(g,0,.36,1.04)}

/* 4. HOẠT HÌNH: tròn trịa, nét viền dày, hai mảng đỏ và kem, mắt đèn to, cản cười */
function hoathinh(g,a){quangPhanh(g,.58,1.98);const I='#2a1a1c',W=.075;banh(g,.8,-1.2,1.22,.3,.66,a);
 hai(s=>{const m=ell(s*.96,-.66,.12,.13);fill(g,m,DO);edge(g,m,I,W)});
 const B=doi([[0,-2.1],[.45,-2.06],[.78,-1.78],[.86,-1.2],[.86,0],[.87,1.2],[.8,1.76],[.5,2.06],[0,2.1]]);fill(g,B,'#d62336');
 trong(g,B,()=>{fill(g,doi([[0,-3],[.2,-3],[.34,-2.1],[.36,-1.5],[.5,-1.0],[0,-.9]]),'#fff6e6');fill(g,box(.6,-2.2,.4,4.4),'#a8162699');fill(g,box(-1,1.72,2,.6),'#fff6e6');fill(g,ell(-.67,-1.28,.05,.3),'#ffffffb0');fill(g,ell(-.67,-.86,.045,.06),'#ffffffb0')});
 cong(g,1,[-.26,-1.84,-.16,-1.7,.16,-1.7,.26,-1.84],.06,I);
 edge(g,B,I,W);
 const K=doi([[0,-1.02],[.44,-.96],[.67,-.74],[.71,-.2],[.71,.7],[.66,1.22],[.42,1.46],[0,1.5]]);fill(g,K,'#3e6f96');trong(g,K,()=>{for(const [x,w] of [[-.52,.14],[-.3,.06]]){g.fillStyle='#b9e2f5';g.beginPath();g.moveTo(x,-.5);g.lineTo(x+w,-.5);g.lineTo(x+w+.22,-1.1);g.lineTo(x+.22,-1.1);g.fill()}});edge(g,K,I,W);
 hai(s=>{ln(g,s*.6,-.78,s*.5,-.5,.1,I);ln(g,s*.58,1.24,s*.5,1.0,.1,I);ln(g,s*.6,.28,s*.7,.28,.08,I)});
 const N=doi([[0,-.58],[.42,-.55],[.59,-.38],[.61,.28],[.59,.95],[.42,1.12],[0,1.15]]);fill(g,N,'#fffaf0');trong(g,N,()=>fill(g,box(.5,-.7,.3,2),'#e9dcc6'));edge(g,N,I,W);
 hai(s=>{const e=ell(s*.6,-1.83,.2,.19);fill(g,e,'#fff3bf');fill(g,ell(s*.6,-1.88,.12,.1),'#ffffff');edge(g,e,I,W)});
 hai(s=>{hau(g,ell(s*.58,1.9,.19,.12),s*.58,1.95);edge(g,ell(s*.58,1.9,.19,.12),I,.06)});hpLogo(g,0,.28,1.0)}

/* 5. TƯƠNG LAI: xe điện thân liền khối trắng mờ, vòm kính đen một tấm, viền đèn đỏ, logo phát sáng */
function tuonglai(g,a){quangPhanh(g,.5,2.1);banh(g,.78,-1.4,1.42,.2,.62,a);
 hai(s=>fill(g,shape([[s*.8,-.8],[s*1.02,-.74],[s*1.02,-.69],[s*.8,-.7]],.02),'#23262c'));
 const B=doi([[0,-2.2],[.5,-2.12],[.8,-1.82],[.88,-1.2],[.87,0],[.88,1.3],[.83,1.84],[.6,2.12],[0,2.19]]);
 fill(g,B,G(g,-.88,0,.88,0,[[0,'#8d95a1'],[.14,'#cfd6de'],[.35,'#f4f7fa'],[.65,'#eef2f6'],[.88,'#c2cad4'],[1,'#7d8591']]));
 hai(s=>{cong(g,s,[.6,-2.0,.82,-1.4,.78,-.4,.78,.3],.02,'#9aa3af');for(const y of [-1.4,1.42]){const v=box(s*.82-.06,y-.36,.12,.72,.05);trong(g,B,()=>fill(g,v,'#3a3f48'))}});
 const R=doi([[0,-1.62],[.36,-1.54],[.63,-1.12],[.72,-.4],[.72,.6],[.64,1.36],[.42,1.78],[0,1.86]]);
 g.save();g.shadowColor='#ff2a3c';g.shadowBlur=.12*Math.hypot(g.getTransform().a,g.getTransform().b);edge(g,R,DO,.085);g.restore();edge(g,R,'#ff6571',.025);
 fill(g,R,G(g,-.6,-1.5,.6,1.8,[[0,'#39424f'],[.3,'#14181f'],[.7,'#0b0d11'],[1,'#222831']]));
 trong(g,R,()=>{g.fillStyle='rgba(200,225,250,.16)';g.beginPath();g.moveTo(-.8,-.5);g.lineTo(.3,-1.8);g.lineTo(.62,-1.8);g.lineTo(-.8,-.12);g.fill();g.fillStyle='rgba(200,225,250,.08)';g.beginPath();g.moveTo(-.8,.1);g.lineTo(.85,-1.75);g.lineTo(.9,-1.6);g.lineTo(-.8,.25);g.fill();cong(g,1,[-.7,-.5,-.3,-.66,.3,-.66,.7,-.5],.018,'#4a5360');cong(g,1,[-.68,1.12,-.3,1.24,.3,1.24,.68,1.12],.018,'#4a5360')});
 // dải đèn liền trước, sau
 const dai=(y,k,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-.74,y-k*.2);g.quadraticCurveTo(-.5,y,0,y+k*.04);g.quadraticCurveTo(.5,y,.74,y-k*.2);g.stroke()};
 dai(-2.04,-1,'#3b424d',.11);dai(-2.04,-1,'#fff6d2',.06);if(lampBrake)hai(s=>hau(g,box(s*.5-.2,2.0,.4,.08,.03),s*.5,2.1,.85));dai(2.04,1,'#3a0509',.12);dai(2.04,1,lampBrake?'#ff3527':'#c4152a',.07);if(lampBrake)dai(2.04,1,'#ffe0da',.025);
 edge(g,B,'#4d545f',.022);hpLogo(g,0,.3,1.1,{nen:'#ffffff',le:1.08})}
return[sang,thethao,diahinh,hoathinh,tuonglai]})();
const X5TEN=['Sang trọng','Thể thao','Địa hình','Hoạt hình','Tương lai'];
{const f=MODEL.car;MODEL.car=(g,w,l,col,a,o)=>{const m=/^x([1-5])$/.exec(o&&o.v&&o.v.skin||'');if(!m)return f(g,w,l,col,a,o);g.save();g.lineJoin='round';X5[m[1]-1](g,a||0);g.restore()}}
