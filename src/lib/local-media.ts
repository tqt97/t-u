/** Keep binary media outside localStorage. IndexedDB persists across browser reloads. */
const database="tu-wedding-media";
function open():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const req=indexedDB.open(database,1);req.onupgradeneeded=()=>req.result.createObjectStore("files");req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}
async function transaction<T>(mode:IDBTransactionMode,fn:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{
 const db=await open();try{return await new Promise((resolve,reject)=>{const tx=db.transaction("files",mode);const req=fn(tx.objectStore("files"));tx.oncomplete=()=>resolve(req.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}finally{db.close()}
}
export const putMedia=(id:string,file:Blob)=>transaction("readwrite",s=>s.put(file,id));
export const getMedia=(id:string)=>transaction("readonly",s=>s.get(id)) as Promise<Blob|undefined>;
export const removeMedia=(id:string)=>transaction("readwrite",s=>s.delete(id));
export const MAX_LOCAL_MEDIA=100_000_000;
export const MAX_WALL_MEDIA=10_000_000;
