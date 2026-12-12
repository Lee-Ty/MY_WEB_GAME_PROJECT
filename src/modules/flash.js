/* ---------- đá đèn far (11/12/2026) ----------
 Hiệu ứng đi theo xe fx {type:'flash', t, dur, mode, bright}: bright 'low'|'mid'|'high' (Dịu / Vừa / Rất sáng, mặc định Vừa); mode 'one' = nháy pha 1 cái, 'two' = nháy 2 cái, 'on' = bật pha suốt thời gian "Kéo dài".
 Vẽ ở lớp hiệu ứng (drawFx): luồng sáng pha dài, hẹp phía trước xe + quầng trắng ở cụm đèn trước. Không có tiếng. Không dùng cho người đi bộ. */
FXT.flash={n:'💡 Đá đèn far',dur:1};
TLCOL.flash='#fff3b0';
const FLASHMODE={one:'Nháy 1 cái',two:'Nháy 2 cái',on:'Bật đèn pha liên tục'};
// độ sáng: hệ số độ đậm và độ dài luồng sáng
const FLASHBRIGHT={low:'Dịu',mid:'Vừa',high:'Rất sáng'},flashGain=f=>({low:{a:.5,l:.8},high:{a:1.6,l:1.2}})[f.bright]||{a:1,l:1};
// độ sáng 0..1 tại thời điểm age (giây kể từ lúc bắt đầu)
function flashLevel(f,age,left){const m=FLASHMODE[f.mode]?f.mode:'two',pulse=(a,b)=>clamp(Math.min((age-a)/.05,(b-age)/.07),0,1);
 if(m=='on')return clamp(Math.min(age/.08,left/.12),0,1);
 if(m=='one')return pulse(0,.4);
 return Math.max(pulse(0,.28),pulse(.5,.78))}
// điểm đèn trước theo hệ toạ độ thế giới
function flashHeads(o){const t=o.v.type,A=TYPES[t],c=Math.cos(o.h),s=Math.sin(o.h),l=A.l/2-.15,fx=o.x+c*l,fy=o.y+s*l;
 if(t=='moto'||t=='bike')return[[fx,fy]];const d=A.w*.34;return[[fx-s*d,fy+c*d],[fx+s*d,fy-c*d]]}
function drawFlashBeams(g,W,H,c,k){let any=false;
 for(const {o,f,age,left} of activeFx()){if(f.type!='flash'||o.v.type=='ped')continue;const G=flashGain(f),a=flashLevel(f,age,left)*G.a;if(a<=.01)continue;
  if(!any){g.save();g.setTransform(c.z,0,0,c.z,W/2-c.x*c.z,H/2-c.y*c.z);g.globalCompositeOperation='lighter';any=true}
  const t=o.v.type,A=TYPES[t],two=!(t=='moto'||t=='bike'),len=(two?34:22)*G.l,cs=Math.cos(o.h),sn=Math.sin(o.h),rx=-sn,ry=cs,
   l=A.l/2-.1,hw_=two?A.w*.4:.25,far=hw_+Math.tan(.13)*len,fx=o.x+cs*l,fy=o.y+sn*l,ex=fx+cs*len,ey=fy+sn*len;
  // luồng sáng pha
  const gr=g.createLinearGradient(fx,fy,ex,ey);gr.addColorStop(0,`rgba(255,250,225,${Math.min(1,.55*a).toFixed(3)})`);gr.addColorStop(.45,`rgba(255,246,210,${(.22*a).toFixed(3)})`);gr.addColorStop(1,'rgba(255,246,210,0)');
  g.fillStyle=gr;g.beginPath();g.moveTo(fx+rx*hw_,fy+ry*hw_);g.lineTo(ex+rx*far,ey+ry*far);g.lineTo(ex-rx*far,ey-ry*far);g.lineTo(fx-rx*hw_,fy-ry*hw_);g.closePath();g.fill();
  // quầng sáng ở cụm đèn
  for(const [x,y] of flashHeads(o)){blob(g,x,y,2.2*Math.sqrt(G.a),`rgba(255,255,240,${Math.min(1,.9*a).toFixed(3)})`,'rgba(255,255,240,0)');blob(g,x,y,.55,`rgba(255,255,255,${Math.min(1,a).toFixed(3)})`,'rgba(255,255,255,0)')}}
 if(any)g.restore()}
{const fx0=drawFx;drawFx=function(g,W,H,c,k){fx0(g,W,H,c,k);drawFlashBeams(g,W,H,c,k)}}
{const pf0=playFx;playFx=function(f,v){if(f&&f.type=='flash')return;return pf0(f,v)}}
