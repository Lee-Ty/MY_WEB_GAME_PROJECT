/* BẢN XEM TRƯỚC: sedan mẫu 1, 10 mẫu chủ đề đào tạo lái xe. Cần STK, hpLogo (hieuphan.js). Đơn vị mét, đầu xe hướng lên. */
const DT10=(()=>{const {shape,box,ell,fill,edge,ln,mix,chu}=STK,DO='#bf1a2b',DEN='#17191e',TR='#ffffff',VANG='#f4b61a';
const doi=H=>shape(H.concat(H.filter(q=>q[0]>0).map(([x,y])=>[-x,y]).reverse())),hai=f=>{f(1);f(-1)},trong=(g,P,f)=>{g.save();g.clip(P);f();g.restore()},pg=(L,r=.001)=>shape(L,r);
const G=(g,x0,y0,x1,y1,L)=>{const q=g.createLinearGradient(x0,y0,x1,y1);L.forEach(([p,c])=>q.addColorStop(p,c));return q};
const cong=(g,s,P,w,c,cap='round')=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.beginPath();g.moveTo(s*P[0],P[1]);g.bezierCurveTo(s*P[2],P[3],s*P[4],P[5],s*P[6],P[7]);g.stroke()};
const B=doi([[0,-2.19],[.42,-2.15],[.72,-2.0],[.85,-1.66],[.875,-1.1],[.855,-.3],[.86,.6],[.875,1.3],[.84,1.8],[.7,2.08],[.4,2.17],[0,2.19]]);
const K=doi([[0,-1.0],[.4,-.96],[.64,-.82],[.7,-.45],[.69,.5],[.66,1.15],[.52,1.42],[0,1.5]]),N=doi([[0,-.42],[.38,-.4],[.53,-.28],[.56,.1],[.55,.65],[.48,.92],[0,.98]]);
const CAPO=pg([[-.33,-2.04],[.33,-2.04],[.47,-1.72],[.56,-1.3],[.62,-.8],[-.62,-.8],[-.56,-1.3],[-.47,-1.72]],.05),COP=pg([[-.62,1.4],[.62,1.4],[.6,1.95],[-.6,1.95]],.05);
const VAI=[.76,-1.78,.81,-.9,.79,.7,.78,1.8],TRU=[[.66,-.8,.6,-.6,.56,-.45,.5,-.3],[.6,1.3,.56,1.15,.52,1.02,.46,.88]];
const guong=s=>shape([[s*.84,-.72],[s*1.0,-.76],[s*1.07,-.66],[s*1.03,-.57],[s*.85,-.6]]);
// khung chung. q: than màu thân, guong, ve(g) hình trang trí nằm dưới kính và đèn
function xe(g,a,q){const t=q.than,toi=STK.lum(t)<.5;
 if(lampBrake)hai(s=>{const x=s*.6,y=2.1,r=.85,z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,'rgba(255,50,40,.9)');z.addColorStop(.45,'rgba(255,50,40,.4)');z.addColorStop(1,'rgba(255,50,40,0)');g.fillStyle=z;g.fillRect(x-r,y-r,2*r,2*r)});
 hai(s=>{for(const [y,r] of [[-1.36,a],[1.37,0]]){g.save();g.translate(s*.79,y);g.rotate(r);fill(g,box(-.11,-.32,.22,.64,.08),'#101114');fill(g,box(-.016,-.25,.032,.5,.01),'#7d838c');g.restore()}const m=guong(s);fill(g,m,q.guong||t);edge(g,m,'#2b2f36',.025)});
 fill(g,B,t);trong(g,B,()=>{hai(s=>cong(g,s,[.3,-2.02,.46,-1.7,.55,-1.3,.6,-.86],.024,toi?'#00000066':'#0a122055'));q.ve(g);
  // khối bóng phủ lên cả hoa văn cho liền thân xe
  fill(g,box(-1,-2.3,2,4.6),G(g,-.88,0,.88,0,[[0,'#0a122052'],[.13,'#0a12201c'],[.3,'#ffffff30'],[.5,'#ffffff08'],[.78,'#ffffff00'],[.9,'#0a12201c'],[1,'#0a122058']]));fill(g,box(-1,-2.3,2,.45),G(g,0,-2.25,0,-1.88,[[0,'#0a122055'],[1,'#0a122000']]));fill(g,box(-1,1.85,2,.45),G(g,0,1.88,0,2.25,[[0,'#0a122000'],[1,'#0a122055']]));
  hai(s=>{for(const y of [-.28,.62])ln(g,s*.8,y,s*.88,y,.015,'#0a122066')});ln(g,-.6,1.5,.6,1.5,.015,'#0a122055')});
 fill(g,K,G(g,-.7,-1,.7,1.5,[[0,'#3a4b5f'],[.4,'#18222f'],[1,'#0c1119']]));trong(g,K,()=>{for(const [x,w,c] of [[-.75,.18,'#d2e6fa38'],[-.48,.06,'#d2e6fa2c']])fill(g,pg([[x-.94,1.5],[x+w-.94,1.5],[x+w+.8,-1.1],[x+.8,-1.1]]),c)});edge(g,K,'#0d1219',.03);
 hai(s=>{for(const P of TRU)cong(g,s,P,.07,q.cot||mix(t,'#ffffff',toi?.1:.3));ln(g,s*.56,.3,s*.69,.3,.045,'#0b0e13')});
 fill(g,N,G(g,-.55,0,.55,0,[[0,'#d6d9dd'],[.22,'#ffffff'],[.8,'#fdfdfc'],[1,'#d0d3d8']]));edge(g,N,q.vienN||'#8d929a',q.vienN?.045:.02);
 trong(g,B,()=>hai(s=>{const f=shape([[s*.4,-2.12],[s*.68,-2.0],[s*.81,-1.74],[s*.83,-1.56],[s*.75,-1.76],[s*.62,-1.93]]),d=shape([[s*.36,2.06],[s*.64,2.0],[s*.78,1.78],[s*.95,1.76],[s*.95,2.3],[s*.36,2.3]],.04);fill(g,f,'#fff1b8');edge(g,f,'#2b2f36',.022);edge(g,d,TR,.075);fill(g,d,lampBrake?'#ff3527':'#b3121f');if(lampBrake)trong(g,d,()=>fill(g,ell(s*.58,2.07,.2,.04),'#ffe9e2'));edge(g,d,'#4d090f',.02)}));
 edge(g,B,'#23272e',.035);hpLogo(g,0,.28,.98)}
const sole=(g,x0,y0,x1,y1,w,c1,c2,k=1)=>{const p=box(x0,y0,x1-x0,y1-y0,.02);fill(g,p,c1);trong(g,p,()=>{const h=(y1-y0);for(let x=x0-h;x<x1+h;x+=2*w)fill(g,pg([[x,y1],[x+w,y1],[x+w+k*h,y0],[x+k*h,y0]]),c2)})};
const ten=(g,c,y=1.73,z=.21)=>chu(g,'THẦY HIẾU',0,y,z,c,{max:.98});
const L=[
 // 1. Xe tập lái: biển TẬP LÁI trên ca-pô
 g=>a=>xe(g,a,{than:'#fbfbfa',guong:DO,ve(g){hai(s=>cong(g,s,[.8,-2.2,.84,-.9,.83,.7,.82,2.2],.2,DO,'butt'));const p=box(-.5,-1.62,1,.42,.07);fill(g,p,DO);edge(g,box(-.465,-1.585,.93,.35,.05),TR,.022);chu(g,'TẬP LÁI',0,-1.395,.265,TR,{max:.84});ten(g,DO)}}),
 // 2. Học viện: xanh đậm, huy hiệu mũ cử nhân, viền vàng
 g=>a=>xe(g,a,{than:'#1b3260',guong:'#e2b04a',cot:'#27427a',vienN:'#e2b04a',ve(g){hai(s=>cong(g,s,VAI,.05,'#e2b04a'));const K=pg([[-.4,-1.86],[0,-1.94],[.4,-1.86],[.4,-1.45],[.24,-1.2],[0,-1.07],[-.24,-1.2],[-.4,-1.45]],.05);fill(g,K,'#fbfbfa');edge(g,K,'#e2b04a',.05);
  fill(g,pg([[-.17,-1.5],[.17,-1.5],[.17,-1.33],[0,-1.26],[-.17,-1.33]],.02),'#1b3260');fill(g,pg([[0,-1.76],[.33,-1.6],[0,-1.44],[-.33,-1.6]]),'#1b3260');ln(g,.25,-1.6,.27,-1.36,.03,DO);fill(g,ell(.27,-1.34,.04,.055),DO);ten(g,'#f0c667')}}),
 // 3. Chữ L người học lái
 g=>a=>xe(g,a,{than:'#fbfbfa',guong:DEN,ve(g){fill(g,pg([[-1,1.2],[1,.6],[1,2.3],[-1,2.3]]),DO);fill(g,pg([[-1,1.06],[1,.46],[1,.53],[-1,1.13]]),DEN);hai(s=>fill(g,pg([[s*.52,-2.3],[s*1,-2.3],[s*1,-1.2]]),DO));const p=box(-.35,-1.82,.7,.74,.07);fill(g,p,TR);edge(g,p,DO,.055);fill(g,pg([[-.17,-1.7],[.0,-1.7],[.0,-1.36],[.2,-1.36],[.2,-1.2],[-.17,-1.2]],.012),DO);ten(g,TR,1.74)}}),
 // 4. Vô lăng
 g=>a=>xe(g,a,{than:'#d4d8de',guong:DO,ve(g){hai(s=>{cong(g,s,VAI,.07,DO);cong(g,s,[.69,-1.5,.74,-.9,.72,.7,.71,1.6],.025,DEN)});const y=-1.48;fill(g,ell(0,y,.42),'#ffffff');edge(g,ell(0,y,.34),DEN,.095);for(const r of [0,Math.PI,Math.PI/2])ln(g,Math.cos(r)*.1,y+Math.sin(r)*.1,Math.cos(r)*.31,y+Math.sin(r)*.31,.085,DEN);fill(g,ell(0,y,.125),DEN);fill(g,ell(0,y,.06),DO);g.strokeStyle=DO;g.lineWidth=.1;g.lineCap='butt';g.beginPath();g.arc(0,y,.34,-Math.PI*.6,-Math.PI*.4);g.stroke();fill(g,box(-.62,1.57,1.24,.33,.05),DEN);chu(g,'DẠY LÁI XE',0,1.745,.19,TR,{max:1.02})}}),
 // 5. Sa hình: đường chữ S trên ca-pô, ô ghép xe ở cốp
 g=>a=>xe(g,a,{than:'#fbfbfa',guong:'#3a3f48',ve(g){fill(g,CAPO,'#4aa564');trong(g,CAPO,()=>{const s=()=>{g.beginPath();g.moveTo(-.2,-.7);g.bezierCurveTo(-.2,-1.25,.42,-1.15,.3,-1.5);g.bezierCurveTo(.18,-1.8,-.28,-1.55,-.2,-2.2)};g.lineCap='butt';for(const [w,c] of [[.34,TR],[.27,'#3a3f48']]){s();g.strokeStyle=c;g.lineWidth=w;g.stroke()}s();g.strokeStyle=VANG;g.lineWidth=.035;g.setLineDash([.11,.08]);g.stroke();g.setLineDash([])});edge(g,CAPO,'#2f7a46',.03);
  fill(g,box(-.62,1.55,1.24,.37,.03),'#3a3f48');for(const x of [-.5,-.17,.17,.5])ln(g,x,1.6,x,1.87,.035,TR);ln(g,-.5,1.6,.5,1.6,.035,TR);chu(g,'P',0,1.755,.2,VANG);hai(s=>cong(g,s,VAI,.06,DO))}}),
 // 6. Vạch đường: mặt nhựa, vạch đứt giữa, vạch vàng hai mép
 g=>a=>xe(g,a,{than:'#434851',guong:VANG,cot:'#5a606b',vienN:VANG,ve(g){hai(s=>cong(g,s,[.72,-2.2,.77,-.9,.76,.7,.74,2.2],.07,VANG,'butt'));for(const y of [-1.98,-1.5])fill(g,box(-.06,y,.12,.33,.01),TR);hai(s=>{const x=s*.33;fill(g,pg([[x-.035,-1.2],[x-.035,-1.52],[x-.11,-1.52],[x,-1.76],[x+.11,-1.52],[x+.035,-1.52],[x+.035,-1.2]]),TR)});ten(g,TR)}}),
 // 7. Cọc tiêu
 g=>a=>xe(g,a,{than:'#fbfbfa',guong:'#ee6a1c',ve(g){const C='#ee6a1c';hai(s=>cong(g,s,[.82,-2.2,.86,-.9,.85,.7,.84,2.2],.16,C,'butt'));const P=pg([[-.065,-1.9],[.065,-1.9],[.27,-1.2],[-.27,-1.2]],.03);fill(g,P,C);trong(g,P,()=>{fill(g,box(-.5,-1.73,1,.13),TR);fill(g,box(-.5,-1.48,1,.13),TR)});edge(g,P,'#8a3305',.022);const d=box(-.38,-1.22,.76,.11,.035);fill(g,d,C);edge(g,d,'#8a3305',.022);sole(g,-.66,1.58,.66,1.86,.16,TR,C)}}),
 // 8. Phản quang an toàn
 g=>a=>xe(g,a,{than:'#fbfbfa',guong:'#23272e',ve(g){const C='#d3e51c',X='#23272e';hai(s=>{cong(g,s,[.8,-2.2,.84,-.9,.83,.7,.82,2.2],.26,C,'butt');cong(g,s,[.79,-2.2,.83,-.9,.82,.7,.81,2.2],.06,'#aeb4bd','butt')});trong(g,CAPO,()=>{for(let i=0;i<5;i++){const y=-1.95+i*.3;fill(g,pg([[-.8,y+.42],[0,y],[.8,y+.42],[.8,y+.57],[0,y+.15],[-.8,y+.57]]),i%2?X:C)}});const p=box(-.62,1.57,1.24,.33,.04);fill(g,p,X);chu(g,'LÁI AN TOÀN',0,1.745,.19,C,{max:1.06})}}),
 // 9. Bảng phấn lớp học
 g=>a=>xe(g,a,{than:'#f3e9d6',guong:'#2a6a50',vienN:'#b9814a',ve(g){hai(s=>cong(g,s,VAI,.1,'#2a6a50'));fill(g,CAPO,'#1f5a43');edge(g,CAPO,'#b9814a',.07);const P='#f4f7f2';chu(g,'BÀI 1',0,-1.74,.22,P,{max:.6});ln(g,-.24,-1.58,.24,-1.58,.02,VANG);g.strokeStyle=P;g.lineWidth=.06;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(-.2,-1.1);g.lineTo(-.2,-1.22);g.quadraticCurveTo(-.2,-1.36,-.05,-1.36);g.lineTo(.22,-1.36);g.stroke();g.beginPath();g.moveTo(.13,-1.47);g.lineTo(.25,-1.36);g.lineTo(.13,-1.25);g.stroke();fill(g,box(-.62,1.57,1.24,.33,.04),'#1f5a43');edge(g,box(-.62,1.57,1.24,.33,.04),'#b9814a',.04);chu(g,'THẦY HIẾU',0,1.745,.19,P,{max:1})}}),
 // 10. Điểm 10 trên vở học trò
 g=>a=>xe(g,a,{than:'#fdfdfb',guong:DO,ve(g){for(let y=-2.2;y<2.2;y+=.16)ln(g,-1,y,1,y,.012,'#7fa9dcaa');for(let x=-.88;x<.9;x+=.16)ln(g,x,-2.2,x,2.2,.008,'#7fa9dc77');hai(s=>cong(g,s,VAI,.06,DO));g.save();g.translate(0,-1.46);g.rotate(-.09);g.strokeStyle=DO;g.lineCap='round';g.lineWidth=.04;g.beginPath();g.ellipse(0,0,.43,.35,0,-.4,Math.PI*2-.15);g.stroke();g.lineWidth=.095;g.lineJoin='round';g.beginPath();g.moveTo(-.25,-.1);g.lineTo(-.14,-.2);g.lineTo(-.14,.2);g.stroke();g.beginPath();g.ellipse(.12,0,.12,.195,0,0,7);g.stroke();g.restore();
  // bút chì nằm ngang cốp
  fill(g,pg([[-.6,1.63],[-.46,1.63],[-.46,1.85],[-.6,1.85]],.03),'#e58a96');fill(g,box(-.47,1.63,.09,.22),'#aeb4bd');fill(g,box(-.38,1.63,.72,.22),VANG);fill(g,box(-.38,1.7,.72,.075),'#ffd766');fill(g,pg([[.34,1.63],[.6,1.74],[.34,1.85]]),'#f0d2a4');fill(g,pg([[.5,1.698],[.6,1.74],[.5,1.782]]),DEN)}})];
return L.map(f=>(g,a)=>f(g)(a))})();
const DTTEN=['Xe tập lái','Học viện','Chữ L học lái','Vô lăng','Sa hình','Vạch đường','Cọc tiêu','Phản quang','Bảng phấn','Điểm 10'];
{const f=MODEL.car;MODEL.car=(g,w,l,col,a,o)=>{const m=/^d(\d+)$/.exec(o&&o.v&&o.v.skin||'');if(!m)return f(g,w,l,col,a,o);g.save();g.lineJoin='round';DT10[m[1]-1](g,a||0);g.restore()}}
