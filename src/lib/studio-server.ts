import "server-only";
import {defaultSettings,upgradeSettings,type Settings} from "./studio";
import {configured,db} from "./storage";
export async function getSettings():Promise<Settings>{
 if(!configured())return defaultSettings;
 const rows=await (await db("qu_settings?id=eq.1&select=data")).json();
 return rows.length?upgradeSettings(rows[0].data):defaultSettings;
}
export async function audit(action:string,role="owner"){
 if(configured())await db("qu_audit",{method:"POST",body:JSON.stringify({action,role})});
}
