/* Tiếng máy ô tô theo tua máy, tự tạo bằng công thức (không dùng bản thu của ai).
 Ba phần: (1) hộp số tự động: tốc độ xe -> số, tua máy, tải ga; (2) mỗi mẫu có vài vòng lặp ở các mức tua, có ga và buông ga; (3) trộn các vòng theo tua.
 Mọi vòng của một mẫu chứa số chu kỳ máy nguyên và cùng chạy theo một tua, nên luôn khớp pha khi chuyển từ vòng này sang vòng kia. */
const MAY_PI=Math.PI,mayKep=(x,a,b)=>Math.min(b,Math.max(a,x));
const mayRng=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
/* ti: tỉ số truyền cả cầu; cho: tua nổ tại chỗ; len, lenGa: tua lên số khi nhẹ ga, khi đạp mạnh; moc: tua gốc của các vòng
 xl: số xy lanh; lech: xy lanh nổ không đều (tiếng "bập bùng"); rong: độ dài xung xả; cong: [Hz, độ sắc, to]; lp: tiêu âm; xi: tiếng hút gió; go: tiếng gõ máy dầu; tb: tăng áp */
const MAY=[
 {id:1,to:0.62,ten:'Xăng 1.5 phổ thông',mo:'4 máy, tiếng đều và êm như sedan đi hằng ngày.',xl:4,ti:[14.6,8.3,5.5,4.1,3.1,2.5],cho:760,len:2300,lenGa:3300,moc:[800,1500,2400,3600],lech:.05,rong:.3,cong:[[150,1.6,1],[310,2,.8],[620,2.2,.45],[1150,2,.2]],lp:1500,xi:.16,go:.02,tb:0},
 {id:2,to:0.6,ten:'Xăng 2.0 thể thao',mo:'Pô trầm, gằn hơn khi tăng tốc, giữ tua cao rồi mới lên số.',xl:4,ti:[15.5,9.2,6.2,4.7,3.6,2.9],cho:820,len:2700,lenGa:4400,moc:[850,1700,2900,4500],lech:.3,rong:.15,cong:[[105,2.4,1.2],[215,2.6,1],[430,2.4,.9],[840,2,.9],[1700,1.6,.6]],lp:3600,xi:.1,go:.01,tb:0},
 {id:3,to:0.62,ten:'V6 êm, sang',mo:'6 máy nổ dày nên mượt, ấm, gần như không rung.',xl:6,ti:[13.8,8.1,5.3,3.9,2.9,2.3],cho:660,len:2000,lenGa:3000,moc:[700,1300,2100,3200],lech:.035,rong:.42,cong:[[135,1.4,1],[270,1.6,.9],[520,1.6,.22],[900,1.4,.05]],lp:750,xi:.04,go:0,tb:0},
 {id:4,to:0.61,ten:'Máy dầu SUV',mo:'Tua thấp, có tiếng lạch cạch của máy dầu và chút gió tăng áp.',xl:4,ti:[12.4,7.2,4.7,3.5,2.6,2.05],cho:740,len:1850,lenGa:2700,moc:[760,1250,1900,2900],lech:.09,rong:.24,cong:[[120,2,1],[245,2,.9],[560,2.2,.6],[1250,2.4,.35]],lp:2000,xi:.1,go:1.6,tb:.05},
 {id:5,to:0.6,ten:'Xe điện',mo:'Không nổ máy, chỉ có tiếng mô tơ vo nhẹ cao dần theo tốc độ.',dien:1,ti:[9.4],cho:0,len:9e9,lenGa:9e9,moc:[1500,3200,6000,10000]}];
const MAY_LOP=.31; // bán kính lốp (m)

/* ---------- hộp số và tua máy: gọi mỗi bước với tốc độ v (m/s); s là bộ nhớ của xe ---------- */
function mayBuoc(s,P,v,dt,tat){
 if(s.v==null){s.v=v;s.a=0;s.so=0;s.ga=.18;s.tua=null;s.cho=0;s.t=0}s.t+=dt;
 const v0=s.v;s.v+=(v-s.v)*(1-Math.exp(-dt/.09));s.a+=((s.v-v0)/dt-s.a)*(1-Math.exp(-dt/.16));
 // lực cần để giữ tốc độ (lăn + gió) cộng gia tốc -> bàn đạp ga
 const can=.12+.00042*s.v*s.v,ga=s.v<.15&&s.a<.2?0:mayKep((s.a+can)/(3.4-.055*s.v),0,1);s.ga+=(ga-s.ga)*(1-Math.exp(-dt/(ga>s.ga?.18:.1)));
 const banh=s.v/(2*MAY_PI*MAY_LOP)*60,n=P.ti.length;let d;
 if(P.dien)d=banh*P.ti[0];else{
  s.cho-=dt;const tren=P.len+(P.lenGa-P.len)*s.ga,duoi=P.cho*1.35+(P.lenGa-P.len)*.35*s.ga;
  if(s.dau==null){s.dau=1;while(s.so<n-1&&banh*P.ti[s.so]>tren)s.so++}
  if(s.cho<=0){if(s.so<n-1&&banh*P.ti[s.so]>tren&&s.a>-.6){s.so++;s.cho=.55;s.sang=.28}else if(s.so>0&&banh*P.ti[s.so]<duoi&&banh*P.ti[s.so-1]<tren*.93){s.so--;s.cho=.3}}
  // biến mô trượt khi xe còn chậm: đạp ga là tua vọt lên trước, xe theo sau
  d=Math.max(banh*P.ti[s.so],P.cho+s.ga*(P.len-P.cho)*.62*Math.exp(-s.v/5.5));
  // máy thật không đứng yên một tua: dao động rất nhẹ
  d*=1+.0045*Math.sin(s.t*1.7)+.003*Math.sin(s.t*4.1+1)+(s.v<.3?.008*Math.sin(s.t*2.9):0)}
 if(tat)d=0;s.tua=s.tua==null?d:s.tua+(d-s.tua)*(1-Math.exp(-dt/(tat?.16:d>s.tua?.13:.17)));
 s.sang=Math.max(0,(s.sang||0)-dt);return s}

/* ---------- độ to từng vòng: [vòng có ga ×4, vòng buông ga ×4, tiếng lăn bánh] ---------- */
function mayTron(s,P,tat){const M=P.moc,r=s.tua,g=new Array(9).fill(0);let i=0;while(i<M.length-2&&r>M[i+1])i++;
 const u=mayKep(Math.log(Math.max(r,1)/M[i])/Math.log(M[i+1]/M[i]),0,1),ga=Math.pow(mayKep(s.ga*1.15,0,1),.7),cao=mayKep((r-P.cho)/(P.moc[3]-P.cho),0,1);
 let to=P.dien?Math.min(1,s.v/4)*(.5+.75*s.ga+.1*cao):(.46+.62*ga+.34*cao)*(1-.45*(s.sang>0?1:0)*ga);
 if(tat)to*=mayKep(r/Math.max(P.cho,600)-.25,0,1);
 g[i]=to*(1-u)*ga;g[i+1]=to*u*ga;g[4+i]=to*(1-u)*(1-ga);g[5+i]=to*u*(1-ga);
 g[8]=Math.pow(mayKep(s.v/28,0,1.3),1.6)*(P.dien?.3:.12);return g}

/* ---------- tạo vòng lặp ---------- */
function mayLoc(sr){let l=0,b=0;return(x,f,q,kieu)=>{const g=Math.tan(MAY_PI*mayKep(f,15,sr*.45)/sr),k=1/q,a=1/(1+g*(g+k)),h=x-l,v=a*(b+g*h),w=l+g*v;b=2*v-b;l=2*w-l;return kieu=='lp'?w:kieu=='hp'?x-k*v-w:v*k}}
const MAY_TO=.052; // độ to gốc của mọi vòng, đo phần trên 200 Hz (phần loa điện thoại nghe được)
function mayCan(d,sr,dich){const h=mayLoc(sr);let s=0;for(const x of d)h(x,200,.7,'hp');for(const x of d){const y=h(x,200,.7,'hp');s+=y*y}const g=dich/Math.sqrt(s/d.length||1);for(let i=0;i<d.length;i++)d[i]*=g;return d}
function mayVong(P,j,coGa,sr){const tua=P.moc[j],R=mayRng(P.id*1009+j*31+(coGa?7:0)),ck=120/tua,N=Math.max(4,Math.round(2.4/ck)),n=Math.round(N*ck*sr),d=new Float32Array(n),hp=mayLoc(sr);
 if(P.dien){ // bậc sóng theo vòng quay mô tơ: 8, 16, 24 (điện từ) và 21 (bánh răng)
  const V=N*2,hz=k=>k*V/n;for(const [b,a] of coGa?[[2,.25],[4,1],[6,.3],[8,.55],[12,.16],[16,.08],[21,.07]]:[[2,.2],[4,.8],[8,.4],[21,.08]]){const p=R()*6.28,hzT=hz(b)*sr,A=a/(1+Math.pow(hzT/1400,2));for(let i=0;i<n;i++)d[i]+=A*Math.sin(2*MAY_PI*hz(b)*i+p+.25*Math.sin(2*MAY_PI*hz(1)*i))}
  return mayCan(d,sr,MAY_TO*.75)}
 const xl=P.xl,nhat=Array.from({length:xl},()=>1+(R()*2-1)*P.lech*1.6),tre=Array.from({length:xl},()=>(R()*2-1)*P.lech*.06),cach=n/(N*xl),x=new Float32Array(n),o=new Float32Array(n),k=new Float32Array(n),gu=new Float32Array(n).map(()=>R()*2-1);
 const rong=cach*P.rong*(coGa?1:1.25);
 for(let c=0;c<N;c++)for(let q=0;q<xl;q++){const i0=(c*xl+q+tre[q]+(R()*2-1)*.014)*cach,A=nhat[q]*(1+(R()*2-1)*(tua<1000?.14:.08))*(coGa?1:.8),len=Math.min(cach*2.2,rong*7);
  for(let i=0;i<len;i++){const u=i/rong,e=(1-Math.exp(-u*(coGa?9:4)))*Math.exp(-u*1.5),m=((Math.floor(i0)+i)%n+n)%n;x[m]+=A*e;o[m]+=A*e;
   if(P.go){const t=i/sr;k[m]+=A*Math.exp(-t*950)*(gu[m]*1.3+.5*Math.sin(2*MAY_PI*1480*t)+.35*Math.sin(2*MAY_PI*2310*t+1))*Math.min(1,t/.0003)}}}
 let tb=0;for(const v of x)tb+=v;tb/=n;const Z=P.cong.map(()=>mayLoc(sr)),l1=mayLoc(sr),l2=mayLoc(sr),h1=mayLoc(sr),h2=mayLoc(sr),on=new Float32Array(n),lp=P.lp*(coGa?1:.62),VT=Math.round(tua/60*12*n/sr)||1;
 for(let i=0;i<n;i++)on[i]=R()*2-1; // ồn cũng lặp tròn vòng
 // chạy hai lượt, lấy lượt sau để đầu và cuối vòng nối liền
 for(let p=0;p<2;p++)for(let i=0;i<n;i++){const z=x[i]-tb,hoi=on[i]*o[i]*.22;let s=z*.35;P.cong.forEach(([f,q,a],m)=>{s+=Z[m](z+hoi,f,q)*a});s=l2(l1(s,lp,.7,'lp'),lp*1.7,.6,'lp');
  const hut=h1(on[i]*(.35+o[i]),coGa?760:520,.8)*P.xi*(coGa?1:.6),cua=P.go*k[i]*(coGa?.32:.2);
  const ra=hp(s+hut+h2(cua,2200,.4)+(P.tb&&coGa?P.tb*.6*Math.sin(2*MAY_PI*VT*i/n)*(.8+.2*on[i]):0),85,.75,'hp');if(p)d[i]=ra}
 mayCan(d,sr,MAY_TO);const dinh=MAY_TO*6;for(let i=0;i<n;i++)d[i]=dinh*Math.tanh(d[i]/dinh);return d}
// lăn bánh + gió: ồn trầm, không có cao độ, rất nhỏ; giúp tiếng máy không bị "trơ"
function mayLan(sr){const R=mayRng(77),n=Math.round(sr*3.2),d=new Float32Array(n),on=new Float32Array(n).map(()=>R()*2-1),a=mayLoc(sr),b=mayLoc(sr);for(let p=0;p<2;p++)for(let i=0;i<n;i++){const y=a(on[i],420,.5)+b(on[i],1100,.5)*.25;if(p)d[i]=y}return mayCan(d,sr,MAY_TO)}
function mayBo(P,sr){const B=[];for(const g of [1,0])for(let j=0;j<4;j++)B.push(mayVong(P,j,g,sr));B.push(mayLan(sr));return B}

/* ---------- cả video: hồ sơ [tốc độ, 0 không có xe | 1 chạy | 2 đã đâm, 0 | 1 đang có phanh, đâm, còi | 2 đang có popup, số thứ tự xe] mỗi 0,05 giây ---------- */
function mayCong(P,H,dt=.05){const ra=[];let s={},c=0,xe=0;for(const [v,tt,nh,id] of H){if(!tt||id!==xe){s={};c=0}xe=id;if(tt)for(let i=0;i<3;i++)mayBuoc(s,P,tt==2?0:v,dt/3,tt==2);
  const muc=nh==1?.55:nh==2?.75:1;c+=((tt?1:0)-c)*(1-Math.exp(-dt/.12));mayCong.n=(mayCong.n??1)+(muc-(mayCong.n??1))*(1-Math.exp(-dt/(muc<(mayCong.n??1)?.1:.4)));
  const g=tt?mayTron(s,P,tt==2):new Array(9).fill(0);ra.push({tua:tt?s.tua:0,so:P.dien?0:s.so+1,ga:s.ga||0,v:s.v||0,g:g.map(x=>x*c*mayCong.n*P.to)})}mayCong.n=1;return ra}
if(typeof module!='undefined')module.exports={MAY,mayBo,mayCong,mayBuoc,mayTron,mayRng};
