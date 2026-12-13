// Chạy từ gốc repo: NODE_PATH=$(npm root -g) node deliverables/model_thiet_ke/5_bo_mau_moi/nguon/xuat_anh.js
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),D=__dirname,O=path.join(D,'..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();let e=0;p.on('pageerror',x=>{e++;console.log('LOI',x.message)});
 await p.setContent('<p>');for(const f of ['bo_mau.js','trang_mau.js'])await p.addScriptTag({path:path.join(D,f)});
 const save=(n,u)=>fs.writeFileSync(path.join(O,n),Buffer.from(u.split(',')[1],'base64'));
 const old='data:image/png;base64,'+fs.readFileSync(path.join(O,'../png/1_xe/o_to.png')).toString('base64');
 save('00_so_sanh_5_bo.png',await p.evaluate(async u=>{const i=new Image();i.src=u;await i.decode();return overview(i).toDataURL()},old));
 const N=['01_su_bong','02_do_choi_go','03_truyen_tranh','04_giay_gap','05_nhan_dan'];for(let i=0;i<5;i++)save(N[i]+'.png',await p.evaluate(i=>sheet(i).toDataURL(),i));
 await b.close();console.log('xong, loi:',e);process.exit(e?1:0)})();
