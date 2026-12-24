import WeddingExperience from "@/components/WeddingExperience";
import {getSettings} from "@/lib/studio-server";
import {defaultSettings} from "@/lib/studio";
import type {Metadata} from "next";
export async function generateMetadata():Promise<Metadata>{
 const w=await getSettings().catch(()=>defaultSettings);
 const title="TU — "+w.groom+" & "+w.bride+" — The Wedding Experience";
 return {title,robots:{index:!w.demo,follow:!w.demo},openGraph:{title,description:w.invitation.subtitle,images:[w.hero]}};
}
export default function Page(){return <><link rel="preload" as="fetch" href="/api/settings" crossOrigin="anonymous"/><WeddingExperience initialSettings={defaultSettings}/></>;}
