/** Return a genuinely different decodable candidate. Bound traversal even if all shots fail. */
export function nextHealthyShot(count:number,current:number,failed:readonly number[],direction:1|-1):number|null{
 if(count<2)return null;
 const bad=new Set(failed);
 for(let offset=1;offset<count;offset++){
  const candidate=(current+direction*offset+count)%count;
  if(!bad.has(candidate))return candidate;
 }
 return null;
}
