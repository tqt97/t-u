"""Legacy original instrumental test tones (v1.5). No recorded copyrighted song."""
import numpy as np
import subprocess
from pathlib import Path
SR=22050
OUT=Path(__file__).resolve().parents[1]/"public"/"music"
OUT.mkdir(exist_ok=True)
def save(name,y):
    y=np.asarray(y); y=y/(max(1e-7,np.max(np.abs(y))))*.75
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-f","s16le","-ar",str(SR),"-ac","1","-i","pipe:0","-codec:a","libmp3lame","-b:a","56k",str(OUT/(name+".mp3"))],input=(y*32767).astype("<i2").tobytes(),check=True)
def note(midi,duration,kind):
    t=np.arange(int(duration*SR))/SR;f=440*2**((midi-69)/12)
    att=np.minimum(t/.025,1)
    envelope=att*np.exp(-t*(1.5 if kind=="piano" else .9))*np.minimum((duration-t)/.15,1)
    wave=np.sin(2*np.pi*f*t)+.24*np.sin(2*np.pi*f*2*t)+.09*np.sin(2*np.pi*f*3*t)
    return envelope*wave
def piece(name,beat,chords,melody,kind):
    bars=12;duration=bars*4*beat+1.6;y=np.zeros(int(duration*SR))
    def add(start,n,length,volume):
        sig=note(n,length,kind)*volume;i=int(start*SR);n=min(len(sig),len(y)-i)
        if n>0:y[i:i+n]+=sig[:n]
    for b in range(bars):
        ch=chords[b%len(chords)]
        for k in range(8):
            add((b*4+k*.5)*beat,ch[k%len(ch)],beat*1.5,.12)
        add(b*4*beat,ch[0]-12,beat*3.6,.15)
        for k,m in enumerate(melody[b%len(melody)]):
            if m is not None:add((b*4+k)*beat,m,beat*1.4,.23)
    echo=int(.16*SR);y[echo:]+=y[:-echo]*.14
    fade=int(.7*SR);y[:fade]*=np.linspace(0,1,fade);y[-fade:]*=np.linspace(1,0,fade)
    save(name,y)
piece("mai-ben-nhau",.62,[[60,64,67,72],[57,60,64,69],[53,57,60,65],[55,59,62,67]],[[76,74,72, None],[69,72,76,74],[72,69,65, None],[67,71,74,72]],"piano")
piece("thuong-mot-doi",.53,[[62,65,69,74],[58,62,65,70],[65,69,72,77],[60,64,67,72]],[[74,None,77,76],[74,70,65,None],[72,77,79,77],[76,72,67,None]],"acoustic")
piece("ngay-minh-chung-doi",.49,[[65,69,72,77],[62,65,69,74],[58,62,65,70],[60,64,67,72]],[[81,79,77,72],[74,77,81,None],[82,81,77,74],[76,79,77,None]],"piano")
piece("binh-yen-co-nhau",.72,[[55,59,62,67],[52,55,59,64],[60,64,67,72],[57,60,64,69]],[[67,None,71,74],[76,74,71,None],[72,None,76,79],[76,72,69,None]],"ambient")
