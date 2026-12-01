/* ---------- xe container: đầu kéo + rơ-moóc nối khớp xoay ---------- */
// KP: khớp nối cách tâm đầu kéo về phía sau; FRONT: đầu rơ-moóc nhô trước khớp; axle: khớp tới cụm trục rơ-moóc
const KP=1.42,FRONT=1,CONT={'40':{len:12.4,axle:8.9,axles:[-1.3,0,1.3]},'20':{len:7,axle:4.5,axles:[-.65,.65]}};
const contDim=v=>CONT[v&&v.cont]||CONT['40'];
const kingpin=o=>[o.x-Math.cos(o.h)*KP,o.y-Math.sin(o.h)*KP];
function trailInit(o){const [x,y]=kingpin(o),L=contDim(o.v).axle;o.th=o.h;o.ax=x-Math.cos(o.th)*L;o.ay=y-Math.sin(o.th)*L}
// trục rơ-moóc bị khớp nối kéo theo nên rơ-moóc cắt vào phía trong cua; góc gập tối đa khoảng 86°
function trailStep(o){if(!o.visible||o.th==null){trailInit(o);return}const [x,y]=kingpin(o),L=contDim(o.v).axle;
 o.th=o.h+clamp(wrapA(Math.atan2(y-o.ay,x-o.ax)-o.h),-1.5,1.5);o.ax=x-Math.cos(o.th)*L;o.ay=y-Math.sin(o.th)*L}
// các hộp va chạm của một xe: xe thường một hộp, container hai hộp
function boxesOf(o){if(o.v.type!='container'||o.th==null)return[o];const [x,y]=kingpin(o),D=contDim(o.v),m=D.len/2-FRONT;
 return[o,{x:x-Math.cos(o.th)*m,y:y-Math.sin(o.th)*m,h:o.th,sp:o.sp,v:o.v,dim:{l:D.len,w:2.5}}]}
const reachOf=o=>o.v.type=='container'?KP+contDim(o.v).len-FRONT:TYPES[o.v.type].l/2;
// điểm giữa đuôi xe (đặt đèn hậu, đèn phanh)
function tailPt(o){if(o.v.type=='container'&&o.th!=null){const [x,y]=kingpin(o),d=contDim(o.v).len-FRONT;return[x-Math.cos(o.th)*d,y-Math.sin(o.th)*d]}
 const l=TYPES[o.v.type].l/2;return[o.x-Math.cos(o.h)*l,o.y-Math.sin(o.h)*l]}
const bendOf=o=>o&&o.th!=null?wrapA(o.th-o.h):0;
// đổi toạ độ trên rơ-moóc (x ngang, y tính từ khớp về đuôi) sang toạ độ vẽ của đầu kéo
function contLocal(o,x,y){const d=bendOf(o),c=Math.cos(d),s=Math.sin(d);return[x*c-y*s,KP+x*s+y*c]}
MODEL.container=(g,w,l,col,a,o)=>{const bw=w*.94,v=o&&o.v,D=contDim(v),box=v&&v.boxColor||'#b8442f',y0=-FRONT,y1=D.len-FRONT,d=bendOf(o);
 wheels(g,'container',bw,l,a,.44,.95,[AXLE.container.r-.09,AXLE.container.r+.09]);
 g.fillStyle='#2b2f36';rr(g,-bw*.28,-l*.2,bw*.56,l*.68,.1);
 g.fillStyle='#15171b';g.beginPath();g.arc(0,KP,.55,0,7);g.fill();
 // rơ-moóc
 g.save();g.translate(0,KP);g.rotate(d);
 for(const q of D.axles)for(const s of [-1,1])tyre(g,s*1.07,D.axle+q,.46,.95);
 g.fillStyle='#2b2f36';rr(g,-.8,y0,1.6,D.len,.12);
 body(g,q=>shell(2.45,D.len-.2,.08,.08)(shiftY(q,(y0+y1)/2)),paint(g,2.45,box));
 for(let y=y0+.55;y<y1-.4;y+=.42)line(g,-1.12,y,1.12,y,.09,'#00000026');
 for(const s of [-1,1])line(g,s*1.17,y0+.15,s*1.17,y1-.15,.07,'#00000040');
 line(g,0,y1-.55,0,y1-.12,.05,'#00000066');
 g.fillStyle='#c62833';for(const s of [-1,1])rr(g,s*.88-.2,y1-.14,.4,.13,.04);
 g.restore();
 // cabin đầu kéo
 for(const s of [-1,1]){line(g,s*bw*.45,-l*.43,s*(bw/2+.28),-l*.45,.06,'#222');g.fillStyle='#222';rr(g,s*(bw/2+.28)-.08,-l*.48,.16,.4,.06)}
 body(g,q=>shell(bw,2.35,.34,.14)(shiftY(q,-l/2+1.18)),paint(g,bw,col));
 qp(g,[[-bw*.43,-l/2+.34],[-bw*.3,-l/2+.13],[bw*.3,-l/2+.13],[bw*.43,-l/2+.34],[bw*.39,-l/2+.68],[-bw*.39,-l/2+.68]],'#1d2838');
 g.fillStyle=shade(col,.2);rr(g,-bw*.37,-l/2+.82,bw*.74,1.3,.18);
 g.fillStyle='#fff3c4';for(const s of [-1,1])rr(g,s*bw*.3-.2,-l/2+.03,.4,.12,.05)};
/* ---------- người đi bộ lên xe buýt ---------- */
const boardBus=o=>o.v.type=='ped'&&o.v.board?sim.find(b=>b.v.id==o.v.board&&b.v.type=='bus'):null;
// độ lệch của p so với xe b: f dọc thân (dương = phía đầu), r ngang (dương = bên phải, phía cửa)
function offsetOn(b,p){const c=Math.cos(b.h),s=Math.sin(b.h),dx=p.x-b.x,dy=p.y-b.y;return{f:dx*c+dy*s,r:-dx*s+dy*c}}
function boardCheck(){for(const o of sim){if(o.boardT!=null||!o.visible||o.crashed)continue;const b=boardBus(o);if(!b||!b.visible||b.sp>.1)continue;
 const B=TYPES.bus,q=offsetOn(b,o);if(q.r>0&&q.r<B.w/2+.55&&Math.abs(q.f)<=B.l/2){o.boardT=T;o.bus=b;o.done=true;o.sp=0;o.fade=1}}}
function boardStep(o){const b=o.bus,u=clamp((T-o.boardT)/.6,0,1),c=Math.cos(b.h),s=Math.sin(b.h);o.fade=1-u;
 if(u>=1){o.visible=false;o.sp=0;return}o.x+=s*.9*DT;o.y-=c*.9*DT;o.h=Math.atan2(-c,s);o.s+=.9*DT;o.sp=.9}
// không tính va chạm: người đang bước vào xe; xe buýt đã dừng; hoặc người đứng chờ yên ở bên phải khi xe buýt chạy chậm tấp vào
function boardSkip(a,b){const p=a.v.type=='ped'?a:b,q=p===a?b:a;if(p.v.type!='ped')return false;if(p.boardT!=null)return true;
 if(!p.v.board||p.v.board!=q.v.id||q.v.type!='bus')return false;return q.sp<=.1||(p.sp<.05&&q.sp<4&&offsetOn(q,p).r>TYPES.bus.w*.3)}
// xe buýt không phanh vì người đang đứng chờ bên phía cửa; người đang bước vào xe không cản ai
function aheadSkip(o,q){if(q.boardT!=null)return true;return o.v.type=='bus'&&q.v.type=='ped'&&q.v.board==o.v.id&&offsetOn(o,q).r>TYPES.bus.w*.3}
// xe buýt đang đỗ thì chờ những người chọn lên xe này
const holdBus=b=>sim.some(p=>p.v.type=='ped'&&p.v.board==b.v.id&&p.v.busWait!==false&&!p.crashed&&p.path&&(p.boardT!=null?T-p.boardT<.9:!p.done));
