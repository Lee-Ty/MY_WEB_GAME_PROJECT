// So bộ 11 và 15 trong cùng một cảnh đường, đúng khung video dọc 1080x1920, kèm cỡ nhỏ như trên điện thoại
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),D=__dirname,O=path.join(D,'..');
(async()=>{const b=await chromium.launch(),U=[];let e=0,q;
 for(const [i,n,duong] of [[10,'11_dong_ho'],[10,'11_dong_ho','#716d67'],[14,'15_vai_ni']]){const p=await b.newPage();p.on('pageerror',x=>{e++;console.log('LOI',n,x.message)});await p.setContent('<p>');for(const f of ['bo_mau.js','trang_mau.js','bo_mau_2.js','bo_mau_3.js','dan_du.js'])await p.addScriptTag({path:path.join(D,f)});await p.evaluate(i=>macDinh(i),i);await p.addScriptTag({path:path.join(D,'bo',n+'.js')});
  const r=await p.evaluate(duong=>{if(duong)SET.road=duong;const s=SET.id,c=P_,[C,g]=mk(1080,1920),k=36;g.fillStyle=SET.grass;g.fillRect(0,0,1080,1920);g.translate(540,960);g.scale(k,k);const X=15,Y=26.7,cy=-5;
   g.fillStyle=SET.side;g.fillRect(-9.6,-Y,19.2,2*Y);g.fillRect(-X,cy-6.1,2*X,12.2);g.fillStyle=SET.road;g.fillRect(-7,-Y,14,2*Y);g.fillRect(-X,cy-3.5,2*X,7);
   const sg=(x,y,a,b,w,c,d)=>{g.save();g.setLineDash(d||[]);g.lineCap='butt';g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke();g.restore()},W='#fffdf5',V='#ffd435';
   for(const [a,b] of [[-Y,cy-7.8],[cy+7.8,Y]]){for(const x of [-.14,.14])sg(x,a,x,b,.12,V);for(const x of [-3.5,3.5])sg(x,a,x,b,.14,W,[1.5,1.5]);for(const x of [-6.8,6.8])sg(x,a,x,b,.13,W)}
   sg(-X,cy,-7.4,cy,.14,V);sg(7.4,cy,X,cy,.14,V);for(const y of [cy-5.4,cy+5.4])for(let x=-6.5;x<6.8;x+=1)sg(x,y-1.2,x,y+1.2,.5,W);sg(.35,cy+7.7,6.8,cy+7.7,.4,W);sg(-6.8,cy-7.7,-.35,cy-7.7,.4,W);
   const P=(x,y,r,f,z=1)=>{g.save();g.translate(x,y);g.rotate(r*Math.PI/180);g.scale(z,z);typeof f=='string'?VE[f](g):f(g);g.restore()},car_=(col,o)=>g=>car(g,s,1.9,4.4,col,0,o||{});
   P(-12.2,12,0,'nha_nho_1',.95);P(-12.3,19.5,0,'nha_nho_2',.95);P(12.3,-19,0,'nha_nho_3',.95);P(12.3,20,0,'nha_nho_4',.95);P(-12.3,-19,0,'nha_nho_4',.9);
   P(1.75,cy+10.6,0,car_(c(1),{brake:1}));P(5.2,cy+10.6,0,car_(c(0),{brake:1}));P(1.75,cy+16.2,0,car_(c(3),{brake:1}));P(5.2,cy+17.6,0,'xe_tai');P(3.5,cy+9.6,0,'xe_may');P(1.75,cy+22,0,'xe_cong_an');P(5.2,cy+25,0,car_(c(2)));
   P(-1.8,cy+13,180,'xe_cuu_thuong_bat_den');P(-5.2,cy+15.5,180,'xe_buyt');P(-1.8,cy+21.5,180,car_(c(4)));P(-5.2,cy+25.5,180,car_(c(5)));P(-1.8,cy-11,180,car_(c(2),{brake:1}));P(-5.2,cy-11,180,car_(c(3),{brake:1,blink:[1]}));P(-1.8,cy-17,180,'xe_ban_tai');P(1.8,cy-14.5,0,car_(c(4)));P(5.2,cy-12,0,'xe_dap_non_la',1.15);
   P(-3,cy+1.75,90,car_(c(1)));P(4,cy-1.75,-90,car_(c(0)));P(-9.5,cy+1.75,90,car_(c(5)));P(11,cy-1.75,-90,'xe_may');
   P(3.2,cy-5.4,90,'nguoi_di_bo_non_la',1.5);P(-3.8,cy+5.5,-90,'nguoi_di_bo_nguoi_lon',1.5);P(-5.2,cy+5.2,-90,'nguoi_di_bo_tre_em',1.5);
   for(const [x,y,z] of [[-8.7,4,.75],[8.7,4.6,.8],[8.8,12,.8],[12.6,12.5,1.05],[-8.7,16,.75],[-8.8,-14,.8],[8.8,-14,.75],[12.6,6.5,1],[-12.6,-13,1]])P(x,y,0,'cay',z);P(8.3,cy+7.6,0,'den_3_mau_doc',.62);
   // đo thời gian vẽ 30 ô tô ở cỡ video, gồm cả lúc tô điểm ảnh
   const [T,h]=mk(1080,1920),t0=performance.now();let n=0;for(let z=0;z<3;z++){for(let i=0;i<30;i++)at(h,60+(i%10)*105,200+(i/10|0)*300,36,g=>VE.o_to(g));h.getImageData(0,0,1,1);n+=30}
   return {u:C.toDataURL(),ms:(performance.now()-t0)/n}},duong);console.log(n,'ms moi o to:',r.ms.toFixed(2));U.push(r.u);if(i!=14)await p.close();else q=p}
 const u=await q.evaluate(async U=>{const [c,g]=mk(3440,2080);for(let i=0;i<3;i++){const m=new Image();m.src=U[i];await m.decode();const x=40+i*1140;tx(g,['11. Đông Hồ, đường màu giấy','11. Đông Hồ, đường nhựa xám (mình chọn)','15. Vải nỉ khâu'][i],x,84,48,INK,800);g.drawImage(m,x,120);g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(x+1080-262,1568,256,446);g.drawImage(m,x+1080-256,1574,244,434);}return c.toDataURL()},U);
 fs.writeFileSync(path.join(O,'00_canh_duong_bo_11_va_15.png'),Buffer.from(u.split(',')[1],'base64'));await b.close();console.log('loi',e)})().catch(x=>{console.log('FAIL',x.message);process.exit(1)});
