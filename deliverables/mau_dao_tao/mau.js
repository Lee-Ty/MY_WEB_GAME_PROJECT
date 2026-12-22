// 10 mẫu bảng thông tin đào tạo, kênh Thầy Hiếu (20/12/2026). Đặt giữa thẻ mẹo và bảng KẾT QUẢ ở màn tổng kết.
// Mỗi mẫu: {n: tên, h: cao (≤ 400), ve(g)}; rộng 1000, vẽ từ gốc (0,0), đơn vị điểm ảnh khung 1080. Nạp sau khi app chạy (dùng STK, logoTH, THXE, TEL_TH).
window.MAU_DT=(()=>{const {box,ell,fill,edge}=STK,FO='"Segoe UI",Arial,sans-serif',DO='#bf1a2b',DEN='#101218',XAM='#5c626c',SANG='#c9ced6',TR='#ffffff',NEN='#f4f5f7',W=1000;
 const HANG=['A1','A2','B1','B2','C','D','E'],DU=['Học phí trọn gói, không phát sinh','Giờ học linh hoạt thứ 2 – chủ nhật','Giảng viên nhiều năm kinh nghiệm','1 thầy – 1 trò – 1 xe'],NG=['Trọn gói, không phát sinh','Linh hoạt thứ 2 – chủ nhật','Thầy nhiều kinh nghiệm','1 thầy – 1 trò – 1 xe'],KH='UY TÍN VÀ CHẤT LƯỢNG TẠO NÊN GIÁ TRỊ';
 const I={ck:'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',vi:'M21 18v1c0 1.1-.9 2-2 2H5c-1.11 0-2-.9-2-2V5c0-1.1.89-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.11 0-2 .9-2 2v8c0 1.1.89 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
  lich:'M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z',sao:'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
  nguoi:'M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z',
  xe:'M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z'};
 for(const k in I)I[k]=new Path2D(I[k]);I.tel=TEL_TH;
 // chữ: s, x, y chân chữ, cỡ, đậm, màu, canh lề, rộng tối đa, giãn chữ
 const t=(g,s,x,y,z,w,c,al='left',max=0,ls=0)=>{g.textAlign=al;g.textBaseline='alphabetic';g.fillStyle=c;do{g.font=`${w} ${z}px ${FO}`;g.letterSpacing=ls+'px'}while(max&&g.measureText(s).width>max&&(z-=1)>12);g.fillText(s,x,y);const r=g.measureText(s).width;g.letterSpacing='0px';return r};
 const ic=(g,k,x,y,z,c)=>{g.save();g.translate(x-z/2,y-z/2);g.scale(z/24,z/24);g.fillStyle=c;g.fill(I[k]);g.restore()}; // x,y: tâm
 const nen=(g,x,y,w,h,r,c)=>{g.save();g.shadowColor='#00000066';g.shadowBlur=16;g.shadowOffsetY=5;g.fillStyle=c;g.fill(box(x,y,w,h,r));g.restore()};
 const cat=(g,p,f)=>{g.save();g.clip(p);f();g.restore()},o=(g,x,y,w,h,r,c)=>fill(g,box(x,y,w,h,r),c);
 const logo=(g,x,y,r)=>{fill(g,ell(x,y,r),TR);logoTH(g,x,y,r*1.66)};
 const tick=(g,x,y,r,c=DO,m=TR)=>{fill(g,ell(x,y,r),c);ic(g,'ck',x,y,r*1.45,m)};
 const hang=(g,x,y,w,h,gap,nenO,chu,z,r=12)=>HANG.forEach((q,i)=>{o(g,x+i*(w+gap),y,w,h,r,nenO);t(g,q,x+i*(w+gap)+w/2,y+h/2+z*.36,z,800,chu,'center')});
 const xe=(g,loai,x,y,s,goc=0,mau)=>{const d={moto:[.8,2],car:[1.8,4.4],truck:[2.3,7],bus:[2.4,9]}[loai];g.save();g.translate(x,y);g.rotate(goc);g.scale(s,s);THXE.model[loai](g,d[0],d[1],mau,0,{sp:0,s:0});g.restore()};
 const B4=[['vi','Trọn gói','không phát sinh'],['lich','Giờ linh hoạt','thứ 2 – chủ nhật'],['sao','Giảng viên','nhiều kinh nghiệm'],['nguoi','1 thầy – 1 trò','1 xe']];
 return[
 {n:'Dải đỏ trên',h:400,ve(g){nen(g,0,0,W,400,28,TR);cat(g,box(0,0,W,400,28),()=>o(g,0,0,W,112,0,DO));logo(g,74,56,44);t(g,'ĐÀO TẠO LÁI XE',138,76,56,800,TR);o(g,690,28,278,56,28,TR);t(g,'Bổ túc tay lái',829,67,34,800,DO,'center');
   hang(g,32,134,124,78,11.3,DEN,TR,44);NG.forEach((s,i)=>{const x=i%2?506:32,y=270+(i>>1)*76;tick(g,x+21,y,21);t(g,s,x+54,y+11,32,700,DEN)})}},
 {n:'Cột đỏ trái',h:400,ve(g){nen(g,0,0,W,400,28,TR);cat(g,box(0,0,W,400,28),()=>o(g,0,0,316,400,0,DO));logo(g,158,100,72);t(g,'THẦY HIẾU',158,232,48,800,TR,'center',280);t(g,'ĐÀO TẠO LÁI XE',158,280,34,700,TR,'center',276);o(g,38,310,240,58,29,TR);t(g,'Bổ túc tay lái',158,350,31,800,DO,'center');
   t(g,'HẠNG',350,74,28,800,XAM,'left',0,1);t(g,'A1 A2 B1 B2 C D E',452,78,54,800,DEN,'left',514);o(g,350,108,616,3,1,'#dcdfe4');DU.forEach((s,i)=>{const y=156+i*68;tick(g,372,y,22);t(g,s,410,y+12,34,700,DEN,'left',560)})}},
 {n:'Bốn ô biểu tượng',h:400,ve(g){nen(g,0,0,W,400,28,DEN);logo(g,78,72,50);t(g,'ĐÀO TẠO LÁI XE',148,64,48,800,TR);t(g,'A1 · A2 · B1 · B2 · C · D · E',148,110,34,700,SANG);o(g,708,40,260,64,32,DO);t(g,'Bổ túc tay lái',838,83,34,800,TR,'center');
   B4.forEach(([k,a,b],i)=>{const x=28+i*238;o(g,x,138,230,194,20,TR);fill(g,ell(x+115,186,36),DO);ic(g,k,x+115,186,44,TR);t(g,a,x+115,266,30,800,DEN,'center');t(g,b,x+115,305,25,600,DEN,'center')});t(g,KH,500,378,30,700,TR,'center',940,1)}},
 {n:'Số 1 thật lớn',h:400,ve(g){nen(g,0,0,W,400,28,DEN);t(g,'THẦY HIẾU ĐÀO TẠO LÁI XE',34,66,44,800,TR);o(g,716,20,252,62,31,DO);t(g,'Bổ túc tay lái',842,62,33,800,TR,'center');
   [['nguoi','THẦY'],['nguoi','TRÒ'],['xe','XE']].forEach(([k,s],i)=>{const x=32+i*317;o(g,x,102,302,150,20,TR);t(g,'1',x+46,226,132,800,DO);t(g,s,x+132,222,48,800,DEN);ic(g,k,x+165,146,56,DO)});
   ['Hạng A1 A2 B1 B2 C D E',...NG.slice(0,3)].forEach((s,i)=>{const x=i%2?514:34,y=296+(i>>1)*58;tick(g,x+19,y,19);t(g,s,x+50,y+11,32,700,TR)})}},
 {n:'Hai nhu cầu',h:400,ve(g){const p=box(0,0,W,400,28);nen(g,0,0,W,400,28,TR);cat(g,p,()=>{o(g,0,0,560,196,0,DO);o(g,560,0,440,196,0,DEN)});
   t(g,'HỌC LẤY BẰNG LÁI',34,62,38,800,TR);t(g,'A1 A2 B1 B2 C D E',34,132,58,800,TR,'left',500);t(g,'Xe máy, ô tô, xe tải, xe khách',34,174,29,600,TR,'left',500);t(g,'ĐÃ CÓ BẰNG',594,62,38,800,TR);t(g,'Bổ túc tay lái',594,132,56,800,TR,'left',380);t(g,'Lái cho vững tay',594,174,29,600,SANG);
   NG.forEach((s,i)=>{const x=i%2?506:34,y=256+(i>>1)*82;tick(g,x+22,y,22);t(g,s,x+56,y+11,32,700,DEN)})}},
 {n:'Xe theo từng hạng',h:400,ve(g){nen(g,0,0,W,400,28,TR);cat(g,box(0,0,W,400,28),()=>{o(g,0,0,W,228,0,'#4b4f59');for(let i=1;i<4;i++)for(let y=-8;y<228;y+=44)o(g,i*250-3,y,6,26,2,'#ffffffcc')});
   [['moto','A1 A2','#d7372f',52,'Xe máy'],['car','B1 B2','#3770d4',34,'Ô tô con'],['truck','C','#3f8f5a',22.5,'Xe tải'],['bus','D E','#e0912f',17.6,'Xe khách']].forEach(([k,h,m,s,ten],i)=>{const x=i*250;xe(g,k,x+62,114,s,0,m);t(g,h,x+112,112,44,800,TR);t(g,ten,x+112,154,27,600,TR)});
   t(g,'ĐÀO TẠO LÁI XE',32,288,42,800,DO);t(g,'Bổ túc tay lái',968,288,38,800,DEN,'right');NG.forEach((s,i)=>{const x=i%2?512:32,y=322+(i>>1)*46;tick(g,x+17,y,17);t(g,s,x+45,y+11,31,700,DEN)})}},
 {n:'Tối giản, chữ lớn',h:400,ve(g){nen(g,0,0,W,400,28,TR);cat(g,box(0,0,W,400,28),()=>o(g,0,340,W,60,0,DO));t(g,KH,500,381,30,700,TR,'center',930,1);o(g,34,36,10,120,5,DO);t(g,'Học lái xe',66,86,64,800,DEN);t(g,'Bổ túc tay lái',66,150,50,700,DO);t(g,'A1 A2 B1 B2',966,84,56,800,DEN,'right');t(g,'C D E',966,150,56,800,DEN,'right');o(g,34,182,932,3,1,'#dcdfe4');
   [['Trọn gói','không phát sinh'],['Cả tuần','thứ 2 – chủ nhật'],['Giảng viên','nhiều kinh nghiệm'],['1 kèm 1','1 thầy, 1 trò, 1 xe']].forEach(([a,b],i)=>{const x=34+i*240;if(i)o(g,x-14,206,2,108,1,'#dcdfe4');t(g,a,x,250,39,800,DO);t(g,b,x,298,25,600,DEN)})}},
 {n:'Dải rời, thoáng nền',h:396,ve(g){nen(g,0,0,W,92,46,DO);logo(g,48,46,38);t(g,'ĐÀO TẠO LÁI XE',104,63,46,800,TR);t(g,'A1 A2 B1 B2 C D E',958,62,44,800,TR,'right',420);
   NG.forEach((s,i)=>{const x=i%2?506:0,y=108+(i>>1)*96;nen(g,x,y,494,80,18,TR);tick(g,x+42,y+40,22);t(g,s,x+76,y+51,32,700,DEN)});nen(g,0,300,W,92,46,DEN);t(g,'Bổ túc tay lái',44,361,42,800,TR);t(g,'cho người đã có bằng',956,360,34,600,SANG,'right')}},
 {n:'Bảng đối chiếu',h:400,ve(g){nen(g,0,0,W,400,28,TR);cat(g,box(0,0,W,400,28),()=>{o(g,0,0,W,78,0,DEN);[0,1,2,3].forEach(i=>{if(i%2)o(g,0,76+i*65,W,65,0,'#eef0f3')})});t(g,'THẦY HIẾU ĐÀO TẠO LÁI XE',34,54,42,800,TR);t(g,'Bổ túc tay lái',966,53,36,800,'#ff6a75','right');
   [['Hạng bằng','A1, A2, B1, B2, C, D, E'],['Học phí','Trọn gói, không phát sinh'],['Giờ học','Linh hoạt thứ 2 – chủ nhật'],['Giảng viên','Nhiều năm kinh nghiệm'],['Cách dạy','1 thầy – 1 trò – 1 xe']].forEach(([a,b],i)=>{const y=76+i*65;ic(g,['xe','vi','lich','sao','nguoi'][i],60,y+32,40,DO);t(g,a,102,y+44,34,600,XAM);t(g,b,322,y+46,40,800,DEN,'left',644)})}},
 {n:'Có nút gọi',h:400,ve(g){nen(g,0,0,W,400,28,DEN);logo(g,98,96,68);t(g,'ĐÀO TẠO LÁI XE',192,86,60,800,TR);t(g,'A1 A2 B1 B2 C D E',192,144,42,700,SANG);o(g,708,36,258,60,30,TR);t(g,'Bổ túc tay lái',837,77,33,800,DO,'center');
   NG.forEach((s,i)=>{const x=i%2?506:34,y=204+(i>>1)*56;tick(g,x+19,y,19,TR,DO);t(g,s,x+52,y+11,32,600,TR)});cat(g,box(0,0,W,400,28),()=>o(g,0,300,W,100,0,DO));ic(g,'tel',248,350,54,TR);t(g,'Gọi '+SDT_TH,292,369,54,800,TR)}}]})();
