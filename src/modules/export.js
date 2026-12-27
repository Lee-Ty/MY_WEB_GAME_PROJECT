/* ---------- xuất video từng khung: H.264 trong MP4 ---------- */
let exporting=null,capture=null,capFrom=0;
const MX={u8:(...a)=>new Uint8Array(a),
 u16:n=>new Uint8Array([n>>8&255,n&255]),
 u32:n=>{n=Math.round(n);return new Uint8Array([n>>>24&255,n>>>16&255,n>>>8&255,n&255])},
 str:s=>new Uint8Array([...s].map(c=>c.charCodeAt(0))),
 zero:n=>new Uint8Array(n),
 cat(parts){let n=0;for(const p of parts)n+=p.length;const o=new Uint8Array(n);let i=0;for(const p of parts){o.set(p,i);i+=p.length}return o},
 box(type,...parts){const body=MX.cat(parts);return MX.cat([MX.u32(body.length+8),MX.str(type),body])},
 full(type,v,f,...parts){return MX.box(type,MX.u8(v,f>>16&255,f>>8&255,f&255),...parts)}};
const MATRIX=()=>MX.cat([0x10000,0,0,0,0x10000,0,0,0,0x40000000].map(MX.u32));
function mp4Mux(V,A){const {u8,u16,u32,str,zero,cat,box,full}=MX;
 const vts=60000,ats=A?A.rate:48000;
 const vdur=V.samples.reduce((s,x)=>s+x.dur,0),adur=A?A.samples.reduce((s,x)=>s+x.dur,0):0,movDur=Math.max(vdur/vts,A?adur/ats:0)*1000;
 const stts=s=>{const runs=[];for(const x of s){const l=runs[runs.length-1];if(l&&l[1]==x.dur)l[0]++;else runs.push([1,x.dur])}return full('stts',0,0,u32(runs.length),...runs.map(([c,d])=>cat([u32(c),u32(d)])))};
 const trak=(id,kind,samples,ts,entry,offsets,extra)=>{const dur=samples.reduce((s,x)=>s+x.dur,0),vid=kind=='vide';
  const parts=[full('stsd',0,0,u32(1),entry),stts(samples)];
  if(vid){const keys=[];samples.forEach((x,i)=>x.key&&keys.push(i+1));parts.push(full('stss',0,0,u32(keys.length),...keys.map(u32)));
   if(samples.some(x=>x.cto)){const runs=[];for(const x of samples){const l=runs[runs.length-1];if(l&&l[1]==x.cto)l[0]++;else runs.push([1,x.cto])}parts.push(full('ctts',1,0,u32(runs.length),...runs.map(([c,o])=>cat([u32(c),u32(o>>>0)]))))}}
  parts.push(full('stsc',0,0,u32(1),u32(1),u32(1),u32(1)),full('stsz',0,0,u32(0),u32(samples.length),...samples.map(x=>u32(x.data.length))),full('stco',0,0,u32(offsets.length),...offsets.map(u32)));
  return box('trak',full('tkhd',0,3,u32(0),u32(0),u32(id),u32(0),u32(dur/ts*1000),zero(8),u16(0),u16(0),u16(vid?0:0x100),u16(0),MATRIX(),u32(vid?V.width*65536:0),u32(vid?V.height*65536:0)),
   ...(extra||[]),
   box('mdia',full('mdhd',0,0,u32(0),u32(0),u32(ts),u32(dur),u16(0x55c4),u16(0)),full('hdlr',0,0,u32(0),str(kind),zero(12),str(vid?'VideoHandler\0':'SoundHandler\0')),
    box('minf',vid?full('vmhd',0,1,zero(8)):full('smhd',0,0,zero(4)),box('dinf',full('dref',0,0,u32(1),full('url ',0,1))),box('stbl',...parts))))};
 const ventry=box('avc1',zero(6),u16(1),zero(16),u16(V.width),u16(V.height),u32(0x480000),u32(0x480000),u32(0),u16(1),zero(32),u16(0x18),u16(0xffff),box('avcC',V.desc));
 let aentry=null,aextra=null;
 if(A){const head=zero(6),common=[head,u16(1),zero(8),u16(A.channels),u16(16),u16(0),u16(0),u32(ats*65536)];
  if(A.codec=='opus'){aentry=box('Opus',...common,box('dOps',u8(0,A.channels),u16(A.preskip),u32(ats),u16(0),u8(0)));
   aextra=[box('edts',full('elst',0,0,u32(1),u32(adur/ats*1000),u32(A.preskip),u16(1),u16(0)))]}
  else{const d=(tag,b)=>cat([u8(tag,0x80,0x80,0x80,b.length),b]);
   aentry=box('mp4a',...common,full('esds',0,0,d(3,cat([u16(2),u8(0),d(4,cat([u8(0x40,0x15,0,0,0),u32(0),u32(0),d(5,A.desc)])),d(6,u8(2))]))))}}
 // xếp mẫu xen kẽ theo thời gian
 const items=[];let t=0;V.samples.forEach((x,i)=>{items.push({tr:0,i,t:t/vts,x});t+=x.dur});
 if(A){t=0;A.samples.forEach((x,i)=>{items.push({tr:1,i,t:t/ats,x});t+=x.dur})}
 items.sort((a,b)=>a.t-b.t||a.tr-b.tr);
 const build=(vo,ao)=>box('moov',full('mvhd',0,0,u32(0),u32(0),u32(1000),u32(movDur),u32(0x10000),u16(0x100),zero(10),MATRIX(),zero(24),u32(A?3:2)),
  trak(1,'vide',V.samples,vts,ventry,vo),...(A?[trak(2,'soun',A.samples,ats,aentry,ao,aextra)]:[]));
 const ftyp=box('ftyp',str('isom'),u32(0x200),str('isom'),str('iso2'),str('avc1'),str('mp41'));
 const z=()=>new Array(0);let vo=V.samples.map(()=>0),ao=A?A.samples.map(()=>0):[];
 const moovSize=build(vo,ao).length;let pos=ftyp.length+moovSize+8;let total=0;
 for(const it of items){(it.tr?ao:vo)[it.i]=pos;pos+=it.x.data.length;total+=it.x.data.length}
 const moov=build(vo,ao);
 const parts=[ftyp,moov,u32(total+8),str('mdat')];for(const it of items)parts.push(it.x.data);
 return new Blob(parts,{type:'video/mp4'})}
const toU8=x=>x instanceof ArrayBuffer?new Uint8Array(x.slice(0)):new Uint8Array(x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength));
// điểm kết thúc tự động: xe chính chạy xong, hết hiệu ứng, popup đã hiện đủ
function sceneQuiet(){if(popEnd==null&&mainSim())return false;if(!mainSim()&&sim.some(o=>o.visible&&!o.done))return false;if(activeFx().length)return false;return popActive().every(a=>+a.p.dur==0&&a.age>4)}
function exportBusy(){if(exporting){exporting.cancel=true;say('Đang hủy…')}return!!exporting}
// nút Export trên thanh công cụ và nút trong tab Tệp: xuất, hoặc hủy khi đang xuất. expCho: đã bấm, đang chuẩn bị (chặn bấm đúp chạy hai lượt)
let expCho=false;
// Xuất khi rời màn hình (21/12/2026): tab bị ẩn thì Chrome hãm setTimeout (1 lần/giây, lâu hơn thì 1 lần/phút) làm xuất gần như đứng.
// Khi ẩn, nhường máy bằng MessageChannel (không bị hãm); giữ Web Lock suốt lúc xuất để Chrome không đóng băng tab; tên tab hiện tiến độ.
const expNhuong=()=>new Promise(r=>{if(!document.hidden)return setTimeout(r,0);const c=new MessageChannel();c.port1.onmessage=()=>{c.port1.close();r()};c.port2.postMessage(0)});
async function expKhoa(fn){if(navigator.locks&&navigator.locks.request)return navigator.locks.request('sa-ban-xuat-video',fn);return fn()}
async function exportNut(){if(exportBusy()||expCho)return;if(recording){say('Đang quay video, dừng quay rồi hãy xuất');return}expCho=true;const td=document.title;try{const noi=await tmLuu(expTen());if(noi===false){say('Đã hủy xuất video');return}await expKhoa(()=>exportVideo(noi))}finally{expCho=false;document.title=td}}
// Chờ bộ mã hóa (22/12/2026): dậy ngay khi nó xong một khung (sự kiện dequeue) thay vì ngủ setTimeout, mỗi lần mất thêm vài ms. Hẹn giờ 250 ms chỉ để phòng hờ.
let expNhac=null;const expCho1=()=>new Promise(r=>{const h=setTimeout(r,250);expNhac=()=>{clearTimeout(h);r()}});
const expTen=()=>{const F_=frameDim();return`video-giao-thong${kenhDuoi()}-${F_.w>F_.h?'ngang':'doc'}-${+recCfg().fps==30?30:60}fps.mp4`};
// noi: file đã chọn ở hộp thoại lưu (thumuc.js); không có thì tải về như trước
async function exportVideo(noi){const xong=await expLam(noi);if(!xong&&noi)await tmDon(noi)}
async function expLam(noi){if(exportBusy())return;
 if(!window.VideoEncoder||!window.VideoFrame){say('Trình duyệt này chưa hỗ trợ xuất từng khung. Hãy dùng Chrome hoặc Edge mới.');return}
 const R=recCfg(),fps=+R.fps==30?30:60,per=60/fps,F_=frameDim(),W_=F_.w,H_=F_.h;
 let vcfg=null;for(const codec of ['avc1.64002A','avc1.640028','avc1.4D402A','avc1.42E02A']){const c={codec,width:W_,height:H_,bitrate:(+R.rate||20)*1e6,framerate:fps,avc:{format:'avc'}};try{if((await VideoEncoder.isConfigSupported(c)).supported){vcfg=c;break}}catch(e){}}
 if(!vcfg){say('Máy này không mã hóa được H.264. Hãy dùng nút Quay video.');return}
 const ten=expTen();let luu=false;audioInit();try{await AC.resume()}catch(e){}loadAudio();for(let i=0;i<50&&Object.keys(S.audio||{}).some(k=>!buffers[k]||!buffers[k].buf);i++)await new Promise(r=>setTimeout(r,100));
 for(const k in S.signImg||{})try{userImg(k);await imgCache[k].decode()}catch(e){} // ảnh biển nạp xong mới xuất, không để biển trống ở mấy khung đầu
 const job=exporting={cancel:false};stop();playing=false;frameLock=F_;ui();
 const startT=R.restart?Math.max(0,+R.from):T;reset();if(startT>0)seek(startT);
 const endT=+R.to>startT?+R.to:null,maxT=startT+(endT?1e9:150);
 const vs=[];let vdesc=null,err=null;
 const enc=new VideoEncoder({output:(ch,meta)=>{const d=new Uint8Array(ch.byteLength);ch.copyTo(d);vs.push({data:d,ts:ch.timestamp,key:ch.type=='key'});if(meta&&meta.decoderConfig&&meta.decoderConfig.description)vdesc=toU8(meta.decoderConfig.description)},error:e=>{err=e;if(expNhac)expNhac()}});
 enc.ondequeue=()=>{if(expNhac)expNhac()};enc.configure(vcfg);
 capture=[];capFrom=startT;seeking=false;stopAudio();startAudio();resumeLoops();audioOn=false;
 let n=0,quiet=null,tBao=-1e9;const t0=performance.now();
 try{
  while(true){renderVideo(false);const fr=new VideoFrame(out,{timestamp:Math.round(n*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(fr,{keyFrame:n%(fps*2)==0});fr.close();n++;
   if(err)throw err;
   while(enc.encodeQueueSize>6&&!err)await expCho1();
   if(performance.now()-tBao>150){tBao=performance.now();const el=T-startT;say(`Đang xuất ${el.toFixed(1)}s${endT?' / '+(endT-startT).toFixed(1)+'s':''} · bấm "Hủy xuất" để dừng`);ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,cv.width,cv.height);const s=Math.min(cv.width/W_,cv.height/H_);ctx.drawImage(out,(cv.width-W_*s)/2,(cv.height-H_*s)/2,W_*s,H_*s);$('#clock').textContent=T.toFixed(1)+' giây';document.title=(endT?Math.min(99,Math.floor(el/(endT-startT)*100))+'% ':el.toFixed(0)+'s ')+'· Đang xuất video';await expNhuong()}
   if(job.cancel)throw'cancel';
   for(let s=0;s<per;s++)step();
   if(endT!=null){if(T>=endT-1e-6)break}else{if(sceneQuiet()){if(quiet==null)quiet=T;if(T-quiet>=1.2)break}else quiet=null;if(T>=maxT){say('Cảnh chưa tự kết thúc, đã dừng ở 150 giây. Có thể đặt giây kết thúc.');break}}}
  await enc.flush();enc.close();
  const dur=n/fps;say('Đang tạo âm thanh…');document.title='Đang tạo âm thanh…';await expNhuong();
  const A=await renderAudio(capture,dur);
  say('Đang ghép tệp MP4…');await expNhuong();
  const vdur=60000/fps;
  const V={width:W_,height:H_,desc:vdesc,samples:vs.map((x,i)=>({data:x.data,dur:vdur,key:x.key,cto:Math.round(x.ts*60000/1e6)-i*vdur}))};
  const blob=mp4Mux(V,A);let vao='';
  if(noi)try{say('Đang ghi tệp…');await tmGhi(noi,blob);vao=` vào ${noi.name}`}catch(e){console.warn(e);vao=', không ghi được vào chỗ đã chọn nên đã tải về thư mục Tải xuống'}
  if(!vao||vao[0]==',')download(blob,ten);luu=true;
  say(`Đã xuất${vao&&vao[0]!=','?vao+':':''} ${dur.toFixed(1)} giây, ${fps} hình/giây (${(blob.size/1048576).toFixed(1)} MB) trong ${((performance.now()-t0)/1000).toFixed(0)} giây${vao[0]==','?vao:''}`)}
 catch(e){if(e!='cancel'){console.error(e);say('Xuất video lỗi: '+(e&&e.message||e))}else say('Đã hủy xuất video');try{enc.close()}catch(_){}}
 finally{capture=null;exporting=null;frameLock=null;seeking=false;reset();if(startT>0)seek(startT);ui()}
 return luu}
// dựng lại toàn bộ âm thanh theo thời gian rồi mã hóa
async function renderAudio(events,dur){const sr=48000,len=Math.max(1,Math.ceil(dur*sr)),oac=new OfflineAudioContext(2,len,sr);
 for(const e of events){if(e.at>=dur)continue;const s=oac.createBufferSource(),gn=oac.createGain();s.buffer=e.buf;s.loop=!!e.loop;gn.gain.value=e.vol??1;s.connect(gn);gn.connect(oac.destination);
  if(e.auto){let d=0;for(const [t,r,v] of e.auto){const k=Math.max(0,t);if(!d){if(r)s.playbackRate.setValueAtTime(r,k);gn.gain.setValueAtTime(v,k);d=1}else{if(r)s.playbackRate.linearRampToValueAtTime(r,k);gn.gain.linearRampToValueAtTime(v,k)}}} // tiếng máy: tua và độ to đổi theo thời gian
  const at=Math.max(0,e.at),off=e.loop?(e.offset||0)%e.buf.duration:(e.offset||0);if(!e.loop&&off>=e.buf.duration)continue;s.start(at,off);if(e.dur!=null)s.stop(at+Math.max(.01,e.dur))}
 const buf=await oac.startRendering();
 let codec=null;for(const c of ['mp4a.40.2','opus'])try{if((await AudioEncoder.isConfigSupported({codec:c,sampleRate:sr,numberOfChannels:2,bitrate:160000})).supported){codec=c;break}}catch(e){}
 if(!codec||!window.AudioEncoder)return null;
 const ch=[],res={codec:codec=='opus'?'opus':'aac',rate:sr,channels:2,samples:[],desc:null,preskip:312};let err=null;
 const enc=new AudioEncoder({output:(c,meta)=>{const d=new Uint8Array(c.byteLength);c.copyTo(d);ch.push({data:d,dur:Math.round((c.duration||20000)*sr/1e6)});if(meta&&meta.decoderConfig&&meta.decoderConfig.description)res.desc=toU8(meta.decoderConfig.description)},error:e=>err=e});
 enc.configure({codec,sampleRate:sr,numberOfChannels:2,bitrate:160000});
 const L=buf.getChannelData(0),Rr=buf.getChannelData(1),N=4800;
 for(let i=0;i<len;i+=N){const n=Math.min(N,len-i),data=new Float32Array(n*2);data.set(L.subarray(i,i+n),0);data.set(Rr.subarray(i,i+n),n);
  const ad=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i*1e6/sr),data});enc.encode(ad);ad.close();if(enc.encodeQueueSize>20)await expNhuong()}
 await enc.flush();enc.close();if(err)throw err;
 if(res.codec=='opus'&&res.desc&&res.desc.length>=12&&String.fromCharCode(...res.desc.slice(0,8))=='OpusHead')res.preskip=res.desc[10]|res.desc[11]<<8;
 if(res.codec=='aac'&&!res.desc)res.desc=new Uint8Array([0x11,0x90]);
 res.samples=ch;return res}
