/* ---------- hiệu ứng dạy luật đèn vàng ----------
 1) Vùng phanh khi đèn vàng (VIEW().yzone = 'on'): trước mũi xe đang chạy tới vạch dừng mà đèn vàng, tô dải đường dài đúng bằng
    quãng đường dừng (phản xạ YZ_REACT giây + phanh YZ_DEC m/s²). Xanh = còn kịp dừng trước vạch, đỏ = không kịp.
 2) Bong bóng "xe ngang bị chặn" (VIEW().blockTalk = 'on'): xe đang đợi nhường (o.yBy) một xe đứng yên, trong lúc đèn của mình xanh hoặc vàng
    quá YZ_BLOCK giây thì tự hiện bong bóng giận dữ. Cần bật "nhường đường" cho xe đó (v.yJunc).
 3) Bảng kết quả cuối video (S.score): các ô SAI đỏ / ĐÚNG xanh hiện lần lượt từ giây score.t.
 Mọi trạng thái nằm trong xe (o.blkT) hoặc tính từ T nên tua và xuất video cho cùng hình. */
const YZ_REACT=.7,YZ_DEC=5,YZ_BLOCK=1;
function yzoneOn(){return VIEW().yzone=='on'}
// quãng đường dừng (m) ở tốc độ sp (m/s)
const stopDistFor=sp=>sp*YZ_REACT+sp*sp/(2*YZ_DEC);
function drawYellowZones(g){if(!yzoneOn()||mode=='drive')return;
 for(const o of sim){const t=o.v.type;if(!o.visible||t=='ped'||t=='bike'||!TYPES[t]||o.sp<.5)continue;
  for(const C of CTRL){const d=stopDist(C,o,o.x,o.y,o.h);if(d===null||d<0||d>45)continue;
   if(effState(C,turnOf(o,C,d),T).c!='Y')continue;
   const A=TYPES[t],sd=stopDistFor(o.sp),ok=sd<=d,fx=o.x+Math.cos(o.h)*A.l/2,fy=o.y+Math.sin(o.h)*A.l/2,w=A.w+.3;
   g.save();g.translate(fx,fy);g.rotate(o.h);
   g.fillStyle=ok?'rgba(47,209,122,.40)':'rgba(255,77,79,.45)';g.fillRect(0,-w/2,sd,w);
   g.strokeStyle=ok?'#2fd17a':'#ff4d4f';g.lineWidth=.22;g.strokeRect(0,-w/2,sd,w);
   g.beginPath();g.moveTo(sd,-w/2-.5);g.lineTo(sd,w/2+.5);g.lineWidth=.45;g.stroke();g.restore();break}}}
// chạy mỗi bước mô phỏng: đếm giây xe bị xe đứng yên chắn khi đèn xanh
function lawStep(){if(VIEW().blockTalk!='on')return;
 for(const o of sim){let blk=false;
  if(o.visible&&o.v.type!='ped'&&o.yBy&&o.sp<.4){const q=sim.find(q=>q.v.id==o.yBy);
   if(q&&q.visible&&q.sp<.5)for(const C of CTRL){const d=stopDist(C,o,o.x,o.y,o.h);if(d===null||d<-16||d>8)continue;{const c=effState(C,turnOf(o,C,d),T).c;if(c=='G'||c=='Y'){blk=true;break}}}}
  o.blkT=blk?(o.blkT||0)+DT:0}}
// các bong bóng tự sinh, cùng dạng với phần tử của activeFx() để drawBubbles vẽ chung
function blockedTalks(){if(VIEW().blockTalk!='on')return[];const a=[];
 for(const o of sim)if(o.visible&&(o.blkT||0)>YZ_BLOCK)a.push({o,f:{type:'talk',text:'💢 #@!',style:'angry',side:'tl',size:1,dx:0,dy:0},age:o.blkT-YZ_BLOCK,left:9});return a}

/* --- bảng kết quả cuối video --- */
function scoreCfg(){const s=S.score||(S.score={});if(s.on===undefined)s.on=false;if(s.t===undefined)s.t=0;if(s.title===undefined)s.title='KẾT QUẢ';if(!s.pos)s.pos='top';if(!s.size)s.size=1;if(s.dy===undefined)s.dy=0;if(!Array.isArray(s.items))s.items=[];return s}
function drawScore(g,W,H){const s=S.score;if(!s||!s.on||!s.items||!s.items.length||T<+s.t)return;
 const k=Math.min(W,H)/1080,z=clamp(+s.size||1,.5,1.6),n=s.items.length,gap=22*k*z,pw=Math.min(300*k*z,(940*k-gap*(n-1))/n),ph=190*k*z,bw=pw*n+gap*(n-1)+64*k*z,bh=ph+(s.title?96*k*z:0)+40*k*z;
 let y=s.pos=='middle'?(H-bh)/2:s.pos=='bottom'?H-bh-120*k:90*k;y=clamp(y+(+s.dy||0)*H/100,4,Math.max(4,H-bh-4));const x0=(W-bw)/2;
 g.save();g.textAlign='center';g.textBaseline='middle';g.fillStyle='#0f1116e6';rr(g,x0,y,bw,bh,34*k*z);
 let ty=y+20*k*z;if(s.title){g.fillStyle='#fff';g.font=`bold ${42*k*z}px system-ui,sans-serif`;g.fillText(s.title,W/2,ty+38*k*z,bw-40*k);ty+=96*k*z}
 s.items.forEach((it,i)=>{const age=T-(+s.t+i*.5);if(age<0)return;const p=backOut(clamp(age/.3,0,1)),ok=!!it.ok,col=ok?'#2fd17a':'#ff4d4f',cx=x0+32*k*z+pw*i+gap*i+pw/2,cy=ty+ph/2;
  g.save();g.translate(cx,cy);g.scale(p,p);g.fillStyle=col;rr(g,-pw/2,-ph/2,pw,ph,26*k*z);
  g.fillStyle=ok?'#06210f':'#fff';g.font=`bold ${32*k*z}px system-ui,sans-serif`;g.fillText(it.label||'',0,-ph/2+34*k*z,pw-20*k);
  g.font=`bold ${60*k*z}px system-ui,sans-serif`;g.fillText(ok?'✓':'✗',0,-4*k*z,pw);
  g.font=`bold ${44*k*z}px system-ui,sans-serif`;g.fillText(ok?'ĐÚNG':'SAI',0,ph/2-36*k*z,pw-16*k);g.restore()});
 g.restore()}
function scorePanel(){const s=scoreCfg();
 let h='<small>Bảng ô SAI (đỏ) / ĐÚNG (xanh) hiện lần lượt, mỗi ô cách nhau nửa giây, từ giây bắt đầu. Dùng cho video dạng 3 tình huống.</small>'
  +field('Bật bảng kết quả',s,'on','check','',soft)+field('Hiện từ giây',s,'t','number','min="0" step="0.1"',soft)+field('Tiêu đề bảng',s,'title','text','',soft)
  +select('Vị trí',s,'pos',{top:'Trên',middle:'Giữa',bottom:'Dưới'},soft)+field('Cỡ (1 = chuẩn)',s,'size','number','min="0.5" max="1.6" step="0.1"',soft)+field('Dời dọc (% chiều cao)',s,'dy','number','step="1"',soft)
  +row(btn('+ Thêm ô',()=>{s.items.push({label:'TH '+(s.items.length+1),ok:true});redo()}));
 s.items.forEach((it,i)=>{h+=`<div class="fxbox"><b>Ô ${i+1}</b>`+field('Nhãn',it,'label','text','',soft)+select('Kết quả',it,'ok',{'false':'✗ SAI','true':'✓ ĐÚNG'},v=>{it.ok=v===true||v==='true';soft()})
   +row(btn('Xóa',()=>{s.items.splice(i,1);redo()},'red'))+'</div>'});
 return sec('score',`🏁 Bảng kết quả cuối video (${s.items.length} ô)`,h)}
