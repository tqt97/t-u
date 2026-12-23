import type {Settings} from "./studio";
export type DeviceProfile={coarse:boolean;cores:number;memory?:number;saveData?:boolean};
/** Auto prioritizes composition over GPU initialization on touch/low-resource devices. Explicit WebGL still works. */
export function envelopeEngine(e:Settings["effects"],device:DeviceProfile):"css"|"webgl"{
 if(e.openingEngine==="css"||e.opening!=="atelier"||e.motionProfile==="minimal")return "css";
 if(e.openingEngine==="webgl")return "webgl";
 return device.coarse||device.cores<=4||(device.memory!==undefined&&device.memory<=4)||device.saveData?"css":"webgl";
}
export function browserProfile():DeviceProfile{
 const n=navigator as Navigator&{deviceMemory?:number;connection?:{saveData?:boolean}};
 return {coarse:matchMedia("(pointer:coarse)").matches||matchMedia("(max-width:760px)").matches,cores:n.hardwareConcurrency||8,memory:n.deviceMemory,saveData:n.connection?.saveData};
}
