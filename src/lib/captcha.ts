import "server-only";
export async function verifyCaptcha(token:unknown){
 const secret=process.env.TURNSTILE_SECRET_KEY;if(!secret)return true;
 if(typeof token!=="string"||!token||token.length>2048)return false;
 try{const r=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:new URLSearchParams({secret,response:token})});const body=await r.json();return body.success===true}catch{return false}
}
