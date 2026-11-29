/* ---------- va chạm ---------- */
const crashCfg=()=>{S.crash=S.crash||{};const d={on:true,strength:1,shake:1,stop:true,avoid:false,sound:'synth',vol:.9};for(const k in d)if(S.crash[k]===undefined)S.crash[k]=d[k];return S.crash};
let crashes=[],pairHit={};
function playCrash(){const C=crashCfg(),id=C.sound;if(id=='none')return;if((S.audio||{})[id]){const b=buffers[id]&&buffers[id].buf;if(b)playBuf(b,{vol:+C.vol});return}playBuf(synth('crash'),{vol:+C.vol})}
function detectCrash(){for(let a=0;a<sim.length;a++){const A=sim[a];if(!A.visible)continue;for(let b=a+1;b<sim.length;b++){const B=sim[b];if(!B.visible)continue;
 if(Math.hypot(A.x-B.x,A.y-B.y)>(TYPES[A.v.type].l+TYPES[B.v.type].l)/2+2)continue;const k=A.v.id+'|'+B.v.id,h=overlap(A,B);
 if(h&&!pairHit[k]&&!(A.v.type=='ped'&&B.v.type=='ped')){crashes.push({t:T,x:(A.x+B.x)/2,y:(A.y+B.y)/2,seed:crashes.length+1});const C=crashCfg();if(C.stop)A.crashed=B.crashed=true;if(!seeking&&C.on)playCrash()}pairHit[k]=h}}}
function crashShake(){const C=crashCfg();if(!C.on||!(+C.shake))return[0,0];let x=0,y=0;for(const e of crashes){const a=T-e.t;if(a<0||a>.6)continue;const m=.45*C.shake*C.strength*Math.exp(-a*7);x+=Math.sin(a*71+e.seed)*m;y+=Math.cos(a*53+e.seed*2)*m}return[x,y]}
function drawCrash(g,W,H,c,k){const C=crashCfg();if(!C.on||!crashes.length)return;const st=clamp(+C.strength||1,.3,2);g.save();g.setTransform(1,0,0,1,0,0);g.lineCap='round';
 for(const e of crashes){const a=T-e.t;if(a<0||a>1.4)continue;const sx=W/2+(e.x-c.x)*c.z,sy=H/2+(e.y-c.y)*c.z,R=Math.max(c.z,34*k);
  if(a<.3){const r=R*5*st*(1+a*5),gr=g.createRadialGradient(sx,sy,0,sx,sy,r);gr.addColorStop(0,`rgba(255,250,220,${1-a/.3})`);gr.addColorStop(.35,`rgba(255,210,90,${.75*(1-a/.3)})`);gr.addColorStop(1,'rgba(255,200,80,0)');g.fillStyle=gr;g.beginPath();g.arc(sx,sy,r,0,7);g.fill()}
  if(a<.5){g.strokeStyle=`rgba(255,255,255,${.85*(1-a/.5)})`;g.lineWidth=Math.max(3,.22*R);g.beginPath();g.arc(sx,sy,R*(1.5+a*13)*st,0,7);g.stroke()}
  for(let i=0,n=Math.round(20*st);i<n;i++){const ang=h1(e.seed*31+i)*6.283,sp=(6+h1(e.seed*17+i*3)*11)*st,life=.35+h1(i*7+e.seed)*.4;if(a>life)continue;const al=1-a/life,d0=sp*a*R,d1=sp*Math.max(0,a-.09)*R;
   g.strokeStyle=`rgba(255,${190+(i%3)*25},70,${al})`;g.lineWidth=Math.max(2.5,.16*R)*(.6+al*.6);g.beginPath();g.moveTo(sx+Math.cos(ang)*d1,sy+Math.sin(ang)*d1);g.lineTo(sx+Math.cos(ang)*d0,sy+Math.sin(ang)*d0);g.stroke()}
  for(let i=0,n=Math.round(8*st);i<n;i++){const ang=h1(e.seed*13+i*5)*6.283,d=(1.5+h1(i*11+e.seed)*3)*st*(1-Math.exp(-a*5))*R,sz=Math.max(4,.3*R),al=clamp((1.4-a)/.4,0,1);
   g.save();g.globalAlpha=al;g.translate(sx+Math.cos(ang)*d,sy+Math.sin(ang)*d);g.rotate(a*8+i);g.fillStyle=i%2?'#d5dbe3':'#3a3f47';g.fillRect(-sz/2,-sz/3,sz,sz*.66);g.restore()}}
 g.restore()}
function crashPanel(){const C=crashCfg();return sec('crash','Va chạm',field('Hiệu ứng khi va chạm (chớp, tia lửa, mảnh vỡ)',C,'on','check','',soft)+field('Độ mạnh hiệu ứng (0,3–2)',C,'strength','number','min="0.3" max="2" step="0.1"',soft)+field('Độ rung khung hình (0 = tắt)',C,'shake','number','min="0" max="2" step="0.1"',soft)+
 `<div class="hrow">${select('Tiếng va chạm',C,'sound',sndFiles({synth:'Tiếng có sẵn',none:'Tắt tiếng'}),soft)}${btn('▶',()=>previewSound('crash',C.sound))}</div>`+field('Âm lượng (0–1,5)',C,'vol','number','min="0" max="1.5" step="0.1"',soft)+
 field('Xe dừng lại sau va chạm',C,'stop','check')+field('Xe tự phanh khi có xe cắt ngang phía trước (thử nghiệm)',C,'avoid','check')+'<small>Tự phanh là bản thử: ở giao lộ đông xe, hai xe có thể cùng nhường nhau rồi đứng chờ. Khi đó hãy tắt mục này hoặc chỉnh lịch trình.</small>')}

/* ---------- nút Xem thử tự đổi thành Dừng ---------- */
let pvKey=null;
const pvBtn=(key,start)=>{const on=playing&&pvKey==key;return btn(on?'⏹ Dừng':'▶ Xem thử',()=>{if(on){stop();stopAudio();pvKey=null;ui()}else{pvKey=key;start()}},on?'red':'')};

/* ---------- vị trí tiêu đề ---------- */
const titleCfg=()=>{if(!S.titleStyle){let d=null;try{d=JSON.parse(localStorage.getItem('sabanTitle'))}catch(e){}S.titleStyle=Object.assign({pos:'top',dx:0,dy:0,size:1},d||{})}return S.titleStyle};
function titlePanel(){const TS=titleCfg();return sec('ttl','Vị trí tiêu đề',select('Vị trí',TS,'pos',{top:'Trên',middle:'Giữa',bottom:'Dưới'},soft)+field('Dịch ngang (% khung, âm = sang trái)',TS,'dx','number','min="-40" max="40" step="1"',soft)+field('Dịch dọc (% khung, âm = lên trên)',TS,'dy','number','min="-80" max="80" step="1"',soft)+field('Cỡ chữ (1 = chuẩn)',TS,'size','number','min="0.6" max="1.8" step="0.05"',soft)+
 row(btn('💾 Lưu làm mặc định',()=>{try{localStorage.setItem('sabanTitle',JSON.stringify({pos:TS.pos,dx:+TS.dx||0,dy:+TS.dy||0,size:+TS.size||1}))}catch(e){}say('Đã lưu vị trí tiêu đề. Cảnh và map mẫu mở sau sẽ dùng vị trí này.')}),btn('👁 Xem trong khung video',()=>{VIEW().frame916=true;if(T==0)seek(.05);ui()})))}

/* ---------- mẫu vị trí popup ---------- */
function popPresets(){if(!Array.isArray(S.popPresets)){let d=[];try{d=JSON.parse(localStorage.getItem('sabanPopPresets'))||[]}catch(e){}S.popPresets=d}return S.popPresets}
function savePresets(){try{localStorage.setItem('sabanPopPresets',JSON.stringify(S.popPresets))}catch(e){}save()}
function presetUI(p){const L=popPresets();return'<small>Mẫu vị trí đã lưu: bấm để áp dụng cho popup này.</small><div class="row">'+(L.map((q,i)=>btn('📌 '+esc(q.name),()=>{Object.assign(p,{pos:q.pos,dx:q.dx,dy:q.dy,wpct:q.wpct,size:q.size});save();ui()})+btn('×',()=>{L.splice(i,1);savePresets();ui()},'red')).join('')||'<small>Chưa có mẫu.</small>')+'</div>'+
 row(btn('💾 Lưu vị trí và cỡ này thành mẫu',()=>{const name=prompt('Tên mẫu vị trí','Mẫu '+(L.length+1));if(!name)return;const q={name,pos:p.pos,dx:+p.dx||0,dy:+p.dy||0,wpct:+p.wpct||100,size:+p.size||1},i=L.findIndex(x=>x.name==name);i>=0?L[i]=q:L.push(q);savePresets();ui()}))}

/* ---------- xe quân sự ---------- */
MODEL.army=(g,w,l,col,a,o)=>{const bw=w*.9;
 wheels(g,'army',bw,l,a,.44,.92,[AXLE.army.r-.07,AXLE.army.r+.07]);
 for(const s of [-1,1]){line(g,s*bw*.45,-l*.42,s*(bw/2+.24),-l*.43,.06,'#222');g.fillStyle='#222';rr(g,s*(bw/2+.24)-.08,-l*.46,.16,.34,.06)}
 body(g,g=>shell(bw,l*.27,.22,.08)(shiftY(g,-l*.365)),paint(g,bw,col));
 qp(g,[[-bw*.41,-l*.45],[bw*.41,-l*.45],[bw*.38,-l*.395],[-bw*.38,-l*.395]],'#1d2620');
 g.fillStyle=shade(col,.12);rr(g,-bw*.38,-l*.385,bw*.76,l*.12,.12);
 g.fillStyle='#2a2f26';g.beginPath();g.arc(0,-l*.29,.42,0,7);g.fill();g.fillStyle='#5a604f';g.beginPath();g.arc(0,-l*.29,.18,0,7);g.fill();
 body(g,g=>shell(bw*1.04,l*.66,.25,.18)(shiftY(g,l*.15)),paint(g,bw,col));g.fillStyle='#0000001f';rr(g,-bw*.52,-l*.18,bw*1.04,l*.66,.25);
 for(let i=0;i<6;i++){const y=-l*.15+.25+i*(l*.64)/6;line(g,-bw*.5,y,bw*.5,y,.08,'#00000030')}
 line(g,0,-l*.17,0,l*.47,.06,'#00000022');
 g.fillStyle='#e9e3c8';g.font='bold .55px Arial';g.textAlign='center';g.textBaseline='middle';g.fillText('★',0,l*.15);
 lamps(g,bw,l);if(o&&o.v&&o.v.prio)lightbar(g,-l*.36,bw*.6,'police',o)};

/* ---------- đèn pha hình thang, xi nhan sáng khi tối ---------- */
function beam(g,o,len,inner,outer){const t=o.v.type;if(t=='moto'||t=='bike')return cone(g,o,len,.31,inner,outer);
 const A=TYPES[t],c=Math.cos(o.h),s=Math.sin(o.h),rx=-s,ry=c,l=A.l/2-.1,hw_=A.w*.42,fx=o.x+c*l,fy=o.y+s*l,far=hw_+Math.tan(.36)*len,ex=fx+c*len,ey=fy+s*len;
 const gr=g.createLinearGradient(fx,fy,ex,ey);gr.addColorStop(0,inner);gr.addColorStop(1,outer);g.fillStyle=gr;g.beginPath();g.moveTo(fx+rx*hw_,fy+ry*hw_);g.lineTo(ex+rx*far,ey+ry*far);g.lineTo(ex-rx*far,ey-ry*far);g.lineTo(fx-rx*hw_,fy-ry*hw_);g.closePath();g.fill()}
function blinkPts(o){const sg=sigOf(o);if(!sg||!blinkLit(o.v,T))return[];const t=o.v.type,A=TYPES[t],narrow=t=='moto'||t=='bike',a=o.h+Math.PI/2,ca=Math.cos(a),sa=Math.sin(a),out=[];
 for(const sx of [-1,1])if(sg=='H'||sg==(sx<0?'L':'R'))for(const y of narrow?[-A.l/2+.14,A.l/2-.14]:[-A.l/2+.2,A.l/2-.2]){const x=sx*(narrow?.24:A.w*.44);out.push([o.x+x*ca-y*sa,o.y+x*sa+y*ca])}return out}
