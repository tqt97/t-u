import {describe,it,expect} from "vitest";
import {defaultSettings,settingsSchema,upgradeSettings} from "../src/lib/studio";
import {applyRecipe,recipes} from "../src/lib/experience-recipes";
import {nextHealthyShot} from "../src/lib/cinema-reel";

describe("Maison v1.9",()=>{
 it("reads v1.8 effects without resetting the existing theme",()=>{
  const old=structuredClone(defaultSettings);
  const effects:Partial<typeof old.effects>=old.effects;
  delete effects.stageLighting;delete effects.heroControls;delete effects.heroFocus;
  const next=upgradeSettings(old);
  expect(next.theme).toBe(old.theme);
  expect(next.effects.stageLighting).toBe(defaultSettings.effects.stageLighting);
  expect(next.effects.heroControls).toBe(true);
 });
 it("validates both physical invitations and rejects invalid lighting",()=>{
  for(const coverStyle of ["heirloom","accordion"])expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultSettings.effects,coverStyle}}).success).toBe(true);
  expect(settingsSchema.safeParse({...defaultSettings,effects:{...defaultSettings.effects,stageLighting:"invalid"}}).success).toBe(false);
 });
 it("applies coordinated recipes but preserves names, gallery, film and wedding details",()=>{
  for(const recipe of recipes){
   const next=structuredClone(defaultSettings);
   applyRecipe(next,recipe.id);
   expect(next.effects.coverStyle).toBe(recipe.cover);
   expect(next.theme).toBe(recipe.theme);
   expect(next.gallery).toEqual(defaultSettings.gallery);
   expect(next.events).toEqual(defaultSettings.events);
   expect(next.groom).toBe(defaultSettings.groom);
   expect(next.film).toEqual(defaultSettings.film);
   expect(settingsSchema.safeParse(next).success).toBe(true);
  }
 });
 it("cycles in either direction and never returns a failed or current shot",()=>{
  expect(nextHealthyShot(5,0,[1,2],1)).toBe(3);
  expect(nextHealthyShot(5,0,[],-1)).toBe(4);
  expect(nextHealthyShot(5,4,[],1)).toBe(0);
  expect(nextHealthyShot(3,0,[1,2],1)).toBeNull();
  expect(nextHealthyShot(1,0,[],1)).toBeNull();
 });
});
