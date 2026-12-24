import {chromium,firefox,webkit} from "playwright";
import {mkdir,writeFile} from "node:fs/promises";
const base=process.env.BENCHMARK_URL||"http://127.0.0.1:3003";
const engine=process.env.BENCHMARK_BROWSER||"firefox";
const browserType={chromium,firefox,webkit}[engine];if(!browserType)throw Error("Invalid BENCHMARK_BROWSER");
const browser=await browserType.launch(engine==="chromium"&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH,args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]}:{});
const covers=["gatefold","ribbon","vellum","folio","envelope","heirloom","accordion","curtain","monogram","portrait","direct"];
const results=[];const output=process.env.BENCHMARK_OUTPUT||"docs/opening-benchmark.json";
try{
 for(const viewport of [{width:1280,height:900},{width:390,height:844}]){
  const page=await browser.newPage({viewport,reducedMotion:"no-preference"});
  await page.goto(base);const {settings}=await page.evaluate(async()=>await (await fetch("/api/settings")).json());
  for(const cover of covers){
   const w=structuredClone(settings);w.effects.coverStyle=cover;w.effects.openingEngine="css";w.effects.musicAutoplay=false;w.effects.openingDuration=2.4;w.effects.performancePolicy="auto";
   await page.evaluate(s=>localStorage.setItem("qu-studio-v12",JSON.stringify({settings:s,assets:[],tables:[],ops:[],audit:[],analytics:[]})),w);const startDirect=Date.now();await page.reload();
   if(cover==="direct"){
    await page.locator("#hero-title").waitFor({state:"visible"});await page.locator(".hero").waitFor({state:"visible"});
    results.push({cover,viewport,engine:"direct",configuredMs:0,elapsedMs:Date.now()-startDirect,sampledFrames:0,p95FrameMs:null,slowOver34ms:null});console.log(results.at(-1));continue;
   }
   const open=page.locator(".open-button");await open.waitFor({state:"visible"});
   await page.evaluate(()=>{window.__tuBench={frames:[],start:0,end:0};const handler=()=>{const b=window.__tuBench;b.start=performance.now();let last=b.start;function sample(now){b.frames.push(now-last);last=now;if(document.querySelector(".intro-screen"))requestAnimationFrame(sample);else b.end=now}requestAnimationFrame(sample)};document.querySelector(".open-button").addEventListener("click",handler,{once:true})});
   const begin=Date.now();await open.click();await page.locator(".intro-screen").waitFor({state:"detached",timeout:18000});
   await page.waitForFunction(()=>window.__tuBench?.end>0).catch(()=>{});const sample=await page.evaluate(()=>window.__tuBench);const sorted=sample.frames.slice().sort((a,b)=>a-b);const p95=sorted[Math.floor((sorted.length-1)*.95)]||0;
   results.push({cover,viewport,engine:"css",configuredMs:2400,elapsedMs:sample.end?Math.round(sample.end-sample.start):Date.now()-begin,sampledFrames:sorted.length,p95FrameMs:+p95.toFixed(1),slowOver34ms:sorted.filter(d=>d>34).length});
   console.log(results.at(-1));
  }
  await page.close();
 }
 await mkdir("docs",{recursive:true});await writeFile(output,JSON.stringify({browser:engine,version:browser.version(),environment:"headless local lab; not physical hardware, not Lighthouse",results},null,2)+"\n");
}finally{await browser.close()}
