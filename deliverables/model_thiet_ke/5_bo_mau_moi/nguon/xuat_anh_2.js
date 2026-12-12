const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),D=__dirname,O=path.join(D,'..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();let e=0;p.on('pageerror',x=>{e++;console.log('LOI',x.message)});await p.setContent('<p>');
 for(const f of ['bo_mau.js','trang_mau.js','bo_mau_2.js'])await p.addScriptTag({path:path.join(D,f)});
 const save=(n,u)=>fs.writeFileSync(path.join(O,n),Buffer.from(u.split(',')[1],'base64'));
 save('00_so_sanh_bo_6_den_10.png',await p.evaluate(()=>overview2().toDataURL()));
 const N=['06_khoi_lap_rap','07_diem_anh','08_mau_nuoc','09_son_mai','10_neon_dem'];for(let i=0;i<5;i++)save(N[i]+'.png',await p.evaluate(i=>sheet(i+5).toDataURL(),i));
 await b.close();console.log('loi:',e)})().catch(x=>{console.log('FAIL',x.message);process.exit(1)});
