/* --- còi theo loại xe, tiếng xi nhan --- */
const HORNS={car1:'Ô tô: còi đôi',car2:'Ô tô: bíp bíp',moto1:'Xe máy: tít',moto2:'Xe máy: tít tít',truck1:'Xe tải: còi hơi trầm',truck2:'Xe tải: còi hơi hai hồi',bus1:'Xe buýt: còi hai nốt',bell:'Xe đạp: chuông kính coong'};
const hornCfg=()=>{const d={car:'car1',moto:'moto1',truck:'truck1',pickup:'car1',container:'truck1',bus:'bus1',bike:'bell',police:'car2',ambulance:'car1',fire:'truck2',army:'truck1'};S.horns=S.horns||{};for(const k in d)if(S.horns[k]===undefined)S.horns[k]=d[k];return S.horns};
const blinkCfg=()=>{S.blink=S.blink||{};const b=S.blink;if(!b.sound)b.sound='tingtong';if(!b.who)b.who='main';if(b.vol===undefined)b.vol=.6;return b};
const HORNDEF={car1:{f:[420,525],h:6,amp:.14,loop:true},car2:{f:[440,550],h:6,amp:.15,on:[[0,.16],[.25,.5]],dur:.55},moto1:{f:[640,805],h:3,amp:.17,odd:true,loop:true},moto2:{f:[640,805],h:3,amp:.17,odd:true,on:[[0,.13],[.2,.38]],dur:.42},
 truck1:{f:[175,220,262],h:10,amp:.1,loop:true},truck2:{f:[165,208,247],h:10,amp:.11,on:[[0,.42],[.56,1.2]],dur:1.25},bus1:{f:[300,370],h:8,amp:.13,loop:true}};
function synth(type){if(synthCache[type])return synthCache[type];const sr=AC.sampleRate,H=HORNDEF[type],dur=H?(H.dur||1):({x:.55,v:.8,focus:.45,bell:.85,ting:.16,tong:.2,tick:.05,tock:.06,shutter:.32,cambeep:.42,crash:1.1,rain1:2.25,rain2:2.25,thunder:3.2}[type]||.4),b=AC.createBuffer(1,Math.round(sr*dur),sr),d=b.getChannelData(0),R=rng(type);
 for(let i=0;i<d.length;i++){const t=i/sr;let s=0,edge=clamp((dur-t)/.012,0,1);
  if(H){for(const f of H.f)for(let h=1;h<=H.h;h+=H.odd?2:1)s+=Math.sin(2*Math.PI*f*h*t)/h;s*=H.amp;if(H.on){let g_=0;for(const [a,z] of H.on)if(t>=a&&t<z)g_=Math.min(1,(t-a)/.008,(z-t)/.008);s*=g_}if(H.loop)edge=1}
  else if(type=='x'){const on=t<.2||(t>.27&&t<.55);s=on?(Math.sign(Math.sin(2*Math.PI*155*t))*.5+Math.sin(2*Math.PI*233*t)*.3)*.45:0}
  else if(type=='v'){[880,1175,1568].forEach((f,n)=>{const u=t-n*.1;if(u>0)s+=Math.sin(2*Math.PI*f*u)*Math.exp(-6*u)*.28})}
  else if(type=='bell'){for(const t0 of [0,.24]){const u=t-t0;if(u>0)for(const [f,a] of [[2093,.2],[2794,.12],[4186,.05]])s+=Math.sin(2*Math.PI*f*u)*a*Math.exp(-7*u)}}
  else if(type=='ting'||type=='tong'){const f=type=='ting'?1318:988;s=(Math.sin(2*Math.PI*f*t)+.28*Math.sin(2*Math.PI*f*2.76*t)*Math.exp(-30*t))*.32*Math.exp(-(type=='ting'?24:20)*t)*Math.min(1,t/.002)}
  else if(type=='crash'){s=(R()*2-1)*.75*Math.exp(-9*t)+Math.sin(2*Math.PI*55*t)*.6*Math.exp(-7*t)+(Math.sin(2*Math.PI*1730*t)+Math.sin(2*Math.PI*2470*t))*.12*Math.exp(-5*t)+(t>.12&&t<.5?(R()*2-1)*.18*Math.exp(-6*(t-.12)):0)}
  else if(type=='shutter'){const a=t<.035?1:t>.11&&t<.16?.7:0;s=(R()*2-1)*a*.6*Math.exp(-40*(t<.1?t:t-.11))+Math.sin(2*Math.PI*900*t)*.15*Math.exp(-60*t)}
  else if(type=='cambeep'){const on=t<.1||(t>.18&&t<.28);s=on?Math.sin(2*Math.PI*1900*t)*.28:0}
  else if(type=='rain1'||type=='rain2'){if(!synth.lp)synth.lp=0;const w=R()*2-1;synth.lp+=(w-synth.lp)*(type=='rain2'?.5:.35);s=(synth.lp*.55+w*.1)*(type=='rain2'?.34:.2)*Math.min(1,t/.25,(dur-t)/.25)+(R()<.0009?(R()-.5)*.5:0)}
  else if(type=='thunder'){if(!synth.th)synth.th=0;synth.th+=((R()*2-1)-synth.th)*.03;s=synth.th*3.2*Math.min(1,t/.05)*Math.exp(-1.1*t)*(1+.6*Math.sin(t*9))}
  else if(type=='tick'||type=='tock'){const f=type=='tick'?2400:1600;s=((R()*2-1)*.35+Math.sin(2*Math.PI*f*t))*.4*Math.exp(-140*t)}
  else s=Math.sin(2*Math.PI*(300+900*t)*t)*Math.sin(Math.PI*t/dur)*.22;
  d[i]=s*edge}
 return synthCache[type]=b}
function playHorn(f,v){const type=(v&&v.type)||'car';if(type=='ped'&&!f.snd)return;let id=f.snd&&f.snd!='synth'?f.snd:hornCfg()[type]||'car1';if(id=='none')return;
 if((S.audio||{})[id]){const b=buffers[id]&&buffers[id].buf;if(b)playBuf(b,{dur:+f.dur});return}if(!HORNS[id])id='car1';const H=HORNDEF[id];playBuf(synth(id),H&&H.loop?{loop:true,dur:+f.dur}:{})}
function playFx(f,v){if(!AC)return;if(f.type=='horn')return playHorn(f,v);if(f.type=='hazard'||f.type=='siren'||f.type=='talk'||f.type=='path')return;if(f.type=='cam')return playCamSound(f,'start');let id=f.snd||((S.sfx||{})[f.type])||(f.type=='focus'?'none':'synth');if(id=='none')return;if(id!='synth'&&!(S.audio||{})[id])id='synth';
 if(id=='synth')playBuf(synth(f.type));else if(buffers[id]&&buffers[id].buf)playBuf(buffers[id].buf)}
function playBlink(rise){const B=blinkCfg(),id=B.sound;if(id=='none')return;if((S.audio||{})[id]){if(rise&&buffers[id]&&buffers[id].buf)playBuf(buffers[id].buf,{vol:+B.vol,dur:.6});return}
 playBuf(synth(id=='relay'?(rise?'tick':'tock'):(rise?'ting':'tong')),{vol:+B.vol})}
// xe chính, kể cả các bản của nó ở từng trường hợp: cùng loại, và cùng mặc mẫu xe chính (skin.js) hoặc trùng màu và cùng hiện tốc độ
function laXeChinh(v){if(v.id==S.mainId)return true;const m=S.vehicles.find(q=>q.id==S.mainId);if(!m||v.type!=m.type)return false;return m.skin?!!v.skin:!v.skin&&v.color==m.color&&!!v.showSpeed&&!!m.showSpeed}
// xe chính luôn có tiếng xi nhan (người dùng yêu cầu 13/12/2026), trừ khi xe đó chọn 'Không tiếng' hoặc tắt hẳn kiểu tiếng ở tab Âm thanh
function blinkWanted(o){const v=o.v;if(v.type=='ped'||!o.visible||!sigOf(o)||v.blinkSound=='off')return false;if(v.blinkSound=='on'||laXeChinh(v))return true;const w=blinkCfg().who;return w=='all'||(w=='follow'&&v.id==followedId())}
function previewSound(kind,id){if(!audioInit()){say('Trình duyệt không phát được âm thanh');return}stopAudio();
 if(id=='none')return;if((S.audio||{})[id]){const b=buffers[id]&&buffers[id].buf;b?playBuf(b,{dur:1.5}):say('Đang tải âm thanh, bấm lại sau giây lát');return}
 if(kind=='crash'){playBuf(synth('crash'),{vol:+crashCfg().vol});return}
 if(kind=='siren'){playBuf(sirenBuf(id),{vol:+sirenCfg().vol});return}
 if(kind=='cam'){playCamSound({snd:id},'start');setTimeout(()=>playCamSound({snd:id},'snap'),600);return}
 if(kind=='horn'){const H=HORNDEF[id];playBuf(synth(id),H&&H.loop?{loop:true,dur:.9}:{})}
 else for(let i=0;i<4;i++)setTimeout(()=>{const was=S.blink.sound;S.blink.sound=id;playBlink(i%2==0);S.blink.sound=was},i*333)}
// gọi sau mỗi bước mô phỏng: phát những gì bắt đầu trong bước vừa qua
function cueAudio(t0){if(seeking)return;const hit=t=>+t>=t0-1e-9&&+t<T-1e-9;for(const v of S.vehicles)for(const f of v.fx||[]){if(hit(f.t)&&!vGone(v))playFx(f,v);if(f.type=='cam'&&hit(+f.t+(f.snap===undefined?1.2:+f.snap))&&sim.some(o=>o.v===v&&o.visible))playCamSound(f,'snap')}for(const tr of S.tracks||[])if(hit(tr.t))playTrack(tr,0)}
function cueBlink(t0){if(seeking||!AC)return;let up=false,down=false;for(const o of sim){if(!blinkWanted(o))continue;const a=blinkLit(o.v,t0),b=blinkLit(o.v,T);if(a!=b)b?up=true:down=true}if(up)playBlink(true);else if(down)playBlink(false)}
