import math, random, subprocess, wave, sys, numpy as np
from PIL import Image, ImageDraw, ImageFont
W,H,FPS=1080,1920,60; CARY=1330; TOP=4800
def font(s,b=True):
    p=subprocess.check_output(['fc-match','-f','%{file}','DejaVu Sans:bold' if b else 'DejaVu Sans']).decode()
    return ImageFont.truetype(p,s)
def Y(s): return TOP-s
# static world
world=Image.new('RGB',(W,TOP+700),(196,178,150)); d=ImageDraw.Draw(world)
d.rectangle([180,0,900,TOP+700],fill=(78,81,88))
d.rectangle([0,Y(3720),W,Y(3000)],fill=(78,81,88))
R=60
for cx,cs,sx,ss in [(960,2940,-1,1),(120,2940,1,1),(960,3780,-1,-1),(120,3780,1,-1)]:
    kx,ks=cx+sx*R,cs+ss*R
    d.rectangle([min(cx,kx),min(Y(cs),Y(ks)),max(cx,kx),max(Y(cs),Y(ks))],fill=(78,81,88))
    d.ellipse([cx-R,Y(cs)-R,cx+R,Y(cs)+R],fill=(196,178,150))
def seg(x,a,b,w=10,c=(240,240,240)): d.rectangle([x-w//2,Y(b),x+w//2,Y(a)],fill=c)
for a,b in [(-700,2900),(3820,4800)]:
    for x in (531,549): seg(x,a,b,8,(246,194,50))
    for x in (192,888): seg(x,a,b,7)
for s in range(-600,2200,220): seg(720,s,s+120)
seg(720,2200,2900,12)
for s in range(3840,4700,220): seg(360,s,s+120); seg(720,s,s+120)
for s in range(-600,2800,220): seg(360,s,s+120)
d.rectangle([546,Y(2900),888,Y(2880)],fill=(240,240,240))
for x in range(205,885,62):
    d.rectangle([x,Y(2990),x+32,Y(2915)],fill=(240,240,240)); d.rectangle([x,Y(3805),x+32,Y(3730)],fill=(240,240,240))
for s in range(3030,3700,100):
    d.rectangle([40,Y(s+8),110,Y(s)],fill=(78,81,88))
for s in range(3352,3370,16): d.rectangle([0,Y(s+6),150,Y(s)],fill=(246,194,50)); d.rectangle([930,Y(s+6),W,Y(s)],fill=(246,194,50))
def arrow(x,s,right):
    y=Y(s); c=(232,232,232)
    if not right:
        d.rectangle([x-9,y-30,x+9,y+90],fill=c); d.polygon([(x-34,y-30),(x+34,y-30),(x,y-95)],fill=c)
    else:
        d.rectangle([x-30,y-30,x-12,y+90],fill=c); d.rectangle([x-30,y-30,x+22,y-12],fill=c); d.polygon([(x+20,y-52),(x+20,y+10),(x+62,y-21)],fill=c)
for s in (650,1850,2550): arrow(630,s,False); arrow(810,s,True)
random.seed(4)
for s in range(-600,5300,190):
    if 2850<s<3880: continue
    for x in (90,992):
        if random.random()<.5:
            y=Y(s); d.ellipse([x-52,y-42,x+60,y+70],fill=(160,145,120)); d.ellipse([x-58,y-58,x+52,y+52],fill=(79,145,68)); d.ellipse([x-40,y-46,x+20,y+10],fill=(104,170,86))
        else:
            d.rectangle([x-62,Y(s+75),x+70,Y(s-75)],fill=random.choice([(174,82,70),(128,147,160),(160,154,148),(150,66,58)]),outline=(100,80,70),width=4)
def carimg(col):
    k=4; im=Image.new('RGBA',(140*k,240*k)); g=ImageDraw.Draw(im)
    def rr(b,r,f): g.rounded_rectangle([v*k for v in b],r*k,fill=f)
    rr([20,18,128,232],34,(0,0,0,70))
    for x in (12,114): rr([x,82,x+14,100],5,col)
    rr([18,10,122,222],34,col)
    light=tuple(min(255,v+35) for v in col)
    g.polygon([(v*k,w*k) for v,w in [(32,76),(108,76),(98,106),(42,106)]],fill=(24,31,42))
    rr([38,106,102,164],10,light)
    g.polygon([(v*k,w*k) for v,w in [(42,164),(98,164),(106,188),(34,188)]],fill=(24,31,42))
    for x in (30,86): rr([x,13,x+24,23],4,(255,244,190)); rr([x,210,x+24,219],4,(150,20,20))
    return im.resize((140,240),Image.LANCZOS)
red=carimg((222,55,48)); others=[(carimg((236,238,242)),270,1500,-260),(carimg((55,62,74)),450,2600,-230),(carimg((55,112,214)),270,3300,-260),(carimg((236,238,242)),450,4500,-230)]
def ease(u): u=max(0,min(1,u)); return u*u*(3-2*u)
def lanex(s,a,b): return 630+180*ease((s-a)/(b-a))
ARC0=2940; AL=150*math.pi/2
def pose(p,ch):
    if ch[0]>2000 or p<ARC0:
        x=lanex(p,*ch); dx=(lanex(p+3,*ch)-lanex(p-3,*ch))/6
        return x,p,math.degrees(math.atan(dx))
    q=p-ARC0
    if q<AL:
        t=q/150; return 960-150*math.cos(t),ARC0+150*math.sin(t),math.degrees(t)
    return 960+q-AL,ARC0+150,90
def center(img,t,y,f,fill=(255,255,255)):
    g=ImageDraw.Draw(img); g.text((W/2,y),t,font=f,fill=fill,anchor='mm')
def frame(p,ch,t,blink,speed,tag,tagc,mark=None,card=0):
    x,s,ang=pose(p,ch)
    cams=min(s,3090)
    img=world.crop((0,Y(cams)-CARY,W,Y(cams)-CARY+H)).convert('RGBA')
    sy=lambda v: CARY-(v-cams)
    for im,ox,os0,v in others:
        os_=os0+v*t
        # xe nguoc chieu dung truoc vach, khong vao nga tu
        if os0>3700: os_=max(os_,3930)
        r=im.rotate(180); img.alpha_composite(r,(int(ox-70),int(sy(os_)-120))) if -300<sy(os_)<H+300 else None
    car=red.copy()
    if blink and (t*2.6)%1<.55:
        g=ImageDraw.Draw(car)
        for yy in (24,206):
            g.ellipse([102,yy-17,136,yy+17],fill=(255,170,0,90)); g.ellipse([110,yy-9,128,yy+9],fill=(255,184,20))
    r=car.rotate(-ang,resample=Image.BICUBIC,expand=True)
    cy=sy(s); img.alpha_composite(r,(int(x-r.width/2),int(cy-r.height/2)))
    ov=Image.new('RGBA',(W,H)); g=ImageDraw.Draw(ov)
    if mark:
        g.rectangle([0,0,W,H],fill=(180,20,20,int(55*ease(mark[1]*4))) if mark[0]=='x' else (20,150,70,int(25*ease(mark[1]*4))))
    lx=min(x,920)
    g.rounded_rectangle([lx-105,cy-210,lx+105,cy-145],30,fill=(15,17,22,230))
    g.text((lx,cy-178),f'{speed} KM/H',font=font(34),fill='white',anchor='mm')
    g.rounded_rectangle([60,100,1020,330],34,fill=(15,17,22,225))
    g.text((540,170),'MUỐN RẼ PHẢI Ở NGÃ TƯ?',font=font(52),fill='white',anchor='mm')
    g.rounded_rectangle([250,228,830,306],38,fill=tagc)
    g.text((540,267),tag,font=font(40),fill='white',anchor='mm')
    if mark:
        a=ease(mark[1]*4)
        mx,my,rad=x,cy,int(90*(0.6+0.4*a))
        if mark[0]=='v': mx,my=540,960
        col=(225,35,45) if mark[0]=='x' else (30,175,80)
        g.ellipse([mx-rad,my-rad,mx+rad,my+rad],fill=col,outline='white',width=8)
        pts=[[(-38,-38),(38,38)],[(38,-38),(-38,38)]] if mark[0]=='x' else [[(-45,2),(-12,34),(46,-30)]]
        for l in pts: g.line([(mx+a_,my+b_) for a_,b_ in l],fill='white',width=20,joint='curve')
        if mark[0]=='x':
            g.rounded_rectangle([90,1580,990,1710],30,fill=(15,17,22,235))
            g.text((540,1645),'Chuyển làn đè lên vạch liền',font=font(44),fill='white',anchor='mm')
    if card>0:
        o=int((1-ease(card*3))*80)
        g.rounded_rectangle([60,1500+o,1020,1830+o],36,fill=(15,17,22,240),outline=(60,220,120),width=5)
        for i,(txt,sz,c) in enumerate([('MẸO',38,(70,230,130)),('Nhìn mũi tên từ xa',52,'white'),('Bật xi nhan, quan sát gương,',40,'white'),('chuyển làn ở đoạn vạch đứt',40,'white')]):
            g.text((540,[1558,1635,1715,1775][i]+o,),txt,font=font(sz),fill=c,anchor='mm')
    img.alpha_composite(ov); return img.convert('RGB')
def traj(keys,t):
    # keys: (time, position); noi suy muot
    ts=[k[0] for k in keys]; ps=[k[1] for k in keys]
    n=len(ts); m=[(ps[min(i+1,n-1)]-ps[max(i-1,0)])/(ts[min(i+1,n-1)]-ts[max(i-1,0)]) for i in range(n)]
    for i in range(n-1):
        if t<=ts[i+1]:
            h=ts[i+1]-ts[i];u=(t-ts[i])/h
            return (2*u**3-3*u*u+1)*ps[i]+(u**3-2*u*u+u)*h*m[i]+(-2*u**3+3*u*u)*ps[i+1]+(u**3-u*u)*h*m[i+1]
    return ps[-1]
WR=(2300,2680); OK=(1150,1700)
T1,HOLD,T2,END=6.0,2.2,10.0,3.5
pw=lambda t: 700+(2490-700)*(t/T1)
keys=[(0,700),(1.5,1150),(3.5,1700),(5.5,2350),(7,2750),(8.2,2950),(9,3030),(10,3105)]
frames=[]
for i in range(int(T1*FPS)):
    t=i/FPS; frames.append(('a',pw(t),WR,t,pw(t)>2100,30,'✗  CÁCH SAI',(200,40,45),None,0))
for i in range(int(HOLD*FPS)):
    t=i/FPS; frames.append(('a',pw(T1),WR,T1,False,30,'✗  CÁCH SAI',(200,40,45),('x',t),0))
for i in range(int(T2*FPS)):
    t=i/FPS; p=traj(keys,t); sp=30 if t<5 else int(30-15*ease((t-5)/2.2)+7*ease((t-9)/1))
    frames.append(('b',p,OK,t,0.5<t<3.7 or 5.6<t<9.3,sp,'✓  CÁCH ĐÚNG',(25,140,75),None,0))
for i in range(int(END*FPS)):
    t=i/FPS; frames.append(('c',keys[-1][1],OK,T2+t*0,False,22,'✓  CÁCH ĐÚNG',(25,140,75),('v',t),max(t-.3,0)))
# am thanh
SR=48000; au=np.zeros(int(len(frames)/FPS*SR)+SR//2)
def tone(at,fq,dur,vol,sq=False):
    n=int(dur*SR);tt=np.arange(n)/SR;w=np.sin(2*np.pi*fq*tt)
    if sq: w=np.sign(w)*.5
    i=int(at*SR); au[i:i+n]+=w*vol*np.exp(-3*tt/dur)
prev=False
for i,f in enumerate(frames):
    on=f[4] and (f[3]*2.6)%1<.55
    if on!=prev and f[4]: tone(i/FPS,1500 if on else 1100,.035,.25)
    prev=on
tone(T1,160,.6,.6,True)
for k,fq in enumerate((880,1175,1568)): tone(T1+HOLD+T2+k*.13,fq,.5,.3)
with wave.open('a.wav','wb') as w:
    w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(au[:int(len(frames)/FPS*SR)],-1,1)*32767).astype(np.int16).tobytes())
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i','a.wav','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-shortest','-movflags','+faststart','video_mau_chuyen_lan.mp4'],stdin=subprocess.PIPE)
for f in frames: ff.stdin.write(frame(*f[1:]).tobytes())
ff.stdin.close(); ff.wait(); print(len(frames)/FPS,ff.returncode)
