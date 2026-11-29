from playwright.sync_api import sync_playwright
import pathlib
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(); pg.goto(pathlib.Path('app.html').resolve().as_uri())
    print(pg.evaluate("""async()=>{const out={};for(const c of ['avc1.640028','avc1.42E028','vp09.00.40.08','vp8','av01.0.08M.08'])try{out[c]=(await VideoEncoder.isConfigSupported({codec:c,width:1080,height:1920,bitrate:1e7,framerate:60})).supported}catch(e){out[c]='err '+e.message}
     for(const c of ['opus','mp4a.40.2'])try{out[c]=(await AudioEncoder.isConfigSupported({codec:c,sampleRate:48000,numberOfChannels:2,bitrate:160000})).supported}catch(e){out[c]='err'}return out}"""))
    b.close()
