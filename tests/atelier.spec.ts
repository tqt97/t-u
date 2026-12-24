import {test,expect} from "@playwright/test";
test("Atelier controls persist and Performance Lab produces measured frames",async({page})=>{
 await page.goto("/");
 await page.getByRole("button",{name:"Tinh chỉnh giao diện"}).click();
 await page.getByLabel("Optical material engine").selectOption("realistic");
 await page.getByLabel("Ánh sáng vật liệu").fill("90");
 await page.getByLabel("Độ lắng khi thả thiệp").fill("400");
 await page.getByRole("button",{name:/^Lưu/}).last().click();
 await page.goto("/studio");
 await page.getByRole("button",{name:"Performance Lab",exact:true}).click();
 await expect(page.getByLabel("Ánh sáng vật liệu")).toHaveValue("90");
 await expect(page.getByLabel("Độ lắng khi thả thiệp")).toHaveValue("400");
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.getByRole("button",{name:"Đo kiểu này"}).click();
 await expect(page.getByText("Đã hoàn tất.",{exact:false})).toBeVisible({timeout:20000});
 await expect(page.locator(".atelier-lab tbody tr")).toHaveCount(1);
});

test("Atelier controls: short pull returns to closed invitation without opening",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");
 const target=page.getByRole("button",{name:"Chạm tấm thiệp để mở"});
 await expect(target).toBeVisible();
 const box=await target.boundingBox();if(!box)throw Error("No invitation hit target");
 const x=box.x+box.width/2,y=box.y+box.height/2;
 await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+Math.min(20,box.width*.05),y,{steps:4});
 await expect(page.locator(".art-dragging")).toHaveCount(1);
 await page.mouse.up();
 await expect(page.locator(".art-dragging")).toHaveCount(0,{timeout:2000});
 await expect(page.locator(".intro-screen")).toBeVisible();await expect(page.locator(".hero")).toHaveCount(0);
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.locator("#hero-title")).toBeVisible();
});
