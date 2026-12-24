"use client";
import {materialProfile} from "@/lib/material-engine";
import {useEffect,useRef} from "react";
import * as THREE from "three";
import type {Settings} from "@/lib/studio";
import {palettes} from "@/lib/design-tokens";
import {openingPose,smoothStep,mapOpeningTime} from "@/lib/opening-timeline";

export interface WebGLInvitationProps{w:Settings;onFinish:()=>void;onFallback:()=>void}
type Disposable={dispose():void};
const W=5.4,H=3.38;
function paperGrain(){
 const c=document.createElement("canvas");c.width=c.height=256;const ctx=c.getContext("2d")!;
 const data=ctx.createImageData(256,256);let seed=359;
 for(let i=0;i<data.data.length;i+=4){seed=(seed*1664525+1013904223)>>>0;const x=i/4%256,y=Math.floor(i/1024);const fiber=(x%4===0||y%5===0)?8:0;const v=239+(seed>>>29)-fiber;data.data[i]=data.data[i+1]=data.data[i+2]=v;data.data[i+3]=255}
 ctx.putImageData(data,0,0);const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;return tx;
}
function cardPrint(w:Settings){
 const c=document.createElement("canvas");c.width=1024;c.height=640;const ctx=c.getContext("2d")!;
 const bg=ctx.createLinearGradient(0,0,1024,640);bg.addColorStop(0,palettes[w.theme].surface);bg.addColorStop(1,palettes[w.theme].paper);ctx.fillStyle=bg;ctx.fillRect(0,0,1024,640);
 const accent=w.invitation.accent;ctx.strokeStyle=accent;ctx.lineWidth=3;ctx.strokeRect(36,36,952,568);ctx.lineWidth=1;ctx.strokeRect(47,47,930,546);
 ctx.fillStyle=w.invitation.accent;ctx.textAlign="center";ctx.fillText("✧",512,117);ctx.font="italic 132px Georgia";ctx.fillText(w.monogram,512,238,650);
 ctx.font="24px Arial";ctx.fillText("THE WEDDING OF",512,320);ctx.fillStyle=palettes[w.theme].primary;ctx.font="italic 66px Georgia";ctx.fillText(w.groom+" & "+w.bride,512,413,860);ctx.font="26px Arial";ctx.fillText(w.dateLabel,512,496,700);ctx.fillStyle=accent;ctx.font="34px Georgia";ctx.fillText("✧",512,552);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;return tx;
}
function stampPrint(text:string){
 const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d")!;
 g.clearRect(0,0,256,256);g.strokeStyle="#f2d5a0";g.lineWidth=2;g.beginPath();g.arc(128,128,96,0,Math.PI*2);g.stroke();g.font="italic 104px Georgia";g.textAlign="center";g.textBaseline="middle";g.shadowColor="#513619";g.shadowOffsetX=2;g.shadowOffsetY=3;g.shadowBlur=2;g.fillStyle="#f6ddb0";g.fillText(text,128,132,170);
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;return tx;
}
function shape(points:readonly [number,number][]){const s=new THREE.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s}

/** A real lit mesh scene; all GPU resources are owned by this mount and disposed on exit. */
export default function WebGLInvitation({w,onFinish,onFallback}:WebGLInvitationProps){
 const host=useRef<HTMLDivElement>(null);
 const callbacks=useRef({onFinish,onFallback});useEffect(()=>{callbacks.current={onFinish,onFallback}},[onFinish,onFallback]);
 useEffect(()=>{
  const target=host.current;if(!target)return;
  let renderer:THREE.WebGLRenderer|undefined,frame=0,ended=false,observer:ResizeObserver|undefined,deadline:ReturnType<typeof setTimeout>|undefined;
  let lossHandler:((event:Event)=>void)|undefined;
  const resources=new Set<Disposable>();const own=<T extends Disposable>(value:T):T=>{resources.add(value);return value};
  const complete=(fallback=false)=>{if(ended)return;ended=true;cancelAnimationFrame(frame);if(deadline)clearTimeout(deadline);(fallback?callbacks.current.onFallback:callbacks.current.onFinish)()};
  const release=()=>{ended=true;cancelAnimationFrame(frame);if(deadline)clearTimeout(deadline);observer?.disconnect();if(renderer&&lossHandler)renderer.domElement.removeEventListener("webglcontextlost",lossHandler);resources.forEach(r=>r.dispose());renderer?.dispose();renderer?.forceContextLoss();renderer?.domElement.remove()};
  try{
   const low=w.effects.webglQuality==="low"||(w.effects.webglQuality==="adaptive"&&(matchMedia("(max-width: 760px)").matches||navigator.hardwareConcurrency<=4));
   const shadow=w.effects.webglShadows&&!low;
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:!low,powerPreference:"high-performance",failIfMajorPerformanceCaveat:false});
   const r=renderer;r.setClearColor(0,0);r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.96;r.shadowMap.enabled=shadow;r.shadowMap.type=THREE.PCFSoftShadowMap;
   const maxRatio=Math.min(devicePixelRatio,low?(w.effects.webglQuality==="low"?1:1.15):1.65);r.domElement.setAttribute("aria-hidden","true");r.domElement.className="invitation-webgl-canvas";
   lossHandler=e=>{e.preventDefault();complete(true)};r.domElement.addEventListener("webglcontextlost",lossHandler);target.appendChild(r.domElement);
   const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,70);
   const palette=getComputedStyle(target);const color=(key:string,fallback:string)=>palette.getPropertyValue(key).trim()||fallback;
   const grain=own(paperGrain());
   const material=w.effects.material;const optics=materialProfile(material);
   const paper=(hex:string,rough=.89)=>own(new THREE.MeshPhysicalMaterial({color:hex,roughness:rough===.89?optics.roughness:rough,metalness:0,map:grain,bumpMap:grain,bumpScale:optics.bump,side:THREE.DoubleSide,sheen:optics.sheen,sheenColor:new THREE.Color(hex),sheenRoughness:.65,clearcoat:optics.coat,clearcoatRoughness:.4}));
   const foil=own(new THREE.MeshPhysicalMaterial({color:color("--gold","#b88959"),metalness:.74,roughness:.31,clearcoat:.25}));
   const cover=w.effects.coverStyle,box=cover==="heirloom",gate=cover==="gatefold",standard=!box&&!gate;
   const back=paper(color("--env-mid","#e4d3b4")),light=paper(color("--env-light","#f5ead5")),middle=paper(color("--env-dark","#c1a77f")),liner=paper(color("--env-mid","#e4d3b4"),.72);
   const mesh=(geometry:THREE.BufferGeometry,material:THREE.Material|THREE.Material[],parent:THREE.Object3D,x=0,y=0,z=0)=>{
    const m=new THREE.Mesh(own(geometry),material);m.position.set(x,y,z);m.castShadow=shadow;m.receiveShadow=shadow;parent.add(m);return m
   };
   const panel=(points:readonly [number,number][],mat:THREE.Material,parent:THREE.Object3D,z:number)=>mesh(new THREE.ExtrudeGeometry(shape(points),{depth:.026,bevelEnabled:true,bevelThickness:.008,bevelSize:.009,bevelSegments:1,steps:1}),mat,parent,0,0,z);
   const envelope=new THREE.Group();scene.add(envelope);
   mesh(new THREE.BoxGeometry(W,H,.05),back,envelope,0,0,0);
   mesh(new THREE.BoxGeometry(W-.06,H-.06,.018),liner,envelope,0,0,.035);
   const card=new THREE.Group();envelope.add(card);const face=own(new THREE.MeshStandardMaterial({map:own(cardPrint(w)),roughness:.82,metalness:0}));
   const cardEdge=paper(palettes[w.theme].line);
   const cardGeo=new THREE.BoxGeometry(W-.46,H-.36,.052,12,10,1);
   const cardPositions=cardGeo.attributes.position;const cardBase=Float32Array.from(cardPositions.array);
   mesh(cardGeo,[cardEdge,cardEdge,cardEdge,cardEdge,face,cardEdge],card);
   card.position.set(0,0,box?.18:.079);
   const sideLeft=new THREE.Group(),sideRight=new THREE.Group();envelope.add(sideLeft,sideRight);
   const lid=new THREE.Group();envelope.add(lid);
   const foilFrame=(parent:THREE.Object3D,width:number,height:number,cx=0,cy=0,z=.1)=>{
    for(const sign of [-1,1]){
     mesh(new THREE.BoxGeometry(width-.24,.024,.008),foil,parent,cx,cy+sign*(height/2-.12),z);
     mesh(new THREE.BoxGeometry(.024,height-.24,.008),foil,parent,cx+sign*(width/2-.12),cy,z);
    }
   };
   if(gate){
    sideLeft.position.set(-W/2,0,.14);sideRight.position.set(W/2,0,.14);
    mesh(new THREE.BoxGeometry(W/2-.018,H,.045),light,sideLeft,W/4,0,0);
    mesh(new THREE.BoxGeometry(W/2-.018,H,.045),light,sideRight,-W/4,0,0);
    foilFrame(sideLeft,W/2,H,W/4,0,.03);foilFrame(sideRight,W/2,H,-W/4,0,.03);
   }
   if(box){
    const velvet=own(new THREE.MeshPhysicalMaterial({color:color("--env-mid","#e9c7cc"),roughness:.98,sheen:1,sheenColor:new THREE.Color(color("--env-light","#f9e0dc")),map:grain}));
    mesh(new THREE.BoxGeometry(W-.26,H-.26,.09),velvet,envelope,0,0,.065);
    for(const sign of [-1,1]){
     mesh(new THREE.BoxGeometry(W,.12,.25),middle,envelope,0,sign*(H/2-.06),.14);
     mesh(new THREE.BoxGeometry(.12,H-.24,.25),middle,envelope,sign*(W/2-.06),0,.14);
    }
    lid.position.set(0,H/2,.34);
    mesh(new THREE.BoxGeometry(W+.035,H+.035,.13),light,lid,0,-H/2,0);
    foilFrame(lid,W,H,0,-H/2,.071);
    const crest=own(new THREE.MeshStandardMaterial({map:own(stampPrint(w.monogram)),transparent:true,depthWrite:false,roughness:.4,metalness:.2}));
    mesh(new THREE.PlaneGeometry(1.35,1.35),crest,lid,0,-H/2,.074).castShadow=false;
   }
   const pocketGroup=new THREE.Group();envelope.add(pocketGroup);pocketGroup.visible=standard;
   panel([[-W/2,H/2],[-W/2,-H/2],[.06,-.2]],light,pocketGroup,.125);
   panel([[W/2,H/2],[W/2,-H/2],[-.06,-.2]],back,pocketGroup,.14);
   panel([[-W/2,-H/2],[W/2,-H/2],[0,.03]],light,pocketGroup,.166);
   const flap=new THREE.Group();flap.position.set(0,H/2,.215);envelope.add(flap);flap.visible=standard;
   panel([[-W/2,0],[W/2,0],[.16,-H*.62],[0,-H*.67],[-.16,-H*.62]],light,flap,0);
   // A subtly darker crease across the actual hinge.
   mesh(new THREE.BoxGeometry(W,.025,.016),middle,flap,0,0,.025);
   const seal=new THREE.Group();seal.position.set(0,-H*.15,.31);envelope.add(seal);seal.visible=!box;
   const wax=own(new THREE.MeshPhysicalMaterial({color:color("--wax-light","#b98c52"),roughness:.38,metalness:.22,clearcoat:.35,clearcoatRoughness:.39}));
   const waxDark=own(new THREE.MeshStandardMaterial({color:color("--wax-dark","#76512b"),roughness:.44,metalness:.25}));
   const outline: [number,number][]=[];for(let i=0;i<72;i++){const a=i/72*Math.PI*2;const rad=.47+.018*Math.sin(a*7)+.012*Math.cos(a*11);outline.push([rad*Math.cos(a),rad*Math.sin(a)])}
   mesh(new THREE.ExtrudeGeometry(shape(outline),{depth:.07,bevelEnabled:true,bevelThickness:.035,bevelSize:.045,bevelSegments:3,steps:1}),wax,seal);
   mesh(new THREE.TorusGeometry(.345,.025,12,48),waxDark,seal,0,0,.115);
   const stamp=own(new THREE.MeshStandardMaterial({map:own(stampPrint(w.invitation.seal)),transparent:true,depthWrite:false,roughness:.4,metalness:.15}));
   mesh(new THREE.PlaneGeometry(.76,.76),stamp,seal,0,0,.142).castShadow=false;
   const floorMat=own(new THREE.ShadowMaterial({opacity:w.effects.atelierDetail==="realistic"?.25:.20}));const floor=mesh(new THREE.PlaneGeometry(30,30),floorMat,scene,0,0,-.22);floor.castShadow=false;floor.receiveShadow=shadow;
   const warm=w.effects.webglLighting!=="neutral",dramatic=w.effects.webglLighting==="dramatic";
   scene.add(new THREE.HemisphereLight(warm?0xfff0dc:0xffffff,0x847569,dramatic ? .95 : 1.35));
   const opticalLight=w.effects.atelierDetail==="realistic"?.72+w.effects.atelierLight/100*.4:1;
   const key=new THREE.DirectionalLight(warm?0xffdfb2:0xffffff,(dramatic?3.5:2.35)*opticalLight);key.position.set(-3.5,4.5,8);key.castShadow=shadow;
   key.shadow.mapSize.set(low?512:1024,low?512:1024);key.shadow.camera.left=-5;key.shadow.camera.right=5;key.shadow.camera.top=5;key.shadow.camera.bottom=-5;key.shadow.bias=-.001;key.shadow.normalBias=.025;key.shadow.radius=3;scene.add(key);
   const rim=new THREE.DirectionalLight(0xffffff,.75);rim.position.set(4,-2,4);scene.add(rim);
   // Fit the complete unfolded object rather than zooming into clipped wings.
   const fitDistance=(width:number,height:number)=>{
    const span=2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2));
    return Math.max(width/(span*cam.aspect),height/span);
   };
   const baseDistance=()=>fitDistance(gate?12.8:6.9,box?9.5:standard?7.4:4.9);
   const coverWidth=target.closest(".tu-paper")?.querySelector<HTMLElement>(".physical-envelope,.couture-art .art-base")?.offsetWidth||0;
   const coverDistance=()=>coverWidth?W*target.clientWidth/(2*Math.tan(THREE.MathUtils.degToRad(cam.fov/2))*cam.aspect*coverWidth):baseDistance();
   const resize=()=>{const width=target.clientWidth,height=target.clientHeight;if(!width||!height)return;cam.aspect=width/height;cam.updateProjectionMatrix();const maxPixels=low?260_000:1_000_000;r.setPixelRatio(Math.min(maxRatio,Math.sqrt(maxPixels/(width*height))));r.setSize(width,height,false)};resize();observer=new ResizeObserver(resize);observer.observe(target);
   const duration=w.effects.openingDuration*1000;let start=performance.now();let last=-Infinity;let slowFrames=0;let adapted=false;let previousBend=-1;
   const draw=(now:number)=>{
    if(ended)return;
    try{
     const raw=Math.min(1,(now-start)/duration),t=mapOpeningTime(w.effects.timeline,raw);const pose=openingPose(t);
     if(now-last>=1000/w.effects.webglFps-2||t===1){
      if(last!==-Infinity&&now-last>80)slowFrames++;else slowFrames=Math.max(0,slowFrames-1);
      if(!adapted&&w.effects.webglQuality==="adaptive"&&slowFrames>=4){adapted=true;r.setPixelRatio(Math.max(.45,r.getPixelRatio()*.75));r.setSize(target.clientWidth,target.clientHeight,false);r.shadowMap.enabled=false;}
      last=now;
      const framing=smoothStep(.04,.55,t);
      const base=THREE.MathUtils.lerp(coverDistance(),baseDistance(),framing),stationary=w.effects.openingCamera==="static",orbit=!stationary&&w.effects.webglCamera==="orbit",top=!stationary&&w.effects.webglCamera==="overhead";
      envelope.rotation.set(top?0:-.09*(1-pose.lift),orbit ? .12*Math.sin(t*Math.PI):0,-.035*(1-pose.extract));
      seal.position.set(.28*pose.seal,-H*.15+.35*pose.seal,.31+.85*pose.seal);seal.rotation.z=pose.seal*.4;seal.scale.setScalar(1-.16*pose.seal);seal.visible=!box&&pose.seal<.98;
      flap.rotation.x=-Math.PI*.98*pose.hinge;
      sideLeft.rotation.y=-Math.PI*.92*pose.hinge;sideRight.rotation.y=Math.PI*.92*pose.hinge;
      lid.rotation.x=-Math.PI*.86*pose.hinge;
      card.position.y=standard?2.35*pose.extract-.62*pose.lift:box?.25*pose.extract:0;
      card.position.z=(box?.18:.079)+(standard?.67:.95)*pose.lift;
      card.rotation.x=-.04*pose.lift;
      const bend=.12*Math.sin(Math.PI*pose.extract)*(1-pose.lift);
      if(Math.abs(previousBend-bend)>.002){for(let i=0;i<cardPositions.count;i++){const y=cardBase[i*3+1];cardPositions.setZ(i,cardBase[i*3+2]+bend*(y/(H/2))**2)}cardPositions.needsUpdate=true;cardGeo.computeVertexNormals();previousBend=bend;}
      const dolly=stationary||!standard?1:1-.06*smoothStep(.02,.33,t)+.1*pose.extract-.04*pose.lift;
      const aimY=standard?.55*pose.extract+.55*pose.lift:box?1.35*pose.hinge:0;
      cam.position.set(orbit?1.45*Math.sin(t*Math.PI):top?0:.48*(1-pose.lift),top?aimY:aimY-.30*(1-pose.lift),base*dolly);
      cam.lookAt(0,aimY,0);
      r.render(scene,cam);target.dataset.rendered="true";
     }
     if(t===1){complete();return}frame=requestAnimationFrame(draw);
    }catch{complete(true)}
   };
   draw(start);start=performance.now();if(!ended){target.parentElement?.classList.add("is-active");deadline=setTimeout(()=>complete(),duration+1600)}
  }catch{complete(true)}
  return release;
 },[w]);
 return <div className="webgl-opening" data-engine="webgl" data-cover={w.effects.coverStyle} data-quality={w.effects.webglQuality}><div className="webgl-scene" ref={host}/><div className="webgl-opening-caption"><span>{w.monogram}</span><small>THE WEDDING INVITATION</small></div><button className="webgl-skip button outline" onClick={onFinish}>Bỏ qua hiệu ứng</button></div>;
}
