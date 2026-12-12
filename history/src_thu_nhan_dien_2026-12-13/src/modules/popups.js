/* ---------- popup mẹo / nội dung luật ---------- */
const PTHEME={tip:{n:'Mẹo (xanh lá)',c:'#617b68',d:'#3f5b49',soft:'#edf1e9',icon:'💡',label:'MẸO GHI NHỚ'},law:{n:'Luật (xanh dương)',c:'#586d78',d:'#3d515c',soft:'#edf0ef',icon:'§',label:'GIẢI THÍCH'},warn:{n:'Cảnh báo (đỏ)',c:'#a45f52',d:'#79453d',soft:'#f5ece7',icon:'!',label:'LƯU Ý'},
 dark:{n:'Kênh (nền tối, viền vàng)',c:'#f5c518',d:'#c99a00',soft:'#2a2d35',icon:'',label:''},
 chSai:{n:'Kênh: Sai ở đâu (nền tối, viền đỏ)',c:'#ff4d4f',d:'#c62828',soft:'#2a2d35',icon:'',label:''},
 chDung:{n:'Kênh: Làm đúng (nền tối, viền xanh lá)',c:'#2fd17a',d:'#16a34a',soft:'#2a2d35',icon:'',label:''},
 chHoi:{n:'Kênh: Câu hỏi (nền xanh đêm, viền xanh)',c:'#4da3ff',d:'#1d6fd1',soft:'#16294a',icon:'',label:''},
 chSang:{n:'Kênh: Nền sáng (nền trắng, viền vàng)',c:'#f5b800',d:'#c99a00',soft:'#fff8dc',icon:'',label:''}};
/* Bảng màu các kiểu thẻ Kênh: nền, viền, nền nhãn, chữ nhãn, tiêu đề, nội dung, dòng luật, vạch nhấn, dòng chân, đường kẻ, gợi ý nhãn */
const CHPAL={dark:{bg:'#0e1015eb',bd:'#f5c518',kb:'#f5c518',kt:'#111111',ti:'#ffffff',bo:'#eef1f6',rf:'#c3c8d2',ac:'#f5c518',ft:'#3ddc84',dv:'#ffffff26',bar:'#ffffff26',hint:'LUẬT NÓI GÌ?'},
 chSai:{bg:'#120c0e',bd:'#ff4d4f',kb:'#ff4d4f',kt:'#ffffff',ti:'#ffffff',bo:'#f3eeee',rf:'#cdbfc1',ac:'#ff4d4f',ft:'#ffd166',dv:'#ffffff26',bar:'#ffffff26',hint:'✗ SAI Ở ĐÂU?'},
 chDung:{bg:'#0b1410',bd:'#2fd17a',kb:'#2fd17a',kt:'#06210f',ti:'#ffffff',bo:'#eaf6ef',rf:'#b9cdc1',ac:'#2fd17a',ft:'#ffd166',dv:'#ffffff26',bar:'#ffffff26',hint:'✓ LÀM ĐÚNG'},
 chHoi:{bg:'#0b1a33',bd:'#4da3ff',kb:'#4da3ff',kt:'#061a33',ti:'#ffffff',bo:'#e8f0fb',rf:'#b5c4da',ac:'#ffd166',ft:'#3ddc84',dv:'#ffffff2e',bar:'#ffffff2e',hint:'BẠN NGHĨ SAO?'},
 chSang:{bg:'#ffffff',bd:'#f5b800',kb:'#f5b800',kt:'#111111',ti:'#111418',bo:'#2b3038',rf:'#5b6270',ac:'#f5b800',ft:'#15803d',dv:'#0000001f',bar:'#e6ebf2',hint:'GHI NHỚ NHANH'}};
const chPal=p=>CHPAL[p&&p.theme]||null;
const newPopup=(o={})=>Object.assign({id:uid(),on:true,t:0,dur:6,atEnd:false,pos:'bottom',theme:'tip',title:'MẸO LÁI XE',signs:[],law:'',autoLaw:true,body:'',size:1,bar:true,kicker:'',footer:''},o);
let popClosed=new Set(),popEnd=null,popRects=[];
const popStart=p=>p.atEnd?popEnd:+p.t;
function popTrackEnd(){if(popEnd!=null)return;const m=mainSim();if(!m)return;const v=m.v;if(m.done||(v.rec&&v.rec.length&&T>=+v.start+v.rec.length/(v.recHz||20)))popEnd=T}
function popActive(){if(S.popupsOn===false)return[];const out=[];for(const p of S.popups||[]){if(!p.on||popClosed.has(p.id))continue;const s=popStart(p);if(s==null)continue;const age=T-s,d=+p.dur;if(age<0||(d>0&&age>d))continue;out.push({p,age,left:d>0?d-age:99})}return out}
const popSigns=p=>(p.signs||[]).map(s=>({s,d:signDef(s)})).filter(q=>q.d);
function popLawText(p){if(String(p.law||'').trim())return p.law;if(!p.autoLaw)return'';const list=popSigns(p);return list.map(({s,d})=>(list.length>1?signCode(d,s.variant)+': ':'')+lawEntry(d,s.variant).text).filter(Boolean).join('\n')}
function wrapLines(g,text,maxW){const out=[];for(const para of String(text).split('\n')){let l='';for(const w of para.split(/\s+/).filter(Boolean)){const t=l?l+' '+w:w;if(g.measureText(t).width>maxW&&l){out.push(l);l=w}else l=t}out.push(l)}return out}
const F=(g,px,b='')=>g.font=`${b} ${px}px system-ui,Arial,sans-serif`.trim();
// bố cục trên khung rộng 1000 đơn vị; trả về chiều cao, chỉ vẽ khi draw = true
function popLayout(g,p,s,draw){if(chPal(p))return popLayoutDark(g,p,s,draw);const th=PTHEME[p.theme]||PTHEME.tip,PAD=44,W=1000;let y=0;
 const text=(t,x,yy,color)=>{if(draw){g.fillStyle=color;g.fillText(t,x,yy)}};
 g.textAlign='left';g.textBaseline='middle';
 const TX=PAD+104,top=26*s,kick=24*s,LH=58*s;
 F(g,46*s,'bold');const tl=wrapLines(g,p.title||'',W-TX-120),hh=Math.max(136*s,top+kick+12*s+tl.length*LH+28*s);
 if(draw){g.save();g.beginPath();g.moveTo(0,34);g.arcTo(0,0,34,0,34);g.arcTo(W,0,W,34,34);g.lineTo(W,hh);g.lineTo(0,hh);g.closePath();
  const gr=g.createLinearGradient(0,0,W*.6,hh*1.6);gr.addColorStop(0,th.c);gr.addColorStop(1,th.d);g.fillStyle=gr;g.fill();
  // cắt theo đầu thẻ để vòng trang trí không tràn ra ngoài thẻ (lỗi bóng chói)
  g.clip();
  // nét đường cong đứt đoạn làm hoạ tiết nhận diện giao thông
  g.lineCap='round';g.lineJoin='round';g.strokeStyle='#ffffff14';g.lineWidth=36*s;g.beginPath();g.moveTo(W-92,-20);g.bezierCurveTo(W-180,52,W-8,96,W-96,hh+12*s);g.stroke();
  g.strokeStyle='#ffffff55';g.lineWidth=2*s;g.setLineDash([12*s,14*s]);g.beginPath();g.moveTo(W-92,-20);g.bezierCurveTo(W-180,52,W-8,96,W-96,hh+12*s);g.stroke();g.setLineDash([]);g.restore();
  // huy hiệu biểu tượng
  g.fillStyle='#ffffff';g.beginPath();g.arc(PAD+36,hh/2,38*s,0,7);g.fill();g.fillStyle='#ffffff40';g.beginPath();g.arc(PAD+36,hh/2,46*s,0,7);g.fill();g.fillStyle='#ffffff';g.beginPath();g.arc(PAD+36,hh/2,38*s,0,7);g.fill();
  g.textAlign='center';F(g,40*s,'bold');g.fillStyle=th.c;g.fillText(th.icon,PAD+36,hh/2+2*s);g.textAlign='left'}
 // dòng nhỏ phía trên tiêu đề và tiêu đề
 F(g,kick,'bold');text(th.label,TX,top+kick/2,'#ffffffb8');
 F(g,46*s,'bold');tl.forEach((t,i)=>text(t,TX,top+kick+12*s+LH/2+i*LH,'#ffffff'));y=hh;
 const label=t=>{y+=30*s;if(draw){g.fillStyle=th.c;rr(g,PAD,y,6*s,30*s,3*s)}F(g,26*s,'bold');text(t,PAD+20*s,y+15*s,th.c);y+=46*s};
 let first=true;const sep=()=>{if(!first){y+=20*s;if(draw)line(g,PAD,y,W-PAD,y,2,'#e3e9f1')}first=false};
 const signs=popSigns(p);
 if(signs.length){sep();label(signs.length>1?'BIỂN BÁO LIÊN QUAN':'BIỂN BÁO');
  const img=(q,cx,cy,sz)=>{if(!draw)return;g.save();g.translate(cx,cy);g.scale(sz/100,sz/100);paintSign(g,q.d,q.s.variant,q.s.value||'');g.restore();g.textAlign='left';g.textBaseline='middle'};
  if(signs.length==1){const q=signs[0],sz=180*s;img(q,PAD+sz/2+6,y+sz/2,sz);F(g,38*s,'bold');const code=signCode(q.d,q.s.variant);F(g,34*s);const nm=wrapLines(g,vname(q.d,q.s.variant),W-2*PAD-sz-50),cy=y+sz/2-(nm.length*42*s+48*s)/2;F(g,38*s,'bold');text(code,PAD+sz+36,cy+22*s,'#10151f');F(g,34*s);nm.forEach((t,i)=>text(t,PAD+sz+36,cy+74*s+i*42*s,'#333c4d'));y+=sz+8*s}
  else{const per=Math.min(4,signs.length),cw=(W-2*PAD)/per,sz=Math.min(150*s,cw-30);for(let i=0;i<signs.length&&i<8;i++){const cx=PAD+cw*(i%per)+cw/2,cy=y+Math.floor(i/per)*(sz+58*s);img(signs[i],cx,cy+sz/2,sz);if(draw){g.textAlign='center';F(g,28*s,'bold');g.fillStyle='#10151f';g.fillText(signCode(signs[i].d,signs[i].s.variant),cx,cy+sz+24*s,cw-10);g.textAlign='left'}}y+=Math.ceil(Math.min(8,signs.length)/per)*(sz+58*s)}}
 const law=popLawText(p);
 if(law){sep();label(signs.length||p.theme=='law'?'NỘI DUNG LUẬT':'QUY ĐỊNH');F(g,34*s);const ls=wrapLines(g,law,W-2*PAD-56),h=ls.length*46*s+36*s;
  if(draw){g.fillStyle=th.soft;rr(g,PAD,y,W-2*PAD,h,18);g.fillStyle=th.c;rr(g,PAD,y+14*s,6*s,h-28*s,3*s)}
  F(g,34*s);ls.forEach((t,i)=>text(t,PAD+30,y+18*s+23*s+i*46*s,'#1c2433'));y+=h+4*s}
 if(String(p.body||'').trim()){const hasLabel=signs.length||law;if(hasLabel){sep();label(th.label)}else{y+=34*s;first=false}F(g,36*s,'500');const ls=wrapLines(g,p.body,W-2*PAD);ls.forEach((t,i)=>text(t,PAD,y+24*s+i*50*s,'#1f2633'));y+=ls.length*50*s+4*s}
 return y+44*s}
// kiểu "Kênh": nền tối, viền vàng; nhãn nhỏ nền vàng (kicker), tiêu đề trắng, nội dung, dòng tham chiếu luật nhỏ (ô Nội dung luật), dòng chân xanh lá (footer)
function popLayoutDark(g,p,s,draw){const PAD=50,W=1000,C=chPal(p)||CHPAL.dark,YL=C.ac;let y=42*s;
 const text=(t,x,yy,color)=>{if(draw){g.fillStyle=color;g.fillText(t,x,yy)}};g.textAlign='left';g.textBaseline='middle';
 const kick=String(p.kicker||'').trim();
 if(kick){F(g,30*s,'800');const kw=Math.min(W-2*PAD,g.measureText(kick).width+40*s),kh=52*s;if(draw){g.fillStyle=C.kb;rr(g,PAD,y,kw,kh,10*s)}if(draw){g.fillStyle=C.kt;g.fillText(kick,PAD+20*s,y+kh/2+1*s,kw-40*s)}y+=kh+24*s}
 F(g,54*s,'800');const tl=wrapLines(g,p.title||'',W-2*PAD),LH=66*s;tl.forEach((t,i)=>text(t,PAD,y+LH/2+i*LH,C.ti));y+=tl.length*LH;
 const signs=popSigns(p);
 if(signs.length){y+=24*s;const per=Math.min(4,signs.length),cw=(W-2*PAD)/per,sz=Math.min(150*s,cw-40);
  for(let i=0;i<signs.length&&i<8;i++){const cx=PAD+cw*(i%per)+cw/2,cy=y+Math.floor(i/per)*(sz+70*s),q=signs[i];
   if(draw){g.fillStyle='#ffffff';rr(g,cx-sz/2-10*s,cy-10*s,sz+20*s,sz+20*s,16*s);g.save();g.translate(cx,cy+sz/2);g.scale(sz/100,sz/100);paintSign(g,q.d,q.s.variant,q.s.value||'');g.restore();
    g.textAlign='center';g.textBaseline='middle';F(g,28*s,'bold');g.fillStyle=C.rf;g.fillText(signCode(q.d,q.s.variant),cx,cy+sz+36*s,cw-10);g.textAlign='left'}}
  y+=Math.ceil(Math.min(8,signs.length)/per)*(sz+70*s)-14*s}
 if(String(p.body||'').trim()){y+=24*s;F(g,38*s,'500');const ls=wrapLines(g,p.body,W-2*PAD);ls.forEach((t,i)=>text(t,PAD,y+27*s+i*54*s,C.bo));y+=ls.length*54*s}
 const law=popLawText(p);
 if(law){y+=20*s;F(g,27*s,'italic 500');const ls=wrapLines(g,law,W-2*PAD-26*s);if(draw){g.fillStyle=YL;rr(g,PAD,y+6*s,5*s,ls.length*38*s-6*s,2*s)}ls.forEach((t,i)=>text(t,PAD+22*s,y+19*s+i*38*s,C.rf));y+=ls.length*38*s}
 const foot=String(p.footer||'').trim();
 if(foot){y+=26*s;if(draw)line(g,PAD,y,W-PAD,y,2,C.dv);y+=12*s;F(g,31*s,'700');const ls=wrapLines(g,foot,W-2*PAD);ls.forEach((t,i)=>text(t,PAD,y+24*s+i*42*s,C.ft));y+=ls.length*42*s}
 return y+(p.bar&&+p.dur>0?58:44)*s}
function popCard(g,p,W,H,k,age,left,preview){const PAD0=44;k*=clamp((+p.wpct||100)/100,.5,1.2);const s=clamp(+p.size||1,.7,1.4);let fit=s,h=popLayout(g,p,fit,false);const maxH=H/k*.66;for(let i=0;i<8&&h>maxH&&fit>.55;i++){fit*=.92;h=popLayout(g,p,fit,false)}
 let pos=p.pos;if(pos=='auto'){pos='bottom';const m=mainSim();if(m&&popView&&popView.W==W){const sy=H/2+(m.y-popView.c.y)*popView.c.z;pos=sy>H*.52?'top':'bottom'}}
 const w=1000*k;let x=(W-w)/2+(+p.dx||0)*W/100;let y=pos=='top'?(W==FRAMES.ngang.w&&H==FRAMES.ngang.h?H*.235:Math.min(H*.14,280*W/1080)):pos=='middle'?(H-h*k)/2:H-h*k-Math.min(90*W/1080,H*.05);y+=(+p.dy||0)*H/100;y=clamp(y,6,Math.max(6,H-h*k-6));x=clamp(x,-w*.4,W-w*.6);popRects.push({id:p.id,box:[x,y,w,h*k],fw:W,fh:H});
 const e=u=>{u=clamp(u,0,1);return 1-Math.pow(1-u,3)},inn=e(age/.35),outk=e(left/.25),al=Math.min(inn,outk);
 g.save();g.globalAlpha=al;g.translate(x,y+(1-al)*90*k);g.scale(k,k);const dk=chPal(p),accent=dk?dk.ac:(PTHEME[p.theme]||PTHEME.tip).c;g.shadowColor='#00000038';g.shadowBlur=34*k;g.shadowOffsetY=12*k;g.fillStyle=dk?dk.bg:'#ffffff';rr(g,0,0,1000,h,28);g.shadowColor='transparent';g.beginPath();rrPath(g,0,0,1000,h,28);g.lineWidth=dk?6:2;g.strokeStyle=dk?dk.bd:'#d5dde8';g.stroke();g.fillStyle=accent;rr(g,0,20,12,h-40,6);
 popLayout(g,p,fit,true);
 if(p.bar&&+p.dur>0&&left<90){const q=clamp(left/ +p.dur,0,1);g.fillStyle=dk?dk.bar:'#e6ebf2';rr(g,PAD0,h-26,1000-2*PAD0,8,4);g.fillStyle=(PTHEME[p.theme]||PTHEME.tip).c;rr(g,PAD0,h-26,Math.max(8,(1000-2*PAD0)*q),8,4)}
 if(preview){g.fillStyle='#00000055';g.beginPath();g.arc(955,50,30,0,7);g.fill();line(g,943,38,967,62,6,'#fff');line(g,967,38,943,62,6,'#fff');popRects.push({id:p.id,x:x+955*k,y:y+50*k,r:Math.max(18,36*k)})}
 g.restore()}
function drawPopups(g,W,H,k,preview){for(const {p,age,left} of popActive())popCard(g,p,W,H,k,age,left,preview)}
