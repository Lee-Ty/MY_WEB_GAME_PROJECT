const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),D=__dirname,O=path.join(D,'..');
(async()=>{const b=await chromium.launch(),p=await b.newPage();let e=0;p.on('pageerror',x=>{e++;console.log('LOI',x.message)});await p.setContent('<p>');
 for(const f of ['bo_mau.js','trang_mau.js','bo_mau_2.js','bo_mau_3.js'])await p.addScriptTag({path:path.join(D,f)});
 const save=(n,u)=>fs.writeFileSync(path.join(O,n),Buffer.from(u.split(',')[1],'base64'));
 save('00_so_sanh_bo_11_den_15.png',await p.evaluate(()=>overview3().toDataURL()));
 const N=['11_dong_ho','12_khoi_3d','13_phan_bang','14_keo_thach','15_vai_ni'];for(let i=0;i<5;i++)save(N[i]+'.png',await p.evaluate(i=>sheet(i+10).toDataURL(),i));
 await b.close();console.log('loi:',e)})().catch(x=>{console.log('FAIL',x.message);process.exit(1)});
