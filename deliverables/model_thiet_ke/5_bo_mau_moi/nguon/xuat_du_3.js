// Xuất đủ model của một bộ: NODE_PATH=$(npm root -g) node xuat_du_3.js <11..15> [soi:key1,key2,... <file_ra.png>]
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),D=__dirname,O=path.join(D,'..');
const N=['01_su_bong','02_do_choi_go','03_truyen_tranh','04_giay_gap','05_nhan_dan','06_khoi_lap_rap','07_diem_anh','08_mau_nuoc','09_son_mai','10_neon_dem','11_dong_ho','12_khoi_3d','13_phan_bang','14_keo_thach','15_vai_ni'],i=+process.argv[2]-1,S=process.argv[3];
const KT=JSON.parse(fs.readFileSync(path.join(O,'../kich_thuoc.json'),'utf8'));
(async()=>{const b=await chromium.launch(),p=await b.newPage();let e=0;p.on('pageerror',x=>{e++;console.log('LOI',x.message)});await p.setContent('<p>');
 for(const f of ['bo_mau.js','trang_mau.js','bo_mau_2.js','bo_mau_3.js','dan_du.js'])await p.addScriptTag({path:path.join(D,f)});await p.evaluate(i=>macDinh(i),i);
 const ex=path.join(D,'bo',N[i]+'.js');if(fs.existsSync(ex))await p.addScriptTag({path:ex});
 const w=(f,u)=>fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));
 if(S&&S.startsWith('soi:'))w(process.argv[4],await p.evaluate(([K,k])=>soi(K,k),[KT,S.slice(4).split(',')]));
 else for(const q of ['a','b']){const r=await p.evaluate(([K,q])=>bangDu(K,q),[KT,q]);w(path.join(O,`${N[i]}_${q}_${q=='a'?'xe_va_nguoi':'canh_quan_va_den'}.png`),r.u);console.log(q,'thieu:',r.thieu.join(', ')||'khong')}
 await b.close();console.log('loi:',e);process.exit(e?1:0)})().catch(x=>{console.log('FAIL',x.message);process.exit(1)});
