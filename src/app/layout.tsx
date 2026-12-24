import type {Metadata} from "next";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "./globals.css";
import "./couture.css";
import "./haute-couture.css";
import "./maison.css";
import "./joaillerie.css";
import "./lumiere.css";
import "./atelier.css";
import {wedding} from "@/config/wedding";
export const metadata:Metadata={
 metadataBase:new URL(process.env.SITE_URL || (process.env.VERCEL_URL ? "https://"+process.env.VERCEL_URL : "http://localhost:3000")),
 manifest:"/manifest.webmanifest",
 title:`TU — ${wedding.groom} & ${wedding.bride} — The Wedding Experience`,
 description:"Trân trọng kính mời bạn đến chung vui cùng chúng mình.",
 openGraph:{
 title:`${wedding.groom} & ${wedding.bride}`,description:"The beginning of our forever",images:[wedding.hero],type:"website"},
 robots:wedding.demo?{index:false,follow:false}:undefined
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="vi"><body>{children}</body></html>;
}
