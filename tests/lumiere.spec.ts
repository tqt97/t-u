import {test,expect} from "@playwright/test";
test("Studio draft, undo, redo, publish and quick visual editing",async({page})=>{
 await page.goto("/studio");await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await page.getByLabel("Theme",{exact:true}).selectOption("rosewater");
 await page.getByRole("button",{name:"Hoàn tác",exact:true}).click();await expect(page.getByLabel("Theme",{exact:true})).toHaveValue("lumiere");
 await page.getByRole("button",{name:"Làm lại",exact:true}).click();await expect(page.getByLabel("Theme",{exact:true})).toHaveValue("rosewater");
 await page.getByRole("button",{name:"Lưu nháp",exact:true}).click();
 await expect(page.getByRole("status")).toContainText("Đã lưu bản nháp");
 await page.goto("/");await expect(page.locator(".wedding-root")).toHaveClass(/theme-lumiere/);
 await page.goto("/studio");await page.getByRole("button",{name:"Thiết kế",exact:true}).click();await expect(page.getByLabel("Theme",{exact:true})).toHaveValue("rosewater");
 await page.getByRole("button",{name:"Xuất bản",exact:true}).click();await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 await page.goto("/");await expect(page.locator(".wedding-root")).toHaveClass(/theme-rosewater/);
 await page.getByRole("button",{name:"Tinh chỉnh giao diện"}).click();const q=page.getByRole("region",{name:"Tinh chỉnh giao diện"});
 await q.getByRole("button",{name:"Xem mẫu màu & chữ"}).click();await expect(q.locator(".quick-visual-preview")).toBeVisible();
 await q.getByLabel("Nhận diện TU").selectOption("minimal");await expect(page.locator(".wedding-root")).toHaveClass(/identity-minimal/);
 await q.getByRole("button",{name:"Lùi một bước"}).click();await expect(page.locator(".wedding-root")).toHaveClass(/identity-signature/);
});

test("audio fade, track switch and silent entry preserve explicit playback intent",async({page})=>{
 await page.goto("/");await page.getByRole("button",{name:"Tinh chỉnh giao diện"}).click();
 const q=page.getByRole("region",{name:"Tinh chỉnh giao diện"});
 await q.getByRole("slider",{name:"Fade nhạc (giây)"}).fill("0.3");
 await q.getByRole("slider",{name:"Âm lượng",exact:true}).fill("0.25");
 await q.getByRole("button",{name:"Nghe thử",exact:true}).click();
 await expect(q.getByRole("button",{name:"Tạm dừng",exact:true})).toBeVisible();
 await expect.poll(()=>page.locator("audio").evaluate(a=>(a as HTMLAudioElement).volume)).toBeCloseTo(.25,1);
 await q.getByLabel("Bản nhạc",{exact:true}).selectOption("/music/vuon-xuan-co-doi.mp3");
 await expect(q.getByRole("button",{name:"Nghe thử",exact:true})).toBeVisible();
 await expect(page.locator("audio")).toHaveAttribute("src","/music/vuon-xuan-co-doi.mp3");
 await q.getByRole("button",{name:"Nghe thử",exact:true}).click();
 await expect(q.getByRole("button",{name:"Tạm dừng",exact:true})).toBeVisible();
 await q.getByRole("button",{name:"Tạm dừng",exact:true}).click();
 await expect(q.getByRole("button",{name:"Nghe thử",exact:true})).toBeVisible();
 await expect(page.locator("audio")).toHaveCount(1);
});
