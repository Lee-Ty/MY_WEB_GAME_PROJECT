from playwright.sync_api import sync_playwright
import pathlib,base64,json
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={'width':1300,'height':850}); e=[]
    pg.on('pageerror',lambda x:e.append(str(x))); pg.on('console',lambda m:m.type=='error' and e.append(m.text))
    pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(700)
    pg.evaluate("""()=>{window.base=(road={},light=null,cross=false)=>{S=keepLib({title:'',tip:'',mainId:null,roads:[Object.assign({id:'v1',dir:'v',c:0,a:-100,b:100,lanes:2,solid:20},road)],lights:{},objs:[],vehicles:[],popups:[]});if(cross){S.roads.push({id:'h1',dir:'h',c:0,a:-80,b:80,lanes:2,solid:20,stopStyle:road.stopStyle||'single'});S.lights.v1_h1=Object.assign({on:true,gv:20,gh:20,y:3,ar:1,off:23,num:true},light||{})}migrate()};
     window.run=(vs,sec=25)=>{S.vehicles=vs;S.mainId=vs[0].id;reset();seeking=true;let minV=99,stopY=null;for(let i=0;i<60*sec;i++){step();const m=mainSim();if(m.visible&&T>1&&m.sp<.05&&stopY==null&&!m.done)stopY=[+m.x.toFixed(1),+m.y.toFixed(1),+T.toFixed(1)]}seeking=false;const m=mainSim();return{ev:[...new Set(events.map(x=>x.msg))],stop:stopY,end:[+m.x.toFixed(1),+m.y.toFixed(1)]}}}""")
    def case(name,setup,veh,sec=25): print(name, json.dumps(pg.evaluate(f"()=>{{{setup};return run({veh},{sec})}}"),ensure_ascii=False))
    C=lambda t,pts,o='{}': f"[V('M','{t}','#d33',0,{pts},{o})]"
    # đèn: dừng ở vạch xe máy hoặc vạch ô tô
    for t in ['car','moto']: case(f'motoBox {t}',"base({stopStyle:'motoBox',boxLen:4},null,true)",C(t,"[P(5.25,70),P(5.25,-70,30)]"),15)
    # mũi tên rẽ phải xanh liên tục
    ar="base({},null,true);const up=newHead('auto');up.R=lamp('green',{num:false});S.lights.v1_h1.heads={up}"
    case('arrow: turn right on red',ar,C('car',"[P(5.25,70),P(5.25,13,20,0,'R'),P(9,5.25,12,0,'R'),P(70,5.25,25)]"),18)
    case('arrow: straight must stop',ar,C('car',"[P(5.25,70),P(5.25,-70,25)]"),15)
    # chạy đỏ cố ý
    case('run red',"base({},null,true)",C('car',"[P(5.25,70),P(5.25,-70,25)]","{obey:false}"),15)
    # mũi tên riêng đỏ khi đèn chính xanh
    case('dark=red arrow blocks left',"base({},{off:0},true);const up=newHead('auto');up.L=lamp('red',{num:false});up.dark='red';S.lights.v1_h1.heads={up}",C('car',"[P(1.75,70),P(1.75,13,18,0,'L'),P(-9,-1.75,12,0,'L'),P(-70,-1.75,20)]"),15)
    # vạch tim: đứt bên phải được vượt, đứt bên trái thì không
    ov="[P(1.75,80),P(1.75,45,25,0,'L'),P(-1.75,30,25,0,'L'),P(-1.75,5,25,0,'R'),P(1.75,-10,25,0,'R'),P(1.75,-60,25)]"
    for c in ['mixR','mixL','dash','double']: case(f'overtake center={c}',f"base({{center:'{c}'}})",C('car',ov),22)
    # dải phân cách và làn buýt
    case('cross median',"base({median:'small',medW:1})",C('car',"[P(2.25,60),P(2.25,30,25,0,'L'),P(-2.25,5,25,0,'L'),P(-2.25,-60,25)]"),20)
    case('bus lane car',"base({busA:'outer'})",C('car',"[P(5.25,80),P(5.25,-60,28)]"),12)
    case('bus lane bus',"base({busA:'outer'})",C('bus',"[P(5.25,80),P(5.25,-60,28)]"),12)
    case('lane change dashed w/ signal',"base({lane:'dash'})",C('car',"[P(1.75,70),P(1.75,40,25,0,'R'),P(5.25,15,25,0,'R'),P(5.25,-60,25)]"),18)
    case('lane change solid',"base({lane:'solid'})",C('car',"[P(1.75,70),P(1.75,40,25,0,'R'),P(5.25,15,25,0,'R'),P(5.25,-60,25)]"),18)
    # vạch mắt võng, xương cá
    case('stop in yellow box',"base({});S.objs.push(Object.assign(newArea('yellowbox',5.25,0),{w:3.4,len:10}))",C('car',"[P(5.25,40),P(5.25,0,20,3),P(5.25,-40,20)]"),18)
    case('pass yellow box',"base({});S.objs.push(Object.assign(newArea('yellowbox',5.25,0),{w:3.4,len:10}))",C('car',"[P(5.25,40),P(5.25,-40,20)]"),15)
    case('drive on chevron',"base({});S.objs.push(Object.assign(newArea('chevron',5.25,0),{w:3.4,w2:1,len:14}))",C('car',"[P(5.25,40),P(5.25,-40,20)]"),15)
    # xe nhường người đi bộ
    print('yield ped', json.dumps(pg.evaluate("""()=>{base({});const car=V('M','car','#d33',0,[P(5.25,50),P(5.25,-50,25)]),ped=V('P','ped','#333',0,[P(9,10,5),P(-9,10,5)],{style:'adult'});ped.start=3.2;S.vehicles=[car,ped];S.mainId=car.id;reset();seeking=true;let hit=0,minsp=99;for(let i=0;i<60*20;i++){step();if(overlap(sim[0],sim[1]))hit++;if(sim[0].y<30&&sim[0].y>-5)minsp=Math.min(minsp,sim[0].sp)}seeking=false;return{hit,minKmh:+(minsp*3.6).toFixed(1),carEnd:+sim[0].y.toFixed(1),ev:events.map(x=>x.msg)}}""")))
    # đèn người đi bộ đỏ
    case('ped red light',"base({});const h=newHead('red');h.style='ped';S.objs.push({id:'p1',k:'signal',x:-8,y:10,dir:'right',width:3.6,head:h,ctrl:true,line:false})",C('ped',"[P(-11,10,5),P(10,10,5)]"),12)
    case('ped ignore red',"base({});const h=newHead('red');h.style='ped';S.objs.push({id:'p1',k:'signal',x:-8,y:10,dir:'right',width:3.6,head:h,ctrl:true,line:false})",C('ped',"[P(-11,10,5),P(10,10,5)]","{obey:false}"),12)
    # đèn đặt riêng + thủ công
    case('manual signal R then G',"base({});const h=newHead('manual');h.main.plan=[{t:0,c:'R'},{t:8,c:'G'}];S.objs.push({id:'s1',k:'signal',x:3.5,y:10,dir:'up',width:7,head:h,ctrl:true})",C('car',"[P(5.25,40),P(5.25,-40,25)]"),20)
    # đèn nằm trên xe: điểm giữa bóng đỏ phải còn màu đỏ khi xe tải đứng ngay dưới
    print('light on top', pg.evaluate("""()=>{base({});const h=newHead('red');S.objs.push({id:'s1',k:'signal',x:3.5,y:10,dir:'up',width:7,head:h,ctrl:false});S.vehicles=[V('M','truck','#fff',0,[P(8.4,10),P(8.4,-40,0)])];S.mainId=S.vehicles[0].id;reset();const C=CTRL[0],c={x:C.lx,y:C.ly,z:30};drawScene(ctx,600,600,c,false);const under=[...ctx.getImageData(300,300-1.45*30,1,1).data];drawTop(ctx,600,600,c);const top=[...ctx.getImageData(300,300-1.45*30,1,1).data];return{under,top}}"""))
    u=pg.evaluate("""()=>{const g=og;g.setTransform(1,0,0,1,0,0);g.fillStyle='#53565d';g.fillRect(0,0,1080,1920);const list=[['ped','adult','#d9594c'],['ped','nonla','#3f8f6a'],['ped','child','#e9b431'],['ped','helmet','#3770d4'],['bike','helmet','#2f7fc4'],['bike','nonla','#c9352f'],['bike','child','#25a95a'],['moto',null,'#f2a21c']];const names=list.map(([t,s])=>t=='moto'?'Xe máy (so sánh)':TYPES[t].n+': '+PEDSTYLE[s]);sim=[];list.forEach(([t,s,c],i)=>{const x=(i%4)*270+135,y=Math.floor(i/4)*430+250;g.setTransform(150,0,0,150,x,y);drawVehicle(g,{v:{type:t,style:s,color:c},x:0,y:0,h:-Math.PI/2,wheel:t=='bike'?.35:0,sig:'',s:i*.37+.3,sp:1.5},0);g.setTransform(1,0,0,1,0,0);g.fillStyle='#fff';g.font='bold 20px Arial';g.textAlign='center';g.fillText(names[i],x,y+185)});const c=document.createElement('canvas');c.width=1080;c.height=880;c.getContext('2d').drawImage(og.canvas,0,0,1080,880,0,0,1080,880);return c.toDataURL()}""")
    open('actors.png','wb').write(base64.b64decode(u.split(',')[1]))
    print('errors',e)
