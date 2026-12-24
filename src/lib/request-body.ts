/** Bound actual bytes, not merely Content-Length; malformed JSON stays a 400. */
export class BodyTooLarge extends Error{}
export async function readJson(req:Request,max:number):Promise<unknown>{
 const advertised=Number(req.headers.get("content-length")||0);
 if(advertised>max)throw new BodyTooLarge();
 const reader=req.body?.getReader();if(!reader)throw new SyntaxError("Empty body");
 let bytes=0;const decoder=new TextDecoder("utf-8",{fatal:true});let raw="";
 try{for(;;){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>max){await reader.cancel().catch(()=>{});throw new BodyTooLarge()}raw+=decoder.decode(value,{stream:true})}raw+=decoder.decode()}
 finally{reader.releaseLock()}
 return JSON.parse(raw);
}
