/* ---------- tiếng máy xe chính theo tua máy (14/12/2026) ----------
 Mẫu 3 "V6 êm, sang" (người dùng chọn trong 5 mẫu ở deliverables/am_thanh_may/ và muốn làm mặc định cho xe chính từ nay). Tự tạo bằng công thức, không dùng bản thu.
 S.may: {on: true (mặc định), vol: 0–2 (mặc định 1), tatCuoi: true (mặc định) = popup tổng kết cuối cùng hiện lên thì tắt tiếng máy tới hết}. Chỉ xe chính (laXeChinh) là ô tô; xe máy, xe đạp, người đi bộ không có.
 Ba phần: (1) mayBuoc: hộp số tự động, tốc độ xe -> số, tua, ga; (2) mayVong: vòng lặp ở 4 mức tua, có ga và buông ga; (3) mayTron: độ to từng vòng.
 Mọi vòng chứa số chu kỳ máy nguyên và chạy theo cùng một tua, bắt đầu cùng lúc, nên luôn khớp pha khi chuyển từ vòng này sang vòng kia.
 Nhường tiếng khác: đang phanh gấp, đâm, bóp còi còn 55%; đang có popup còn 75%. Xe đâm thì máy tắt. Sang xe chính của trường hợp khác thì tính lại từ đầu.
 Đi qua playBuf (trả về tay cầm h), đổi tua và độ to bằng mayDat: xem trực tiếp thì chỉnh nút âm thanh, xuất video thì ghi vào h.auto để renderAudio dựng lại. Bọc step, migrate; ghép sau nhip.js, trước ui.js. */
const mayCfg=()=>{const c=S.may=S.may||{};if(c.on===undefined)c.on=true;if(c.vol===undefined)c.vol=1;if(c.tatCuoi===undefined)c.tatCuoi=true;return c};
const MAYV6={to:.62,xl:6,ti:[13.8,8.1,5.3,3.9,2.9,2.3],cho:660,len:2000,lenGa:3000,moc:[700,1300,2100,3200],lech:.035,rong:.42,cong:[[135,1.4,1],[270,1.6,.9],[520,1.6,.22],[900,1.4,.05]],lp:750,xi:.04};
const MAY_LOP=.31,MAY_TO=.052,MAY_SR=48000; // bán kính lốp (m); độ to gốc của mọi vòng, đo phần trên 200 Hz
const mayCo=v=>!['ped','bike','moto'].includes(v.type);

/* hộp số và tua máy: s là bộ nhớ, v tốc độ (m/s), tat: máy tắt */
function mayBuoc(s,v,dt,tat){const P=MAYV6;if(s.v==null)Object.assign(s,{v,a:0,so:0,ga:.18,tua:null,cho:0,t:0,sang:0});s.t+=dt;
 const v0=s.v;s.v+=(v-s.v)*(1-Math.exp(-dt/.09));s.a+=((s.v-v0)/dt-s.a)*(1-Math.exp(-dt/.16));
 // lực cần để giữ tốc độ (lăn + gió) cộng gia tốc -> bàn đạp ga
 const can=.12+.00042*s.v*s.v,ga=s.v<.15&&s.a<.2?0:clamp((s.a+can)/Math.max(1,3.4-.055*s.v),0,1);s.ga+=(ga-s.ga)*(1-Math.exp(-dt/(ga>s.ga?.18:.1)));
 const banh=s.v/(2*Math.PI*MAY_LOP)*60,n=P.ti.length,tren=P.len+(P.lenGa-P.len)*s.ga,duoi=P.cho*1.35+(P.lenGa-P.len)*.35*s.ga;s.cho-=dt;
 if(s.tua==null)while(s.so<n-1&&banh*P.ti[s.so]>tren)s.so++;
 if(s.cho<=0){if(s.so<n-1&&banh*P.ti[s.so]>tren&&s.a>-.6){s.so++;s.cho=.55;s.sang=.28}else if(s.so>0&&banh*P.ti[s.so]<duoi&&banh*P.ti[s.so-1]<tren*.93){s.so--;s.cho=.3}}
 // biến mô trượt khi xe còn chậm: đạp ga là tua lên trước, xe theo sau; máy thật không đứng yên một tua nên có dao động rất nhẹ
 let d=Math.max(banh*P.ti[s.so],P.cho+s.ga*(P.len-P.cho)*.62*Math.exp(-s.v/5.5))*(1+.0045*Math.sin(s.t*1.7)+.003*Math.sin(s.t*4.1+1)+(s.v<.3?.008*Math.sin(s.t*2.9):0));
 if(tat)d=0;s.tua=s.tua==null?d:s.tua+(d-s.tua)*(1-Math.exp(-dt/(tat?.16:d>s.tua?.13:.17)));s.sang=Math.max(0,s.sang-dt)}
/* độ to từng vòng: [có ga ×4, buông ga ×4, tiếng lăn bánh] */
function mayTron(s,tat){const P=MAYV6,M=P.moc,r=s.tua,g=new Array(9).fill(0);let i=0;while(i<M.length-2&&r>M[i+1])i++;
 const u=clamp(Math.log(Math.max(r,1)/M[i])/Math.log(M[i+1]/M[i]),0,1),ga=Math.pow(clamp(s.ga*1.15,0,1),.7),cao=clamp((r-P.cho)/(M[3]-P.cho),0,1);
 let to=(.46+.62*ga+.34*cao)*(1-.45*(s.sang>0?1:0)*ga);if(tat)to*=clamp(r/P.cho-.25,0,1);
 g[i]=to*(1-u)*ga;g[i+1]=to*u*ga;g[4+i]=to*(1-u)*(1-ga);g[5+i]=to*u*(1-ga);g[8]=Math.pow(clamp(s.v/28,0,1.3),1.6)*.12;return g}

/* ---------- tạo vòng lặp ---------- */
const mayRng=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
function mayLoc(){const sr=MAY_SR;let l=0,b=0;return(x,f,q,kieu)=>{const g=Math.tan(Math.PI*clamp(f,15,sr*.45)/sr),k=1/q,a=1/(1+g*(g+k)),h=x-l,v=a*(b+g*h),w=l+g*v;b=2*v-b;l=2*w-l;return kieu=='lp'?w:kieu=='hp'?x-k*v-w:v*k}}
function mayCan(d){const h=mayLoc();let s=0;for(const x of d)h(x,200,.7,'hp');for(const x of d){const y=h(x,200,.7,'hp');s+=y*y}const g=MAY_TO/Math.sqrt(s/d.length||1);for(let i=0;i<d.length;i++)d[i]*=g;return d}
function mayVong(j,coGa){const P=MAYV6,sr=MAY_SR,tua=P.moc[j],R=mayRng(3*1009+j*31+(coGa?7:0)),ck=120/tua,N=Math.max(4,Math.round(2.4/ck)),n=Math.round(N*ck*sr),d=new Float32Array(n),hp=mayLoc(),xl=P.xl;
 const nhat=Array.from({length:xl},()=>1+(R()*2-1)*P.lech*1.6),tre=Array.from({length:xl},()=>(R()*2-1)*P.lech*.06),cach=n/(N*xl),x=new Float32Array(n),o=new Float32Array(n),on=new Float32Array(n),rong=cach*P.rong*(coGa?1:1.25),len=Math.min(cach*2.2,rong*7);
 for(let c=0;c<N;c++)for(let q=0;q<xl;q++){const i0=Math.floor((c*xl+q+tre[q]+(R()*2-1)*.014)*cach),A=nhat[q]*(1+(R()*2-1)*(tua<1000?.14:.08))*(coGa?1:.8);
  for(let i=0;i<len;i++){const u=i/rong,e=(1-Math.exp(-u*(coGa?9:4)))*Math.exp(-u*1.5),m=((i0+i)%n+n)%n;x[m]+=A*e;o[m]+=A*e}}
 let tb=0;for(const v of x)tb+=v;tb/=n;const Z=P.cong.map(()=>mayLoc()),l1=mayLoc(),l2=mayLoc(),h1=mayLoc(),lp=P.lp*(coGa?1:.62);for(let i=0;i<n;i++)on[i]=R()*2-1;
 // chạy hai lượt, lấy lượt sau để đầu và cuối vòng nối liền; cắt phần dưới 85 Hz cho khỏi ù
 for(let p=0;p<2;p++)for(let i=0;i<n;i++){const z=x[i]-tb,hoi=on[i]*o[i]*.22;let s=z*.35;for(let m=0;m<Z.length;m++)s+=Z[m](z+hoi,P.cong[m][0],P.cong[m][1])*P.cong[m][2];s=l2(l1(s,lp,.7,'lp'),lp*1.7,.6,'lp');
  const ra=hp(s+h1(on[i]*(.35+o[i]),coGa?760:520,.8)*P.xi*(coGa?1:.6),85,.75,'hp');if(p)d[i]=ra}
 mayCan(d);const dinh=MAY_TO*6;for(let i=0;i<n;i++)d[i]=dinh*Math.tanh(d[i]/dinh);return d}
// lăn bánh + gió: ồn trầm, rất nhỏ, cho tiếng máy khỏi trơ
function mayLan(){const R=mayRng(77),n=Math.round(MAY_SR*3.2),d=new Float32Array(n),on=new Float32Array(n).map(()=>R()*2-1),a=mayLoc(),b=mayLoc();for(let p=0;p<2;p++)for(let i=0;i<n;i++){const y=a(on[i],420,.5)+b(on[i],1100,.5)*.25;if(p)d[i]=y}return mayCan(d)}
const MAYBO=[];
function mayTao1(){const j=MAYBO.length,d=j<8?mayVong(j%4,j<4):mayLan(),b=new AudioBuffer({length:d.length,sampleRate:MAY_SR,numberOfChannels:1});b.copyToChannel(d,0);MAYBO.push(b)}
function mayBo(){while(MAYBO.length<9)mayTao1();return MAYBO}
// tạo sẵn từng vòng lúc máy rảnh, để bấm Chạy không bị khựng
let mayHen=0;function mayTruoc(){if(mayHen||MAYBO.length>=9||!window.AudioBuffer)return;mayHen=setTimeout(()=>{mayHen=0;if(MAYBO.length<9){mayTao1();mayTruoc()}},120)}

/* ---------- phát theo cảnh ---------- */
// popup tổng kết: popup hiện sau cùng của cảnh, là kiểu Kênh tối ("LUẬT NÓI GÌ?", "GHI NHỚ"…) hoặc hiện khi xe chính đi hết lịch trình
function mayHet(){if(!mayCfg().tatCuoi||S.popupsOn===false)return false;let p=null,t=-1;for(const q of S.popups||[]){if(!q.on)continue;const a=q.atEnd?1e9:+q.t;if(a>=t){t=a;p=q}}if(!p||!p.atEnd&&p.theme!='dark')return false;const s=popStart(p);return s!=null&&T>=s}
let mayRT={s:null,id:null,T:-9,c:0,nh:1,n:0,h:null,cap:null};
function mayDat(h,j,rate,gain){const t=capture?T-capFrom:AC.currentTime;if(h.cap){(h.cap.auto=h.cap.auto||[]).push([t,rate,gain]);return}h.node.gn.gain.setTargetAtTime(gain,t,.03);if(rate)h.node.playbackRate.setTargetAtTime(rate,t,.03)}
function mayDung(){const r=mayRT;if(r.h&&r.cap===capture)for(const h of r.h){if(h.cap)h.cap.dur=Math.max(.05,T-capFrom-h.cap.at+.1);else try{h.node.stop(AC.currentTime+.15)}catch(e){}}r.h=null}
function mayStep(){const r=mayRT,C=mayCfg(),im=()=>{if(r.h)mayDung();r.s=null;r.id=null;r.c=0};if(!C.on||!(+C.vol>0)){im();return}
 let o=null;for(const q of sim)if(q.visible&&!q.gone&&mayCo(q.v)&&laXeChinh(q.v))o=q;if(!o){im();return}
 if(!r.s||r.id!==o.v.id||Math.abs(T-r.T-DT)>DT){if(r.h)mayDung();r.s={};r.id=o.v.id;r.c=0;r.n=0;r.nh=1}r.T=T;
 const tat=!!o.crashed;mayBuoc(r.s,tat?0:Math.abs(o.sp),DT,tat);r.c+=(1-r.c)*(1-Math.exp(-DT/.12));
 const on=sim.some(q=>q.sqH&&q.sqTo&&q.sqEnd>T)||crashes.length&&T-crashes[crashes.length-1].t<1||T>1&&T-nhipRT.to<.9,muc=mayHet()?0:on?.55:popActive().length?.75:1;r.nh+=(muc-r.nh)*(1-Math.exp(-DT/(muc?muc<r.nh?.1:.4:.18)));
 if(seeking||!AC){r.h=null;return}if(r.n++%3)return; // 20 lần mỗi giây là đủ mượt
 const k=r.c*r.nh*MAYV6.to*clamp(+C.vol,0,2),G=mayTron(r.s,tat).map(x=>x*k);if(G.every(x=>x<1e-4)){if(r.h)mayDung();return}
 if(r.h&&(r.cap!==capture||!capture&&!live.has(r.h[0].node)))r.h=null; // đã bấm dừng, tua, hoặc bắt đầu xuất video
 const rate=j=>j<8?clamp(r.s.tua/MAYV6.moc[j%4],.02,8):0;
 if(!r.h){const luc=capture?0:AC.currentTime+.03;r.cap=capture;r.h=mayBo().map(b=>{const x=playBuf(b,{vol:0,loop:true,luc});return capture?{cap:x}:{node:x}});if(!capture)r.h.forEach((h,j)=>{if(rate(j))h.node.playbackRate.value=rate(j)})}
 r.h.forEach((h,j)=>mayDat(h,j,rate(j),G[j]))}
{const step0=step;step=function(){step0();mayStep()}}
{const mig0=migrate;migrate=function(){const r=mig0.apply(this,arguments);if(mayCfg().on)mayTruoc();return r}}

/* nghe thử ở tab Âm thanh: đứng yên, tăng tốc tới 80 km/h, buông ga (8 giây) */
let mayThu=null;
function mayNghe(){if(mayThu)return mayThu;const B=mayBo().map(b=>b.getChannelData(0)),n=MAY_SR*8,d=new Float32Array(n),ph=new Float64Array(9),s={};let G=null,G0=null,r0=0,r1=0;const K=480;
 for(let i=0;i<n;i++){if(i%K==0){const t=i/MAY_SR,v=t<1?0:t<6.5?22.2*(1-Math.pow(1-(t-1)/5.5,1.6)):22.2-(t-6.5)*1.5;mayBuoc(s,v,K/MAY_SR);G0=G||mayTron(s);G=mayTron(s);r0=r1||s.tua;r1=s.tua}
  const f=i%K/K,r=r0+(r1-r0)*f;let y=0;for(let j=0;j<9;j++){const b=B[j],w=Math.floor(ph[j]),u=ph[j]-w,g=G0[j]+(G[j]-G0[j])*f;if(g>1e-5)y+=g*(b[w]+(b[(w+1)%b.length]-b[w])*u);ph[j]=(ph[j]+(j<8?r/MAYV6.moc[j%4]:1))%b.length}
  d[i]=y*MAYV6.to*Math.min(1,i/4800,(n-i)/9600)}
 mayThu=new AudioBuffer({length:n,sampleRate:MAY_SR,numberOfChannels:1});mayThu.copyToChannel(d,0);return mayThu}
function mayPanel(q){const C=mayCfg();return`<h4>Tiếng máy xe chính</h4>`+field('Có tiếng máy theo tua máy',C,'on','check','',()=>{if(C.on)mayTruoc();q()})+(C.on?field('Âm lượng (0–2, mặc định 1)',C,'vol','number','min="0" max="2" step="0.1"',v=>{C.vol=clamp(+v||0,0,2);q()})+field('Tắt khi popup tổng kết cuối cùng hiện lên',C,'tatCuoi','check','',q)+`<div class="row">${btn('▶ Nghe thử V6 êm',()=>{if(!audioInit()){say('Trình duyệt không phát được âm thanh');return}stopAudio();playBuf(mayNghe(),{vol:+C.vol})})}</div>`:'')+'<small>Chỉ xe chính là ô tô. Tự nhỏ lại khi có phanh gấp, còi, va chạm hoặc popup.</small>'}
