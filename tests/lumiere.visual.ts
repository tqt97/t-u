import {test,expect} from "@playwright/test";
import {paperCovers} from "../src/lib/design-tokens";
test("signature stationery desktop and mobile visual regression",async({page,request})=>{
 const {settings}=await (await request.get("/api/settings")).json();settings.effects.musicAutoplay=false;settings.effects.introPetals=false;settings.effects.heroPetals=false;settings.effects.hero="still";
 await page.goto("/");
 for(const cover of paperCovers){
  const w=structuredClone(settings);w.effects.coverStyle=cover;
  await page.evaluate(s=>localStorage.setItem("qu-studio-v12",JSON.stringify({settings:s,assets:[],tables:[],ops:[],audit:[],analytics:[]})),w);await page.reload();
  await expect(page.locator(".intro-screen")).toBeVisible();await page.evaluate(()=>document.fonts.ready);
  await expect(page).toHaveScreenshot(cover+"-desktop.png");
 }
 await page.setViewportSize({width:390,height:844});await page.reload();
 await expect(page.locator(".intro-screen")).toBeVisible();await page.evaluate(()=>document.fonts.ready);
 await expect(page).toHaveScreenshot("accordion-mobile.png");
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();await expect(page.locator(".intro-screen")).toHaveCount(0);
 await expect(page.locator("#hero-title")).toBeVisible();
 await page.evaluate(()=>document.fonts.ready);
 await expect(page).toHaveScreenshot("hero-mobile.png");
 await page.locator("#ceremony").scrollIntoViewIfNeeded();
 await expect(page.locator("#ceremony")).toHaveScreenshot("stationery-mobile.png");
});

test("editorial chapter composition at desktop",async({page,request})=>{
 const {settings}=await (await request.get("/api/settings")).json();settings.effects.musicAutoplay=false;settings.effects.hero="still";settings.effects.introPetals=false;settings.effects.heroPetals=false;
 await page.goto("/");
 await page.evaluate(s=>localStorage.setItem("qu-studio-v12",JSON.stringify({settings:s,assets:[],tables:[],ops:[],audit:[],analytics:[]})),settings);await page.reload();
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();await expect(page.locator(".intro-screen")).toHaveCount(0);
 await page.evaluate(()=>document.fonts.ready);
 for(const selector of ["#home","#couple","#story","#date","#ceremony","#gallery","#rsvp","#gift",".closing"]){
  const el=page.locator(selector);await el.scrollIntoViewIfNeeded();await expect(el).toBeVisible();
  await expect(el).toHaveScreenshot(selector.slice(1)+"-chapter.png",{mask:selector==="#date"?[page.locator(".countdown strong")]:[]});
 }
});
