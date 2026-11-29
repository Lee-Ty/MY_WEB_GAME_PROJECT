/* ---------- đường đi của xe ---------- */
const DS=.1;
// vị trí trục trước / trục sau tính từ tâm xe (tỉ lệ chiều dài)
const AXLE={car:{f:.31,r:.31},moto:{f:.325,r:.33},truck:{f:.34,r:.28},bus:{f:.34,r:.28}};
const wrapA=a=>Math.atan2(Math.sin(a),Math.cos(a));
const pathCache=new Map();
function buildPath(pts,ext=0){
 const key=ext+'|'+pts.map(p=>p.x+','+p.y).join(';');let P_=pathCache.get(key);if(P_)return P_;
 // 1) bo tròn góc
 const raw=[{x:pts[0].x,y:pts[0].y,s:0}],rm=[0];let len=0;
 const add=(x,y)=>{const q=raw[raw.length-1],d=Math.hypot(x-q.x,y-q.y);if(d>.001){len+=d;raw.push({x,y,s:len})}};
 for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],c=pts[i+1];
  if(!c){add(b.x,b.y);rm.push(len);break}
  const d1=Math.hypot(b.x-a.x,b.y-a.y)||1,d2=Math.hypot(c.x-b.x,c.y-b.y)||1,k=Math.min(6,d1/2,d2/2);
  const p0={x:b.x+(a.x-b.x)*k/d1,y:b.y+(a.y-b.y)*k/d1},p2={x:b.x+(c.x-b.x)*k/d2,y:b.y+(c.y-b.y)*k/d2};
  add(p0.x,p0.y);
  for(let j=1;j<=32;j++){const u=j/32,m=1-u;add(m*m*p0.x+2*m*u*b.x+u*u*p2.x,m*m*p0.y+2*m*u*b.y+u*u*p2.y);if(j==16)rm.push(len)}}
 if(raw.length<2){P_={pts:[{x:pts[0].x,y:pts[0].y,s:0,h:-Math.PI/2}],len:0,marks:pts.map(()=>0)};pathCache.set(key,P_);return P_}
 // kéo dài đoạn cuối để trục trước đi quá điểm cuối đúng bằng khoảng cách tới tâm xe
 if(ext>0){const b=raw[raw.length-1],a=raw[raw.length-2],d=Math.hypot(b.x-a.x,b.y-a.y);add(b.x+(b.x-a.x)/d*ext,b.y+(b.y-a.y)/d*ext)}
 // 2) chia đều rồi làm mượt Gauss để độ cong thay đổi liên tục
 const n=Math.max(2,Math.ceil(len/DS)+1),step=len/(n-1),R=[];let j=1;
 for(let i=0;i<n;i++){const s=i*step;while(j<raw.length-1&&raw[j].s<s)j++;const a=raw[j-1],b=raw[j],u=clamp((s-a.s)/(b.s-a.s||1),0,1);R.push([a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u])}
 const SG=1.1/step,K=Math.ceil(SG*3),W=[];for(let k=-K;k<=K;k++)W.push(Math.exp(-k*k/(2*SG*SG)));const sum=W.reduce((a,b)=>a+b,0);
 const get=(i,c)=>{if(i<0)return 2*R[0][c]-R[Math.min(n-1,-i)][c];if(i>n-1)return 2*R[n-1][c]-R[Math.max(0,2*(n-1)-i)][c];return R[i][c]};
 const out=[];for(let i=0;i<n;i++){let x=0,y=0;for(let k=-K;k<=K;k++){x+=W[k+K]*get(i+k,0);y+=W[k+K]*get(i+k,1)}out.push({x:x/sum,y:y/sum,s:0,h:0})}
 for(let i=1;i<n;i++)out[i].s=out[i-1].s+Math.hypot(out[i].x-out[i-1].x,out[i].y-out[i-1].y);
 for(let i=0;i<n;i++){const a=out[Math.max(0,i-1)],b=out[Math.min(n-1,i+1)];out[i].h=Math.atan2(b.y-a.y,b.x-a.x)}
 const marks=rm.map(m=>out[clamp(Math.round(m/step),0,n-1)].s);
 P_={pts:out,len:Math.max(0,out[n-1].s-ext),marks,full:out[n-1].s};if(pathCache.size>200)pathCache.clear();pathCache.set(key,P_);return P_}
function at(path,s){const p=path.pts;if(p.length<2)return{x:p[0].x,y:p[0].y,h:p[0].h};
 s=clamp(s,0,path.full);let lo=1,hi=p.length-1;while(lo<hi){const m=lo+hi>>1;p[m].s<s?lo=m+1:hi=m}
 const a=p[lo-1],b=p[lo],u=(s-a.s)/(b.s-a.s||1);return{x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,h:a.h+wrapA(b.h-a.h)*u}}
const frontOff=v=>AXLE[v.type].f*TYPES[v.type].l;
const pathOf=v=>buildPath(v.pts,frontOff(v));
const wheelBase=o=>(AXLE[o.v.type].f+AXLE[o.v.type].r)*TYPES[o.v.type].l;
/* đặt xe: trục trước nằm trên đường, thân xe hướng theo tiếp tuyến */
function placeOnStart(o){const f=frontOff(o.v),F=at(o.path,f);o.h=F.h;o.x=F.x-f*Math.cos(o.h);o.y=F.y-f*Math.sin(o.h);o.wheel=0}
/* bánh trước bám đường, bánh sau bị kéo theo, không trượt ngang */
function followPath(o){const f=frontOff(o.v),L=wheelBase(o),F=at(o.path,o.s+f);
 let fx=o.x+f*Math.cos(o.h),fy=o.y+f*Math.sin(o.h);const dx=F.x-fx,dy=F.y-fy,d=Math.hypot(dx,dy);
 if(d>1e-6){const phi=Math.atan2(dy,dx),k1=d*Math.sin(wrapA(phi-o.h))/L;o.h+=d*Math.sin(wrapA(phi-(o.h+k1/2)))/L;
  o.x=F.x-f*Math.cos(o.h);o.y=F.y-f*Math.sin(o.h);o.wheel=wrapA(phi-o.h+(d*Math.sin(wrapA(phi-o.h))/L)/2)}}

