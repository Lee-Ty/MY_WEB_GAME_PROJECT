// Mẫu tiếng phanh gấp: tự tạo bằng công thức, không dùng bản thu của ai. node tao.js -> wav
const fs=require('fs'),SR=44100,TAU=2*Math.PI;
const rngOf=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const cl=(x,a,b)=>Math.min(b,Math.max(a,x));
// bộ cộng hưởng (SVF) đổi được tần số theo thời gian
const reso=()=>{let l=0,b=0;return(x,f,q)=>{const g=Math.tan(Math.PI*cl(f,20,SR*.45)/SR),k=1/q,a=1/(1+g*(g+k)),h=x-l,v=a*(b+g*h),w=l+g*v;b=2*v-b;l=2*w-l;return v*k}};
const env=(t,d,a,r)=>Math.min(1,t/a)*Math.min(1,Math.max(0,d-t)/r);
/* p: f tần số gốc, muc [[tỉ lệ, độ sắc, to]], tru: độ tụt cao độ, cua: phần răng cưa (dính-trượt), xi: tiếng xì mặt đường, nhip: nhịp ngắt (Hz), rung */
let phanh=function(p,d,seed,k=1){const R=rngOf(seed),n=Math.round(SR*d),o=new Float32Array(n),Z=p.muc.map(()=>[reso(),reso()]),hs=reso(),hl=reso();let ph=0,w=0,w2=0,am=0;
 for(let i=0;i<n;i++){const t=i/SR,u=t/d,r=R()*2-1;w+=((R()*2-1)-w)*.0012;w2+=((R()*2-1)-w2)*.02;am+=((R()*2-1)-am)*.006;
  const glide=(1-p.tru*Math.pow(u,1.6))*(1-.14*Math.exp(-t/.03))*(1+w*(p.lac||1.4)+w2*.05),f=p.f*k*glide;ph+=f/SR;if(ph>1)ph-=1;
  const saw=(2*ph-1)*p.cua,src=r*(1-p.cua*.6)+saw;let s=0;
  p.muc.forEach(([m,q,a],j)=>{const g=1+w2*.04*(j+1);s+=Z[j][1](Z[j][0](src,f*m*g,q),f*m*g,q*.6)*a*Math.sqrt(q)});
  const rough=1+(p.rung||.5)*am*6;let e=env(t,d,p.len||.04,d*.35)*(.8+.2*Math.exp(-t/.3));
  if(p.nhip){const c=(t*p.nhip)%1;e*=.12+.88*Math.min(1,c/.06)*Math.min(1,Math.max(0,.68-c)/.12)}
  const xi=(hs(r,2600*(1-.3*u),.7)+hl(r,480,.8)*.9)*p.xi;
  o[i]=(s*cl(rough,.2,2)+xi)*e}
 return can(o)};
// cân độ to: cùng mức trung bình, đỉnh gọt mềm
function can(o,dich=.17){let s=0,c=0;for(let i=0;i<o.length;i++)if(Math.abs(o[i])>1e-5){s+=o[i]*o[i];c++}const g=dich/Math.sqrt(s/c);for(let i=0;i<o.length;i++)o[i]=Math.tanh(o[i]*g*1.1)/1.1;return o}
const MAU=[
 {id:1,ten:'Két dài tự nhiên',mo:'Lốp miết mặt nhựa, hơi khàn. Gần tiếng xe thật nhất.',p:{f:960,tru:.22,cua:.07,xi:.2,rung:1.1,muc:[[1,24,1],[1.34,22,.8],[1.93,20,.9],[2.75,16,.45]]}},
 {id:2,ten:'Ét gắt kiểu phim',mo:'Cao, sắc, nghe là giật mình.',p:{f:1380,tru:.16,cua:.75,xi:.06,rung:.35,muc:[[1,45,.8],[1.04,45,.8],[2,34,1.2],[3.02,26,.8]]}},
 {id:3,ten:'Rít trầm, dày',mo:'Thấp và nặng, không chói tai. Hợp nghe tai nghe.',p:{f:610,tru:.2,cua:.1,xi:.24,rung:1,muc:[[1,20,1],[1.48,20,.95],[2.2,18,.7],[3.4,14,.35]]}},
 {id:4,ten:'Ét ét ét ngắt nhịp',mo:'Từng nhịp ngắn như phanh ABS nhấp nhả.',p:{f:1080,tru:.18,cua:.16,xi:.12,rung:.5,nhip:6.2,muc:[[1,28,1],[1.5,24,.8],[2.05,22,.8]]}},
 {id:5,ten:'Trượt lê, nhiều tiếng xì',mo:'Nghe mặt đường nhiều hơn tiếng rít. Kín đáo nhất.',p:{f:820,tru:.25,cua:.15,xi:.75,rung:.9,muc:[[1,20,.6],[1.6,16,.4],[2.3,14,.25]]}},
 {id:6,ten:'Hoạt hình, kéo còi xuống',mo:'Trong, vui, tụt giọng rõ. Hợp kiểu tranh vẽ.',p:{f:1750,tru:.45,cua:.85,xi:.02,rung:.15,lac:.7,len:.02,muc:[[1,70,1],[2,50,.3]]}}];
function wav(o){const b=Buffer.alloc(44+o.length*2);b.write('RIFF',0);b.writeUInt32LE(36+o.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(o.length*2,40);o.forEach((v,i)=>b.writeInt16LE(Math.round(cl(v,-1,1)*32767),44+i*2));return b}
const RC=rngOf(7),vaCham=new Float32Array(Math.round(SR*1.1)).map((_,i)=>{const t=i/SR;return(RC()*2-1)*.75*Math.exp(-9*t)+Math.sin(TAU*55*t)*.6*Math.exp(-7*t)+(Math.sin(TAU*1730*t)+Math.sin(TAU*2470*t))*.12*Math.exp(-5*t)});
const cu=(type,d,seed,k=1)=>{const Rn=rngOf(3+seed),n=Math.round(SR*d),o=new Float32Array(n);let ph=0,w=0,l1=0,l2=0;for(let i=0;i<n;i++){const t=i/SR,u=t/d,r=Rn()*2-1;w+=(r-w)*.004;const f=1120*k*(1-.2*u*u)*(1-.16*Math.exp(-t/.035))*(1+.012*Math.sin(TAU*7.3*t)+w*.35);ph+=TAU*f/SR;l1+=(r-l1)*.35;l2+=(l1-l2)*.06;
 o[i]=((Math.sin(ph)+.42*Math.sin(2*ph+.6)+.26*Math.sin(3*ph+1.1)+.1*Math.sin(4*ph))*.5*(1+.22*Math.sin(TAU*(31+6*u)*t))+(l1-l2)*.55)*Math.min(1,t/.03)*(.72+.28*Math.exp(-t/.25))*Math.min(1,(1-u)/.38)}return can(o)};
MAU.unshift({id:0,ten:'Tiếng đang dùng',mo:'Để bạn so sánh.'});const phanh0=phanh;phanh=function(p,d,seed,k){return p?phanh0(p,d,seed,k):cu('car',d,seed,k)};
const out=[];for(const m of MAU){const a=phanh(m.p,2.4,11+m.id),t=new Float32Array(Math.round(SR*3.6)),x=phanh(m.p,3.1,31+m.id,.93),y=phanh(m.p,3.1,51+m.id,1.06);
 // tình huống video 19: xe trước phanh, 1 giây sau xe chính phanh, 2,15 giây thì đâm
 const add=(s,at,v,het=9)=>{const i0=Math.round(at*SR);for(let i=0;i<s.length&&i0+i<t.length;i++){const z=(i0+i)/SR;t[i0+i]+=s[i]*v*cl((het-z)/.03,0,1)}};add(x,.1,.6,2.25);add(y,1.1,.8,2.25);add(vaCham,2.25,.8);for(let i=0;i<t.length;i++)t[i]=Math.tanh(t[i]);
 fs.writeFileSync(`mau_${m.id}.wav`,wav(a));fs.writeFileSync(`mau_${m.id}_tinh_huong.wav`,wav(t));out.push({id:m.id,ten:m.ten,mo:m.mo})}
fs.writeFileSync('ds.json',JSON.stringify(out));
