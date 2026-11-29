/* ---------- popup mẹo / nội dung luật ---------- */
const PTHEME={tip:{n:'Mẹo (xanh lá)',c:'#168a52',icon:'💡',label:'MẸO GHI NHỚ'},law:{n:'Luật (xanh dương)',c:'#1659b5',icon:'§',label:'GIẢI THÍCH'},warn:{n:'Cảnh báo (đỏ)',c:'#c1303a',icon:'!',label:'LƯU Ý'}};
const newPopup=(o={})=>Object.assign({id:uid(),on:true,t:0,dur:6,atEnd:false,pos:'bottom',theme:'tip',title:'MẸO LÁI XE',signs:[],law:'',autoLaw:true,body:'',size:1,bar:true},o);
let popClosed=new Set(),popEnd=null,popRects=[];
const popStart=p=>p.atEnd?popEnd:+p.t;
function popTrackEnd(){if(popEnd!=null)return;const m=mainSim();if(!m)return;const v=m.v;if(m.done||(v.rec&&v.rec.length&&T>=+v.start+v.rec.length/(v.recHz||20)))popEnd=T}
function popActive(){if(S.popupsOn===false)return[];const out=[];for(const p of S.popups||[]){if(!p.on||popClosed.has(p.id))continue;const s=popStart(p);if(s==null)continue;const age=T-s,d=+p.dur;if(age<0||(d>0&&age>d))continue;out.push({p,age,left:d>0?d-age:99})}return out}
const popSigns=p=>(p.signs||[]).map(s=>({s,d:signDef(s)})).filter(q=>q.d);
function popLawText(p){if(String(p.law||'').trim())return p.law;if(!p.autoLaw)return'';const list=popSigns(p);return list.map(({s,d})=>(list.length>1?signCode(d,s.variant)+': ':'')+lawEntry(d,s.variant).text).filter(Boolean).join('\n')}
function wrapLines(g,text,maxW){const out=[];for(const para of String(text).split('\n')){let l='';for(const w of para.split(/\s+/).filter(Boolean)){const t=l?l+' '+w:w;if(g.measureText(t).width>maxW&&l){out.push(l);l=w}else l=t}out.push(l)}return out}
const F=(g,px,b='')=>g.font=`${b} ${px}px system-ui,Arial,sans-serif`.trim();
// bố cục trên khung rộng 1000 đơn vị; trả về chiều cao, chỉ vẽ khi draw = true
function popLayout(g,p,s,draw){const th=PTHEME[p.theme]||PTHEME.tip,PAD=40,W=1000;let y=0;
 const text=(t,x,yy,color)=>{if(draw){g.fillStyle=color;g.fillText(t,x,yy)}};
 g.textAlign='left';g.textBaseline='middle';
 F(g,46*s,'bold');const tl=wrapLines(g,p.title||'',W-210),hh=Math.max(104*s,tl.length*56*s+44*s);
 if(draw){g.fillStyle=th.c;g.beginPath();g.moveTo(0,34);g.arcTo(0,0,34,0,34);g.arcTo(W,0,W,34,34);g.lineTo(W,hh);g.lineTo(0,hh);g.closePath();g.fill();
  g.fillStyle='#fff';g.beginPath();g.arc(PAD+32,hh/2,33,0,7);g.fill();g.textAlign='center';F(g,40,'bold');g.fillStyle=th.c;g.fillText(th.icon,PAD+32,hh/2+2);g.textAlign='left'}
 F(g,46*s,'bold');tl.forEach((t,i)=>text(t,PAD+88,hh/2+(i-(tl.length-1)/2)*56*s,'#fff'));y=hh;
 const label=t=>{y+=26*s;if(draw){g.fillStyle=th.c;rr(g,PAD,y,9,34*s,4)}F(g,28*s,'bold');text(t,PAD+24,y+18*s,th.c);y+=52*s};
 let first=true;const sep=()=>{if(!first){y+=18*s;if(draw)line(g,PAD,y,W-PAD,y,3,'#dde1e8')}first=false};
 const signs=popSigns(p);
 if(signs.length){sep();label(signs.length>1?'BIỂN BÁO LIÊN QUAN':'BIỂN BÁO');
  const img=(q,cx,cy,sz)=>{if(!draw)return;g.save();g.translate(cx,cy);g.scale(sz/100,sz/100);paintSign(g,q.d,q.s.variant,q.s.value||'');g.restore();g.textAlign='left';g.textBaseline='middle'};
  if(signs.length==1){const q=signs[0],sz=180*s;img(q,PAD+sz/2+6,y+sz/2,sz);F(g,38*s,'bold');const code=signCode(q.d,q.s.variant);F(g,34*s);const nm=wrapLines(g,vname(q.d,q.s.variant),W-2*PAD-sz-50),cy=y+sz/2-(nm.length*42*s+48*s)/2;F(g,38*s,'bold');text(code,PAD+sz+36,cy+22*s,'#10151f');F(g,34*s);nm.forEach((t,i)=>text(t,PAD+sz+36,cy+74*s+i*42*s,'#333c4d'));y+=sz+8*s}
  else{const per=Math.min(4,signs.length),cw=(W-2*PAD)/per,sz=Math.min(150*s,cw-30);for(let i=0;i<signs.length&&i<8;i++){const cx=PAD+cw*(i%per)+cw/2,cy=y+Math.floor(i/per)*(sz+58*s);img(signs[i],cx,cy+sz/2,sz);if(draw){g.textAlign='center';F(g,28*s,'bold');g.fillStyle='#10151f';g.fillText(signCode(signs[i].d,signs[i].s.variant),cx,cy+sz+24*s,cw-10);g.textAlign='left'}}y+=Math.ceil(Math.min(8,signs.length)/per)*(sz+58*s)}}
 const law=popLawText(p);
 if(law){sep();label(signs.length||p.theme=='law'?'NỘI DUNG LUẬT':'QUY ĐỊNH');F(g,34*s);const ls=wrapLines(g,law,W-2*PAD-40),h=ls.length*46*s+30*s;if(draw){g.fillStyle='#eef2f9';rr(g,PAD,y,W-2*PAD,h,16)}F(g,34*s);ls.forEach((t,i)=>text(t,PAD+20,y+38*s+i*46*s,'#17202f'));y+=h}
 if(String(p.body||'').trim()){sep();label(th.label);F(g,37*s,'500');const ls=wrapLines(g,p.body,W-2*PAD);ls.forEach((t,i)=>text(t,PAD,y+24*s+i*50*s,'#10151f'));y+=ls.length*50*s+4*s}
 return y+38*s}
function popCard(g,p,W,H,k,age,left,preview){k*=clamp((+p.wpct||100)/100,.5,1.2);const s=clamp(+p.size||1,.7,1.4);let fit=s,h=popLayout(g,p,fit,false);const maxH=H/k*.66;for(let i=0;i<8&&h>maxH&&fit>.55;i++){fit*=.92;h=popLayout(g,p,fit,false)}
 let pos=p.pos;if(pos=='auto'){pos='bottom';const m=mainSim();if(m&&popView&&popView.W==W){const sy=H/2+(m.y-popView.c.y)*popView.c.z;pos=sy>H*.52?'top':'bottom'}}
 const w=1000*k;let x=(W-w)/2+(+p.dx||0)*W/100;let y=pos=='top'?Math.min(H*.14,280*W/1080):pos=='middle'?(H-h*k)/2:H-h*k-Math.min(90*W/1080,H*.05);y+=(+p.dy||0)*H/100;y=clamp(y,6,Math.max(6,H-h*k-6));x=clamp(x,-w*.4,W-w*.6);popRects.push({id:p.id,box:[x,y,w,h*k],fw:W,fh:H});
 const e=u=>{u=clamp(u,0,1);return 1-Math.pow(1-u,3)},inn=e(age/.35),outk=e(left/.25),al=Math.min(inn,outk);
 g.save();g.globalAlpha=al;g.translate(x,y+(1-al)*90*k);g.scale(k,k);g.shadowColor='#0007';g.shadowBlur=30*k;g.shadowOffsetY=10*k;g.fillStyle='#fbfcfe';rr(g,0,0,1000,h,34);g.shadowColor='transparent';
 popLayout(g,p,fit,true);
 if(p.bar&&+p.dur>0&&left<90){const q=clamp(left/ +p.dur,0,1);g.fillStyle='#dde1e8';rr(g,40,h-20,920,8,4);g.fillStyle=(PTHEME[p.theme]||PTHEME.tip).c;rr(g,40,h-20,Math.max(8,920*q),8,4)}
 if(preview){g.fillStyle='#00000055';g.beginPath();g.arc(955,50,30,0,7);g.fill();line(g,943,38,967,62,6,'#fff');line(g,967,38,943,62,6,'#fff');popRects.push({id:p.id,x:x+955*k,y:y+50*k,r:Math.max(18,36*k)})}
 g.restore()}
function drawPopups(g,W,H,k,preview){for(const {p,age,left} of popActive())popCard(g,p,W,H,k,age,left,preview)}
