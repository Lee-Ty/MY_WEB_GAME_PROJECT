/* ---------- tiếng phanh gấp (14/12/2026) ----------
 Xe nào phanh gấp cũng tự có tiếng lốp rít "ét…": lúc bắt đầu phanh theo giờ (v.brakeAt), hoặc khi tốc độ tụt hơn SQUEAL_DROP (m/s) trong 0,6 giây. Giảm tốc, phanh thường (~4 m/s²) không kêu.
 S.squeal: {on: true (mặc định), vol: 0–1,5 (mặc định .3: người dùng chọn 60% mức .5 ban đầu; ban: 2 đánh dấu đã đổi), sound: 'synth' | id tệp âm thanh}. Riêng từng xe: v.squeal '' theo cài đặt chung | 'on' | 'off'.
 Tiếng dài vừa bằng lúc xe trượt; xe đâm, thả phanh hoặc dừng thì tắt. Xe ngoài khung hình nhỏ tiếng hơn. Không có cho xe đạp, người đi bộ.
 Đi qua playBuf nên có trong video xuất ra. Gọi từ: ui.js (tab Âm thanh), skid.js (ô riêng từng xe). Bọc step, migrate. */
const squealCfg=()=>{const c=S.squeal=S.squeal||{};if(c.on===undefined)c.on=true;if(c.vol===undefined||c.vol===.5&&!c.ban)c.vol=.3;c.ban=2;if(!c.sound)c.sound='synth';return c};
const SQUEAL_MIN=25/3.6,SQUEAL_DROP=4.5,SQUEAL_TONE={truck:.74,bus:.72,container:.66,fire:.72,army:.72,moto:1.22,ambulance:.92};
const squealOn=v=>v.type!='ped'&&v.type!='bike'&&v.squeal!='off'&&(v.squeal=='on'||squealCfg().on);
const squealBufs=new Map();
/* Mẫu 1 "Két dài tự nhiên" (người dùng chọn 14/12/2026 trong 6 mẫu ở deliverables/am_thanh_phanh/): tiếng ồn mặt đường đi qua 4 bộ cộng hưởng hẹp,
 cao độ tụt dần theo tốc độ, độ to lung lay ngẫu nhiên cho khàn. Hệ số cộng hưởng tính lại mỗi 32 mẫu cho nhẹ máy. */
const SQUEAL_MODE=[[1,24,1],[1.34,22,.8],[1.93,20,.9],[2.75,16,.45]];
function squealBuf(type,dur,seed=0){dur=Math.round(clamp(dur,.4,3.2)*10)/10;const key=type+'|'+dur+'|'+seed;if(squealBufs.has(key))return squealBufs.get(key);
 const sr=AC.sampleRate,n=Math.round(sr*dur),b=AC.createBuffer(1,n,sr),d=b.getChannelData(0),Rn=rng('squeal'+key),f0=960*(SQUEAL_TONE[type]||1)*(1+(seed-1)*.06);
 const loc=(hz,q)=>({l:0,b:0,hz,q,set(f){const g=Math.tan(Math.PI*clamp(f,20,sr*.45)/sr);this.g=g;this.k=1/this.q;this.a=1/(1+g*(g+this.k))},run(x){const h=x-this.l,v=this.a*(this.b+this.g*h),w=this.l+this.g*v;this.b=2*v-this.b;this.l=2*w-this.l;return v*this.k}});
 const Z=SQUEAL_MODE.map(([m,q,a])=>({m,a:a*Math.sqrt(q),A:loc(0,q),B:loc(0,q*.6)})),x1=loc(0,.7),x2=loc(0,.8);let ph=0,w=0,w2=0,am=0,f=f0,s2=0;
 for(let i=0;i<n;i++){const t=i/sr,u=t/dur,r=Rn()*2-1;w+=((Rn()*2-1)-w)*.0012;w2+=((Rn()*2-1)-w2)*.02;am+=((Rn()*2-1)-am)*.006;
  if(i%32==0){f=f0*(1-.22*Math.pow(u,1.6))*(1-.14*Math.exp(-t/.03))*(1+w*1.4+w2*.05);Z.forEach((z,j)=>{const g=f*z.m*(1+w2*.04*(j+1));z.A.set(g);z.B.set(g)});x1.set(2600*(1-.3*u));x2.set(480)}
  ph=(ph+f/sr)%1;const src=r*.96+(2*ph-1)*.07;let s=0;for(const z of Z)s+=z.B.run(z.A.run(src))*z.a;
  const e=Math.min(1,t/.04)*Math.min(1,(dur-t)/(dur*.35))*(.8+.2*Math.exp(-t/.3));d[i]=(s*clamp(1+6.6*am,.2,2)+(x1.run(r)+x2.run(r)*.9)*.2)*e;s2+=d[i]*d[i]}
 const g=.17/Math.sqrt(s2/n||1);for(let i=0;i<n;i++)d[i]=Math.tanh(d[i]*g*1.1)/1.1;
 if(squealBufs.size>40)squealBufs.clear();squealBufs.set(key,b);return b}
// xe trong khung hình nghe đủ tiếng; ra ngoài khung thì nhỏ dần, còn 30%
function squealNear(o){const c=camPose(),F=frameDim(),dx=Math.max(0,Math.abs(o.x-c.x)-F.w/2/c.z),dy=Math.max(0,Math.abs(o.y-c.y)-F.h/2/c.z);return 1-.7*clamp(Math.hypot(dx,dy)/30,0,1)}
function squealPlay(buf,opt){const had=capture?capture.length:0,old=capture?null:new Set(live);playBuf(buf,opt);
 if(capture)return capture.length>had?{cap:capture[capture.length-1]}:null;for(const n of live)if(!old.has(n))return{node:n};return null}
function squealCut(h){if(!h)return;if(h.cap)h.cap.dur=Math.max(.03,Math.min(h.cap.dur==null?9:h.cap.dur,T-capFrom-h.cap.at+.04));else try{h.node.stop(AC.currentTime+.04)}catch(e){}}
function squealStep(){for(const o of sim){const v=o.v;if(o.sqEnd!=null&&(T>=o.sqEnd||o.crashed||!o.visible||o.sp<.3)){if(T<o.sqEnd-.15&&!seeking)squealCut(o.sqH);o.sqEnd=null;o.sqH=null}
  if(!o.visible||o.psp==null||o.manual&&!keys.down&&!brakeHold(v)){o.sqArm=false;o.sqV=null;continue}
  // sqV: tốc độ 36 bước (0,6 giây) gần nhất. Giảm dần theo lịch trình (80 → 74 → 67…) không tính; tụt liền SQUEAL_DROP mới là phanh gấp
  const V=o.sqV||(o.sqV=[]);V.push(o.sp);if(V.length>36)V.shift();const drop=V[0]-o.sp,hard=!o.crashed&&(brakeHold(v)||drop>SQUEAL_DROP);
  if(!hard){if(drop<1)o.sqArm=false;continue}if(o.sqArm)continue;o.sqArm=true;if(o.psp<SQUEAL_MIN||!squealOn(v))continue;
  let len=o.psp/(v.type=='container'?5:9);if(brakeHold(v)&&+v.brakeTo>0)len=Math.min(len,+v.brakeTo-T);if(len<.3)continue;o.sqEnd=T+len;if(seeking||!AC)continue;
  const C=squealCfg(),busy=sim.some(q=>q!==o&&q.sqH&&q.sqEnd>T),vol=clamp(+C.vol,0,1.5)*squealNear(o)*(busy&&!laXeChinh(v)?.7:1),own=(S.audio||{})[C.sound],b=own?buffers[C.sound]&&buffers[C.sound].buf:squealBuf(v.type,len,hash(String(v.id))%3);
  o.sqTo=vol>.12;if(b&&vol>.01)o.sqH=squealPlay(b,{vol,dur:own?Math.min(len,b.duration):null})}}
{const step0=step;step=function(){step0();squealStep()}}
{const mig0=migrate;migrate=function(){const r=mig0.apply(this,arguments);squealCfg();return r}}
function squealPanel(q){const C=squealCfg();return`<h4>Tiếng phanh gấp</h4>`+field('Xe phanh gấp tự có tiếng lốp rít',C,'on','check','',q)+(C.on?`<div class="hrow">${select('Kiểu tiếng',C,'sound',sndFiles({synth:'Két dài tự nhiên (có sẵn)'}),q)}${btn('▶',()=>{if(!audioInit()){say('Trình duyệt không phát được âm thanh');return}stopAudio();const own=(S.audio||{})[C.sound];playBuf(own?buffers[C.sound]&&buffers[C.sound].buf:squealBuf('car',2.2,1),{vol:+C.vol})})}</div>`+field('Âm lượng (0–1,5)',C,'vol','number','min="0" max="1.5" step="0.1"',v=>{C.vol=clamp(v,0,1.5);q()}):'')+'<small>Muốn bật, tắt riêng một xe: tab Xe, mục Phanh gấp và vệt bánh.</small>'}
function squealUI(v){if(v.type=='ped'||v.type=='bike')return'';if(v.squeal===undefined)v.squeal='';return select('Tiếng phanh gấp của xe này',v,'squeal',{'':'Theo cài đặt chung',on:'Luôn có',off:'Không có'},soft)}
