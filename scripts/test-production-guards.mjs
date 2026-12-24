import assert from "node:assert/strict";
const base=process.env.CHECK_URL||"http://127.0.0.1:3004";
async function check(path,status,options){const r=await fetch(base+path,options);assert.equal(r.status,status,path);assert.equal(r.headers.get("cache-control"),"no-store",path+" cache");console.log("PASS",path,status)}
await check("/api/settings",503);
await check("/api/studio",401);
await check("/api/admin",401);
await check("/api/studio",403,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"publish"})});
await check("/api/admin",403,{method:"POST",headers:{origin:"https://other.invalid","Content-Type":"application/json"},body:JSON.stringify({action:"login",password:"test"})});
await check("/api/media/upload",403,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"prepare"})});
console.log("Production fail-closed checks passed without real Supabase credentials.");
