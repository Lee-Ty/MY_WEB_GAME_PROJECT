/* Dàn đủ 60 model của một bộ. Mỗi bộ ghi đè/bổ sung hàm vẽ vào VE[tên] = g => {...}
   Gốc toạ độ = tâm xoay của model (kich_thuoc.json), đơn vị mét, đầu xe hướng lên. */
const VE={};let SET=null,SI=0;
const P_=j=>SET.pal[j][1];
function macDinh(i){SI=i;SET=SETS[i];const s=SET.id,hot=P_(s=='gloss'?2:1),blue=P_(3);Object.assign(VE,{
 o_to:g=>car(g,s,1.9,4.4,hot),xe_ban_tai:g=>pickup(g,s,1.95,5.3,blue),xe_tai:g=>truck(g,s,2.4,7,blue),xe_buyt:g=>bus(g,s,2.5,9,P_(s=='gloss'?4:2)),
 xe_cong_an:g=>police(g,s,1.9,4.7),xe_cuu_thuong:g=>ambulance(g,s,2.05,5.4),xe_cuu_hoa:g=>truck(g,s,2.5,8.4,'#d5302b',0,{fire:1,cargo:'#d5302b'}),
 xe_may:g=>moto(g,s,.8,2,hot),xe_dap_non_la:g=>bike(g,s,.65,1.75,blue),xe_dap_mu_bao_hiem:g=>bike(g,s,.65,1.75,blue,0,{head:'#f4f5f6'}),
 nguoi_di_bo_nguoi_lon:g=>ped(g,s,blue),nguoi_di_bo_non_la:g=>ped(g,s,hot,{head:'nonla'}),nguoi_di_bo_mu_bao_hiem:g=>ped(g,s,P_(5),{head:'#f4f5f6'}),
 o_to_lai_trai:g=>car(g,s,1.9,4.4,hot,-.45),o_to_phanh:g=>car(g,s,1.9,4.4,hot,0,{brake:1}),o_to_xi_nhan_trai:g=>car(g,s,1.9,4.4,hot,0,{blink:[-1]}),o_to_den_khan_cap:g=>car(g,s,1.9,4.4,hot,0,{blink:[-1,1]}),
 xe_may_lai_phai:g=>moto(g,s,.8,2,P_(4),.4),cay:g=>tree(g,s,1.55),nha_nho_1:g=>house(g,s,4.6,6,SET.roof)})}
function bangDu(KT,phan){const s=SET.id,nhom=phan=='a'?['1','2','3']:['4','5'],M=KT.model.filter(m=>nhom.includes(m.file[0])),col=phan=='a'?10:8,W=2400,G=14,tw=(W-96-G*(col-1))/col,th=phan=='a'?430:370,rows=Math.ceil(M.length/col),H=190+rows*(th+G)+40;
 const [c,g]=mk(W,H);tx(g,String(SI+1),46,126,104,P_(s=='gloss'?2:1),800);tx(g,SET.n+(phan=='a'?': xe, hai bánh, người':': cảnh quan, đèn, giá long môn'),SI>8?186:128,88,48,INK,800);tx(g,SET.sub,SI>8?188:130,130,24,'#4d5963',400);const thieu=[];
 M.forEach((m,i)=>{const x=48+(i%col)*(tw+G),y=170+(i/col|0)*(th+G),k0=m.file.split('/')[1],[iw,ih]=m.anh_px,pm=m.px_moi_met,[cx,cy]=m.tam_xoay_px;tile(g,x,y,tw,th,m.file[0]=='4'?mix(SET.grass,SET.side,.45):m.file[0]=='5'?mix(SET.road,'#ffffff',.55):SET.road);
  const aw=tw-20,ah=th-62,k=Math.min(aw/(iw/pm),ah/(ih/pm));g.save();g.beginPath();g.roundRect(x,y,tw,th-40,18);g.clip();g.translate(x+tw/2+(cx-iw/2)/pm*k,y+10+ah/2+(cy-ih/2)/pm*k);g.scale(k,k);
  if(VE[k0]){g.save();VE[k0](g);g.restore()}else{thieu.push(k0);g.fillStyle='#f00';g.fillRect(-.3,-.3,.6,.6)}g.restore();
  g.font=`600 19px ${F}`;let t=m.ten,sz=19;while(g.measureText(t).width>tw-12&&sz>12){sz--;g.font=`600 ${sz}px ${F}`}tx(g,t,x+tw/2,y+th-16,sz,lum(m.file[0]=='4'?mix(SET.grass,SET.side,.45):m.file[0]=='5'?mix(SET.road,'#ffffff',.55):SET.road)>.56?INK:'#fff',600,'center')});
 return {u:c.toDataURL(),thieu}}
/* phóng to vài model để soi: mỗi model một ô lớn */
function soi(KT,keys){const n=keys.length,[c,g]=mk(Math.min(n,4)*480,Math.ceil(n/4)*620);keys.forEach((k0,i)=>{const m=KT.model.find(m=>m.file.endsWith('/'+k0)),x=(i%4)*480,y=(i/4|0)*620,[iw,ih]=m.anh_px,pm=m.px_moi_met,[cx,cy]=m.tam_xoay_px,k=Math.min(450/(iw/pm),570/(ih/pm));tile(g,x+4,y+4,472,612,m.file[0]=='4'?mix(SET.grass,SET.side,.45):SET.road);g.save();g.translate(x+240+(cx-iw/2)/pm*k,y+295+(cy-ih/2)/pm*k);g.scale(k,k);VE[k0]&&VE[k0](g);g.restore();tx(g,k0,x+240,y+605,18,'#fff',600,'center')});return c.toDataURL()}
