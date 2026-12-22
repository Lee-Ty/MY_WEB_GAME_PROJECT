/* ---------- góc nhìn từ ghế tài xế (22/12/2026): z.nhin='ghe' ----------
 Khung lớn vẽ đúng cái tài xế nhìn thấy: kính lái, nắp capô, táp-lô, vô lăng, hai tay; ngoài kính là đường, nhà, cây, xe chiếu phối cảnh theo VỊ TRÍ THẬT trên map.
 z.target: xe có ghế lái (xe tải, container; đầu Mỹ v.cab='us' có capô dài). Xe bị che là xe chính và các xe trong z.them.
 Điểm mù không vẽ giả: capô vẽ đè lên cảnh, xe nào lọt dưới capô thì tự khuất. Sau z.xr giây (mặc định 1,3) phần bị che hiện thành bóng x-ray: xe máy vẽ bằng chính khối 3D đó, trong suốt, màu xanh.
 z.caption: chữ lúc đầu; z.chu2: chữ khi bóng x-ray hiện; z.chuXe: nhãn cạnh bóng. z.px, z.py: tâm khung (%), z.size: 34 = cỡ chuẩn 1040 điểm.
 Hệ vẽ: khung 1040 × 900 đơn vị. Hình chỉ phụ thuộc T và vị trí xe. Vẽ kiểu thật, giống nhau ở mọi kiểu hình; chỉ mặt đường và vạch lấy từ map.
 Bọc drawZooms: ghép sau guong.js, trước ui.js. */
const GHE=(()=>{const RW=1040,RH=900,HOR=262,F=770,{rgb,ell,box,shape,fill,ln}=STK,hai=f=>{f(-1);f(1)};
let VX=430; // tâm nhìn ngang: ghế lái ô tô lệch trái, xe máy ở giữa (gheMat)
const troi='#d9e4ea',nhoMau=new Map();
// màu theo độ sáng l (-1..1) và khoảng cách d (xa thì bạc dần theo hơi sương)
function mau(c,l=0,d=0){const kd=Math.min(12,Math.round(d/9)),kl=Math.round(l*20),id=c+kl+'|'+kd;let r=nhoMau.get(id);if(r)return r;let q=rgb(c);const t=rgb(troi),u=1-Math.exp(-kd*9/150),a=Math.abs(kl/20);q=q.map((v,i)=>{v=kl>0?v+(255-v)*a:v*(1-a);return Math.round(v+(t[i]-v)*u)});r=`rgb(${q})`;if(nhoMau.size>4000)nhoMau.clear();nhoMau.set(id,r);return r}
// mắt tài xế: lui = từ mũi xe về mắt (m), cao = tầm mắt, nap = nắp capô [cao ở mũi, cao ở chân kính, nửa rộng mũi, nửa rộng chân kính]
const matLai=o=>{const t=o.v.type,A=TYPES[t]||TYPES.truck;if(twoWheel(o.v))return{lui:.95,cao:1.55,l:0,nap:null,may:true};if(t=='container'&&o.v.cab=='us')return{lui:2.3,cao:2.45,l:-.5,nap:[2,2.12,.98,1.12]};
 if(['container','truck','bus','fire','army'].includes(t))return{lui:1.15,cao:t=='truck'||t=='army'?2.15:2.4,l:-.55,nap:null};return{lui:2.1,cao:1.25,l:-.36,nap:[.86,1.0,.7,.82]}};
const gheMat=o=>{const M=matLai(o);VX=M.may?520:430;const A=TYPES[o.v.type]||TYPES.truck,c=Math.cos(o.h),s=Math.sin(o.h),f=A.l/2-M.lui;return{...M,x:o.x+c*f-s*M.l,y:o.y+s*f+c*M.l,c,s}};
/* ---- máy chiếu: toạ độ map (x, y, z cao) → khung ---- */
const GAN=.35;
function may3d(E){const cam=(x,y)=>{const dx=x-E.x,dy=y-E.y;return[-dx*E.s+dy*E.c,dx*E.c+dy*E.s]},P=(l,d,z)=>[VX+F*l/d,HOR+F*(E.cao-z)/d];
 const da=(g,Q,c)=>{const R=[];Q.forEach((a,i)=>{const b=Q[(i+1)%Q.length];if(a[1]>=GAN)R.push(a);if((a[1]>=GAN)!=(b[1]>=GAN)){const u=(GAN-a[1])/(b[1]-a[1]);R.push([a[0]+(b[0]-a[0])*u,GAN,a[2]+(b[2]-a[2])*u])}});if(R.length<3)return;g.fillStyle=c;g.beginPath();R.forEach((q,i)=>{const p=P(...q);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.closePath();g.fill()};
 return{cam,P,da}}
// bao lồi của các quả cầu đã chiếu: khối tròn trịa, nhìn từ hướng nào cũng đúng
function baoLoi(C,min=0){const n=Math.max(min,C[0][2]>14?16:8),P=[];for(const [x,y,r] of C)for(let i=0;i<n;i++){const a=i*2*Math.PI/n;P.push([x+Math.cos(a)*r,y+Math.sin(a)*r])}P.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]),nua=L=>{const R=[];for(const p of L){while(R.length>1&&cr(R[R.length-2],R[R.length-1],p)<=0)R.pop();R.push(p)}R.pop();return R};return nua(P).concat(nua(P.reverse()))}
/* ---- khối của từng loại xe: [f dọc thân, r ngang phải, z cao, bán kính]; màu 'x' = màu xe ---- */
const s2=(f,r,z,b)=>[[f,-r,z,b],[f,r,z,b]],tron=(f,z,R,b)=>[...Array(10)].map((_,i)=>[f+Math.cos(i*.6283)*R,0,z+Math.sin(i*.6283)*R,b]);
const XEMAY=(()=>{const L=[],k=(c,B,ten)=>L.push({c,B,ten});
 for(const f of [-.63,.64]){k('#1d1e21',tron(f,.28,.225,.055),'banh');k('#9aa1a8',tron(f,.28,.1,.05),'vanh')}
 k('x',[...s2(-.82,.09,.66,.06),...s2(-.12,.13,.62,.08),[-.12,0,.36,.1],[-.6,0,.42,.1]],'than');k('#2a2b2f',[...s2(-.72,.09,.77,.06),...s2(-.02,.1,.74,.06)],'yen');k('#3b3e44',[...s2(-.12,.12,.29,.04),...s2(.44,.12,.29,.04)],'san');
 k('x',[...s2(.38,.17,.9,.04),...s2(.46,.15,.46,.04),[.52,0,.98,.05],[.56,0,.5,.05]],'yem');k('#767c84',[[.5,0,.9,.035],[.64,0,.3,.045]],'phuoc');k('x',[[.52,0,.5,.07],[.64,0,.6,.06],[.84,0,.46,.05]],'chan');
 k('#26282c',[[.4,-.34,1.0,.024],[.46,0,1.0,.035]],'lai');k('#26282c',[[.4,.34,1.0,.024],[.46,0,1.0,.035]],'lai');k('#e6e9ec',[[.54,0,.9,.075]],'den');k('#c9241b',[...s2(-.88,.07,.7,.035)],'hau');
 k('#6d737b',[[-.2,.16,.3,.05],[-.75,.2,.36,.055]],'po');hai(s=>k('#33363b',[[.42,s*.3,1.02,.014],[.38,s*.36,1.2,.014],[.38,s*.4,1.24,.05]],'guong'));
 hai(s=>{k('#3a4557',[[-.18,s*.1,.84,.095],[.24,s*.16,.8,.075]],'dui');k('#3a4557',[[.24,s*.16,.8,.075],[.18,s*.15,.4,.05]],'ong');k('#222428',[[.14,s*.15,.35,.045],[.32,s*.16,.34,.04]],'giay')});
 k('a',[...s2(-.24,.1,.86,.11),...s2(-.1,.14,1.24,.1)],'ao');hai(s=>{k('a',[[-.08,s*.21,1.27,.07],[.13,s*.31,1.07,.052]],'tay');k('#c99a78',[[.13,s*.31,1.07,.048],[.4,s*.31,1.02,.042]],'tay')});
 k('#c99a78',[[-.05,0,1.34,.055],[-.03,0,1.42,.07]],'co');k('m',[[-.03,0,1.485,.135],[-.07,0,1.47,.125]],'mu');k('#1a2028',[...s2(.075,.055,1.46,.035)],'kinh');return L})();
const NGUOI=(b,st)=>{const L=[],tre=st=='child'?.72:1;hai(s=>L.push({c:'#3a4557',B:[[0,s*.09,.85,.085],[s*b,s*.1,.1,.06]]},{c:'a',B:[[0,s*.2,1.35,.06],[-s*b*.7,s*.27,.92,.045]]}));L.push({c:'a',B:[...s2(0,.09,.92,.12),...s2(0,.13,1.34,.1)]},{c:'#c99a78',B:[[0,0,1.56,.1]]},st=='nonla'?{c:'#e8cf94',B:[[0,0,1.79,.015],...[...Array(8)].map((_,i)=>[Math.cos(i*.785)*.25,Math.sin(i*.785)*.25,1.62,.012])]}:{c:'#2b2320',B:[[-.02,0,1.61,.105]]});if(tre<1)for(const k of L)k.B=k.B.map(q=>q.map(v=>v*tre));return L};
const buocChan=q=>q.sp>.08?Math.sin((q.s||0)*4.8)*.24:.02;
const AOX=['#d8dde3','#5b7fa6','#a44b42','#4f6b58','#c7a86a','#69707a','#8a5a78'],MUX=['#f4f5f6','#2b2f36','#b3322b','#2f5fa8','#d9a13a','#e6e2d8'];
const mauXe=(q,k)=>{const h=hash(String(q.v.id)),x=q.v.skin||laXeChinh(q.v)?'#f3f5f7':/^#[0-9a-f]{6}$/i.test(q.v.color||'')?q.v.color:'#8a9099';return k=='x'?x:k=='a'?q.v.type=='ped'?/^#[0-9a-f]{6}$/i.test(q.v.color||'')?q.v.color:AOX[h%7]:laXeChinh(q.v)?'#2f6ea3':AOX[h%7]:k=='m'?laXeChinh(q.v)?'#f4f5f6':MUX[(h>>>3)%6]:k};
// chiếu một danh sách khối của xe q, xa vẽ trước
function chieuKhoi(M,q,L,min){const c=Math.cos(q.h),s=Math.sin(q.h),R=[];for(const k of L){let D=0,ok=true;const C=k.B.map(([f,r,z,b])=>{const [l,d]=M.cam(q.x+c*f-s*r,q.y+s*f+c*r);if(d<.5)ok=false;D+=d;const p=M.P(l,Math.max(d,.5),z);return[p[0],p[1],b*F/Math.max(d,.5)]});if(ok)R.push({k,d:D/k.B.length,bao:baoLoi(C,min)})}return R.sort((a,b)=>b.d-a.d)}
const duong=(g,B)=>{g.beginPath();B.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()};
function toKhoi(g,B,c,d,bong=.3){let y0=1/0,y1=-1/0;for(const p of B){if(p[1]<y0)y0=p[1];if(p[1]>y1)y1=p[1]}const G=g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,mau(c,.22,d));G.addColorStop(.45,mau(c,0,d));G.addColorStop(1,mau(c,-bong,d));g.fillStyle=G;duong(g,B);g.fill()}
/* ---- vẽ xe ngoài kính ---- */
function veXe(g,M,q,E){const t=q.v.type,A=TYPES[t]||TYPES.car,c=Math.cos(q.h),s=Math.sin(q.h),W=(f,r)=>M.cam(q.x+c*f-s*r,q.y+s*f+c*r),[,d0]=W(0,0),L=A.l/2,w=A.w/2,ex=(E.x-q.x)*c+(E.y-q.y)*s,er=-(E.x-q.x)*s+(E.y-q.y)*c,X=mauXe(q,'x');
 const mat=(P,col)=>M.da(g,P.map(([f,r,z])=>[...W(f,r),z]),col),kh=(c,B,b)=>{for(const k of chieuKhoi(M,q,[{c,B}]))toKhoi(g,k.bao,mauXe(q,c),k.d,b)};
 // bóng đổ sát đất
 for(const [m,a] of [[.28,.16],[.1,.26]]){g.globalAlpha=a;mat([[-L-m,-w-m,0],[L+m,-w-m,0],[L+m,w+m,0],[-L-m,w+m,0]],'#14161a')}g.globalAlpha=1;
 if(t=='ped'){for(const k of chieuKhoi(M,q,NGUOI(buocChan(q),q.v.style)))toKhoi(g,k.bao,mauXe(q,k.k.c),k.d);return}
 if(twoWheel(q.v)){const nga=q.fallT!=null;for(const k of chieuKhoi(M,q,XEMAY)){if(nga)continue;toKhoi(g,k.bao,mauXe(q,k.k.c),k.d)}return}
 const banh=(F_,R,z=R)=>{const S=er>0?1:-1;for(const f of F_)for(const [b,m] of [[R,'#1b1c1f'],[R*.62,'#a9afb6'],[R*.2,'#5a6068']])mat([...Array(14)].map((_,i)=>[f+Math.cos(i*.4488)*b,S*(w-.02),z+Math.sin(i*.4488)*b]),mau(m,0,d0))};
 const den=(f,z,r,rw,h)=>{const truoc=ex>0;if(Math.abs(ex)<L*.9)return;hai(k=>mat([[f*(truoc?1:-1),k*(r-rw),z],[f*(truoc?1:-1),k*(r+rw),z],[f*(truoc?1:-1),k*(r+rw),z+h],[f*(truoc?1:-1),k*(r-rw),z+h]],mau(truoc?'#fdf6de':'#c3211a',truoc?.2:0,d0)))};
 if(['car','police','pickup'].includes(t)){const bt=t=='pickup',cao=bt?.24:0,sau=bt?-.55:-1.05;
  kh('#17181b',[...s2(L-.3,w-.2,.3,.1),...s2(-L+.3,w-.2,.3,.1)]);
  kh('x',[...s2(L-.12,w-.2,.42+cao,.1),...s2(L-.16,w-.2,.66+cao,.1),...s2(L*.42,w-.13,.86+cao,.09),...s2(-L+.2,w-.14,.88+cao,.09),...s2(-L+.13,w-.18,.44+cao,.1)],.38);
  banh([L*.62,-L*.6],.33+cao*.3);const z0=.93+cao,z1=1.4+cao,kf=L*.4,tf=.28,tb=sau,kb=bt?-.75:-L+.55;
  kh('#1c2630',[...s2(kf,w-.2,z0,.05),...s2(tf,w-.36,z1,.05),...s2(tb,w-.36,z1,.05),...s2(kb,w-.2,z0,.05)],.1);
  const S=er>0?1:-1;mat([[kf-.15,S*(w-.16),z0+.03],[tf-.02,S*(w-.32),z1-.03],[-.3,S*(w-.32),z1-.03],[-.34,S*(w-.16),z0+.03]],mau('#5d7384',.1,d0));mat([[-.42,S*(w-.16),z0+.03],[-.38,S*(w-.32),z1-.03],[tb+.02,S*(w-.32),z1-.03],[kb+.22,S*(w-.16),z0+.03]],mau('#51667a',.05,d0));
  if(ex>0)mat([[kf+.02,-w+.26,z0+.02],[tf+.05,-w+.4,z1-.01],[tf+.05,w-.4,z1-.01],[kf+.02,w-.26,z0+.02]],mau('#7d95a6',.05,d0));
  kh('x',[...s2(tf-.06,w-.38,z1+.03,.045),...s2(tb+.08,w-.38,z1+.03,.045)],.1);if(t=='police')mat([[-L+.1,S*(w-.02),.5],[L-.1,S*(w-.02),.5],[L-.1,S*(w-.02),.68],[-L+.1,S*(w-.02),.68]],mau('#1f53b5',0,d0));
  den(L-.02,.6+cao,w-.32,.17,.13);if(ex>L)mat([[L,-.42,.44+cao],[L,.42,.44+cao],[L,.42,.6+cao],[L,-.42,.6+cao]],mau('#22252a',0,d0));return}
 // xe thùng, xe khách: hộp có mặt sáng, mặt tối
 const hop=(f0,f1,r1,z0,z1,col,o=q)=>{const C=Math.cos(o.h),Q=Math.sin(o.h),W=(f,r,z)=>[...M.cam(o.x+C*f-Q*r,o.y+Q*f+C*r),z],e=(E.x-o.x)*C+(E.y-o.y)*Q,n=-(E.x-o.x)*Q+(E.y-o.y)*C,S=n>0?1:-1,D=W((f0+f1)/2,0,0)[1];
  if(Math.abs(n)>r1)M.da(g,[W(f0,S*r1,z0),W(f1,S*r1,z0),W(f1,S*r1,z1),W(f0,S*r1,z1)],mau(col,-.12,D));if(e>f1||e<f0){const f=e>f1?f1:f0;M.da(g,[W(f,-r1,z0),W(f,r1,z0),W(f,r1,z1),W(f,-r1,z1)],mau(col,.04,D))}if(E.cao>z1)M.da(g,[W(f0,-r1,z1),W(f1,-r1,z1),W(f1,r1,z1),W(f0,r1,z1)],mau(col,.25,D));return{W,S,e,D}};
 const kinhHop=(f0,f1,z0,z1,r)=>{const S=er>0?1:-1;mat([[f0,S*(r+.01),z0],[f1,S*(r+.01),z0],[f1,S*(r+.01),z1],[f0,S*(r+.01),z1]],mau('#33424f',.05,d0))},kinhTruoc=(f,z0,z1,r)=>{if(ex>f)mat([[f+.01,-r,z0],[f+.01,r,z0],[f+.01,r,z1],[f+.01,-r,z1]],mau('#4a5d6c',.05,d0))};
 if(t=='bus'||t=='ambulance'){const H=t=='bus'?3.1:2.3;hop(-L,L,w,.4,H,X);kinhHop(-L+.4,L-.3,H-1.45,H-.45,w);kinhTruoc(L,H-1.8,H-.4,w-.15);banh([L*.6,-L*.5],.48);
  if(t=='bus'){const S=er>0?1:-1;for(let f=-L+1.5;f<L-.5;f+=1.35)mat([[f-.05,S*(w+.02),H-1.45],[f+.05,S*(w+.02),H-1.45],[f+.05,S*(w+.02),H-.45],[f-.05,S*(w+.02),H-.45]],mau(X,-.05,d0));mat([[-L,S*(w+.02),.95],[L,S*(w+.02),.95],[L,S*(w+.02),1.2],[-L,S*(w+.02),1.2]],mau('#f2ead2',0,d0));
   if(ex<-L){const z=(r0,r1,z0,z1,c)=>mat([[-L-.02,r0,z0],[-L-.02,r1,z0],[-L-.02,r1,z1],[-L-.02,r0,z1]],mau(c,0,d0));z(-w+.18,w-.18,H-1.35,H-.4,'#2c3a46');z(-w+.3,-.1,H-1.25,H-.5,'#4d6373');z(-w,w,.95,1.2,'#f2ead2');z(-.55,.55,1.3,1.6,'#20242a');z(-.42,.42,1.36,1.54,'#f2b53a');z(-.3,.3,.52,.68,'#f4f4f0');z(-w,w,.38,.48,'#24282d')}}den(L+.02,.75,w-.3,.2,.18);return}
 const cab=()=>{hop(L-1.9,L,w-.04,.5,2.45,X);kinhHop(L-1.35,L-.25,1.5,2.2,w-.04);kinhTruoc(L,1.45,2.25,w-.2)},th=()=>{if(t=='container'){const b=boxesOf(q)[1];if(b)hop(-b.dim.l/2,b.dim.l/2,1.24,1.1,3.85,/^#[0-9a-f]{6}$/i.test(q.v.boxColor||'')?q.v.boxColor:'#b8442f',b)}else hop(-L,L-2,w,.9,3,t=='truck'?'#dfe2e4':X)};
 ex>0?(th(),cab()):(cab(),th());banh([L*.65,-L*.5],.46);den(L+.02,.7,w-.35,.2,.18)}
/* ---- mặt đất: vẽ mặt đường từ trên xuống lên tấm ảnh riêng rồi trải phối cảnh theo từng hàng điểm ảnh, nên vạch sơn khớp đúng map ---- */
const TAM=[{l:14,d0:4,d1:17,q:62},{l:62,d0:16,d1:96,q:14}],TAMX=[{l:12,d0:1.4,d1:17,q:58},TAM[1]];let khoa='',TAMN=TAM;
function matDat(E){TAMN=E.may?TAMX:TAM;const k=[S.title,E.x.toFixed(3),E.y.toFixed(3),E.c.toFixed(4),styleOf().id,S.objs.length,S.roads.length].join('|');if(k==khoa)return;khoa=k;styleSync();
 for(const t of TAMN){if(!t.cv){t.cv=document.createElement('canvas');t.cv.width=2*t.l*t.q;t.cv.height=Math.ceil((t.d1-t.d0)*t.q)}const g=t.cv.getContext('2d'),q=t.q;g.setTransform(1,0,0,1,0,0);g.fillStyle=groundCol();g.fillRect(0,0,t.cv.width,t.cv.height);
  g.setTransform(-E.s*q,-E.c*q,E.c*q,-E.s*q,(E.x*E.s-E.y*E.c+t.l)*q,(t.d1+E.x*E.c+E.y*E.s)*q);drawRoads(g);
  const od={field:-3,ramp:-2,merge:-2,roundabout:-1,parking:0,driveway:1};for(const o of S.objs.filter(o=>objOn(o)&&(AREA[o.k]&&!['building','lamp','river','bridge','rail'].includes(o.k)||ARROWK.includes(o.k))).sort((a,b)=>(od[a.k]??2)-(od[b.k]??2)))AREA[o.k]?drawArea(g,o):drawObj(g,o)}}
function traiDat(g,E){for(let y=HOR+3;y<RH;y+=1){const d=E.cao*F/(y+.5-HOR);if(d<TAMN[0].d0+.1)break;const t=d<16.5?TAMN[0]:TAMN[1];if(d>t.d1-.5)continue;const q=t.q,sx=(t.l-(VX)*d/F)*q,sw=RW*d/F*q,sh=Math.max(1,d*d/(E.cao*F)*q),sy=(t.d1-d)*q-sh/2,x0=Math.max(0,sx),x1=Math.min(t.cv.width,sx+sw);if(x1<=x0)continue;g.drawImage(t.cv,x0,clamp(sy,0,t.cv.height-sh),x1-x0,sh,(x0-sx)/sw*RW,y,(x1-x0)/sw*RW,1.6)}}
/* ---- nhà phố, cây, cột đèn ---- */
const NHA=['#e8dcc0','#d9c9a4','#c9d6dc','#e3e1da','#d8b49a','#bfcdb8','#e6d3b3','#cfd2d6'],MAI=['#a8432f','#2f6a4d','#2c5f8a','#8a5a2b','#c98a2b','#6b3f5a'];
function nha(g,M,b,E){const bw=b.k=='house'?5:+b.w,bl=b.k=='house'?5:+b.len;if(b.style=='plain'&&bw<2)return;const h=hash(String(b.id)),tang=2+h%3,H=3.7+tang*3.1,c=NHA[(h>>>2)%8],a=(b.r||0)*Math.PI/180,C=Math.cos(a),Q=Math.sin(a),G=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>[b.x+x*bw/2*C-y*bl/2*Q,b.y+x*bw/2*Q+y*bl/2*C]);
 G.forEach((p,i)=>{const q=G[(i+1)%4],A=M.cam(...p),B=M.cam(...q);if(A[0]*B[1]-A[1]*B[0]>=0||A[1]<GAN&&B[1]<GAN)return;const d=Math.max(GAN,(A[1]+B[1])/2),l=i%2?-.02:-.16,at=(u,z)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u,z],o=(u,v,z0,z1,c,l=0)=>M.da(g,[at(u,z0),at(u,z1),at(v,z1),at(v,z0)],mau(c,l,d));
  o(0,1,0,H,c,l);o(0,1,H-.35,H,c,l+.14);if(d>75)return;const dai=Math.hypot(p[0]-q[0],p[1]-q[1]),n=Math.max(1,Math.round(dai/4.2));
  for(let j=0;j<n;j++){const u=j/n,v=(j+1)/n,m=MAI[(h+j*3)%6],e=(v-u)*.08;o(u+e,v-e,0,2.6,(h+j)%3?'#55626b':'#7b8790',l-.1);if(d<50){o(u+e*3,(u+v)/2-e*.4,.1,2.3,'#9db0ba',l);o((u+v)/2+e*.4,v-e*3,.1,2.3,'#8ba0ac',l)}o(u+e*.4,v-e*.4,2.65,3.45,m,l+.05);if(d<40)o(u+e*3,v-e*3,2.9,3.2,'#f3ead2',l);
   for(let k=0;k<tang;k++){const z=4+k*3.1;o(u+e*2.4,v-e*2.4,z+.55,z+2.3,'#f4f1e8',l);o(u+e*3,(u+v)/2-e*.25,z+.68,z+2.17,'#54707f',l);o((u+v)/2+e*.25,v-e*3,z+.68,z+2.17,'#5f7d8d',l);if(d<45){o(u+e*1.6,v-e*1.6,z-.05,z+.08,'#b9b3a5',l);o(u+e*1.6,v-e*1.6,z+.72,z+.78,'#4b5157',l)}}}})}
function cay(g,M,o,l,d){const t=Math.max(.8,Math.min(1.5,treeK(o)||1)),k=F/d,[x,y]=M.P(l,d,0),h=hash(String(o.id));g.save();g.translate(x,y);g.scale(k*t,k*t);g.fillStyle='rgba(20,24,20,.28)';g.beginPath();g.ellipse(0,0,1.3,.14,0,0,7);g.fill();
 g.fillStyle=mau('#6a5340',0,d);g.beginPath();g.moveTo(-.16,0);g.lineTo(-.09,-2.4);g.lineTo(.09,-2.4);g.lineTo(.16,0);g.fill();const L=[[0,-3.4,1.25],[-.95,-3,.85],[.95,-3.05,.9],[-.55,-4.1,.9],[.6,-4.15,.85],[0,-4.7,.75]];
 for(const [dx,dy,m,l] of [[.06,.16,1,-.38],[0,0,.95,-.12],[-.14,-.2,.7,.1],[-.24,-.36,.4,.26]]){g.fillStyle=mau('#4f7a3a',l,d);g.beginPath();L.forEach(([X,Y,R],i)=>{const r=R*m*(.92+.03*((h>>>i)%5));g.moveTo(X+dx+r,Y+dy);g.arc(X+dx,Y+dy,r,0,7)});g.fill()}g.restore()}
// biển báo: cột và mặt biển; biển của chiều ngược lại (bên trái đường) chỉ thấy lưng
function bienBao(g,M,b,E){const D=signDef(b),[l,d]=M.cam(b.x,b.y);if(!D||d<1.2||d>80||VX+F*(l+1)/d<-20||VX+F*(l-1)/d>RW+20)return null;return[d,()=>{const k=F/d,[x,y]=M.P(l,d,0),z=2.55;g.fillStyle=mau('#8d949b',0,d);g.fillRect(x-.045*k,y-z*k,.09*k,z*k);
 if(l<0){g.fillStyle=mau('#9aa1a8',-.05,d);g.beginPath();g.moveTo(x,y-(z+.5)*k);g.lineTo(x+.48*k,y-(z-.36)*k);g.lineTo(x-.48*k,y-(z-.36)*k);g.fill();return}g.save();g.translate(x,y-z*k);const s=1.05*k/100;g.scale(s,s);paintSign(g,D,b.variant,b.value);g.restore()}]}
function denTH(g,M,C,E){const [l,d]=M.cam(C.lx,C.ly);if(d<1||d>70)return;const cos=C.dx*E.c+C.dy*E.s,W=(a,z)=>M.P(l+a,d,z),q=(a,b,z0,z1,c)=>M.da(g,[[l+a,d,z0],[l+b,d,z0],[l+b,d,z1],[l+a,d,z1]],mau(c,0,d));q(-.05,.05,0,3.1,'#6d747b');q(-.2,.2,3,4.15,'#1d2024');if(cos<.5)return;const c=headStates(C,T).main.c;
 [['R','#ff3b30'],['Y','#ffc72e'],['G','#2fe07a']].forEach(([k,m],i)=>{const [x,y]=W(0,3.95-i*.37),r=.14*F/d,on=c==k;if(on){const G=g.createRadialGradient(x,y,0,x,y,r*4);G.addColorStop(0,m+'aa');G.addColorStop(1,m+'00');g.fillStyle=G;g.fillRect(x-r*4,y-r*4,r*8,r*8)}g.fillStyle=on?m:'#3a3f45';g.beginPath();g.arc(x,y,r,0,7);g.fill()})}
/* ---- toàn cảnh ngoài kính ---- */
function ngoai(g,o,E,M){const G=g.createLinearGradient(0,0,0,HOR);G.addColorStop(0,'#6fa6d0');G.addColorStop(.6,'#b4d1e2');G.addColorStop(1,'#eef0ea');g.fillStyle=G;g.fillRect(0,0,RW,HOR+4);
 for(const [x,y,r] of [[250,95,60],[330,82,78],[410,100,56],[800,140,44],[860,130,58],[925,142,40]]){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(255,255,255,.6)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.save();g.translate(0,y*.45);g.scale(1,.55);g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
 g.fillStyle=mau('#8d8a84',0,90);g.fillRect(0,HOR,RW,RH-HOR);const coPho=S.objs.some(b=>b.k=='building'||b.k=='house');for(let i=0;i<26;i++){const h=coPho?14+30*STK.ban(i,3):8+9*STK.ban(i,3);g.fillStyle=mau(i%2?'#8aa0ad':'#94a7a2',0,108);g.fillRect(i*41-6,HOR-h,43,h+2)}
 matDat(E);traiDat(g,E);const hz=g.createLinearGradient(0,HOR-6,0,HOR+90);hz.addColorStop(0,'rgba(217,228,234,.75)');hz.addColorStop(1,'rgba(217,228,234,0)');g.fillStyle=hz;g.fillRect(0,HOR-6,RW,96);
 const V=[],trong=(l,d,r)=>d>.6&&d<120&&VX+F*(l+r)/d>-20&&VX+F*(l-r)/d<RW+20;
 for(const b of S.objs){if(!objOn(b))continue;const nh=b.k=='building'||b.k=='house';if(b.k=='sign'){V.push(bienBao(g,M,b,E));continue}if(!nh&&b.k!='tree'&&b.k!='lamp')continue;const [l,d]=M.cam(b.x,b.y),r=nh?Math.hypot(+b.w||5,+b.len||5)/2:2.6;if(d+r<1||d>125)continue;if(!trong(l,Math.max(d,1)+(nh?r:0),r+(nh?r:0)))continue;
  if(nh)V.push([d+r*.6,()=>nha(g,M,b,E)]);else if(d>1.5)V.push([d,b.k=='tree'?()=>cay(g,M,b,l,d):()=>{const [x,y]=M.P(l,d,0),k=F/d,s=l>0?-1:1;for(const [w,c] of [[.13,mau('#79818a',-.1,d)],[.05,mau('#b8bec4',.1,d)]]){g.strokeStyle=c;g.lineWidth=w*k;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-7*k);g.quadraticCurveTo(x,y-7.8*k,x+s*1.7*k,y-7.9*k);g.stroke()}}])}
 for(const q of sim){if(q===o||!q.visible||q.gone)continue;const [l,d]=M.cam(q.x,q.y),r=reachOf(q);if(trong(l,Math.max(d,.7),r)&&d<95)V.push([d,()=>veXe(g,M,q,E)])}
 for(const C of CTRL)if(!C.head.hide&&!C.gantry){const [l,d]=M.cam(C.lx,C.ly);if(trong(l,d,1))V.push([d,()=>denTH(g,M,C,E)])}
 V.filter(Boolean).sort((a,b)=>b[0]-a[0]).forEach(v=>v[1]());
 const toi=envDark(),mua=envCfg().rain;if(toi>0){g.fillStyle=`rgba(10,14,34,${(toi*.8).toFixed(3)})`;g.fillRect(0,0,RW,RH)}if(mua&&mua!='none'){g.strokeStyle='rgba(235,243,248,.32)';g.lineWidth=2;g.beginPath();for(let i=0;i<(mua=='heavy'?90:48);i++){const x=RW*STK.ban(i,1),y=RH*((STK.ban(i,2)+T*(1.6+STK.ban(i,3)))%1);g.moveTo(x,y);g.lineTo(x-7,y+44)}g.stroke()}}
/* ---- nắp capô: khối thật trước mắt, cũng là thứ che điểm mù ---- */
function napCapo(E){if(!E.nap)return null;const [z0,z1,w0,w1]=E.nap,P=(l,d,z)=>[VX+F*(l-E.l)/d,HOR+F*(E.cao-z)/d],D=E.lui,dk=E.lui*.42,doc=[];for(let i=0;i<=20;i++){const u=i/10-1;doc.push(P(u*w0,D-.16*Math.pow(Math.abs(u),3),z0+.0-.14*Math.pow(Math.abs(u),4)))}return{P,doc,D,dk,z0,z1,w0,w1}}
function veCapo(g,o,E){const N=napCapo(E);if(!N)return;const {P,doc,D,dk,z0,z1,w0,w1}=N,c=laXeChinh(o.v)?'#f3f5f7':/^#[0-9a-f]{6}$/i.test(o.v.color||'')?o.v.color:'#c0c4c8',a=P(-w1,dk,z1-.16),b=P(w1,dk,z1-.16),p=new Path2D();doc.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.lineTo(...b);p.lineTo(b[0],RH);p.lineTo(a[0],RH);p.lineTo(...a);p.closePath();
 const y0=Math.min(...doc.map(q=>q[1])),y1=P(0,dk,z1)[1]+40,G=g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,mau(c,.25));G.addColorStop(.12,mau(c,-.03));G.addColorStop(.55,mau(c,-.1));G.addColorStop(1,mau(c,-.3));g.save();g.shadowColor='rgba(10,14,20,.45)';g.shadowBlur=16;g.fillStyle=G;g.fill(p);g.restore();
 g.save();g.clip(p);
 // hông phải khuất nắng, bầu trời phản chiếu, gân giữa, khe nắp
 const T4=(A,c)=>{g.fillStyle=c;g.beginPath();A.forEach((q,i)=>{const r=P(...q);i?g.lineTo(...r):g.moveTo(...r)});g.closePath();g.fill()};
 T4([[w0*.66,D,z0],[w0*1.1,D,z0-.1],[w1*1.3,dk,z1-.2],[w1*.7,dk,z1]],'rgba(40,52,66,.2)');T4([[-w0*.66,D,z0],[-w0*1.1,D,z0-.1],[-w1*1.3,dk,z1-.2],[-w1*.7,dk,z1]],'rgba(40,52,66,.13)');
 T4([[-w0*.5,D,z0],[-w0*.2,D,z0],[-w1*.2,dk,z1],[-w1*.52,dk,z1]],'rgba(255,255,255,.34)');T4([[-.09,D,z0+.01],[.09,D,z0+.01],[.13,dk,z1+.02],[-.13,dk,z1+.02]],'rgba(255,255,255,.3)');T4([[.09,D,z0+.01],[.13,D,z0+.01],[.19,dk,z1+.02],[.13,dk,z1+.02]],'rgba(30,40,54,.26)');
 for(const s of [-1,1]){g.strokeStyle='rgba(28,36,48,.5)';g.lineWidth=2.4;g.beginPath();g.moveTo(...P(s*w0*.66,D,z0));g.lineTo(...P(s*w1*.7,dk,z1));g.stroke()}g.restore();
 // nẹp crôm ở mép mũi, biểu tượng giữa mũi
 for(const [w,k] of [[8,'#59626c'],[5,'#cfd6dc'],[1.8,'#ffffff']]){g.strokeStyle=k;g.lineWidth=w;g.lineCap='round';g.beginPath();doc.slice(2,-2).forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.stroke()}g.lineCap='butt';
 if(o.v.cab=='us'){const [x,y]=P(0,D-.03,z0);g.fillStyle='#5b646e';g.beginPath();g.moveTo(x-15,y+3);g.quadraticCurveTo(x-4,y-4,x-3,y-27);g.lineTo(x+4,y-27);g.quadraticCurveTo(x+5,y-4,x+17,y+3);g.fill();g.fillStyle='#e9eef2';g.beginPath();g.moveTo(x-10,y+1);g.quadraticCurveTo(x-2,y-6,x-2,y-25);g.lineTo(x+1,y-25);g.quadraticCurveTo(x+1,y-6,x+3,y+1);g.fill()}}
/* ---- trong cabin: táp-lô, đồng hồ, vô lăng, tay tài xế, cột kính, tấm che nắng ---- */
function cabin(g,o,E){const toi=envDark(),big=E.cao>1.6,yd=HOR+(big?322:300);
 // cần gạt nước nằm dưới chân kính
 for(const [x0,x1] of [[120,470],[600,960]]){g.lineCap='round';g.strokeStyle='#15171a';g.lineWidth=7;g.beginPath();g.moveTo(x0,yd-14);g.lineTo(x1,yd-34);g.stroke();g.strokeStyle='#4b5158';g.lineWidth=2;g.beginPath();g.moveTo(x0,yd-17);g.lineTo(x1,yd-37);g.stroke()}g.lineCap='butt';
 const mt=new Path2D();mt.moveTo(-10,yd+14);mt.bezierCurveTo(90,yd-20,170,yd-30,VX,yd-30);mt.bezierCurveTo(690,yd-30,730,yd-4,1050,yd+6);mt.lineTo(1050,RH+10);mt.lineTo(-10,RH+10);mt.closePath();
 let G=g.createLinearGradient(0,yd-30,0,RH);G.addColorStop(0,'#5a5c5f');G.addColorStop(.09,'#3d3f43');G.addColorStop(.4,'#292b2f');G.addColorStop(1,'#17181b');g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=18;g.fillStyle=G;g.fill(mt);g.restore();
 g.save();g.clip(mt);g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<240;i++)g.fillRect(RW*STK.ban(i,7),yd-30+(RH-yd+30)*STK.ban(i,9),2,2);g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2;g.beginPath();g.moveTo(730,yd+34);g.lineTo(1050,yd+44);g.stroke();
 // cụm đồng hồ sau vô lăng
 const cy=yd+60,bang=box(VX-232,yd+8,464,250,60);g.fillStyle='#101114';g.fill(bang);g.strokeStyle='#4a4d52';g.lineWidth=3;g.stroke(bang);
 const dh=(x,y,r,u,n,sang='#eef3f6')=>{const q=g.createRadialGradient(x,y-r*.3,r*.1,x,y,r);q.addColorStop(0,'#24272c');q.addColorStop(1,'#08090a');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#c4cbd1';g.lineWidth=r*.07;g.stroke();for(let i=0;i<=n;i++){const a=2.36+i/n*4.71,b=i%2?.8:.72;g.strokeStyle=i>n*.82?'#ff5a4a':sang;g.lineWidth=r*.035;g.beginPath();g.moveTo(x+Math.cos(a)*r*b,y+Math.sin(a)*r*b);g.lineTo(x+Math.cos(a)*r*.88,y+Math.sin(a)*r*.88);g.stroke()}const a=2.36+clamp(u,0,1)*4.71;g.strokeStyle='#ff6a3d';g.lineWidth=r*.06;g.lineCap='round';g.beginPath();g.moveTo(x-Math.cos(a)*r*.15,y-Math.sin(a)*r*.15);g.lineTo(x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72);g.stroke();g.lineCap='butt';g.fillStyle='#2f3338';g.beginPath();g.arc(x,y,r*.12,0,7);g.fill()};
 dh(VX-64,cy,45,o.sp*3.6/120,12);dh(VX+64,cy,45,.2+.012*Math.sin(T*9)+Math.min(.45,o.sp*.05),10);dh(VX-192,cy-22,25,.62,6);dh(VX+192,cy-22,25,.55,6);
 // xi nhan trên bảng đồng hồ, nhịp thật của xe
 const sg=sigOf(o);hai(s=>{const on=(sg=='H'||sg==(s<0?'L':'R'))&&blinkLit(o.v,T),x=VX+s*7,y=yd+30;g.fillStyle=on?'#35f07c':'#23382b';if(on){g.save();g.shadowColor='#35f07c';g.shadowBlur=16}g.beginPath();g.moveTo(x+s*11,y);g.lineTo(x+s*2,y-7);g.lineTo(x+s*2,y-3);g.lineTo(x-s*3,y-3);g.lineTo(x-s*3,y+3);g.lineTo(x+s*2,y+3);g.lineTo(x+s*2,y+7);g.fill();if(on)g.restore()});
 // bảng giữa: ốp gỗ, cửa gió, màn hình, công tắc
 const op=shape([[724,yd+42],[1060,yd+54],[1060,RH+20],[706,RH+20]],14);G=g.createLinearGradient(700,yd,1040,RH);G.addColorStop(0,'#6a4a33');G.addColorStop(.5,'#8a6242');G.addColorStop(1,'#513725');g.fillStyle=G;g.fill(op);g.strokeStyle='rgba(20,12,8,.25)';g.lineWidth=2;for(let i=0;i<9;i++){g.beginPath();g.moveTo(700,yd+62+i*24);g.bezierCurveTo(800,yd+50+i*25,900,yd+84+i*22,1060,yd+66+i*24);g.stroke()}g.strokeStyle='#1b1c1f';g.lineWidth=5;g.stroke(op);
 for(const x of [748,866]){const b=box(x,yd+66,104,62,12);g.fillStyle='#121316';g.fill(b);g.strokeStyle='#9aa1a8';g.lineWidth=2.5;g.stroke(b);for(let i=0;i<5;i++){g.fillStyle='#3b3f45';g.fillRect(x+9,yd+75+i*10,86,4)}}
 const mh=box(748,yd+146,222,104,8);g.fillStyle='#0d1a24';g.fill(mh);g.strokeStyle='#33373d';g.lineWidth=5;g.stroke(mh);g.fillStyle='#8fd0ea';g.font='700 30px system-ui,sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillText('FM 91.0',768,yd+182);g.fillStyle='#4f8298';for(let i=0;i<14;i++){const h=5+16*Math.abs(Math.sin(T*5+i*1.7));g.fillRect(768+i*13,yd+236-h,8,h)}for(let i=0;i<3;i++){const y=yd+84+i*52;g.fillStyle='#1c1e22';g.fill(box(992,y,34,40,6));g.fillStyle=i?'#5d646c':'#ff7a45';g.fillRect(1002,y+8,14,4)}
 g.restore();
 // vô lăng và hai bàn tay vẽ 2D (taylai.js), xoay nhẹ theo góc lái
 {const k=.82;g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=16;g.shadowOffsetY=9;g.translate(VX,RH-155);g.rotate(o.wheel?clamp(o.wheel,-.5,.5)*.5:0);g.drawImage(TAYLAI.ve(),-330*k,-250*k,660*k,470*k);g.restore()}
 // cột kính trái, trần xe, hai tấm che nắng
 const cot=(A,m)=>{const q=shape(A,10);G=g.createLinearGradient(Math.min(...A.map(p=>p[0])),0,Math.max(...A.map(p=>p[0])),0);G.addColorStop(0,m?'#24262a':'#55585d');G.addColorStop(1,m?'#55585d':'#24262a');g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=14;g.fillStyle=G;g.fill(q);g.restore()};
 cot([[-30,-20],[64,-20],[30,yd+20],[-30,yd+40]],false);cot([[1012,-20],[1070,-20],[1070,yd+40],[1034,yd+20]],true);
 G=g.createLinearGradient(0,0,0,64);G.addColorStop(0,'#1f2125');G.addColorStop(1,'#3b3e43');g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=16;g.fillStyle=G;g.fill(shape([[-20,-20],[1060,-20],[1060,34],[520,44],[-20,34]],8));
 for(const [a,b] of [[86,476],[566,956]]){const q=shape([[a,-14],[b,-14],[b-12,70],[a+12,70]],14);g.fillStyle='#777a7c';g.fill(q);g.fillStyle='#8c8f90';g.fill(shape([[a+12,-14],[b-12,-14],[b-22,58],[a+22,58]],12))}g.restore();
 // kính: vệt sáng chéo rất nhẹ
 g.fillStyle='rgba(255,255,255,.055)';for(const [x,w] of [[300,70],[400,22],[820,50]]){g.beginPath();g.moveTo(x,70);g.lineTo(x+w,70);g.lineTo(x+w-170,yd-30);g.lineTo(x-170,yd-30);g.fill()}
 if(toi>0){g.fillStyle=`rgba(6,8,18,${(toi*.6).toFixed(3)})`;g.fillRect(0,yd-30,RW,RH)}}
/* ---- bóng x-ray của xe bị che. u: 0–1 độ hiện (quét từ trên xuống) ---- */
const biChe=(z,o)=>{const D=Array.isArray(z.them)?z.them:[];return sim.filter(q=>q!==o&&q.visible&&!q.gone&&(D.includes(q.v.id)||laXeChinh(q.v)))};
function hopChe(M,q){const L=chieuKhoi(M,q,twoWheel(q.v)?XEMAY:q.v.type=='ped'?NGUOI(.02):[{c:'x',B:[...s2(2,.8,.4,.1),...s2(-2,.8,.4,.1),...s2(-.9,.6,1.4,.06),...s2(.3,.6,1.4,.06)]}],28);if(!L.length)return null;let x0=1/0,x1=-1/0,y0=1/0,y1=-1/0;for(const k of L)for(const [x,y] of k.bao){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}return{L,x0,x1,y0,y1}}
// xe q có khuất hẳn sau capô, táp-lô không: mọi điểm phải nằm dưới mép capô
function khuat(o,q){const E=gheMat(o),M=may3d(E),B=hopChe(M,q);if(!B)return true;const N=napCapo(E),yd=HOR+(E.cao>1.6?292:270);return B.L.every(k=>k.bao.every(([x,y])=>{if(y>=yd||x<0||x>RW)return true;if(!N)return false;const D=N.doc;for(let i=1;i<D.length;i++)if(x>=D[i-1][0]&&x<=D[i][0]){const u=(x-D[i-1][0])/(D[i][0]-D[i-1][0]||1);return y>=D[i-1][1]+(D[i][1]-D[i-1][1])*u}return false}))}
function xray(g,M,q,u,chu,co=.7){const B=hopChe(M,q);if(!B||u<=0)return;
 // co: cỡ bóng so với kích thước chiếu thật (người dùng chọn 70%, 23/12/2026); thu quanh điểm giữa thân xe
 {const X=(B.x0+B.x1)/2,Y=B.y0+(B.y1-B.y0)*.42,f=p=>[X+(p[0]-X)*co,Y+(p[1]-Y)*co];for(const k of B.L)k.bao=k.bao.map(f);[B.x0,B.y0]=f([B.x0,B.y0]);[B.x1,B.y1]=f([B.x1,B.y1])}
 const {L,x0,x1,y0,y1}=B,cx=(x0+x1)/2,cy=(y0+y1)/2,rx=(x1-x0)/2+62,ry=(y1-y0)/2+44,quet=y0-40+(y1-y0+80)*Math.min(1,u*1.05),nhip=.5+.5*Math.sin(T*5);g.save();
 // tấm phim tối: nhìn xuyên qua capô, táp-lô
 g.save();g.beginPath();g.rect(0,0,RW,quet);g.clip();const P=ell(cx,cy,rx,ry),G=g.createRadialGradient(0,0,.2,0,0,1);G.addColorStop(0,'rgba(5,26,48,.95)');G.addColorStop(.72,'rgba(6,30,54,.9)');G.addColorStop(1,'rgba(8,44,74,.66)');g.save();g.translate(cx,cy);g.scale(rx,ry);g.fillStyle=G;g.beginPath();g.arc(0,0,1,0,7);g.fill();g.restore();
 g.save();g.clip(P);g.strokeStyle='rgba(90,200,255,.13)';g.lineWidth=1.5;g.beginPath();for(let y=cy-ry;y<cy+ry;y+=16){g.moveTo(cx-rx,y);g.lineTo(cx+rx,y)}for(let x=cx-rx;x<cx+rx;x+=16){g.moveTo(x,cy-ry);g.lineTo(x,cy+ry)}g.stroke();
 const NG=['dui','ong','giay','ao','tay','co','mu','kinh'],ca=new Path2D();for(const k of L)k.bao.forEach((p,i)=>i?ca.lineTo(p[0],p[1]):ca.moveTo(p[0],p[1]));
 // quầng và viền ngoài của cả khối: vẽ nét dày rồi tô đè lòng trong, nên chỉ còn đường bao
 g.lineJoin='round';g.shadowColor='#4fd2ff';g.shadowBlur=16+12*nhip;for(const k of L){duong(g,k.bao);g.strokeStyle='#d8f6ff';g.lineWidth=7;g.stroke()}g.shadowColor='transparent';for(const k of L){duong(g,k.bao);g.fillStyle='#0b3a5c';g.fill()}
 for(const k of L){const t=k.k.ten,ng=NG.includes(t);let y0=1/0,y1=-1/0;for(const p of k.bao){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1])}const G=g.createLinearGradient(0,y0,0,y1),m=ng?'150,232,255':'46,150,215';G.addColorStop(0,`rgba(${m},${ng?.78:.55})`);G.addColorStop(1,`rgba(${m},${ng?.4:.28})`);g.fillStyle=t=='kinh'?'rgba(6,40,66,.85)':G;duong(g,k.bao);g.fill();g.strokeStyle=ng?'rgba(225,249,255,.7)':'rgba(130,215,250,.5)';g.lineWidth=1.3;g.stroke()}g.restore();
 g.shadowColor='#36c5ff';g.shadowBlur=14+12*nhip;g.strokeStyle='#7fe0ff';g.lineWidth=4.5;g.setLineDash([22,12]);g.lineDashOffset=-T*26;g.stroke(P);g.restore();
 if(u<1){const w=rx*Math.sqrt(Math.max(0,1-Math.pow((quet-cy)/ry,2)))+30;g.shadowColor='#7fe6ff';g.shadowBlur=26;g.fillStyle='#d9f8ff';g.fillRect(cx-w,quet-3,2*w,6)}
 // nhãn chỉ vào bóng
 if(chu&&u>=1){g.shadowColor='transparent';g.font='800 31px system-ui,sans-serif';const w=g.measureText(chu).width+40,X=clamp(cx+rx+26,20,RW-w-24),Y=cy-ry*.3;g.strokeStyle='#7fe0ff';g.lineWidth=4;g.beginPath();g.moveTo(cx+(x1-x0)*.3,Y+6);g.lineTo(X+8,Y);g.stroke();g.fillStyle='#062a45';const b=box(X,Y-27,w,54,14);g.fill(b);g.stroke(b);g.fillStyle='#eafaff';g.textAlign='center';g.textBaseline='middle';g.fillText(chu,X+w/2,Y+2)}
 g.restore()}
/* ---- góc nhìn xe máy: người đi bộ bị xe lớn che ---- */
const CAO_CHE=new Set(['bus','truck','container','fire','army','ambulance']);
function phanChe(o,q){const E=gheMat(o),dx=q.x-E.x,dy=q.y-E.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;let n=0;for(const k of [-.24,-.12,0,.12,.24]){const X=q.x+nx*k,Y=q.y+ny*k;if(sim.some(b=>b!==o&&b.visible&&!b.gone&&CAO_CHE.has(b.v.type)&&boxesOf(b).some(B=>{const D=B.dim||TYPES[b.v.type],c=Math.cos(B.h),s=Math.sin(B.h),f=(x,y)=>[(x-B.x)*c+(y-B.y)*s,-(x-B.x)*s+(y-B.y)*c],a=f(E.x,E.y),e=f(X,Y);let t0=0,t1=1;for(const [i,h] of [[0,D.l/2],[1,D.w/2]]){const v=e[i]-a[i];if(Math.abs(v)<1e-6){if(Math.abs(a[i])>h)return false;continue}let p=(-h-a[i])/v,r=(h-a[i])/v;if(p>r)[p,r]=[r,p];t0=Math.max(t0,p);t1=Math.min(t1,r)}return t0<t1})))n++}return n/5}
const nguoiChe=(z,o)=>(Array.isArray(z.them)?z.them:[]).map(id=>sim.find(q=>q.v.id==id&&q.visible&&!q.gone)).filter(Boolean);
// bóng x-ray của người đi bộ sau xe buýt: phóng tối thiểu 150 điểm cho dễ thấy, càng gần càng đúng cỡ thật; ló ra tới đâu thì bóng tan tới đó
function xrayNguoi(g,M,o,z,u){const D=nguoiChe(z,o).map(q=>({q,a:phanChe(o,q)})).filter(d=>d.a>0);if(!D.length||u<=0)return;const L=[];let x0=1/0,x1=-1/0,y0=1/0,y1=-1/0;
 for(const d of D)for(const k of chieuKhoi(M,d.q,NGUOI(buocChan(d.q),d.q.v.style),20)){L.push([k,d.a]);for(const [x,y] of k.bao){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}}if(!L.length)return;
 const co=Math.max(1,150/(y1-y0)),X=(x0+x1)/2,f=p=>[X+(p[0]-X)*co,y1+(p[1]-y1)*co+(co-1)*(y1-y0)*.22],nhip=.5+.5*Math.sin(T*7),A=u*Math.max(...D.map(d=>d.a)),w=(x1-x0)/2*co+34,h=(y1-y0)/2*co+26,cy=(f([0,y0])[1]+f([0,y1])[1])/2,P=ell(X,cy,w,h);
 g.save();g.globalAlpha*=A;const G=g.createRadialGradient(X,cy,10,X,cy,Math.max(w,h));G.addColorStop(0,'rgba(5,26,48,.86)');G.addColorStop(1,'rgba(8,44,74,.5)');g.fillStyle=G;g.fill(P);
 for(const [k] of L)k.bao=k.bao.map(f);g.lineJoin='round';g.shadowColor='#4fd2ff';g.shadowBlur=14+10*nhip;for(const [k] of L){duong(g,k.bao);g.strokeStyle='#d8f6ff';g.lineWidth=6;g.stroke()}g.shadowColor='transparent';for(const [k] of L){duong(g,k.bao);g.fillStyle='#2f86b8';g.fill();g.strokeStyle='rgba(215,246,255,.6)';g.lineWidth=1.3;g.stroke()}
 g.shadowColor='#36c5ff';g.shadowBlur=12+10*nhip;g.strokeStyle='#7fe0ff';g.lineWidth=4;g.setLineDash([18,10]);g.lineDashOffset=-T*26;g.stroke(P);g.setLineDash([]);
 if(z.chuXe){g.shadowColor='transparent';g.font='800 29px system-ui,sans-serif';const tw=g.measureText(z.chuXe).width+34,x=clamp(X,tw/2+70,RW-tw/2-40),y=Math.max(120,cy-h-40),b=box(x-tw/2,y-25,tw,50,13);ln(g,X,cy-h,x,y+22,4,'#7fe0ff');g.fillStyle='#062a45';g.fill(b);g.strokeStyle='#7fe0ff';g.lineWidth=4;g.stroke(b);g.fillStyle='#eafaff';g.textAlign='center';g.textBaseline='middle';g.fillText(z.chuXe,x,y+2)}g.restore()}
// tay lái xe máy, số tốc độ thật
function tayLai(g,o){g.save();g.shadowColor='rgba(0,0,0,.4)';g.shadowBlur=14;g.shadowOffsetY=6;g.drawImage(TAYLAI.xeMay(),0,0,RW,RH);g.restore();const v=Math.round(o.sp*3.6);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#eaf6fb';g.font='800 62px system-ui,sans-serif';g.fillText(v,520,768);g.font='700 20px system-ui,sans-serif';g.fillStyle='#8fb6c6';g.fillText('km/h',520,812);if(envDark()>0){g.fillStyle=`rgba(6,8,18,${(envDark()*.45).toFixed(3)})`;g.fillRect(0,640,RW,RH)}}
// xe máy: đầu chúi và rung khi phanh gấp, nghiêng đổ khi ngã
function khungXeMay(g,o,E,M,z,u){const gap=clamp(((o.psp??o.sp)-o.sp)/DT/7,0,1),nga=o.fallT!=null?clamp((T-o.fallT)/.55,0,1):0,k=1+nga*.55,r=-.62*nga*nga*(3-2*nga);g.save();g.fillStyle='#6d7074';g.fillRect(0,0,RW,RH);g.translate(RW/2,RH*.55);g.rotate(r);g.scale(k,k);g.translate(-RW/2,-RH*.55-22*gap+Math.sin(T*71)*4*gap+90*nga);ngoai(g,o,E,M);xrayNguoi(g,M,o,z,u);g.translate(Math.sin(T*63)*4*gap,-10*gap+60*nga);tayLai(g,o);g.restore()}
/* ---- cả khung trên video ---- */
function khung(g,W,H,c,k,z,o,e,age){const GK=styleOf().gk||DH,{I,KEM}=GK,n=k*clamp((+z.size||34)/34,.4,1.1),w=RW*n,h=RH*n,cx=clamp((+z.px||50)/100*W,Math.min(w/2+10*k,W/2),Math.max(W-w/2-10*k,W/2)),cy=clamp((+z.py||28)/100*H+(RH-820)/2*n,h/2+10*k,H-h/2-50*k),E=gheMat(o),M=may3d(E),mauV=z.color||'#ffd21f',xr=z.xr===undefined?1.3:+z.xr,u=clamp((age-xr)/.6,0,1);
 g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=e;
 // đường nối từ ghế lái trên map lên khung
 if(z.line!==false){const x=W/2+(E.x-c.x)*c.z,y=H/2+(E.y-c.y)*c.z,yk=y>cy?cy+h/2:cy-h/2,xk=clamp(x-130*k,cx-w/2+60*k,cx+w/2-60*k),r=17*k;for(const [a,b] of [[10,I],[5,mauV]]){g.setLineDash(a>6?[]:[16*k,9*k]);ln(g,x,y+(y>cy?-r:r),xk,yk,a*k,b);g.setLineDash([]);STK.edge(g,ell(x,y,r),b,a*k)}}
 const v=box(cx-w/2,cy-h/2,w,h,34*n);g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=30*k;g.shadowOffsetY=12*k;fill(g,v,'#111');g.restore();
 g.save();g.clip(v);g.transform(n,0,0,n,cx-w/2,cy-h/2);if(E.may)khungXeMay(g,o,E,M,z,u);else{ngoai(g,o,E,M);veCapo(g,o,E);cabin(g,o,E);for(const q of biChe(z,o))xray(g,M,q,u,z.chuXe,clamp(+z.xs||.7,.3,1.2))}g.restore();g.globalAlpha=e;
 STK.edge(g,v,I,13*k);STK.edge(g,v,mauV,6*k);
 const nhan=(t,x,y,sz,nen,mc,vien)=>{if(!t)return;g.font=`800 ${sz*k}px system-ui,sans-serif`;const tw=Math.min(w-30*k,g.measureText(t).width+46*k),b=box(x-tw/2,y-sz*.86*k,tw,sz*1.72*k,12*k);fill(g,b,nen);STK.edge(g,b,vien,4.5*k);g.fillStyle=mc;g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y+2*k,tw-30*k)};
 nhan(E.may?'GÓC NHÌN CỦA NGƯỜI LÁI XE MÁY':'GÓC NHÌN TỪ GHẾ TÀI XẾ',cx,cy-h/2+4*k,28,mauV,'#1b1712',I);const lo=E.may&&u>0&&nguoiChe(z,o).some(q=>phanChe(o,q)<.5),c2=lo&&z.chu3||u>.4&&z.chu2;nhan(c2||z.caption,cx,cy+h/2+4*k,38,c2?'#c62832':KEM,c2?'#ffffff':I,I);
 g.restore();popRects.push({id:z.id,zoom:true,box:[cx-w/2,cy-h/2,w,h],fw:W,fh:H})}
return{khung,khuat,gheMat,phanChe}})();
const gheCo=z=>z.nhin=='ghe'&&z.target&&z.target!='point';
{const f0=drawZooms;drawZooms=function(g,W,H,c,k,preview){const Z=S.zooms||[];if(!Z.some(gheCo))return f0(g,W,H,c,k,preview);S.zooms=Z.filter(z=>!gheCo(z));try{f0(g,W,H,c,k,preview)}finally{S.zooms=Z}
 for(const z of Z){if(!gheCo(z)||!z.on)continue;let age=T-z.t,dur=+z.dur||4;const chon=preview&&sel.zoom==z.id,trong=age>=0&&age<=dur;if(!trong&&!chon)continue;if(!trong){age=9;dur=99}const o=sim.find(o=>o.v.id==z.target&&o.visible&&!o.gone);if(!o||o.v.type=='ped')continue;
  const a=clamp(Math.min(age/.3,(dur-age)/.3),0,1);GHE.khung(g,W,H,c,k,z,o,1-Math.pow(1-a,3),age)}}}
function gheUI(z){if(z.xr===undefined)z.xr=1.3;if(z.xs===undefined)z.xs=.7;for(const k of ['chu2','chu3','chuXe'])if(z[k]===undefined)z[k]='';
 return'<small>"Bám theo" là xe có ghế lái (xe tải, container, ô tô). Xe chính nằm trong điểm mù sẽ bị nắp capô che đúng như thật, rồi hiện thành bóng x-ray.</small>'+field('Bóng x-ray hiện sau (giây)',z,'xr','number','min="0" step="0.1"',soft)+field('Cỡ bóng x-ray (1 = đúng phối cảnh)',z,'xs','number','min="0.3" max="1.2" step="0.05"',soft)+field('Chữ khi bóng x-ray hiện',z,'chu2','text','',soft)+field('Chữ khi người bị che ló ra (góc nhìn xe máy)',z,'chu3','text','',soft)+field('Nhãn cạnh bóng x-ray',z,'chuXe','text','',soft)}
