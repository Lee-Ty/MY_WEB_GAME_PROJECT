"""Video 26 — Đèn xanh nhưng phía trước ùn: chờ lối ra thông thoáng."""
from gen_common import *

X, Y = 1.75, 1.75
STOP=13.2
ROADS=[road('v1','v',0,-150,150,lanes=2,solid=18),road('h1','h',0,-150,150,lanes=2,solid=18)]
G=lambda t:{'t':t,'c':'G'}; YEL=lambda t:{'t':t,'c':'Y'}; RED=lambda t:{'t':t,'c':'R'}
LIGHTS={'v1_h1':light([G(0),YEL(7),RED(8),G(13),YEL(20),RED(21),G(25.5),YEL(36),RED(37)],
                       [RED(0)], [RED(0),G(8),RED(13),G(21),RED(26)], [RED(0),G(8),RED(13),G(21),RED(26)])}
OBJS=[obj('S',X,26),obj('S',X,50),obj('crosswalk',0,STOP+2,0,w=18,len=4,style='zebra'),
      obj('crosswalk',0,-STOP-2,0,w=18,len=4,style='zebra'),obj('crosswalk',-STOP-2,0,90,w=18,len=4,style='zebra'),obj('crosswalk',STOP+2,0,90,w=18,len=4,style='zebra')]
COL=['#f2f3f5','#7d8590','#2f5fa8','#22252b','#c9a227','#9aa3ad']
V=[];T2=12.8;T3=25.4

def queue(n,t0,release=None):
    cars=[]
    for i,y in enumerate((-23,-31,-39)):
        if release is None:
            cars.append(park(f'{n}_q{i}',X,y,COL[(i+1)%6],'up',start=t0,name='xe đang chờ phía bên kia nút',stopLamp=False))
        else:
            cars.append(veh(f'{n}_q{i}','xe nối đuôi đang chờ','car',COL[(i+1)%6],t0,
                            [P(X,y,0,wait=2),P(X,y-3,0,go=release),P(X,y-95,30)],end='hide',v0=0,keep=False))
    return cars

def crossflow(n,t0,release):
    # Hai xe dừng trước vùng giao cắt khi xe đỏ đang mắc kẹt giữa nút.
    return [veh(f'{n}_h','xe đi ngang đang phải chờ','car','#2f5fa8',t0,
                [P(-38,-5.25,34),P(-15,-5.25,0,go=release),P(110,-5.25,34)],keep=False),
            veh(f'{n}_m','xe máy đi ngang đang phải chờ','moto','#c62828',t0+.35,
                [P(-34,-1.75,30),P(-15,-1.75,0,go=release),P(110,-1.75,30)],keep=False,style='helmet')]

# TH1: còn đèn xanh nhưng xe phía bên kia không có chỗ thoát; xe đỏ đứng giữa nút.
V += queue('l1',0)
V += crossflow('l1',8.1,20)
V.append(veh('r1','TRƯỜNG HỢP 1: đi vào dù lối ra đang kín','car','#e8503a',0,
             [P(X,72,42),P(X,24,32),P(X,-8,24),P(X,-8,0,go=T2+1),P(X,-95,32)],main=True,keep=False,
             fx=[fx('talk',4.4,1.8,text='Đèn xanh, đi thôi!',style='say',side='tr'),fx('horn',8.8,.8),fx('x',9.4,3.0)]))
P1=10.7

# TH2: xe sau bám theo xe trước, tiến lên chặn vạch qua đường dù hàng xe vẫn chưa nhúc nhích.
V += queue('l2',T2)
V += crossflow('l2',21.0,35)
V.append(veh('r2','TRƯỜNG HỢP 2: bám theo xe trước vào nút','car','#e8503a',T2,
             [P(X,72,40),P(X,25,30),P(X,10,18),P(X,-8,0,go=T3+1),P(X,-95,30)],main=True,keep=False,
             fx=[fx('talk',T2+5.1,1.8,text='Xe trước đi thì mình đi',style='say',side='tr'),fx('horn',T2+8.5,.8),fx('x',T2+9.3,3.0)]))
P2=T2+10.4

# TH3: dừng trước vạch, chờ đợt xe kẹt phía trước thoát rồi mới đi.
V += queue('l3',T3,release=T3+3.2)
V.append(veh('r3','TRƯỜNG HỢP 3: chờ lối ra thông thoáng','car','#e8503a',T3,
             [P(X,72,38),P(X,26,28),P(X,15,0,go=T3+6.8),P(X,-25,26),P(X,-105,35)],main=True,keep=False,
             fx=[fx('talk',T3+4.0,1.8,text='Chờ bên kia thoáng đã',style='think',side='tr'),fx('v',T3+10.2,3.0)]))
P3=T3+11.5;T4=P3+3.8;END=round(T4+6.1,1)
POPS=[pop('p1',P1,3.3,'chSai','✗ TRƯỜNG HỢP 1 SAI','Đèn xanh, nhưng nút chưa thông','Xe kẹt giữa nút giao, cản dòng xe được đèn xanh từ hướng khác.'),
      pop('p2',P2,3.3,'chSai','✗ TRƯỜNG HỢP 2 SAI','Bám đuôi vẫn mắc kẹt','Xe trước đi được không có nghĩa là phía bên kia còn chỗ cho xe bạn.'),
      pop('p3',P3,3.5,'chDung','✓ TRƯỜNG HỢP 3 ĐÚNG','Chờ đến khi có lối ra','Dừng trước vạch, quan sát và chỉ đi khi có thể đi hết nút giao.'),
      pop('p4',T4+.4,5.5,'dark','LUẬT NÓI GÌ?','Đèn xanh vẫn cần quan sát','• Chấp hành tín hiệu và đi đúng làn.\n• Giảm tốc, quan sát khi đến nơi giao nhau.\n• Đừng tiến vào nếu hàng xe phía trước không chừa lối thoát.',law='Luật TTATGTĐB 2024'+LAWNOTE)]
CUTS=[cut('c1',.35,'TRƯỜNG HỢP 1',clear=False),cut('c2',T2,'TRƯỜNG HỢP 2'),cut('c3',T3,'TRƯỜNG HỢP 3'),cut('c4',T4,'LUẬT NÓI GÌ?',clear=False)]
CUES=[cue(0,0,0,38,mode='follow',vid='r1'),cue(T2,0,0,38,mode='follow',vid='r2'),cue(T3,0,0,38,mode='follow',vid='r3')]
ZOOMS=[zoom('z1',1.2,2.0,X,-26,mag=1.7,caption='PHÍA BÊN KIA ĐANG KẸT',color='#ff4d4f',px=72,py=30,size=33),
       zoom('z2',T2+5.2,2.0,X,STOP+2,mag=1.7,caption='ĐỪNG BÁM ĐUÔI',color='#ff4d4f',px=72,py=33,size=33),
       zoom('z3',T3+4.0,2.0,X,STOP+2,mag=1.7,caption='CHỜ LỐI RA THOÁNG',color='#2fd17a',px=72,py=33,size=33)]
S=scene('ĐÈN XANH, PHÍA TRƯỚC ĐANG KẸT?', 'r1',ROADS,LIGHTS,OBJS,V,POPS,CUTS,(T4+.6,[('TH 1',False),('TH 2',False),('TH 3',True)]),CUES,ZOOMS,END,camzoom=38)
S['camera']['offY']=3;S['caseBar']={'on':True}
save(S,ROOT+'/data/video_mau/video26_den_xanh_phia_truoc_un.json')
print('video26',len(V),'xe; mốc',T2,T3,T4,END)

