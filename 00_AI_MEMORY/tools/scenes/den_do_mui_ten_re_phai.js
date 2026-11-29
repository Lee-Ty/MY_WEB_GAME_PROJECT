// Dựng cảnh "Đèn đỏ, mũi tên rẽ phải xanh" theo video mẫu reference_from_user/5dea9ec7-...mp4.
// Dùng chính hàm của app (newHead, lamp, newPopup, newZoom, keepLib, migrate) nên JSON luôn hợp lệ.
// Chạy từ thư mục gốc repo:
//   NODE_PATH=$(npm root -g) node 00_AI_MEMORY/tools/scenes/den_do_mui_ten_re_phai.js [app.html] [thư_mục_ra]
// Kết quả: <thư_mục_ra>/den-do-mui-ten-re-phai.json, ảnh khung f_<giây>.png, và nhật ký vị trí xe / va chạm / lỗi.
// Bản đã giao: deliverables/den_do_mui_ten_re_phai.json
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const APP=path.resolve(process.argv[2]||path.join(__dirname,'..','..','..','app','sa-ban-giao-thong.html'));
const OUT=process.argv[3]||fs.mkdtempSync(path.join(require('os').tmpdir(),'saban-scene-'));fs.mkdirSync(OUT,{recursive:true});
const TIMES=[0.5,6,11,17,23,24.6,27.5,31.5,33.5,36];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1400,height:900}});
p.on('dialog',d=>d.accept());const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+APP);await p.waitForTimeout(1000);
const res=await p.evaluate(()=>{
 const pt=(x,y,v=30,wait=0,sig='')=>({x,y,v,wait,sig});
 const veh=(id,name,type,color,start,pts,o={})=>Object.assign({id,name,type,color,start,pts,obey:true,keep:true,end:'stop',rec:null,fx:[]},o);
 const fx=(type,t,dur)=>({type,t,dur,snd:''});
 const GREEN='#2f9a5c';
 const road=(id,dir,a,b,o={})=>Object.assign({id,dir,c:0,a,b,lanes:2,solid:30,center:'double',centerNear:false,lane:'auto',median:'none',medW:.6,medStyle:'concrete',medOpen:'',openW:7,stopStyle:'single',boxLen:4,boxText:true,busA:'none',busB:'none',busLine:'solid',busFill:true},o);
 const vehicles=[
  // Phần 1 (0–18 s): xe xanh làm SAI — bóp còi, lách sang làn trái, vượt đèn đỏ, rẽ phải cắt ngang
  veh('xanhSai','Xe xanh (làm sai)','car',GREEN,0,[pt(5.25,36,25),pt(5.25,25.5,18,6.8),pt(3.4,22.6,12),pt(-1.8,18.2,14),pt(-1.8,8.6,16),pt(3.5,5.7,15),pt(11,5.25,18),pt(75,5.25,30)],
   {obey:false,keep:false,end:'hide',fx:[fx('focus',.3,1.8),fx('horn',10.2,.9),fx('x',11.6,7.2)]}),
  // Xe đứng chờ đèn đỏ ở vạch dừng
  veh('do','Ô tô đỏ (đi thẳng)','car','#e8503a',0,[pt(5.25,14.6,30),pt(5.25,-95,35)],{fx:[fx('focus',4.6,1.5),fx('x',5.8,3.4),fx('v',33,3)]}),
  veh('trang','Ô tô trắng (đi thẳng)','car','#eef0f4',0,[pt(2.2,14.6,30),pt(2.2,-95,35)]),
  veh('xm1','Xe máy 1','moto','#3a6fd0',0,[pt(.55,13.1,25),pt(.55,-95,30)]),
  veh('xm2','Xe máy 2','moto','#c0392b',0,[pt(3.75,16.8,25),pt(3.75,-95,30)]),
  veh('xm3','Xe máy 3','moto','#25a95a',0,[pt(3.75,13.1,25),pt(3.75,-95,30)]),
  veh('xm4','Xe máy 4','moto','#f2a21c',0,[pt(6.75,13.1,25),pt(6.75,-95,30)]),
  veh('xm5','Xe máy 5','moto','#8a4fd0',0,[pt(6.75,16.6,25),pt(6.75,-95,30)]),
  // Phần 2 (từ 18,6 s): xe xanh làm ĐÚNG — bóp còi nhưng chờ, đèn xanh mới rẽ phải
  veh('xanhDung','Xe xanh (làm đúng)','car',GREEN,18,[pt(5.25,44,40),pt(5.25,15,25,0,'R'),pt(6.3,9.6,14,0,'R'),pt(10,5.8,14,0,'R'),pt(16,5.25,20),pt(75,5.25,30)],
   {end:'hide',fx:[fx('focus',18.9,1.8),fx('horn',23.2,.9)]}),
  // Xe chạy trên đường ngang (đường ngang đang xanh)
  veh('xanhDuong1','Ô tô xanh dương','car','#3770d4',0,[pt(-40,5.25,40),pt(85,5.25,40)],{end:'hide'}),
  veh('tai1','Xe tải trắng','truck','#e7e9ee',.5,[pt(60,-5.25,35),pt(-85,-5.25,35)],{end:'hide'}),
  veh('xmNgang1','Xe máy ngang 1','moto','#b5462f',1.5,[pt(-45,6.4,30),pt(85,6.4,30)],{end:'hide'}),
  veh('xmNgang2','Xe máy ngang 2','moto','#2c3e50',3,[pt(50,-1.9,28),pt(-85,-1.9,28)],{end:'hide'}),
  veh('xmNgang3','Xe máy ngang 3','moto','#d35400',7,[pt(50,-1.9,30),pt(-85,-1.9,30)],{end:'hide'}),
  veh('xanhDuong2','Ô tô xanh dương 2','car','#3770d4',21,[pt(-45,5.25,40),pt(85,5.25,40)],{end:'hide'}),
  veh('tai2','Xe tải trắng 2','truck','#e7e9ee',19.5,[pt(60,-5.25,35),pt(-85,-5.25,35)],{end:'hide'}),
  veh('xmNgang4','Xe máy ngang 4','moto','#16a085',24,[pt(-45,6.4,30),pt(85,6.4,30)],{end:'hide'}),
  veh('xmNgang5','Xe máy ngang 5','moto','#7f8c8d',26,[pt(50,-1.9,28),pt(-85,-1.9,28)],{end:'hide'}),
  // Người đứng chờ ở hai góc vạch đi bộ
  veh('nguoi1','Người đi bộ 1','ped','#3f8f6a',0,[pt(-8.8,9.4,4)],{style:'adult'}),
  veh('nguoi2','Người đi bộ 2','ped','#d9594c',0,[pt(9.4,9.4,4)],{style:'nonla'})];
 const objs=[{id:uid(),k:'SL',x:1.75,y:29,r:0},{id:uid(),k:'SR',x:5.25,y:29,r:0},{id:uid(),k:'SL',x:-1.75,y:-29,r:180},{id:uid(),k:'SR',x:-5.25,y:-29,r:180}];
 for(const y of [18,23,28,33,38,43])for(const x of [-9.9,9.9])objs.push({id:uid(),k:'tree',x,y,r:0});
 const up=newHead('auto');up.R=lamp('green',{num:false});
 const L={on:true,box:false,gv:30,gh:26,y:3,ar:1,off:0,num:true,heads:{up}};
 const zoom=Object.assign(newZoom(),{t:23.8,dur:2.8,target:'point',x:9.6,y:11.6,mag:2,shape:'circle',size:30,px:26,py:30,color:'#ffffff',line:true,caption:'Đèn đỏ, mũi tên rẽ phải xanh'});
 const pop=newPopup({t:35.6,dur:0,atEnd:false,pos:'top',theme:'law',title:'Làn đi thẳng hoặc rẽ phải',
  body:'Xe đi thẳng chờ trước vạch khi đèn đỏ. Xe sau muốn rẽ phải thì chờ, không bóp còi giục, không lách sang làn khác.',
  law:'Luật TTATGTĐB 2024, Điều 11 khoản 4; QCVN 41:2024, vạch 9.3 (trích theo video mẫu, cần đối chiếu văn bản gốc).',autoLaw:false,bar:false});
 S=keepLib({title:'',titleDur:0,tip:'',mainId:'do',roads:[road('v1','v',-100,100),road('h1','h',-90,90)],
  lights:{v1_h1:L},objs,vehicles,popups:[pop],popupsOn:true,zooms:[zoom],
  camera:{zoom:43,offY:6,vid:'main',cues:[{t:0,mode:'point',vid:'main',x:.5,y:15,zoom:43,trans:0}]},
  map:{tiles:true},rec:{from:0,to:39.2,restart:true,fps:60,rate:12},
  crash:{on:true,strength:1,shake:1,stop:true,avoid:false,sound:'synth',vol:.9}});
 S.view=Object.assign(S.view||{},{speed:'off',followId:'script',autoX:false,frame916:true});
 migrate();
 // dò độ lệch pha: hướng đi lên đỏ từ 0 tới 31 giây rồi xanh
 let best=null;
 const LL=()=>S.lights.v1_h1;
 for(let off=0;off<64;off+=.5){LL().off=off;reset();const C=CTRL.find(c=>c.key=='v1_h1:up');
  const a=headStates(C,0).main,bb=headStates(C,31.2).main,cc=headStates(C,30.8).main;
  if(a.c=='R'&&bb.c=='G'&&cc.c!='G'){best=off;break}}
 LL().off=best;reset();
 // mô phỏng toàn bộ, ghi lại mốc
 const log=[];const C=CTRL.find(c=>c.key=='v1_h1:up');
 const ids=sim.map(o=>o.v&&o.v.id);
 const pos=id=>{const o=sim.find(o=>o.v.id==id);return o?{x:+o.x.toFixed(2),y:+o.y.toFixed(2),vis:o.visible!==false}:null};
 seeking=true;
 for(const t of [4.5,9,10.5,13,16,18,21,25,30,31.5,33,35,37]){while(T<t-DT/2)step();
  log.push({t,den:headStates(C,T).main.c+(headStates(C,T).main.left|0),xanhSai:pos('xanhSai'),xanhDung:pos('xanhDung'),do:pos('do'),trang:pos('trang')})}
 while(T<39.2)step();seeking=false;
 const errsMain=(typeof events!=='undefined'?events:[]).map(e=>e.t!==undefined?(+e.t).toFixed(1)+'s '+(e.msg||e.text||JSON.stringify(e)):JSON.stringify(e));
 const out={off:best,ids,mainId:S.mainId,log,crashes:crashes.map(c=>{const o={};for(const k in c){const v=c[k];o[k]=v&&v.v?v.v.id:(typeof v=='object'?undefined:v)}return o}),errsMain};
 const save=Object.assign({},S);delete save.audio;delete save.signImg;
 out.json=JSON.stringify(save,null,1);
 return out});
fs.writeFileSync(path.join(OUT,'den-do-mui-ten-re-phai.json'),res.json);delete res.json;
console.log(JSON.stringify(res,null,1));
for(const t of TIMES){const d=await p.evaluate(t=>{seek(t);renderSmooth&&0;renderVideo(false);return out.toDataURL('image/png')},t);
 fs.writeFileSync(path.join(OUT,'f_'+t+'.png'),Buffer.from(d.split(',')[1],'base64'))}
console.log('Thư mục ra:',OUT);console.log('JS errors',errs);await b.close();process.exit(errs.length?1:0)})();
