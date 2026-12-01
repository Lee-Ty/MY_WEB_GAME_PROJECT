/* ---------- cảnh vật hai bên khi đổi bề rộng đường ---------- */
const SOLID={building:2.4,house:2.4,parking:2.4},EDGE={tree:.9,lamp:.35};
function objHalf(o,r){if(AREA[o.k]&&o.k!='lamp'){const f=footprint(o);return r.dir=='v'?[(f[2]-f[0])/2,(f[3]-f[1])/2]:[(f[3]-f[1])/2,(f[2]-f[0])/2]}
 if(o.k=='house')return[2.3,3];if(o.k=='tree')return[0,0];return[0,0]}
// đẩy nhà, bãi xe ra ngoài vỉa hè; cây, cột đèn ra khỏi lòng đường
function pushOutScene(){let n=0;for(let pass=0;pass<3;pass++)for(const o of S.objs){const m=SOLID[o.k]??EDGE[o.k];if(m===undefined)continue;
 for(const r of S.roads){const [hu,hw_]=objHalf(o,r),u=r.dir=='v'?o.x-r.c:o.y-r.c,w=r.dir=='v'?o.y:o.x;if(w+hw_<r.a||w-hw_>r.b)continue;
  if(S.roads.some(q=>q!==r&&q.dir!=r.dir&&Math.abs((q.dir=='v'?o.x:o.y)-q.c)<hw(q)+m+hu))continue;
  const lim=hw(r)+(SOLID[o.k]!==undefined?2.2:0)+(SOLID[o.k]!==undefined?.3:m)+hu;if(Math.abs(u)>=lim-.01)continue;const nu=(u<0?-1:1)*lim;if(r.dir=='v')o.x=Math.round((r.c+nu)*100)/100;else o.y=Math.round((r.c+nu)*100)/100;n++}}return n}
// gọi sau khi đổi dải phân cách hoặc số làn của đường r
function shiftForMedian(r,beforeMed,beforeHW){const dm=medH(r)-beforeMed,oldW=beforeHW??(hw(r)-dm),dw=hw(r)-oldW,auto=(S.map||{}).autoScene!==false;if(!dm&&!dw)return;
 const mv=p=>{const ax=r.dir=='v'?'x':'y',u=p[ax]-r.c,w=r.dir=='v'?p.y:p.x;if(w<r.a-4||w>r.b+4||Math.abs(u)<=.4)return;const inside=Math.abs(u)<=oldW+.01,d=inside?dm:auto?dw:0;if(d)p[ax]=Math.round((p[ax]+Math.sign(u)*d)*100)/100};
 for(const v of S.vehicles)v.pts.forEach(mv);
 for(const o of S.objs){const inside=Math.abs((r.dir=='v'?o.x:o.y)-r.c)<=oldW+.01;if(inside||auto)mv(o)}
 if(auto){for(const o of S.objs)if(o.k=='gantry'&&gantryAlongX(o)==(r.dir=='v')&&Math.abs((r.dir=='v'?o.x:o.y)-r.c)<hw(r))gantryAuto(o);pushOutScene()}}

/* ---------- cài đặt quay video ---------- */
const recCfg=()=>{S.rec=S.rec||{};const d={from:0,to:0,restart:true,fps:60,rate:12,frame:'doc'};for(const k in d)if(S.rec[k]===undefined)S.rec[k]=d[k];return S.rec};
let recStop=0;
