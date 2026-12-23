import type {Settings} from "./studio";
export function playOpeningSound(effects:Settings["effects"]):HTMLAudioElement|null{
 if(!effects.openingSound||!effects.openingSoundVolume)return null;
 const audio=new Audio("/music/open-"+effects.openingSoundStyle+".mp3");audio.volume=effects.openingSoundVolume;
 void audio.play().catch(()=>{});return audio;
}
