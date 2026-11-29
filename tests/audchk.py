import sys,subprocess,numpy as np
raw=subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-vn','-af','aresample=async=1:first_pts=0','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
a=np.frombuffer(raw,dtype=np.float32)
for i in range(0,len(a),3200):
    c=a[i:i+3200]
    if len(c)<800: break
    sp=np.abs(np.fft.rfft(c*np.hanning(len(c))));f=np.argmax(sp)*16000/len(c)
    r=np.sqrt(np.mean(c**2))
    print(f'{i/16000:4.1f}s rms={r:.3f} {f:5.0f}Hz' if r>.003 else f'{i/16000:4.1f}s -')
