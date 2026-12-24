import {test,expect} from "@playwright/test";
import {paperCovers} from "../src/lib/design-tokens";
test("first themed frame, invitation, ceremony and gallery",async({page})=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/");
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-lumiere/);
 await expect(page.locator(".hero")).toHaveCount(0);
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.locator(".intro-screen")).toHaveCount(0);
 await expect(page.locator("#hero-title")).toBeVisible();
 await expect(page.locator(".stationery-rsvp-slip")).toBeVisible();
 await page.getByRole("button",{name:"Xem Ảnh mẫu cặp đôi trong khu vườn"}).click();
 await expect(page.getByRole("dialog")).toBeVisible();
 await page.getByRole("button",{name:"Ảnh sau"}).click();
 await expect(page.getByText("2 / 4")).toBeVisible();
 await page.getByRole("button",{name:"Đóng album"}).click();
 expect(errors).toEqual([]);
});
test("mobile layout, old settings preserved, all seven CSS covers",async({page,request})=>{
 await page.setViewportSize({width:360,height:800});
 const {settings}=await (await request.get("/api/settings")).json();
 await page.goto("/");
 for(const cover of paperCovers){
  const w=structuredClone(settings);w.theme="rose";w.effects.coverStyle=cover;w.effects.openingEngine="css";w.effects.musicAutoplay=false;
  await page.evaluate(s=>localStorage.setItem("qu-studio-v12",JSON.stringify({settings:s,assets:[],tables:[],ops:[],audit:[],analytics:[]})),w);
  await page.reload();
  await expect(page.locator(".wedding-root")).toHaveClass(/theme-rose/);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
  await expect(page.locator("#hero-title")).toBeVisible();
  await expect(page.locator(".intro-screen")).toHaveCount(0);
 }
});
