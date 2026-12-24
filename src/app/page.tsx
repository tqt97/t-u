import WeddingExperience from "@/components/WeddingExperience";
import {getSettings} from "@/lib/studio-server";
import {defaultSettings} from "@/lib/studio";
import type {Metadata} from "next";
export async function generateMetadata():Promise<Metadata>{
 const w=await getSettings().catch(()=>defaultSettings);
 const title="TU — "+w.groom+" & "+w.bride+" — The Wedding Experience";
 return {title,robots:{index:!w.demo,follow:!w.demo},openGraph:{title,description:w.invitation.subtitle,images:[w.hero]}};
}
export default function Page(){return <><link rel="preload" as="fetch" href="/api/settings" crossOrigin="anonymous"/><link rel="preload" as="image" href="/textures/sunlit-stage-mobile.webp" media="(max-width: 600px) and (orientation: portrait)"/><link rel="preload" as="image" href="/textures/sunlit-stage.webp" media="not all and (max-width: 600px) and (orientation: portrait)"/><WeddingExperience initialSettings={defaultSettings}/></>;}
