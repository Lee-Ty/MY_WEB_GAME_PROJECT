/* ---------- hiệu ứng đi theo xe ---------- */
const FXT={focus:{n:'Highlight xe cần chú ý',dur:1.8},x:{n:'✗ Dấu SAI',dur:3},v:{n:'✓ Dấu ĐÚNG',dur:3},horn:{n:'📢 Bóp còi',dur:.9}};
let runFx=[]; // hiệu ứng phát sinh khi chạy (còi khi tự lái, tự báo lỗi)
function allFx(){const out=[];for(const v of S.vehicles)for(const f of v.fx||[])out.push({f,vid:v.id});for(const r of runFx)out.push({f:r,vid:r.vid});return out}
function addRunFx(vid,type,dur){const f={type,t:T,dur,vid,snd:''};runFx.push(f);if(!seeking)playFx(f)}
const backOut=u=>{u=clamp(u,0,1);const k=1.9;return 1+(k+1)*Math.pow(u-1,3)+k*Math.pow(u-1,2)};
function activeFx(){const a=[];for(const e of allFx()){const age=T-e.f.t;if(age<0||age>+e.f.dur)continue;const o=sim.find(o=>o.v.id==e.vid);if(o&&o.visible)a.push({o,f:e.f,age,left:+e.f.dur-age})}return a}
function carBox(g,o,c,sx,sy,pad,scale){const A=TYPES[o.v.type];g.translate(sx,sy);g.rotate(o.h+Math.PI/2);const w=(A.w+pad)*c.z*scale,h=(A.l+pad)*c.z*scale;g.beginPath();g.rect(-w/2,-h/2,w,h)}
function brackets(g,x,y,s,color,k){const L=s*.28;g.lineCap='butt';g.lineJoin='miter';
 for(const [lw,col] of [[11*k,'#fff'],[6*k,color]]){g.strokeStyle=col;g.lineWidth=lw;for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.beginPath();g.moveTo(x+i*s/2,y+j*(s/2-L));g.lineTo(x+i*s/2,y+j*s/2);g.lineTo(x+i*(s/2-L),y+j*s/2);g.stroke()}}
 g.fillStyle=color;g.strokeStyle='#fff';g.lineWidth=3*k;g.beginPath();g.arc(x-s/2+18*k,y-s/2+18*k,8*k,0,7);g.fill();g.stroke()}
function bigMark(g,type,x,y,s){const lines=type=='x'?[[[-.34,-.34],[.34,.34]],[[.34,-.34],[-.34,.34]]]:[[[-.43,0],[-.13,.3],[.45,-.31]]];
 g.save();g.translate(x,y);g.lineCap='round';g.lineJoin='round';
 const pass=(lw,col)=>{g.strokeStyle=col;g.lineWidth=lw*s;for(const l of lines){g.beginPath();l.forEach(([a,b],i)=>i?g.lineTo(a*s,b*s):g.moveTo(a*s,b*s));g.stroke()}};
 g.shadowColor='#0008';g.shadowBlur=s*.12;g.shadowOffsetY=s*.04;pass(.27,'#0b0b0d');g.shadowColor='transparent';pass(.17,type=='x'?'#fb3640':'#34e35c');g.restore()}
function drawFx(g,W,H,c,k){const A=activeFx();if(!A.length)return;
 const S_=(o)=>[W/2+(o.x-c.x)*c.z,H/2+(o.y-c.y)*c.z];
 const toWorld=()=>g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);
 const foc=A.filter(e=>e.f.type=='focus');
 if(foc.length){const dim=Math.max(...foc.map(e=>clamp(Math.min(e.age/.25,e.left/.25),0,1)));
  g.fillStyle=`rgba(6,8,14,${.55*dim})`;g.fillRect(0,0,W,H);
  for(const {o,age,left} of foc){const al=clamp(Math.min(age/.15,left/.25),0,1),sc=(1+.35*Math.pow(1-clamp(age/.3,0,1),2))*(1+.055*Math.sin(age*10)),[x,y]=S_(o);
   g.save();g.globalAlpha=al;carBox(g,o,c,x,y,1.1,sc);g.fillStyle='#ffffff2e';g.fill();g.restore();
   toWorld();drawVehicle(g,o,T);g.setTransform(1,0,0,1,0,0);
   g.save();g.globalAlpha=al;carBox(g,o,c,x,y,1.1,sc);g.strokeStyle='#fff';g.shadowColor='#fff';g.shadowBlur=22*k;g.lineWidth=7*k;g.stroke();g.stroke();g.restore()}}
 for(const {o,f,age,left} of A){if(f.type!='horn')continue;toWorld();g.save();g.translate(o.x,o.y);g.rotate(o.h+Math.PI/2);const y0=-TYPES[o.v.type].l/2+.1;g.lineCap='round';
  for(let i=0;i<3;i++){const ph=((age*2.8-i*.2)%1+1)%1,al=(age*2.8<i*.2?0:1-ph*.8)*clamp(left/.15,0,1),r=.55+i*.62+ph*.3,sp=.62;
   g.globalAlpha=al;for(const [lw,col] of [[.3,'#2a2410'],[.17,'#ffd63a']]){g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.arc(0,y0,r,-Math.PI/2-sp,-Math.PI/2+sp);g.stroke()}}
  g.restore();g.setTransform(1,0,0,1,0,0)}
 for(const {o,f,age,left} of A){if(f.type!='x'&&f.type!='v')continue;const [x,y]=S_(o),ty=f.type,color=ty=='x'?'#fb3640':'#22c95a',T_=TYPES[o.v.type],fade=clamp(left/.2,0,1);
  const size=Math.max(2.35*c.z,74*k);g.save();g.globalAlpha=fade;
  if(ty=='x'&&age<.22){g.fillStyle=`rgba(255,255,255,${.5*(1-age/.22)})`;g.fillRect(0,0,W,H)}
  if(age<1.5){const u=clamp(age/.45,0,1),bs=Math.max(T_.l*c.z,100*k)*(2.5-1.15*(1-Math.pow(1-u,3)));g.globalAlpha=fade*clamp((1.5-age)/.3,0,1);brackets(g,x,y,bs,color,k);g.globalAlpha=fade}
  if(ty=='x'){const p=.5+.5*Math.sin(age*9);g.save();carBox(g,o,c,x,y,.75,1+.05*p);g.fillStyle='#fb36401f';g.fill();g.globalAlpha=fade*(.55+.45*p);g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=18*k;g.lineWidth=6*k;g.stroke();g.restore()}
  if(age>.08)bigMark(g,ty,x,y,size*Math.max(0,backOut((age-.08)/.32))*(1+.035*Math.sin(age*6)));
  g.restore()}}

/* ---------- âm thanh ---------- */
let AC=null,master=null,recDest=null,live=new Set(),seeking=false,audioOn=false;
const buffers={},synthCache={};
function audioInit(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;AC=new C();master=AC.createGain();master.connect(AC.destination);if(AC.createMediaStreamDestination){recDest=AC.createMediaStreamDestination();master.connect(recDest)}loadAudio()}if(AC.state=='suspended')AC.resume();return true}
for(const ev of ['pointerdown','keydown'])addEventListener(ev,audioInit,true);
function loadAudio(){if(!AC)return;for(const [id,a] of Object.entries(S.audio||{})){if(buffers[id]&&buffers[id].src==a.data)continue;const rec=buffers[id]={src:a.data,buf:null};
 try{const bin=atob(a.data.split(',')[1]),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);AC.decodeAudioData(u.buffer,b=>rec.buf=b,()=>say('Không giải mã được: '+a.name))}catch(e){say('Tệp âm thanh bị lỗi')}}}
function synth(type){if(synthCache[type])return synthCache[type];const sr=AC.sampleRate,dur={horn:1,x:.55,v:.8,focus:.45}[type],b=AC.createBuffer(1,Math.round(sr*dur),sr),d=b.getChannelData(0);
 for(let i=0;i<d.length;i++){const t=i/sr;let s=0;
  if(type=='horn'){for(const f of [420,525])for(let h=1;h<=6;h++)s+=Math.sin(2*Math.PI*f*h*t)/h;s*=.14}
  else if(type=='x'){const on=t<.2||(t>.27&&t<.55);s=on?(Math.sign(Math.sin(2*Math.PI*155*t))*.5+Math.sin(2*Math.PI*233*t)*.3)*.45:0}
  else if(type=='v'){[880,1175,1568].forEach((f,n)=>{const u=t-n*.1;if(u>0)s+=Math.sin(2*Math.PI*f*u)*Math.exp(-6*u)*.28})}
  else s=Math.sin(2*Math.PI*(300+900*t)*t)*Math.sin(Math.PI*t/dur)*.22;
  const edge=type=='horn'?1:clamp((dur-t)/.03,0,1);d[i]=s*edge}
 return synthCache[type]=b}
function playBuf(buf,{offset=0,dur=null,vol=1,loop=false}={}){if(!AC||!buf)return;if(!loop&&offset>=buf.duration)return;const n=AC.createBufferSource(),gn=AC.createGain();n.buffer=buf;n.loop=loop;gn.gain.value=vol;n.connect(gn);gn.connect(master);n.start(0,loop?offset%buf.duration:offset);if(dur!=null)n.stop(AC.currentTime+Math.max(.01,dur));live.add(n);n.onended=()=>live.delete(n)}
function playFx(f){if(!AC)return;let id=f.snd||((S.sfx||{})[f.type])||'synth';if(id=='none')return;const custom=id!='synth'&&buffers[id]&&buffers[id].buf;if(id!='synth'&&!(S.audio||{})[id])id='synth';
 if(id=='synth')playBuf(synth(f.type),f.type=='horn'?{loop:true,dur:+f.dur}:{});else if(custom)playBuf(buffers[id].buf,f.type=='horn'?{dur:+f.dur}:{})}
function playTrack(tr,offset){const b=buffers[tr.a]&&buffers[tr.a].buf;if(b)playBuf(b,{offset,vol:+tr.vol,loop:!!tr.loop})}
function stopAudio(){for(const n of live){try{n.stop()}catch(e){}}live.clear();audioOn=false}
function startAudio(){audioOn=true;for(const tr of S.tracks||[])if(T>+tr.t+1e-6)playTrack(tr,T-+tr.t)}
// gọi sau mỗi bước mô phỏng: phát những gì bắt đầu trong bước vừa qua
function cueAudio(t0){if(seeking)return;const hit=t=>+t>=t0-1e-9&&+t<T-1e-9;for(const v of S.vehicles)for(const f of v.fx||[])if(hit(f.t))playFx(f);for(const tr of S.tracks||[])if(hit(tr.t))playTrack(tr,0)}
function seek(t){stop();reset();seeking=true;while(T<t-DT/2)step();seeking=false}

/* bảng điều khiển hiệu ứng và âm thanh */
const sndOptions=(extra)=>Object.assign(extra,Object.fromEntries(Object.entries(S.audio||{}).map(([k,a])=>[k,esc(a.name)])));
function fxPanel(v){let h=`<h4>Hiệu ứng đi theo xe này</h4><div class="row">${Object.entries(FXT).map(([k,t])=>`<button data-act="addfx" data-v="${k}">+ ${t.n}</button>`).join('')}</div><small>Hiệu ứng mới bắt đầu tại thời điểm đang xem. Để chọn đúng lúc: bấm Chạy, bấm Dừng, rồi thêm.</small>`;
 (v.fx||[]).forEach((f,i)=>{h+=`<div class="fxbox"><b>${FXT[f.type].n}</b>`+field('Bắt đầu (giây)',f,'t','number','min="0" step="0.1"')+field('Kéo dài (giây)',f,'dur','number','min="0.2" step="0.1"')+select('Âm thanh',f,'snd',sndOptions({'':'Mặc định',none:'Không tiếng',synth:'Tiếng có sẵn'}))+`<div class="row"><button data-act="viewfx" data-v="${i}">▶ Xem thử</button><button data-act="delfx" data-v="${i}" class="red">Xóa</button></div></div>`});return h}
function soundPanel(){S.audio=S.audio||{};S.sfx=S.sfx||{};S.tracks=S.tracks||[];
 let h=`<h4>Tệp âm thanh của bạn</h4><div class="row"><button data-act="addaudio">🎵 Tải âm thanh lên</button><button data-act="hush">⏹ Tắt tiếng đang phát</button></div><input type="file" id="afile" accept="audio/*" multiple hidden>`;
 const list=Object.entries(S.audio);h+=list.length?list.map(([k,a])=>`<div class="row"><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(a.name)}</span><button data-act="hear" data-v="${k}">▶</button><button data-act="delaudio" data-v="${k}" class="red">×</button></div>`).join(''):'<small>Chưa có tệp. Các hiệu ứng đang dùng tiếng có sẵn.</small>';
 h+=`<h4>Âm thanh mặc định của hiệu ứng</h4>`+Object.entries(FXT).map(([k,t])=>{if(S.sfx[k]===undefined)S.sfx[k]=k=='focus'?'none':'synth';return select(t.n,S.sfx,k,sndOptions({synth:'Tiếng có sẵn',none:'Không tiếng'}))}).join('');
 h+=`<h4>Lời đọc, nhạc nền theo thời gian</h4><div class="row"><button data-act="addtrack">+ Thêm đoạn âm thanh</button></div>`;
 S.tracks.forEach((tr,i)=>{h+=`<div class="fxbox">`+select('Tệp',tr,'a',sndOptions({'':'(chọn tệp)'}))+field('Bắt đầu (giây)',tr,'t','number','min="0" step="0.1"')+field('Âm lượng (0–1,5)',tr,'vol','number','min="0" max="1.5" step="0.1"')+field('Lặp lại',tr,'loop','check')+`<button data-act="deltrack" data-v="${i}" class="red">Xóa đoạn</button></div>`});
 return h+'<small>Âm thanh được thu cùng video khi quay. Tệp âm thanh được lưu trong file dự án.</small>'}
function addAudioFiles(files){S.audio=S.audio||{};let left=files.length;for(const f of files){if(f.size>12e6){say('Tệp quá lớn (trên 12 MB): '+f.name);left--;continue}
 const fr=new FileReader();fr.onload=()=>{S.audio['a'+uid()]={name:f.name,data:'data:'+(f.type||'audio/mpeg')+';base64,'+String(fr.result).split(',')[1]};if(--left==0){loadAudio();save();ui()}};fr.readAsDataURL(f)}ui()}
/* thao tác hiệu ứng không đưa cảnh về đầu */
function fxClick(a,val){const v=S.vehicles.find(v=>v.id==sel.veh);
 if(a=='addfx'){if(playing||mode=='drive')stop();v.fx=v.fx||[];v.fx.push({type:val,t:+(T>0?T:+v.start+.5).toFixed(1),dur:FXT[val].dur,snd:''})}
 else if(a=='delfx')v.fx.splice(+val,1);
 else if(a=='viewfx'){audioInit();const f=v.fx[+val];seek(Math.max(0,+f.t-.6));playing=true;follow=true;cam.z=Math.max(cam.z,14);stopAudio()}
 else if(a=='addaudio'){$('#afile').click();return true}
 else if(a=='hush')stopAudio();
 else if(a=='hear'){audioInit();stopAudio();const b=buffers[val]&&buffers[val].buf;b?playBuf(b):say('Đang tải âm thanh, bấm lại sau giây lát')}
 else if(a=='delaudio'){delete S.audio[val];delete buffers[val];for(const k in S.sfx)if(S.sfx[k]==val)S.sfx[k]='synth';S.tracks=(S.tracks||[]).filter(t=>t.a!=val);for(const q of S.vehicles)for(const f of q.fx||[])if(f.snd==val)f.snd=''}
 else if(a=='addtrack'){S.tracks=S.tracks||[];S.tracks.push({a:Object.keys(S.audio||{})[0]||'',t:0,vol:1,loop:false})}
 else if(a=='deltrack')S.tracks.splice(+val,1);
 else return false;
 save();ui();return true}
