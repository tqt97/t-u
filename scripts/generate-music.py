"""Render original, simple synthesized piano-like demo music (no sampled recording)."""
import math, wave, array
rate=22050
beat=.68
chords=[(48,55,60,64),(45,52,57,60),(41,48,53,57),(43,50,55,59),(48,55,60,67),(47,55,59,62),(45,52,57,64),(43,50,55,62)]
melody=[72,76,74,72,69,72,76,74,72,69,65,69,71,74,79,76,76,79,81,79,74,71,74,76,72,69,72,76,74,71,67,72]
duration=int(rate*(len(chords)*4*beat+2))
audio=[0.0]*duration
def note(midi,start,amp,length=1.7):
    f=440*2**((midi-69)/12)
    offset=int(start*rate)
    for i in range(min(int(length*rate),duration-offset)):
        t=i/rate
        envelope=(1-math.exp(-t*95))*math.exp(-t*2.5)*min(1,(length-t)*10)
        sample=sum(a*math.sin(2*math.pi*f*k*t) for k,a in [(1,1),(2,.22),(3,.13),(4,.05)])
        audio[offset+i]+=amp*envelope*sample
for j,chord in enumerate(chords):
    for k in range(8):
        note(chord[k%4],(j*4+k*.5)*beat,.10,1.6)
    for k in range(4):
        note(melody[j*4+k],(j*4+k)*beat,.13,1.8)
data=array.array("h",(int(max(-1,min(1,x))*29000) for x in audio))
with wave.open("/tmp/qu-original.wav","wb") as f:
    f.setnchannels(1);f.setsampwidth(2);f.setframerate(rate);f.writeframes(data.tobytes())
