import {describe,it,expect} from "vitest";
import {frameSummary,returnProgress} from "../src/lib/atelier-motion";
import {defaultSettings,upgradeSettings} from "../src/lib/studio";
describe("Atelier Motion",()=>{
 it("settles continuously and terminates exactly at zero",()=>{expect(returnProgress(.3,0)).toBeCloseTo(.3);expect(returnProgress(.3,1)).toBe(0);expect(returnProgress(.3,.5)).toBeLessThan(.1);expect(returnProgress(.3,-1)).toBeCloseTo(.3)});
 it("calculates nearest rank without nonfinite samples",()=>{expect(frameSummary([16,16,20,40,Infinity,0])).toEqual({frames:4,p50:16,p95:40,slow:1,fps:43});expect(frameSummary([]).p95).toBeNull()});
 it("migrates v2.1 without changing legacy values",()=>{const old=structuredClone(defaultSettings);const effects=old.effects as Partial<typeof old.effects>;delete effects.atelierDetail;delete effects.atelierReturn;delete effects.atelierLight;old.effects.coverStyle="accordion";const next=upgradeSettings(old);expect(next.effects.coverStyle).toBe("accordion");expect(next.effects.atelierDetail).toBe("realistic");expect(next.effects.atelierReturn).toBe(280)});
});
