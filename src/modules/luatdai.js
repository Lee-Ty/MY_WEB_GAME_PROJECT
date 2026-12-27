/* ---------- dải LUẬT dưới khung hình (18/12/2026) ----------
 Một dòng điều luật của cảnh, hiện suốt video, để người xem tắt tiếng và nền tảng (Facebook, TikTok, YouTube) đọc ra chủ đề là luật giao thông.
 Người dùng chọn mẫu B "dưới cùng" trong 2 mẫu (trên cùng / dưới cùng), ngày 18/12/2026.
 S.luatDai = {on, chu, y, size}
  on: bật (file cũ mặc định tắt nên video không đổi). chu: chữ sau nhãn "LUẬT" (viết ngắn, một dòng; dài quá thì tự nhỏ chữ rồi xuống 2 dòng).
  y: tâm dải tính theo % chiều cao khung (mặc định 79: trên vùng caption và nút của Reels, TikTok). size: cỡ (1 = chuẩn).
 Khi dải bật, bảng KẾT QUẢ ở dưới (S.score.pos 'bottom') được đẩy lên nằm ngay trên dải (luatScoreY), không đè nhau.
 Vẽ sau drawCut (cùng lớp với thanh tiến độ trường hợp), không vẽ trong lúc tựa đề mở đầu chạy. Ghép sau casebar.js. */
const LDDEF={on:false,chu:'',y:79,size:1};
function luatCfg(){const c=S.luatDai=S.luatDai||{};for(const k in LDDEF)if(c[k]===undefined)c[k]=LDDEF[k];return c}
const luatOn=()=>{const c=luatCfg();return !!c.on&&!!String(c.chu||'').trim()};
// khung dải: [y trên, cao] theo px của khung W×H
function luatBox(W,H){const c=luatCfg(),k=Math.min(W,H)/1080*clamp(+c.size||1,.6,1.8),h=88*k;return [clamp(+c.y||79,10,96)*H/100-h/2,h,k]}
function drawLuatDai(g,W,H){if(!luatOn())return;if(typeof tdHien=='function'&&tdHien())return;
 const c=luatCfg(),[y,h0,k]=luatBox(W,H),FO='system-ui,"Segoe UI",Arial,sans-serif',VANG='#f5c518';
 g.save();g.setTransform(1,0,0,1,0,0);
 const nhan='LUẬT',fN=30*k;g.font=`900 ${fN}px ${FO}`;const nw=g.measureText(nhan).width+30*k,pad=34*k,x0=pad+nw+22*k,rong=W-x0-pad;
 const t=String(c.chu).replace(/\s+/g,' ').trim().toUpperCase();
 // cỡ chữ: lớn nhất trong 40→28 vừa một dòng; không vừa thì 2 dòng
 let sz=40*k,L=[t];g.font=`800 ${sz}px ${FO}`;
 while(g.measureText(t).width>rong&&sz>28*k){sz-=1*k;g.font=`800 ${sz}px ${FO}`}
 if(g.measureText(t).width>rong){sz=32*k;g.font=`800 ${sz}px ${FO}`;const w=t.split(' ');let a='',best=null;
  for(let i=1;i<w.length;i++){const p=w.slice(0,i).join(' '),q=w.slice(i).join(' '),m=Math.max(g.measureText(p).width,g.measureText(q).width);if(!best||m<best[0])best=[m,p,q]}
  if(best){L=[best[1],best[2]];while(best[0]>rong&&sz>22*k){sz-=1*k;g.font=`800 ${sz}px ${FO}`;best[0]=Math.max(...L.map(s=>g.measureText(s).width))}}}
 const lh=sz*1.2,h=Math.max(h0,L.length*lh+30*k),yy=y-(h-h0)/2;
 g.fillStyle='#14120fef';g.fillRect(0,yy,W,h);
 g.fillStyle=VANG;g.fillRect(0,yy,W,3*k);g.fillRect(0,yy+h-3*k,W,3*k);
 const ch=fN*1.5;g.fillStyle=VANG;rr(g,pad,yy+(h-ch)/2,nw,ch,8*k);
 g.textBaseline='middle';g.textAlign='center';g.font=`900 ${fN}px ${FO}`;g.fillStyle='#14120f';g.fillText(nhan,pad+nw/2,yy+h/2+2*k);
 g.textAlign='left';g.font=`800 ${sz}px ${FO}`;g.fillStyle='#ffffff';
 L.forEach((s,i)=>g.fillText(s,x0,yy+h/2+(i-(L.length-1)/2)*lh+2*k));
 g.restore()}
// bảng KẾT QUẢ ở dưới: đặt đáy bảng ngay trên dải
function luatScoreDy(H){const s=S.score;if(!luatOn()||!s||s.pos!='bottom')return 0;const k=Math.min(1080,H)/1080;
 const [y]=luatBox(1080,H);return (y-14*k-(H-120*k))/H*100}
{const dc0=drawCut;drawCut=function(g,W,H){const r=dc0(g,W,H);drawLuatDai(g,W,H);return r}}
{const ds0=drawScore;drawScore=function(g,W,H){const s=S.score,d=s?luatScoreDy(H):0;if(!d)return ds0(g,W,H);const o=s.dy;s.dy=(+o||0)+d;try{return ds0(g,W,H)}finally{s.dy=o}}}
{const mg0=migrate;migrate=function(){const r=mg0.apply(this,arguments);luatCfg();return r}}
{const cp0=cutPanel;cutPanel=function(){return cp0()+luatDaiUI()}}
function luatDaiUI(){const c=luatCfg();
 return sec('luatdai','⚖️ Dải LUẬT dưới khung',field('Hiện dải LUẬT suốt video',c,'on','check','',soft)
  +field('Chữ (một câu luật ngắn)',c,'chu','text','',soft)
  +(c.on?field('Vị trí tâm dải (% chiều cao khung)',c,'y','number','min="10" max="96" step="0.5"',soft)+field('Cỡ (1 = chuẩn)',c,'size','number','min="0.6" max="1.8" step="0.1"',soft):'')
  +'<small>Giúp người xem tắt tiếng và nền tảng hiểu video nói về luật. Mặc định 79%: nằm trên vùng caption và nút của Reels, TikTok. Bảng KẾT QUẢ ở dưới tự dời lên trên dải.</small>')}
