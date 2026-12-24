import type {Settings} from "./studio";
export type DeviceProfile={coarse:boolean;cores:number;memory?:number;saveData?:boolean;effectiveType?:string;reducedMotion?:boolean;slowFrames?:boolean};
/** Auto prioritizes composition over GPU initialization on touch/low-resource devices. Explicit WebGL still works. */
export function envelopeEngine(e:Settings["effects"],device:DeviceProfile):"css"|"webgl"{
 if(e.openingEngine==="css"||e.opening!=="atelier"||e.motionProfile==="minimal")return "css";
 if(e.openingEngine==="webgl")return "webgl";
 return device.coarse||device.cores<=4||(device.memory!==undefined&&device.memory<=4)||device.saveData?"css":"webgl";
}
export function browserProfile():DeviceProfile{
 const n=navigator as Navigator&{deviceMemory?:number;connection?:{saveData?:boolean;effectiveType?:string}};
 return {coarse:matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:760px)").matches,cores:n.hardwareConcurrency||8,memory:n.deviceMemory,saveData:n.connection?.saveData,effectiveType:n.connection?.effectiveType,reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches};
}

export const supportsPhysicalWebGL=(cover:Settings["effects"]["coverStyle"])=>["envelope","gatefold","heirloom"].includes(cover);
export function invitationEngine(e:Settings["effects"],device:DeviceProfile):"css"|"webgl"{
 if(device.reducedMotion||!supportsPhysicalWebGL(e.coverStyle)||e.performancePolicy==="eco"||(e.performancePolicy==="auto"&&(device.slowFrames||device.saveData||["slow-2g","2g"].includes(device.effectiveType||""))))return "css";
 if(e.coverStyle!=="envelope"&&e.openingEngine==="auto"&&e.performancePolicy!=="premium")return "css";
 return envelopeEngine(e,device);
}
/** Runtime quality budget; never write this decision into saved settings. */
export function qualityBudget(e:Settings["effects"],device:DeviceProfile){
 const constrained=device.cores<=4||(device.memory!==undefined&&device.memory<=4)||Boolean(device.saveData)||Boolean(device.slowFrames)||["slow-2g","2g"].includes(device.effectiveType||"");
 const eco=e.performancePolicy==="eco"||(e.performancePolicy==="auto"&&constrained);
 return {level:eco?"eco":e.performancePolicy==="premium"?"premium":"balanced",petals:device.reducedMotion?0:eco?Math.min(e.petalDensity,4):e.petalDensity,heroIntensity:device.reducedMotion?0:eco?Math.min(e.heroIntensity,3):e.heroIntensity,webglQuality:eco?"low":e.webglQuality} as const;
}
export function runtimeSettings(w:Settings,device:DeviceProfile):Settings{
 const b=qualityBudget(w.effects,device);
 return {...w,effects:{...w.effects,petalDensity:b.petals,heroIntensity:b.heroIntensity,webglQuality:b.webglQuality,webglFps:b.level==="eco"?30:w.effects.webglFps}};
}
