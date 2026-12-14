NG=range(1,6)
import numpy as np,wave,json,sys
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
def rd(f):
    w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768,w.getframerate()
def A(f):
    f=np.maximum(f,1.);a=12194**2*f**4/((f**2+20.6**2)*np.sqrt((f**2+107.7**2)*(f**2+737.9**2))*(f**2+12194**2));return a*1.2589
def aw(x,sr,loa=False):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X=X*A(f)
    if loa:X[f<300]*=.05
    return np.sqrt((np.fft.irfft(X,len(x))**2).mean())
fig,ax=plt.subplots(5,2,figsize=(20,20),gridspec_kw=dict(width_ratios=[2.2,1]))
for k in NG:
    x,sr=rd(f'may_{k}.wav');s=lambda a,b:x[int(a*sr):int(b*sr)]
    rms=lambda y:np.sqrt((y**2).mean())
    r=[]
    for n,a,b in (('đều100',3,15),('không tải',57,61.5),('tăng tốc',62.5,65),('tăng2',67,68.6),('đều80',74,78.5),('popup idle',40,43)):
        y=s(a,b);r.append(f'{n}: rms {rms(y):.4f} A {aw(y,sr):.4f} loaDT {aw(y,sr,1):.4f}')
    e=np.array([rms(x[i:i+2400]) for i in range(0,len(x)-2400,2400)])
    d=np.abs(np.diff(x));print(k,'đỉnh',round(abs(x).max(),3),' | '.join(r),'bước nhảy lớn nhất',round(d.max(),4),'tại',round(d.argmax()/sr,2))
    for c,(a,b) in enumerate(((0,80),(59,74))):
        ax[k-1,c].specgram(s(a,b)+1e-7,NFFT=8192,Fs=sr,noverlap=6000,vmin=-130,vmax=-50,xextent=(a,b));ax[k-1,c].set_ylim(0,3000 if k<5 else 5000);ax[k-1,c].set_title(str(k))
plt.tight_layout();plt.savefig('pho.png',dpi=55)
