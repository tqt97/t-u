import {describe,it,expect} from "vitest";
import {defaultSettings,settingsSchema,upgradeSettings} from "../src/lib/studio";
import {defaultTimeline,mapOpeningTime,timeSegment} from "../src/lib/opening-timeline";
import {invitationEngine,qualityBudget,runtimeSettings} from "../src/lib/motion-policy";
import {heroSources,storyboardPlan} from "../src/lib/storyboard";
import {applyDesign,buildThemePackage,readThemePackage} from "../src/lib/theme-package";
describe("Haute Joaillerie v2",()=>{
 it("preserves old designs and adds safe defaults",()=>{
  const old=structuredClone(defaultSettings);
  const e:Partial<typeof old.effects>=old.effects;
  delete e.timeline;delete e.storyboard;delete e.material;delete e.performancePolicy;
  const w=upgradeSettings(old);expect(w.effects.timeline).toEqual(defaultTimeline);expect(w.effects.storyboard).toEqual([]);
 });
 it("maps ordered real phases exactly, clamps boundaries and preserves default choreography",()=>{
  const t={release:35,unfold:65,present:89};
  expect(mapOpeningTime(t,.35)).toBeCloseTo(.24);expect(mapOpeningTime(t,.65)).toBeCloseTo(.56);expect(mapOpeningTime(t,.89)).toBeCloseTo(.82);
  expect(mapOpeningTime(t,0)).toBe(0);expect(mapOpeningTime(t,1)).toBe(1);expect(mapOpeningTime(t,3)).toBe(1);
  expect(timeSegment(t,.4).rate).toBeCloseTo(.32/.3);
  for(let n=0;n<=100;n++)expect(mapOpeningTime(defaultTimeline,n/100)).toBeCloseTo(n/100);
 });
 it("rejects crossing timeline boundaries and duplicate storyboard indices",()=>{
  const w=structuredClone(defaultSettings);w.effects.timeline={release:40,unfold:30,present:80};expect(settingsSchema.safeParse(w).success).toBe(false);
  const copy=structuredClone(defaultSettings);const row=storyboardPlan(copy)[0];copy.effects.storyboard=[row,row];expect(settingsSchema.safeParse(copy).success).toBe(false);
 });
 it("supports alternate meshes with explicit WebGL, and Eco overrides GPU",()=>{
  const e={...defaultSettings.effects,coverStyle:"heirloom" as const,openingEngine:"webgl" as const};const d={coarse:true,cores:4};
  expect(invitationEngine(e,d)).toBe("webgl");expect(invitationEngine({...e,coverStyle:"gatefold"},d)).toBe("webgl");
  expect(invitationEngine({...e,coverStyle:"accordion"},d)).toBe("css");
  expect(invitationEngine({...e,performancePolicy:"eco"},d)).toBe("css");
 });
 it("budgets runtime effects without overwriting saved preferences",()=>{
  const w=structuredClone(defaultSettings),d={coarse:false,cores:2};
  expect(qualityBudget(w.effects,d).level).toBe("eco");expect(runtimeSettings(w,d).effects.petalDensity).toBe(4);expect(w.effects.petalDensity).toBe(8);
  expect(qualityBudget({...w.effects,performancePolicy:"premium"},d).petals).toBe(8);
 });
 it("reorders valid sources and recovers stale indices",()=>{
  const w=structuredClone(defaultSettings);const rows=storyboardPlan(w);w.effects.storyboard=[{...rows[1],duration:4},{...rows[0],focus:"top"},{...rows[0],sourceIndex:8}];
  const plan=storyboardPlan(w);
  expect(plan[0].src).toBe(heroSources(w)[1]);expect(plan[0].duration).toBe(4);expect(plan[1].focus).toBe("top");expect(plan.length).toBe(heroSources(w).length);
 });
 it("round-trips versioned design without wedding data and imports legacy",()=>{
  const w=structuredClone(defaultSettings);w.effects.material="velvet";w.effects.timeline={release:30,unfold:60,present:85};
  const pack=buildThemePackage(w,"Test");expect(pack).not.toHaveProperty("groom");expect(pack.design).not.toHaveProperty("gallery");
  const next=structuredClone(defaultSettings);next.groom="Tên riêng";applyDesign(next,readThemePackage(pack));expect(next.groom).toBe("Tên riêng");expect(next.effects.material).toBe("velvet");expect(next.effects.timeline.release).toBe(30);
  expect(readThemePackage(pack.design)).toEqual(pack.design);expect(()=>readThemePackage({...pack,version:3})).toThrow();
 });
});
