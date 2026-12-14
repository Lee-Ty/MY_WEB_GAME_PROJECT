/* ---------- nhường đường: xe tự giảm tốc, dừng trước điểm xung đột ----------
 Bật riêng cho từng xe (tab Xe): v.yPrio (xe ưu tiên đang hú còi), v.yJunc (quyền ưu tiên ở giao lộ), v.yPed (người đi bộ).
 Mặc định tắt: cảnh cũ chạy giống hệt.
 Cách làm: dự đoán vị trí xe/người khác trong YH giây tới (theo lịch trình, tốc độ hiện tại), so với đoạn đường phía trước
 của xe này. Nếu hai bên tới cùng chỗ gần cùng lúc và xe này phải nhường theo luật, thì giảm tốc để dừng trước chỗ đó. */
const YH=4,YDT=.25,YAHEAD=35,YSTEP=.5;
const yieldOn=v=>!!(v&&(v.yPrio||v.yJunc||v.yPed)&&v.type!='ped');
// hạng đường: nhiều làn hơn, có dải phân cách thì là đường chính
const yieldRank=p=>{const r=roadAt(p);return r?(+r.lanes||1)*2+(r.median&&r.median!='none'?1:0):0};
// vị trí dự đoán của q sau tau giây
function yieldPred(q,tau){
 if(q.path&&!q.manual&&!(q.v.rec&&q.v.rec.length)&&!q.done&&!q.crashed){
  const wait=Math.max(0,q.waitLeft||0,(+((q.v.pts||[])[q.i]||{}).go||0)-T),run=Math.max(0,tau-wait),sp=Math.max(q.sp,q.v.type=='ped'?.9:0);
  // xe đang tăng tốc (3 m/s²) lên tốc độ đặt ở điểm kế tiếp: tính cả phần tăng tốc, nếu không sẽ đoán xe tới muộn
  const vmax=Math.max(sp,(+q.v.pts[Math.min(q.i+1,q.v.pts.length-1)].v||0)/3.6),t1=(vmax-sp)/3;
  const dist=run<t1?sp*run+1.5*run*run:sp*t1+1.5*t1*t1+vmax*(run-t1);
  const stopAt=q.path.marks[q.path.marks.length-1];return at(q.path,Math.min(q.s+dist,stopAt))}
 const sp=q.crashed?0:q.sp;return{x:q.x+Math.cos(q.h)*sp*tau,y:q.y+Math.sin(q.h)*sp*tau,h:q.h}}
// giao lộ chứa điểm p (nếu có)
const yieldInter=p=>inters().find(i=>Math.abs(p.x-i.x)<hw(i.v)+1&&Math.abs(p.y-i.y)<hw(i.h)+1)||null;
// o có phải nhường q ở giao lộ không (q là xe, không phải người đi bộ)
function yieldJunc(o,q,p){const I=yieldInter(p);if(!I)return false;
 const c=Math.cos(q.h-o.h);if(c>.5)return false; // cùng chiều: để "giữ khoảng cách" lo
 if(c<-.5){ // ngược chiều: xe rẽ trái nhường xe đi thẳng
  const hEnd=at(o.path,Math.min(o.s+20,o.path.full)).h;return wrapA(hEnd-o.h)<-.5}
 // cắt ngang: đèn đang bật thì theo đèn; không đèn thì đường chính đi trước, cùng hạng thì nhường xe bên phải
 if(I.L&&I.L.on)return arrowYield(o,I);
 const ro=yieldRank({x:o.x,y:o.y}),rq=yieldRank({x:q.x,y:q.y});if(ro!=rq)return ro<rq;
 return (q.x-o.x)*-Math.sin(o.h)+(q.y-o.y)*Math.cos(o.h)>0}
// đèn đang bật: xe rẽ phải theo mũi tên phải xanh trong lúc đèn tròn chưa xanh thì nhường xe đi trên đường cắt ngang (đang có đèn xanh)
function arrowYield(o,I){for(const C of CTRL){if(!C.ap||C.ap.I.k!==I.k||Math.cos(o.h)*C.dx+Math.sin(o.h)*C.dy<.7)continue;if(turnOf(o,C,0)!='R')continue;const st=headStates(C,T);return!!(st.R&&st.R.c=='G'&&st.main.c!='G')}return false}
// trả về tốc độ tối đa (m/s) sau khi xét nhường đường
function yieldCap(o,target,BR){const v=o.v;if(!o.path)return target;
 const A=TYPES[v.type],cand=[];
 for(const q of sim){if(q===o||!q.visible)continue;const dx=q.x-o.x,dy=q.y-o.y;if(dx*dx+dy*dy>(YAHEAD+15)**2)continue;
  const ped=q.v.type=='ped',prio=isPrio(q.v)&&sirenOn(q);
  const kind=v.yPrio&&prio?'prio':v.yPed&&ped?'ped':v.yJunc&&!ped?'junc':null;if(kind)cand.push([q,kind])}
 if(!cand.length){o.yWait=0;o.yBy=null;return target}
 // mẫu vị trí MŨI xe dọc đường phía trước (khi quẹo, mũi xe vào đường xe khác trước tâm xe)
 const end=Math.min(YAHEAD,o.path.full-o.s),P=[];for(let d=0;d<=end;d+=YSTEP){const c=at(o.path,o.s+d);P.push([d,{x:c.x+Math.cos(c.h)*A.l/2,y:c.y+Math.sin(c.h)*A.l/2}])}
 const vo=Math.max(o.sp,2);let best=1e9,g=0,by=null;
 for(const [q,kind] of cand){const B=TYPES[q.v.type],cl=A.w/2+(q.yBy===v.id?0:kind=='ped'?.8:.5),far=(B.l/2+cl+1)**2;
  for(let tau=0;tau<=YH+1e-9;tau+=YDT){const Q=yieldPred(q,tau),cx=Math.cos(Q.h),cy=Math.sin(Q.h);
   for(const [d,p] of P){if(d>=best)break;const ex=p.x-Q.x,ey=p.y-Q.y;if(ex*ex+ey*ey>far)continue;
    // khoảng cách từ mũi xe này tới THÂN xe kia (hình chữ nhật theo hướng xe), không chỉ tới tâm.
    // Xe kia đang chờ nhường xe này (q.yBy) thì chỉ tránh khi thân chạm thật, để hai xe không chờ nhau
    const lx=Math.max(0,Math.abs(ex*cx+ey*cy)-B.l/2),ly=Math.max(0,Math.abs(-ex*cy+ey*cx)-B.w/2);if(lx*lx+ly*ly>cl*cl)continue;
    if(Math.abs(d/vo-tau)>2)continue; // không tới cùng lúc: không cần nhường
    // vật đang nằm sẵn trên đường đi (tau gần 0, ví dụ xe đứng chắn trên vạch) thì luôn dừng, bất kể đèn hay luật, không có giới hạn 6 giây;
    // còn lại theo luật giao lộ, chờ quá 6 giây thì bỏ luật để không kẹt
    if(kind=='junc'&&tau>.5&&((o.yWait||0)>=6||isPrio(q.v)&&sirenOn(q)||!yieldJunc(o,q,p)))continue;
    // đã vào chỗ xung đột: đi tiếp. Không dừng kịp với mức phanh thường: ở giao lộ thì đi tiếp (như đèn vàng);
    // gặp người đi bộ, xe ưu tiên, vật đang chắn thì phanh gấp hết sức (để lại vệt bánh nếu bật)
    const gg=d-1.3;if(gg<-.5||(kind=='junc'&&tau>.5&&gg<o.sp*o.sp/(2*BR)-1))continue;
    best=d;g=gg;by=q.v.id;break}}}
 o.yBy=best<1e9?by:null; // xe này đang chờ nhường ai (xe kia đọc để không chờ ngược lại)
 if(best>=1e9){o.yWait=0;return target}
 if(o.sp<.3)o.yWait=(o.yWait||0)+DT;
 return Math.min(target,Math.sqrt(2*BR*Math.max(0,g)))}
