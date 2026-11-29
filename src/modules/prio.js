/* ---------- xe ưu tiên: đèn nháy, còi hú ---------- */
const PRIO=['police','ambulance','fire'];
const isPrio=x=>typeof x=='string'?PRIO.includes(x):!!x&&(PRIO.includes(x.type)||(x.type=='army'&&!!x.prio));
const PRIOCOL={police:'#f2f4f7',ambulance:'#f6f7f9',fire:'#d6262b'};
const SIRENS={wail:'Hú dài (lên xuống chậm)',yelp:'Hú nhanh',hilo:'Hai nốt (tò te)',none:'Không tiếng'};
const SIRCYC={wail:3.2,yelp:1.2,hilo:1};
const sirenCfg=()=>{S.siren=S.siren||{};const s=S.siren,d={police:'wail',ambulance:'hilo',fire:'yelp',army:'wail',vol:.45};for(const k in d)if(s[k]===undefined)s[k]=d[k];return s};
const sirenOn=o=>!!(o.v&&(o.v.fx||[]).some(f=>f.type=='siren'&&T>=+f.t&&T<+f.t+ +f.dur));
const beaconOn=o=>{if(!o.v||!isPrio(o.v))return false;const b=o.v.beacon||'on';return b=='on'||(b=='auto'&&sirenOn(o))};
const sirenCache={};
// một chu kỳ còi hú, pha nối liền khi phát lặp lại
function sirenBuf(id){if(sirenCache[id])return sirenCache[id];const sr=AC.sampleRate,cyc=SIRCYC[id]||3.2,n=Math.round(sr*cyc),b=AC.createBuffer(1,n,sr),d=b.getChannelData(0);
 const fr=t=>{const u=t/cyc;if(id=='hilo')return u<.5?600:800;if(id=='yelp'){const q=(u*4)%1;return 700+800*(q<.5?q*2:2-q*2)}return 650+780*(.5-.5*Math.cos(2*Math.PI*u))};
 let ph=0;const tot=[];for(let i=0;i<n;i++){ph+=fr(i/sr)/sr;tot.push(ph)}const scale=Math.round(ph)/ph;
 for(let i=0;i<n;i++){const p=2*Math.PI*tot[i]*scale;let s=Math.sin(p)+Math.sin(3*p)/4+Math.sin(5*p)/9;if(id=='hilo'){const u=(i/n)%.5/.5;s*=Math.min(1,u/.01,(1-u)/.01)}d[i]=s*.24}
 return sirenCache[id]=b}
function sirenId(f,v){return f.snd&&f.snd!='synth'?f.snd:sirenCfg()[v.type]||'wail'}
function playSiren(f,v,offset){const id=sirenId(f,v),vol=+sirenCfg().vol;if(id=='none')return;const left=+f.t+ +f.dur-T;if(left<=0)return;
 if((S.audio||{})[id]){const b=buffers[id]&&buffers[id].buf;if(b)playBuf(b,{offset:offset%b.duration,dur:Math.min(b.duration-offset%b.duration,left),vol});return}
 const b=sirenBuf(SIRCYC[id]?id:'wail');playBuf(b,{offset,dur:Math.min(b.duration-offset,left),vol})}
const sirCycle=(f,v)=>{const id=sirenId(f,v);if((S.audio||{})[id]){const b=buffers[id]&&buffers[id].buf;return b?b.duration:2}return SIRCYC[id]||3.2};
function cueSiren(t0){if(seeking||!AC)return;for(const o of sim){if(!o.visible)continue;for(const f of o.v.fx||[]){if(f.type!='siren')continue;const a=t0-f.t,b=T-f.t;if(b<0||b>=+f.dur)continue;const cyc=sirCycle(f,o.v);if(a<0||Math.floor(b/cyc)>Math.floor(a/cyc))playSiren(f,o.v,a<0?0:b%cyc)}}}
// khi bắt đầu phát giữa chừng
function resumeLoops(){for(const o of sim){if(!o.visible)continue;for(const f of o.v.fx||[])if(f.type=='siren'&&T>+f.t&&T<+f.t+ +f.dur){const cyc=sirCycle(f,o.v);playSiren(f,o.v,(T-f.t)%cyc)}}
 const e=envCfg();if(e.rain!='none'&&e.rainSound&&AC)playBuf(synth(e.rain=='heavy'?'rain2':'rain1'),{vol:+e.rainVol,offset:T%2})}
function lightbar(g,y,wid,kind,o){const on=o&&o.v&&beaconOn(o),fast=on&&sirenOn(o),ph=(T*(fast?4:2.4))%1,cols=kind=='fire'?['#ff2a2a','#ff2a2a']:['#ff2a2a','#2f6bff'];
 g.fillStyle='#202227';rr(g,-wid/2,y-.17,wid,.34,.12);
 [-1,1].forEach((s,i)=>{const lit=on&&((ph<.5)==(i==0))&&(ph*8%1<.7);g.fillStyle=lit?cols[i]:shade(cols[i],-.55);rr(g,s<0?-wid/2+.05:.03,y-.12,wid/2-.08,.24,.08);
  if(lit){g.save();g.globalAlpha=.45;g.fillStyle=cols[i];g.beginPath();g.arc(s*wid/4,y,.75,0,7);g.fill();g.restore()}})}
MODEL.police=(g,w,l,col,a,o)=>{MODEL.car(g,w,l,col,a);const bw=w*.9;
 g.fillStyle='#1f4fbf';for(const s of [-1,1]){g.fillRect(s>0?bw/2-.13:-bw/2+.01,-l*.3,.12,l*.62)}
 g.fillStyle='#1f4fbf';rr(g,-bw*.3,-l*.43,bw*.6,.16,.06);lightbar(g,-l*.01,bw*.72,'police',o)};
MODEL.ambulance=(g,w,l,col,a,o)=>{const bw=w*.92;
 wheels(g,'ambulance',bw,l,a,.3,.74,[AXLE.ambulance.r]);
 for(const s of [-1,1]){g.fillStyle='#222';rr(g,s*(bw/2+.1)-.1,-l*.3,.2,.16,.05)}
 body(g,shell(bw,l,.5,.2),paint(g,bw,col));
 qp(g,[[-bw*.42,-l*.38],[-bw*.25,-l*.445],[bw*.25,-l*.445],[bw*.42,-l*.38],[bw*.39,-l*.31],[-bw*.39,-l*.31]],'#1d2838');
 g.fillStyle=shade(col,.1);rr(g,-bw*.41,-l*.29,bw*.82,l*.75,.2);
 g.fillStyle='#d52b2b';for(const s of [-1,1])g.fillRect(s>0?bw/2-.16:-bw/2+.02,-l*.28,.14,l*.72);
 g.fillStyle='#d52b2b';g.fillRect(-.42,l*.12-.13,.84,.26);g.fillRect(-.13,l*.12-.42,.26,.84);
 lightbar(g,-l*.24,bw*.74,'ambulance',o);lamps(g,bw,l)};
MODEL.fire=(g,w,l,col,a,o)=>{const bw=w*.9;
 wheels(g,'fire',bw,l,a,.38,.9,[AXLE.fire.r-.06,AXLE.fire.r+.06]);
 for(const s of [-1,1]){line(g,s*bw*.45,-l*.42,s*(bw/2+.26),-l*.43,.06,'#222');g.fillStyle='#222';rr(g,s*(bw/2+.26)-.08,-l*.465,.16,.4,.06)}
 body(g,g=>shell(bw,l*.24,.35,.1)(shiftY(g,-l*.37)),paint(g,bw,col));
 qp(g,[[-bw*.42,-l*.455],[-bw*.3,-l*.474],[bw*.3,-l*.474],[bw*.42,-l*.455],[bw*.39,-l*.41],[-bw*.39,-l*.41]],'#1d2838');
 body(g,g=>shell(bw*1.02,l*.72,.15,.15)(shiftY(g,l*.13)),paint(g,bw,col));g.fillStyle='#00000018';rr(g,-bw*.51,-l*.23,bw*1.02,l*.72,.15);
 for(let i=1;i<5;i++)line(g,-bw*.47,-l*.22+i*l*.14,-bw*.36,-l*.22+i*l*.14,.05,'#0004'),line(g,bw*.36,-l*.22+i*l*.14,bw*.47,-l*.22+i*l*.14,.05,'#0004');
 for(const x of [-bw*.2,bw*.2])line(g,x,-l*.3,x,l*.46,.12,'#c9ced6');for(let y=-l*.3+.3;y<l*.46;y+=.42)line(g,-bw*.2,y,bw*.2,y,.07,'#aeb4bd');
 g.fillStyle='#e9ecef';g.beginPath();g.arc(0,l*.38,.32,0,7);g.fill();
 lightbar(g,-l*.4,bw*.74,'fire',o);lamps(g,bw,l)};
function drawBeaconGlow(g,o,w,l){if(!beaconOn(o))return;const k=1+envDark()*1.6,ph=(T*(sirenOn(o)?4:2.4))%1,cols=o.v.type=='fire'?['255,42,42','255,42,42']:['255,42,42','47,107,255'];
 [-1,1].forEach((s,i)=>{if((ph<.5)!=(i==0))return;const x=s*w*.5,y=-l*.15,r=2.6*k,gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${cols[i]},.38)`);gr.addColorStop(1,`rgba(${cols[i]},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,7);g.fill()})}
