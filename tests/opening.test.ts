import {describe,it,expect} from "vitest";
import {openingPose,smoothStep} from "../src/lib/opening-timeline";
import {defaultSettings,upgradeSettings,settingsSchema} from "../src/lib/studio";
describe("v1.4 renderer contract",()=>{
 it("hinge opens before the card is raised and seal is detached",()=>{expect(openingPose(0)).toEqual({seal:0,hinge:0,extract:0,lift:0,dissolve:0});const p=openingPose(.35);expect(p.seal).toBe(1);expect(p.hinge).toBeGreaterThan(0);expect(p.extract).toBe(0);expect(openingPose(1)).toEqual({seal:1,hinge:1,extract:1,lift:1,dissolve:1})});
 it("clamps time safely and has smooth interpolation",()=>{expect(openingPose(-1)).toEqual(openingPose(0));expect(openingPose(3)).toEqual(openingPose(1));expect(smoothStep(0,1,.5)).toBe(.5)});
 it("upgrades v1.3 settings and presets without losing content",()=>{const {openingEngine,webglQuality,webglCamera,webglLighting,webglShadows,webglFps,heroMotion,heroIntensity,heroVignette,heroGrading,heroLetterbox,...old}=defaultSettings.effects;void [openingEngine,webglQuality,webglCamera,webglLighting,webglShadows,webglFps,heroMotion,heroIntensity,heroVignette,heroGrading,heroLetterbox];const migrated=upgradeSettings({...defaultSettings,theme:"emerald",effects:old});expect(migrated.theme).toBe("emerald");expect(migrated.effects.openingEngine).toBe("auto");expect(migrated.effects.heroMotion).toBe("varied")});
 it("rejects invalid renderer and performance parameters",()=>{expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultSettings.effects,webglFps:120}}).success).toBe(false);expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultSettings.effects,heroIntensity:50}}).success).toBe(false)});
});
