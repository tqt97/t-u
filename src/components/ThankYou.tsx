"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {StudioImage as Image} from "./StudioSupport";
import {designClasses,designStyle} from "@/lib/design-tokens";
import {defaultSettings} from "@/lib/studio";
import {loadSettings} from "@/lib/studio-demo";
export default function ThankYou(){
 const [w,setW]=useState(defaultSettings);useEffect(()=>{void loadSettings().then(setW).catch(()=>{})},[]);
 return <main className={"thanks-page "+designClasses(w)} style={designStyle(w)}><Image src={w.closingPhoto} alt="Ảnh cưới" fill priority sizes="100vw" className="object-cover"/><div className="closing-shade"/><div className="thanks-card"><span className="eyebrow">WITH ALL OUR LOVE</span><span className="monogram"><span>{w.monogram[0]}</span><span>{w.monogram.slice(1)}</span></span><h1>Cảm ơn bạn!</h1><p>{w.thankYou.message}</p><h2>{w.groom} &amp; {w.bride}</h2><span>{w.dateLabel}</span><Link className="button light" href="/">Xem lại thiệp</Link>{w.demo&&<small>Trang cảm ơn minh họa</small>}</div></main>
}
