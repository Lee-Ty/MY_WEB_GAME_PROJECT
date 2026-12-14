// trộn thử ra mảng mẫu, giống WebAudio (nội suy tuyến tính), để đo
const {MAY,mayBo,mayCong}=require('./tieng_may.js'),fs=require('fs');const SR=48000,H=JSON.parse(fs.readFileSync('hoso.json'));
function wav(o){const b=Buffer.alloc(44+o.length*2);b.write('RIFF',0);b.writeUInt32LE(36+o.length*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(1,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*2,28);b.writeUInt16LE(2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(o.length*2,40);for(let i=0;i<o.length;i++)b.writeInt16LE(Math.round(Math.max(-1,Math.min(1,o[i]))*32767),44+i*2);return b}
for(const P of MAY){const t0=Date.now(),B=mayBo(P,SR),t1=Date.now()-t0,C=mayCong(P,H),n=Math.round(80*SR),o=new Float32Array(n),ph=new Float64Array(9);
 for(let i=0;i<n;i++){const u=i/SR/.05,a=Math.min(C.length-2,Math.floor(u)),f=u-a,p=C[a],q=C[a+1],r=p.tua+(q.tua-p.tua)*f;let s=0;
  for(let j=0;j<9;j++){const b=B[j],g=p.g[j]+(q.g[j]-p.g[j])*f;if(g>1e-5){const k=Math.floor(ph[j]),w=ph[j]-k;s+=g*(b[k]+(b[(k+1)%b.length]-b[k])*w)}ph[j]=(ph[j]+(j==8?1:r/P.moc[j%4]))%b.length}o[i]=s}
 fs.writeFileSync(`may_${P.id}.wav`,wav(o));
 console.log(`== ${P.id} ${P.ten}  tạo vòng ${t1} ms`);
 console.log([2,17.5,18.4,33.5,35,36,38.5,60,62,63,64,65,66,67,68,69,70,71,72,75].map(t=>{const c=C[Math.round(t/.05)];return`${t}s ${Math.round(c.v*3.6)}km/h s${c.so} ${Math.round(c.tua)}v ga${c.ga.toFixed(2)}`}).join(' | '))}
for(const P of MAY){const C=mayCong(P,H);let l=[];C.forEach((c,i)=>{if(i&&c.so!=C[i-1].so&&c.tua&&C[i-1].tua)l.push((i*.05).toFixed(1)+':'+C[i-1].so+'>'+c.so+'('+Math.round(C[i-1].tua)+')')});console.log(P.id,l.join(' '))}
