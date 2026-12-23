"use client";
import {useEffect,useState} from "react";
import {getMedia} from "@/lib/local-media";
export function useMediaSource(src:string){
 const [resolved,setResolved]=useState<{src:string;url:string}|null>(null);
 useEffect(()=>{if(!src.startsWith("local-media:"))return;let active=true,url="";void getMedia(src.slice(12)).then(blob=>{if(active&&blob){url=URL.createObjectURL(blob);setResolved({src,url})}}).catch(()=>{});return()=>{active=false;if(url)URL.revokeObjectURL(url)}},[src]);
 return src.startsWith("local-media:")?(resolved?.src===src?resolved.url:""):src;
}
