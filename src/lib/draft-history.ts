/** Bounded, immutable undo/redo; branch edits discard redo. */
export type History<T>={past:T[];present:T;future:T[]};
export const historyOf=<T>(present:T):History<T>=>({past:[],present,future:[]});
export function commit<T>(h:History<T>,next:T):History<T>{
 if(JSON.stringify(h.present)===JSON.stringify(next))return h;
 return {past:[...h.past.slice(-19),h.present],present:next,future:[]};
}
export function undo<T>(h:History<T>):History<T>{if(!h.past.length)return h;return {past:h.past.slice(0,-1),present:h.past[h.past.length-1],future:[h.present,...h.future]}}
export function redo<T>(h:History<T>):History<T>{if(!h.future.length)return h;return {past:[...h.past,h.present],present:h.future[0],future:h.future.slice(1)}}
export function fingerprint(v:unknown){let h=2166136261;const s=JSON.stringify(v);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return (h>>>0).toString(16)}
