/* ---------- thanh tiến độ "TRƯỜNG HỢP 1/2/3" (10/12/2026) ----------
 S.caseBar = {on, chip, size, dy}
  on: vẽ thanh chia đoạn kiểu "story" sát mép trên khung, mỗi đoạn là một trường hợp; đoạn đang chạy đầy dần,
      đoạn đã xong tô xanh (đúng) hoặc đỏ (sai) theo bảng KẾT QUẢ (S.score.items cùng thứ tự).
  chip: nhãn "TRƯỜNG HỢP 2/3" góc trên phải (ẩn khi tiêu đề đang hiện).
  size: cỡ (1 = chuẩn); dy: dịch dọc (% khung).
 Các đoạn lấy từ mốc chuyển cảnh S.cuts có nhãn "TRƯỜNG HỢP n", "TH n" hoặc "LẦN n". Không có mốc nào thì không vẽ.
 File cũ: mặc định tắt (on:false) nên video không đổi. */
const CASEDEF={on:false,chip:true,size:1,dy:0};
function caseCfg(){S.caseBar=S.caseBar||{};for(const k in CASEDEF)if(S.caseBar[k]===undefined)S.caseBar[k]=CASEDEF[k];return S.caseBar}
// các đoạn: [{t0,t1,n}] theo thời gian
function caseSegs(){const cs=(S.cuts||[]).slice().sort((a,b)=>+a.t-+b.t),out=[];
 cs.forEach((c,i)=>{const m=String(c.label||'').match(/(TRƯỜNG HỢP|TH|LẦN)\s*(\d+)/i);if(!m)return;
  const nx=cs.slice(i+1).find(q=>+q.t>+c.t+.05),end=nx?+nx.t:(+((S.rec||{}).to)||+c.t+10);out.push({t0:+c.t,t1:end,n:+m[2]})});
 return out}
function drawCaseBar(g,W,H){const C=caseCfg();if(!C.on)return;const sg=caseSegs();if(!sg.length)return;
 const k=Math.min(W,H)/1080*clamp(+C.size||1,.5,2),y=24*k+(+C.dy||0)*H/100,pad=40*k,gap=14*k,bh=12*k,n=sg.length,sw=(W-2*pad-gap*(n-1))/n,items=((S.score||{}).items)||[];
 g.save();g.setTransform(1,0,0,1,0,0);
 sg.forEach((s,i)=>{const x=pad+i*(sw+gap),u=clamp((T-s.t0)/Math.max(.1,s.t1-s.t0),0,1),done=T>=s.t1,it=items[i];
  g.fillStyle='#00000059';rr(g,x-2*k,y-2*k,sw+4*k,bh+4*k,(bh+4*k)/2);g.fillStyle='#ffffff4d';rr(g,x,y,sw,bh,bh/2);
  if(u>0){g.fillStyle=done&&it?(it.ok?'#2fd17a':'#ff4d4f'):'#ffffff';rr(g,x,y,Math.max(bh,sw*u),bh,bh/2)}});
 // nhãn trường hợp đang chạy
 const cur=sg.findIndex(s=>T>=s.t0&&T<s.t1),titleOn=!!S.title&&!(+S.titleDur>0&&T>=+S.titleDur);
 if(C.chip&&cur>=0&&!titleOn){const t=`TRƯỜNG HỢP ${sg[cur].n}/${n}`;g.font=`900 ${30*k}px system-ui,Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';
  const tw=g.measureText(t).width+44*k,th=50*k,cx=W-pad-tw/2,cy=y+bh+18*k+th/2;
  g.fillStyle='#0f1116e0';rr(g,cx-tw/2,cy-th/2,tw,th,th/2);g.strokeStyle='#f5c518';g.lineWidth=3*k;g.beginPath();rrPath(g,cx-tw/2,cy-th/2,tw,th,th/2);g.stroke();
  g.fillStyle='#f5c518';g.fillText(t,cx,cy+2*k)}
 g.restore()}
{const dc0=drawCut;drawCut=function(g,W,H){const r=dc0(g,W,H);drawCaseBar(g,W,H);return r}}
{const mg0=migrate;migrate=function(){const r=mg0.apply(this,arguments);caseCfg();return r}}
{const cp0=cutPanel;cutPanel=function(){return cp0()+caseBarUI()}}
function caseBarUI(){const C=caseCfg();
 return sec('casebar','📊 Thanh tiến độ trường hợp',field('Hiện thanh chia đoạn trên đầu video',C,'on','check','',soft)
  +(C.on?field('Hiện nhãn "TRƯỜNG HỢP 2/3"',C,'chip','check','',soft)+field('Cỡ (1 = chuẩn)',C,'size','number','min="0.5" max="2" step="0.1"',soft)+field('Dịch dọc (% khung)',C,'dy','number','min="0" max="60" step="0.5"',soft):'')
  +'<small>Mỗi đoạn là một mốc chuyển cảnh có nhãn "TRƯỜNG HỢP 1", "TRƯỜNG HỢP 2"… Đoạn xong được tô xanh/đỏ theo bảng KẾT QUẢ.</small>')}
