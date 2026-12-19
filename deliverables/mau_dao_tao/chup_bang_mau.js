// NODE_PATH=$(npm root -g) node deliverables/mau_dao_tao/chup_bang_mau.js   (chạy ở thư mục gốc dự án)
const{chromium}=require('playwright'),fs=require('fs'),G=process.cwd().replace(/\\/g,'/'),D=G+'/deliverables/mau_dao_tao/';
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///'+G+'/app/sa-ban-giao-thong.html');await p.waitForTimeout(700);await p.addScriptTag({path:D+'mau.js'});
const R=await p.evaluate(T=>{setKieuXe('thayhieu');const o=MAU_DT.map((m,i)=>[`Mẫu ${i+1} · ${m.n}`,[]]);for(const [f,s] of T){S=JSON.parse(f);migrate();switchFrame(S.rec.frame||'doc','doc');S.rec.frame='doc';stop();seek(s);
 MAU_DT.forEach((m,i)=>{renderVideo(false);const g=out.getContext('2d'),q=popRects.find(q=>q.id).box,y0=q[1]+q[3],y=y0+(1474-y0-m.h)/2;if(y<y0+12)console.log('CHẬT');lampBrake=false;g.save();g.setTransform(1,0,0,1,40,y);m.ve(g);g.restore();o[i][1].push(out.toDataURL('image/jpeg',.94))})}return o},
 [['video30_vong_xuyen_quay_ve_hem_4',51.2],['video40_xe_tai_bo_lan_trai_8',41.9]].map(([f,s])=>[fs.readFileSync('data/video_mau/'+f+'.json','utf8'),s]));
R.forEach(([n,[a,z]],i)=>{fs.writeFileSync(D+`mau_${String(i+1).padStart(2,'0')}.jpg`,Buffer.from(a.split(',')[1],'base64'))});
const ve=async(w,h,ten)=>{await p.setViewportSize({width:w,height:900});await p.setContent(h);await p.waitForTimeout(300);await p.screenshot({path:D+ten,fullPage:true})};
const c=(u,y,h)=>`<div style="width:1080px;height:${h}px;overflow:hidden;border-radius:12px"><img src="${u}" style="margin-top:-${y}px"></div>`;
await ve(2240,'<body style="margin:0;padding:24px;background:#fff;font-family:Segoe UI;display:grid;grid-template-columns:1080px 1080px;gap:22px 32px">'+R.map(([n,[a]])=>`<div><div style="font-size:36px;font-weight:700;margin-bottom:8px">${n}</div>${c(a,925,540)}</div>`).join(''),'bang_mau_can_canh.png');
const bang=k=>'<body style="margin:0;padding:20px;background:#fff;font-family:Segoe UI;display:grid;grid-template-columns:repeat(5,400px);gap:20px 14px">'+R.map(([n,u])=>`<div><div style="font-size:23px;font-weight:700;margin-bottom:6px">${n}</div><img src="${u[k]}" style="width:400px;border-radius:8px"></div>`).join('');
await ve(2096,bang(0),'bang_mau_ca_khung.png');await ve(2096,bang(1),'bang_mau_bai_the_dai.png');await b.close()})()
