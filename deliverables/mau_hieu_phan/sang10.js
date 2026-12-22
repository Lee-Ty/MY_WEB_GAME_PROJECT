/* BẢN XEM TRƯỚC: 10 phiên bản của sedan Sang trọng. Cần STK, hpLogo (hieuphan.js). Đơn vị mét, đầu xe hướng lên.
 t: màu sơn; giua: màu dải giữa (xe hai tông); kim: viền kim loại; chi: chỉ dọc thân; noc: màu nóc hoặc 'kinh'; capo: song|doi|v|cacbon|song3; den: manh|l|dai; hau: goc|lien; luoi: doc|ngang|thoi */
const SG10=(()=>{const {shape,box,ell,fill,edge,ln,sh,lum,chu}=STK,DO='#bf1a2b';
const doi=H=>shape(H.concat(H.filter(q=>q[0]>0).map(([x,y])=>[-x,y]).reverse())),hai=f=>{f(1);f(-1)},trong=(g,P,f)=>{g.save();g.clip(P);f();g.restore()},pg=(L,r=.001)=>shape(L,r);
const G=(g,x0,y0,x1,y1,L)=>{const q=g.createLinearGradient(x0,y0,x1,y1);L.forEach(([p,c])=>q.addColorStop(p,c));return q};
const cong=(g,s,P,w,c,cap='round')=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.beginPath();g.moveTo(s*P[0],P[1]);g.bezierCurveTo(s*P[2],P[3],s*P[4],P[5],s*P[6],P[7]);g.stroke()};
const B=doi([[0,-2.19],[.42,-2.15],[.72,-2.0],[.85,-1.66],[.875,-1.1],[.855,-.3],[.86,.6],[.875,1.3],[.84,1.8],[.7,2.08],[.4,2.17],[0,2.19]]);
const K=doi([[0,-1.0],[.4,-.96],[.64,-.82],[.7,-.45],[.69,.5],[.66,1.15],[.52,1.42],[0,1.5]]),N=doi([[0,-.42],[.38,-.4],[.53,-.28],[.56,.1],[.55,.65],[.48,.92],[0,.98]]);
const GIUA=doi([[0,-2.3],[.34,-2.3],[.47,-1.72],[.58,-1.2],[.68,-.7],[.72,.2],[.69,1.1],[.6,1.6],[.5,2.3],[0,2.3]]);
const VAI=[.77,-1.72,.815,-.9,.79,.7,.785,1.74],TRU=[[.66,-.8,.6,-.6,.56,-.45,.5,-.3],[.6,1.3,.56,1.15,.52,1.02,.46,.88]];
const KIM={crom:['#6f767f','#f7f9fb','#aab0b8','#ffffff','#7c838c'],vang:['#8a6222','#fbe6a8','#c99a3e','#fff0c2','#94692a'],hong:['#8d5440','#f7cdb8','#cf8d72','#ffe1d2','#935a46'],den:['#17191d','#4d525a','#202328','#5b616a','#17191d']};
const son=(g,c)=>{const s=lum(c)>.7;return G(g,-.88,0,.88,0,s?[[0,sh(c,-.38)],[.09,sh(c,-.12)],[.28,sh(c,.7)],[.55,c],[.78,sh(c,.35)],[.92,sh(c,-.12)],[1,sh(c,-.42)]]:[[0,sh(c,-.62)],[.1,sh(c,-.15)],[.17,sh(c,.3)],[.24,sh(c,.03)],[.5,sh(c,.07)],[.74,sh(c,.02)],[.84,sh(c,.2)],[.92,sh(c,-.2)],[1,sh(c,-.66)]])};
function xe(g,a,q){const t=q.t,M=KIM[q.kim||'crom'],kim=G(g,-.9,-2.2,.9,2.2,M.map((c,i)=>[i/4,c])),toi=lum(q.giua||t)<.5,nep=toi?'#00000080':'#1a203055',sang=toi?'#ffffff3c':'#ffffffd0';
 if(lampBrake)hai(s=>{const x=s*.6,y=2.1,r=.85,z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,'rgba(255,50,40,.9)');z.addColorStop(.45,'rgba(255,50,40,.4)');z.addColorStop(1,'rgba(255,50,40,0)');g.fillStyle=z;g.fillRect(x-r,y-r,2*r,2*r)});
 hai(s=>{for(const [y,r] of [[-1.36,a],[1.37,0]]){g.save();g.translate(s*.79,y);g.rotate(r);fill(g,box(-.11,-.32,.22,.64,.08),'#101114');fill(g,box(-.02,-.25,.04,.5,.01),M[2]);g.restore()}
  const m=shape([[s*.84,-.72],[s*1.0,-.76],[s*1.07,-.66],[s*1.03,-.57],[s*.85,-.6]]),c=q.guong||t;fill(g,m,G(g,0,-.77,0,-.56,[[0,sh(c,.25)],[.5,c],[1,sh(c,-.35)]]));edge(g,m,'#1b1e24',.02);cong(g,s,[.88,-.7,.95,-.725,1.0,-.725,1.04,-.67],.018,kim)});
 fill(g,B,son(g,t));
 trong(g,B,()=>{if(q.giua){fill(g,GIUA,son(g,q.giua));edge(g,GIUA,kim,.032)}
  // ca-pô
  if(q.capo=='cacbon'){const C=doi([[0,-1.98],[.3,-1.95],[.43,-1.7],[.54,-1.3],[.6,-.8],[0,-.8]]);fill(g,C,'#1c1e23');trong(g,C,()=>{for(let i=-18;i<19;i++)for(let j=0;j<36;j++)if((((i+j)%4)+4)%4<2)fill(g,box(i*.035,-2+j*.035,.036,.036),'#31353c');fill(g,box(-.7,-2,1.4,1.3),G(g,-.6,-2,.6,-.9,[[0,'#ffffff00'],[.42,'#ffffff2e'],[.55,'#ffffff00']]))});edge(g,C,kim,.022)}
  else{const z=g.createRadialGradient(-.12,-1.5,.05,-.12,-1.5,.62);z.addColorStop(0,toi?'#ffffff42':'#ffffffcc');z.addColorStop(1,'#ffffff00');g.save();g.translate(0,-.2);g.scale(1,.9);fill(g,box(-.8,-2.4,1.6,1.7),z);g.restore();
   hai(s=>{cong(g,s,[.3,-2.02,.46,-1.7,.55,-1.3,.6,-.86],.026,nep);cong(g,s,[.33,-2.0,.49,-1.7,.58,-1.3,.63,-.86],.014,sang)});
   if(q.capo=='song'||q.capo=='song3')ln(g,0,-1.98,0,-1.02,.03,kim);if(q.capo=='song3')hai(s=>cong(g,s,[.1,-1.96,.14,-1.6,.17,-1.3,.19,-1.0],.016,kim));
   if(q.capo=='v')hai(s=>{cong(g,s,[.06,-1.98,.16,-1.65,.3,-1.3,.38,-.95],.024,nep);cong(g,s,[.085,-1.98,.185,-1.65,.325,-1.3,.405,-.95],.013,sang)});
   if(q.capo=='doi')hai(s=>{const h=doi([[0,-1.62],[.045,-1.58],[.05,-1.3],[0,-1.24]]);g.save();g.translate(s*.2,0);fill(g,h,'#101216');edge(g,h,kim,.014);g.restore()})}
  if(q.chi)hai(s=>cong(g,s,VAI,q.chiW||.035,q.chi=='kim'?kim:q.chi));
  hai(s=>{for(const y of [-.28,.62])ln(g,s*.8,y,s*.88,y,.015,nep);for(const y of [-.1,.8])ln(g,s*.835,y,s*.835,y+.12,.022,M[1])});cong(g,1,[-.58,1.56,-.3,1.6,.3,1.6,.58,1.56],.016,nep);
  fill(g,box(-1,-2.3,2,.5),G(g,0,-2.22,0,-1.86,[[0,'#0508104d'],[1,'#05081000']]));fill(g,box(-1,1.85,2,.45),G(g,0,1.88,0,2.22,[[0,'#05081000'],[1,'#05081055']]));
  chu(g,'THẦY HIẾU',0,1.78,.175,q.chuMau||(toi?M[1]:M[0]),{max:.84})});
 // lưới tản nhiệt
 const R=shape([[-.27,-2.175],[.27,-2.175],[.23,-2.035],[-.23,-2.035]],.03);fill(g,R,'#0e1014');trong(g,R,()=>{if(q.luoi=='ngang')for(let i=0;i<3;i++)ln(g,-.3,-2.15+i*.045,.3,-2.15+i*.045,.014,M[1]);else if(q.luoi=='thoi')for(let i=-7;i<8;i++){ln(g,i*.06,-2.2,i*.06+.16,-2.02,.011,M[1]);ln(g,i*.06,-2.2,i*.06-.16,-2.02,.011,M[1])}else for(let i=-6;i<7;i++)ln(g,i*.04,-2.2,i*.04,-2.0,.014,M[1])});edge(g,R,kim,.026);
 // kính, cột, nóc
 fill(g,K,G(g,-.7,-1,.7,1.5,[[0,'#3a4b5f'],[.4,'#18222f'],[1,'#0c1119']]));trong(g,K,()=>{for(const [x,w,c] of [[-.75,.18,'#d2e6fa3c'],[-.48,.06,'#d2e6fa30']])fill(g,pg([[x-.94,1.5],[x+w-.94,1.5],[x+w+.8,-1.1],[x+.8,-1.1]]),c)});edge(g,K,kim,.05);edge(g,K,'#0d1219',.012);
 const nk=q.noc=='kinh',nc=nk?'#12161d':q.noc||t,cot=q.cot||(nk?t:nc);hai(s=>{for(const P of TRU){cong(g,s,P,.085,sh(cot,-.45));cong(g,s,P,.062,cot)}ln(g,s*.56,.3,s*.69,.3,.045,'#0b0e13')});
 fill(g,N,nk?G(g,-.5,-.4,.5,.95,[[0,'#465466'],[.35,'#171c24'],[1,'#080a0e']]):son(g,nc));if(nk)trong(g,N,()=>{fill(g,pg([[-.7,.2],[-.45,.2],[.1,-.5],[-.15,-.5]]),'#d2e6fa30')});edge(g,N,kim,q.vienN||.028);
 // đèn trước
 trong(g,B,()=>hai(s=>{const f=shape([[s*.4,-2.12],[s*.68,-2.0],[s*.81,-1.74],[s*.83,-1.56],[s*.75,-1.76],[s*.62,-1.93]]);if(q.den=='manh'||!q.den){fill(g,f,'#fff3c6');edge(g,f,'#23272e',.02)}else{const h=pg([[s*.37,-2.2],[s*.72,-2.1],[s*.92,-1.75],[s*.9,-1.46],[s*.74,-1.7],[s*.58,-1.89],[s*.38,-1.99]],.03);fill(g,h,'#1a1e25');edge(g,h,kim,.014);
   if(q.den=='l'){cong(g,s,[.44,-2.075,.64,-2.0,.77,-1.8,.805,-1.56],.045,'#fff3c6');cong(g,s,[.46,-2.0,.56,-1.95,.62,-1.9,.66,-1.84],.035,'#ffe9a0')}else for(const [x,y] of [[.48,-2.03],[.6,-1.96],[.69,-1.85],[.76,-1.72]]){fill(g,ell(s*x,y,.048),'#fff3c6');edge(g,ell(s*x,y,.048),M[1],.012)}}
  // đèn sau
  const d=shape(q.hau=='lien'?[[s*.3,2.085],[s*.6,2.03],[s*.76,1.84],[s*.95,1.82],[s*.95,2.3],[s*.3,2.3]]:[[s*.38,2.06],[s*.64,2.0],[s*.78,1.76],[s*.95,1.74],[s*.95,2.3],[s*.38,2.3]],.04);edge(g,d,toi||lum(t)<.5?M[1]:'#23272e',.05);fill(g,d,lampBrake?'#ff3527':'#b3121f');if(lampBrake)fill(g,ell(s*.58,2.09,.2,.035),'#ffe9e2');edge(g,d,'#4d090f',.016)}));
 if(q.hau=='lien'){const p=box(-.36,2.085,.72,.05,.015);edge(g,p,'#23272e',.02);fill(g,p,lampBrake?'#ff3527':'#b3121f')}else ln(g,-.34,2.11,.34,2.11,.022,kim);
 edge(g,B,'#14171c',.03);
 if(lum(nc)>.7)hpLogo(g,0,.28,.98);else{const d=ell(0,.28,.515);fill(g,d,'#ffffff');edge(g,d,kim,.04);hpLogo(g,0,.28,.92)}}
const V=[
 {t:'#f8f7f3',kim:'vang',chi:'kim',guong:'#f8f7f3',capo:'song3',luoi:'doc',vienN:.04},
 {t:'#14161b',kim:'crom',chi:DO,guong:'#14161b',noc:'#f6f6f4',cot:'#14161b',capo:'song',den:'l',hau:'lien',luoi:'doc'},
 {t:'#6b0f1c',kim:'vang',chi:'kim',noc:'#f3ead8',cot:'#6b0f1c',capo:'v',den:'l',luoi:'thoi',vienN:.04},
 {t:'#17191f',giua:'#c3c8cf',kim:'crom',noc:'#f1f2f4',cot:'#c3c8cf',guong:'#17191f',capo:'song',den:'dai',hau:'lien',luoi:'doc'},
 {t:'#17191f',giua:'#b01727',kim:'vang',noc:'#17191f',cot:'#b01727',guong:'#17191f',capo:'song3',den:'l',luoi:'doc',vienN:.04},
 {t:'#16305f',kim:'crom',chi:'kim',noc:'#f6f6f4',cot:'#16305f',capo:'v',den:'dai',hau:'lien',luoi:'ngang'},
 {t:'#b9bfc7',kim:'den',chi:DO,guong:'#1c1e23',noc:'kinh',capo:'cacbon',den:'l',hau:'lien',luoi:'thoi',chuMau:DO},
 {t:'#d9c19a',giua:'#f6efe1',kim:'vang',noc:'#f6efe1',guong:'#d9c19a',capo:'v',luoi:'ngang',vienN:.04},
 {t:'#12402f',kim:'vang',chi:'kim',noc:'#f3ead8',cot:'#12402f',capo:'song',den:'dai',luoi:'doc',vienN:.04},
 {t:'#f7f6f3',giua:'#17191f',kim:'hong',noc:'#17191f',cot:'#17191f',guong:DO,capo:'v',den:'l',hau:'lien',luoi:'thoi',chi:DO,vienN:.04}];
return V.map(q=>(g,a)=>xe(g,a,q))})();
const SGTEN=['Ngọc trai vàng','Đen piano','Rượu vang','Bạc đen','Đỏ đen','Xanh hoàng gia','Bạc cacbon','Sâm banh','Lục bảo','Trắng đen đồng'];
{const f=MODEL.car;MODEL.car=(g,w,l,col,a,o)=>{const m=/^d(\d+)$/.exec(o&&o.v&&o.v.skin||'');if(!m)return f(g,w,l,col,a,o);g.save();g.lineJoin='round';SG10[m[1]-1](g,a||0);g.restore()}}
