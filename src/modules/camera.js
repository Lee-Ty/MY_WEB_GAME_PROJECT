/* ---------- camera theo kịch bản ---------- */
const camCfg=()=>{S.camera=S.camera||{};const c=S.camera;if(!c.zoom)c.zoom=36;if(c.offY===undefined)c.offY=6;if(!c.vid)c.vid='main';if(!c.cues)c.cues=[];return c};
const CAMMODE={follow:'Theo một xe',hold:'Dừng theo (đứng yên)',point:'Chuyển tới khung đã chọn'};
let camRT=null,camLive=null;
function camCueAt(t){const c=camCfg();if(camLive=='hold')return{key:'live-hold',mode:'hold',trans:0};
 const pick=VIEW().followId;if(pick&&pick!='script')return{key:'sel:'+pick,mode:'follow',vid:pick,zoom:c.zoom,trans:.8};let best=null;for(const q of c.cues)if(+q.t<=t+1e-9&&(!best||+q.t>=+best.t))best=q;
 return best?Object.assign({key:best},best):{key:'base',mode:'follow',vid:c.vid,zoom:c.zoom,trans:.8}}
function camTarget(q){const c=camCfg();if(q.mode=='hold')return camRT.frozen;
 if(q.mode=='point')return{x:+q.x,y:+q.y,z:+q.zoom||c.zoom};
 const o=sim.find(o=>o.v.id==(q.vid=='main'||!q.vid?S.mainId:q.vid))||mainSim();if(!o)return{x:cam.x,y:cam.y,z:+q.zoom||c.zoom};
 return{x:o.x,y:o.y- +c.offY,z:+q.zoom||c.zoom}}
function camPose(){if(!camRT)return{x:cam.x,y:cam.y,z:camCfg().zoom};const q=camRT.cue,to=camTarget(q),tr=q.trans===undefined?.8:+q.trans;
 let k=tr>0?clamp((T-camRT.start)/tr,0,1):1;k=k*k*(3-2*k);const f=camRT.from;return{x:f.x+(to.x-f.x)*k,y:f.y+(to.y-f.y)*k,z:Math.exp(Math.log(f.z)+(Math.log(to.z)-Math.log(f.z))*k)}}
function camReset(){camLive=null;camRT=null;const q=camCueAt(0),first={x:cam.x,y:cam.y,z:camCfg().zoom};camRT={cue:q,start:-99,from:first,frozen:first};if(q.mode=='hold'){const base={mode:'follow',vid:camCfg().vid};camRT.frozen=camTarget(base)}camRT.from=camTarget(q)}
// đặt camera đúng lệnh tại thời điểm đang xem, không chuyển cảnh dần
function camSnap(){camLive=null;const q=camCueAt(T),now=camRT?camPose():{x:cam.x,y:cam.y,z:camCfg().zoom};camRT={cue:q,start:-99,from:now,frozen:now};camRT.from=camTarget(q)}
function camStep(){if(!camRT)return camReset();const q=camCueAt(T);if(q.key===camRT.cue.key){camRT.cue=q;return}const now=camPose();camRT={cue:q,start:T,from:now,frozen:now}}
const followedId=()=>{const q=camRT&&camRT.cue,f=VIEW().followId;if(f&&f!='script')return f=='main'?S.mainId:f;return q&&q.mode=='follow'&&q.vid&&q.vid!='main'?q.vid:S.mainId};
