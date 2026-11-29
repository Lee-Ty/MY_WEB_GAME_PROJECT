from playwright.sync_api import sync_playwright
import pathlib,base64,subprocess,numpy as np,wave
DUR=16.0
with sync_playwright() as p:
    b=p.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); pg=b.new_page(); pg.goto(pathlib.Path('app.html').resolve().as_uri()); pg.wait_for_timeout(500)
    snd=pg.evaluate("()=>{audioInit();const o={sr:AC.sampleRate};for(const k of ['horn','v'])o[k]=Array.from(synth(k).getChannelData(0));o.fx=S.vehicles.flatMap(v=>v.fx||[]);return o}")
    sr=int(snd['sr']); mix=np.zeros(int(sr*DUR))
    for f in snd['fx']:
        if f['type'] in('horn','v'):
            x=np.array(snd[f['type']])
            if f['type']=='horn': x=np.resize(x,int(sr*f['dur']))
            i=int(sr*f['t']); n=min(len(x),len(mix)-i); mix[i:i+n]+=x[:n]
    with wave.open('mix7.wav','wb') as w:
        w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes())
    ff=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','60','-i','-','-i','mix7.wav','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-shortest','mau7.mp4'],stdin=subprocess.PIPE)
    pg.evaluate("()=>{reset()}")
    for i in range(int(DUR*60)):
        u=pg.evaluate("()=>{step();const m=mainSim(),c={x:m.x,y:m.y-5,z:42};drawScene(og,1080,1920,c,false);drawFx(og,1080,1920,c,1);overlay(og,1080,1920,c);return out.toDataURL('image/jpeg',.92)}")
        ff.stdin.write(base64.b64decode(u.split(',')[1]))
    ff.stdin.close(); ff.wait()
