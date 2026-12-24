import {test,expect,type Page} from "@playwright/test";
async function useEnvelope(page:Page){
 await page.evaluate(async()=>{const {settings}=await (await fetch("/api/settings")).json();settings.effects.coverStyle="envelope";localStorage.setItem("qu-studio-v12",JSON.stringify({settings,assets:[],tables:[],ops:[],audit:[],analytics:[]}))});
 await page.reload();
}

import QRCode from "qrcode";
import {Workbook} from "exceljs";
test("invitation, gallery, music, RSVP and guestbook demo",async({page})=>{
 const errors:string[]=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/?guest=Anh%20Minh");
 await expect(page.getByRole("heading",{name:"Anh Minh"})).toBeVisible();
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.getByRole("heading",{name:"Quốc Tuấn & Kiều Uyên",exact:true,level:1})).toBeVisible();
 await expect(page.getByRole("button",{name:/nhạc nền/})).toBeVisible();
 const music=page.getByRole("button",{name:/nhạc nền/});
 if(await music.getAttribute("aria-pressed")!=="true")await music.click();
 await expect(music).toHaveAttribute("aria-pressed","true");
 await music.click();await expect(music).toHaveAttribute("aria-pressed","false");
 await page.getByRole("button",{name:"Xem Ảnh mẫu cặp đôi trong khu vườn"}).click();
 await expect(page.getByRole("dialog")).toBeVisible();
 await page.getByRole("button",{name:"Ảnh sau"}).click();
 await expect(page.getByText("2 / 4")).toBeVisible();
 await page.getByRole("button",{name:"Đóng album"}).click();
 await expect(page.getByRole("dialog")).not.toBeVisible();
 await page.getByRole("button",{name:"Gửi xác nhận"}).click();
 await expect(page.getByText("Đã lưu xác nhận trên thiết bị (demo).")).toBeVisible();
 const guestbook=page.locator(".guestbook");
 await guestbook.getByLabel("Họ và tên").fill("Anh Minh");
 await guestbook.getByRole("textbox",{name:"Lời chúc",exact:true}).fill("Chúc hai bạn mãi hạnh phúc!");
 await guestbook.getByRole("button",{name:"Gửi lời chúc"}).click();
 await expect(guestbook.getByText("Chúc hai bạn mãi hạnh phúc!",{exact:false})).toBeVisible();
 await page.reload();await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.getByText("Chúc hai bạn mãi hạnh phúc!",{exact:false})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
 expect(errors).toEqual([]);
});
test("API validation and demo mode",async({request})=>{
 expect((await request.post("/api/rsvp",{data:{name:"A",attending:"yes",count:0}})).status()).toBe(400);
 expect((await request.post("/api/guestbook",{data:{name:"Anh Minh",message:""}})).status()).toBe(400);
 expect(await (await request.get("/api/guestbook")).json()).toEqual({mode:"demo",wishes:[]});
});

test("admin creates QR, token RSVP is capped, updated, revoked; wish moderation",async({page})=>{
 await page.goto("/admin");
 await page.getByLabel("Tên khách mời").fill("Khách VIP");
 await page.getByLabel("Số khách tối đa").selectOption("2");
 await page.getByRole("button",{name:"Tạo thiệp",exact:true}).click();
 await expect(page.getByRole("img",{name:"QR thiệp mời"})).toBeVisible();
 const link=await page.getByRole("textbox",{name:"Đường dẫn thiệp"}).inputValue();
 expect(new URL(link).searchParams.get("invite")).toHaveLength(64);
 await page.goto(link);
 await expect(page.getByRole("heading",{name:"Khách VIP"})).toBeVisible();
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.getByLabel("Số người tham dự").locator("option")).toHaveCount(2);
 await page.getByLabel("Số người tham dự").selectOption("2");
 await page.getByRole("button",{name:"Gửi xác nhận"}).click();
 await expect(page.getByText("Đã lưu xác nhận trên thiết bị (demo).")).toBeVisible();
 await page.getByLabel("Số người tham dự").selectOption("1");
 await page.getByRole("button",{name:"Gửi xác nhận"}).click();
 const guestbook=page.locator(".guestbook");
 await guestbook.getByLabel("Họ và tên").fill("Khách VIP");
 await guestbook.getByRole("textbox",{name:"Lời chúc",exact:true}).fill("Chúc mừng hai bạn!");
 await guestbook.getByRole("button",{name:"Gửi lời chúc"}).click();
 await expect(guestbook.getByText("Chúc mừng hai bạn!",{exact:false})).toBeVisible();
 await page.goto("/admin");
 await page.getByRole("button",{name:"RSVP",exact:true}).click();
 await expect(page.locator("tbody tr")).toHaveCount(1);
 await expect(page.locator("tbody tr td").nth(2)).toHaveText("1");
 await page.getByRole("button",{name:"Lời chúc",exact:true}).click();
 await page.getByRole("button",{name:"Ẩn",exact:true}).click();
 await expect(page.getByRole("button",{name:"Duyệt",exact:true})).toBeVisible();
 await page.getByRole("button",{name:"Khách mời",exact:true}).click();
 page.once("dialog",d=>d.accept());
 await page.getByRole("button",{name:"Thu hồi",exact:true}).click();
 await expect(page.getByRole("cell",{name:"Thu hồi",exact:true})).toBeVisible();
 await page.goto(link);
 await expect(page.getByText("Thiệp riêng không hợp lệ. Bạn vẫn có thể xem nội dung công khai.")).toBeVisible();
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.getByRole("button",{name:"Gửi xác nhận"})).toBeDisabled();
 await expect(page.getByText("Chúc mừng hai bạn!",{exact:false})).toHaveCount(0);
 await expect(page.getByRole("heading",{name:"Hộp mừng cưới"})).toBeVisible();
 await page.goto("/thank-you");
 await expect(page.getByRole("heading",{name:"Cảm ơn bạn!"})).toBeVisible();
});

test("Studio publishes fullscreen invitation, imports guests, seats and check-in",async({page})=>{
 await page.goto("/");
 await expect(page.locator(".intro-photo")).toHaveCount(0);
 await expect(page.locator(".intro-screen img")).toHaveCount(0);
 await expect(page.locator(".intro-screen")).toBeVisible();
 await page.goto("/studio");
 await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await page.getByLabel("Theme",{exact:true}).selectOption("emerald");
 await page.getByLabel("Dấu sáp",{exact:true}).fill("QT");
 await page.getByRole("button",{name:"Xuất bản",exact:true}).click();
 await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 await page.goto("/");
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-emerald/);
 await expect(page.locator(".art-medallion")).toHaveText("QT");
 await expect(page.locator(".intro-screen img")).toHaveCount(0);
 await page.goto("/studio");
 await page.getByRole("button",{name:"Khách & Import"}).click();
 await page.getByLabel("Import CSV hoặc Excel").setInputFiles({name:"guests.csv",mimeType:"text/csv",buffer:Buffer.from("name,max_guests,segment\nAnh Nam,2,Bạn bè")});
 await page.getByRole("button",{name:"Import 1 khách"}).click();
 await expect(page.getByText("Anh Nam",{exact:true})).toBeVisible();
 await page.getByRole("button",{name:"Bàn tiệc",exact:true}).click();
 await page.getByLabel("Tên bàn").fill("Bàn VIP");
 await page.getByLabel("Sức chứa").fill("2");
 await page.getByRole("button",{name:"Tạo bàn"}).click();
 await expect(page.getByRole("heading",{name:"Bàn VIP"})).toBeVisible();
 await page.getByLabel("Bàn Anh Nam").selectOption({label:"Bàn VIP"});
 await expect(page.getByText("2 / 2 chỗ")).toBeVisible();
 const token=await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem("qu-admin-v11")!);return d.tokens[d.invitations[0].id]});
 await page.goto("/check-in");
 await page.getByLabel("Ảnh QR").setInputFiles({name:"invite.png",mimeType:"image/png",buffer:await QRCode.toBuffer("https://example.com/?invite="+token)});
 await expect(page.getByLabel("Link hoặc token")).toHaveValue("https://example.com/?invite="+token);
 await page.getByLabel("Số người đến").fill("2");
 await page.getByRole("button",{name:"Xác nhận check-in"}).click();
 await expect(page.getByRole("status")).toContainText("Check-in thành công: Anh Nam");
 await page.getByRole("button",{name:"Xác nhận check-in"}).click();
 await expect(page.getByRole("status")).toContainText("Đã check-in");
 await page.goto("/studio");await page.getByRole("button",{name:"Audit Log"}).click();
 await expect(page.getByRole("cell",{name:"checkin",exact:true})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
});

test("Studio media upload and moderated photo wall",async({page})=>{
 await page.goto("/studio");
 await page.getByRole("button",{name:"Media",exact:true}).click();
 await page.getByLabel("Ảnh, video MP4 hoặc âm thanh (tối đa 100 MB)").setInputFiles("public/images/hero.webp");
 await page.getByRole("button",{name:"Tải lên",exact:true}).click();
 await expect(page.getByText("hero.webp",{exact:true})).toBeVisible();
 await page.getByRole("button",{name:"Nội dung",exact:true}).click();
 await page.getByLabel("Ảnh Hero",{exact:true}).selectOption({label:"hero.webp"});
 await page.getByRole("button",{name:"Xuất bản",exact:true}).click();
 await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 await page.goto("/");
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 const wall=page.locator("#photo-wall");
 await wall.getByLabel("Chọn ảnh (tối đa 10 MB)").setInputFiles("public/images/walk.webp");
 await wall.getByLabel("Chú thích").fill("Ảnh kỷ niệm");
 await wall.getByRole("button",{name:"Gửi ảnh"}).click();
 await expect(wall.getByRole("status")).toHaveText("Ảnh đã gửi, đang chờ duyệt.");
 await page.goto("/studio");
 await page.getByRole("button",{name:"Photo Wall",exact:true}).click();
 await page.getByRole("button",{name:"Duyệt ảnh",exact:true}).click();
 await expect(page.getByText("Đã duyệt",{exact:true})).toBeVisible();
 await page.goto("/");
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.locator("#photo-wall").getByText("Ảnh kỷ niệm",{exact:true})).toBeVisible();
});

test("Excel XLSX import",async({page})=>{
 const wb=new Workbook(),sheet=wb.addWorksheet("Guest");sheet.addRow(["name","max_guests","segment"]);sheet.addRow(["Chị Lan",1,"Nhà gái"]);
 const bytes=await wb.xlsx.writeBuffer();
 await page.goto("/studio");await page.getByRole("button",{name:"Khách & Import"}).click();
 await page.getByLabel("Import CSV hoặc Excel").setInputFiles({name:"guests.xlsx",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",buffer:Buffer.from(bytes)});
 await page.getByRole("button",{name:"Import 1 khách"}).click();
 await expect(page.getByText("Chị Lan",{exact:true})).toBeVisible();
});

test("TU physical envelope, theme presets, effects and no early portraits",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");await useEnvelope(page);await expect(page.locator(".wax-seal")).toHaveText("TU");await expect(page.locator(".tu-intro img")).toHaveCount(0);await expect(page.locator(".physical-flap")).toBeVisible();
 await expect(page.locator(".tu-petals i")).toHaveCount(await page.evaluate(()=>{const n=navigator as Navigator&{deviceMemory?:number;connection?:{saveData?:boolean}};return n.hardwareConcurrency<=4||(n.deviceMemory!==undefined&&n.deviceMemory<=4)||n.connection?.saveData?4:8}));
 await page.goto("/studio");await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await page.getByLabel("Theme",{exact:true}).selectOption("rose");await page.getByLabel("Kiểu mở").selectOption("instant");
 await page.getByLabel("Hiệu ứng Hero").selectOption("still");await page.getByLabel("Loại cánh hoa").selectOption("none");
 await page.getByLabel("Tên thiết kế").fill("Blush Sample");
 await page.getByRole("button",{name:"Lưu thiết kế"}).click();
 await page.getByRole("button",{name:"Xuất bản"}).click();await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 await page.reload();await page.getByRole("button",{name:"Thiết kế",exact:true}).click();await expect(page.getByText("Blush Sample · Blush Romance")).toBeVisible();
 await page.getByLabel("Theme",{exact:true}).selectOption("noir");await page.getByRole("button",{name:"Áp dụng",exact:true}).click();await expect(page.getByLabel("Theme",{exact:true})).toHaveValue("rose");
 await page.goto("/");await expect(page.locator(".wedding-root")).toHaveClass(/theme-rose/);await expect(page.locator(".tu-petals")).toHaveCount(0);
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();await expect(page.locator("#hero-title")).toBeVisible();await expect(page.locator(".cinema-shot")).toHaveCount(0);await expect(page.locator(".hero-film")).toHaveCount(0);
});

test("local media larger than 2MB persists outside localStorage",async({page})=>{
 await page.goto("/studio");await page.getByRole("button",{name:"Media",exact:true}).click();
 const bytes=Buffer.alloc(3_000_000);bytes.write("ftyp",4);
 await page.getByLabel("Ảnh, video MP4 hoặc âm thanh (tối đa 100 MB)").setInputFiles({name:"storage-fixture.mp4",mimeType:"video/mp4",buffer:bytes});
 await page.getByRole("button",{name:"Tải lên",exact:true}).click();
 await expect(page.getByText("storage-fixture.mp4",{exact:true})).toBeVisible();
 const stored=await page.evaluate(async()=>{const d=JSON.parse(localStorage.getItem("qu-studio-v12")!);const asset=d.assets.find((a:{name:string})=>a.name==="storage-fixture.mp4");const size=await new Promise<number>((resolve,reject)=>{const r=indexedDB.open("tu-wedding-media",1);r.onsuccess=()=>{const db=r.result;const q=db.transaction("files").objectStore("files").get(asset.id);q.onsuccess=()=>{resolve(q.result.size);db.close()};q.onerror=reject};r.onerror=reject});return {size,url:asset.url,length:JSON.stringify(d).length}});
 expect(stored.size).toBe(3_000_000);expect(stored.url).toMatch(/^local-media:/);expect(stored.length).toBeLessThan(20_000);
 await page.reload();await page.getByRole("button",{name:"Media",exact:true}).click();await expect(page.getByText("storage-fixture.mp4",{exact:true})).toBeVisible();
});

test("real motion opens via wax seal and cinematic shot changes",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/studio");await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await page.getByLabel("Kiểu màn hình mở").selectOption("envelope");await page.getByLabel("Engine mở thiệp").selectOption("css");await page.getByLabel("Thời gian mở (giây)").fill("1.2");await page.getByLabel("Thời gian một góc quay (giây)").fill("5");
 await page.getByRole("button",{name:"Xuất bản"}).click();await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 await page.goto("/");await page.getByRole("button",{name:"Chạm dấu sáp để mở thiệp"}).click();
 await expect(page.locator(".physical-envelope")).toHaveClass(/is-opening/);
 await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:20000});
 await expect(page.locator("#hero-title")).toBeVisible({timeout:15000});
 await expect(page.locator(".cinema-shot.current")).toHaveClass(/shot-0/);
 await expect(page.locator(".cinema-shot.current")).toHaveClass(/shot-1/,{timeout:10000});
 await page.getByRole("button",{name:"Dừng hiệu ứng"}).click();
 await expect(page.locator(".cinema-stage")).toHaveClass(/paused/);
});

test("Three.js loads only on opening, renders real canvas and releases it",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 const scripts:string[]=[];page.on("request",r=>{if(r.resourceType()==="script")scripts.push(r.url())});
 await page.goto("/");
 await page.evaluate(async()=>{const {settings}=await (await fetch("/api/settings")).json();settings.effects.coverStyle="envelope";settings.effects.openingDuration=4;settings.effects.webglQuality="low";settings.effects.openingEngine="webgl";localStorage.setItem("qu-studio-v12",JSON.stringify({settings,assets:[],tables:[],ops:[],audit:[],analytics:[]}))});
 await page.reload();await expect(page.locator(".physical-envelope")).toBeVisible();
 await expect(page.locator("canvas")).toHaveCount(0);
 const count=scripts.length;
 await page.getByRole("button",{name:"Chạm dấu sáp để mở thiệp"}).click();
 await expect(page.locator(".webgl-scene[data-rendered=true]")).toBeAttached({timeout:12000});
 expect(scripts.length).toBeGreaterThan(count);
 await expect(page.locator("canvas.invitation-webgl-canvas")).toBeVisible();
 await expect(page.getByRole("button",{name:"Bỏ qua hiệu ứng"})).toBeVisible();
 await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:20000});
 await expect(page.locator("#hero-title")).toBeVisible({timeout:15000});
 await expect(page.locator("canvas.invitation-webgl-canvas")).toHaveCount(0);
});

test("WebGL unsupported falls back to CSS and still opens",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(this:HTMLCanvasElement,type:string,...args:unknown[]){if(type.includes("webgl"))return null;return Reflect.apply(original,this,[type,...args])} as typeof original});
 await page.goto("/");await useEnvelope(page);await page.evaluate(()=>{const d=JSON.parse(localStorage.getItem("qu-studio-v12")!);d.settings.effects.openingEngine="webgl";localStorage.setItem("qu-studio-v12",JSON.stringify(d))});await page.reload();
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.locator(".physical-envelope")).toHaveClass(/is-opening/,{timeout:10000});
 await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:20000});
 await expect(page.locator("#hero-title")).toBeVisible({timeout:10000});
 await expect(page.locator("canvas.invitation-webgl-canvas")).toHaveCount(0);
});

test("Signature theme changes full page layout, type, color and demo QR",async({page})=>{
 await page.goto("/studio");await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await page.getByLabel("Theme",{exact:true}).selectOption("peony");await page.getByLabel("Layout toàn trang").selectOption("modern");await page.getByLabel("Kiểu thiệp lễ cưới").selectOption("classic");await page.getByLabel("Cỡ chữ nội dung (px)").fill("17");await page.getByLabel("Kiểu mở").selectOption("instant");
 await page.getByRole("button",{name:"Xuất bản"}).click();await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 await page.goto("/");await expect(page.locator(".wedding-root")).toHaveClass(/theme-peony.*layout-modern/);await page.getByRole("button",{name:"Mở thiệp cưới"}).click();await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:15000});
 await expect(page.locator(".wedding-root")).toHaveCSS("font-size","17px");await expect(page.locator(".event-card").first()).toHaveCSS("background-color","rgb(255, 250, 250)");await expect(page.getByText("QR DEMO · KHÔNG THANH TOÁN")).toHaveCount(2);
});
test("Signature drag directly moves paper and opens with no preparation popup",async({page},testInfo)=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");await useEnvelope(page);const seal=page.getByRole("button",{name:"Chạm dấu sáp để mở thiệp"});await expect(seal).toBeEnabled({timeout:12000});const box=(await seal.boundingBox())!;
 const x=box.x+box.width/2,y=box.y+box.height/2;
 if(testInfo.project.name==="mobile"){
  const cdp=await page.context().newCDPSession(page);await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
  await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:y-95}]});await expect(page.locator(".envelope-interaction")).toHaveClass(/dragging/);
  await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:y-175}]});await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await cdp.detach();
 }else{await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-95,{steps:10});await expect(page.locator(".envelope-interaction")).toHaveClass(/dragging/);await page.mouse.move(x,y-175,{steps:10});await page.mouse.up();}
 await expect(page.locator(".webgl-preparing")).toHaveCount(0);await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:20000});await expect(page.locator("#hero-title")).toBeVisible();
});

test("Rose Couture local live settings, five covers, save and reopen",async({page})=>{
 await page.goto("/");
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-lumiere/);
 await expect(page.locator(".cover-gatefold")).toBeVisible();
 await page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true}).click();
 const panel=page.getByRole("region",{name:"Tinh chỉnh giao diện"});
 await expect(panel).toBeVisible();
 for(const [name,style] of [["Silk Ribbon","ribbon"],["Vellum Reveal","vellum"],["Couture Folio","folio"],["Wax Envelope 3D","envelope"],["Rose Gatefold","gatefold"]]){
  await panel.getByRole("button",{name:new RegExp(name)}).click();
  await expect(page.locator(style==="envelope"?".physical-envelope":".cover-"+style)).toBeVisible();
 }
 await panel.getByLabel("Theme",{exact:true}).selectOption("peony");
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-peony/);
 await panel.getByRole("button",{name:"Lưu",exact:true}).click();
 await expect(panel.locator(".quick-footer [role=status]")).toContainText("Đã lưu");
 await page.reload();
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-peony/);
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.locator(".ceremony-suite .paper-event")).toHaveCount(2);
 await expect(page.locator(".paper-event").first()).toContainText("Lễ");
 await expect(page.locator(".couture-music")).toHaveText("");
 await page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true}).click();
 await panel.getByRole("button",{name:"Xem lại màn hình mở thiệp"}).click();
 await expect(page.locator(".cover-gatefold")).toBeVisible();
 await page.goto("/studio");await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await expect(page.getByLabel("Theme",{exact:true})).toHaveValue("peony");
});
test("live mode ignores local settings and hides quick settings",async({page,request})=>{
 const data=await (await request.get("/api/settings")).json();
 await page.addInitScript(settings=>localStorage.setItem("qu-studio-v12",JSON.stringify({settings:{...settings,theme:"noir"}})),data.settings);
 await page.route("**/api/settings",route=>route.fulfill({json:{...data,mode:"live"}}));
 await page.goto("/");
 await expect(page.getByRole("button",{name:"Mở thiệp cưới"})).toBeEnabled();
 await expect(page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true})).toHaveCount(0);
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-lumiere/);
});
test("new folio opens smoothly without foley or WebGL request",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/");
 await page.evaluate(async()=>{const {settings}=await (await fetch("/api/settings")).json();settings.effects.coverStyle="folio";settings.effects.openingDuration=.7;settings.effects.musicAutoplay=false;settings.effects.openingSound=true;localStorage.setItem("qu-studio-v12",JSON.stringify({settings,assets:[],tables:[],ops:[],audit:[],analytics:[]}))});
 await page.reload();
 const requests:string[]=[];page.on("request",r=>requests.push(r.url()));
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.locator(".cover-folio")).toHaveClass(/artwork-opening/);
 await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:15000});
 await expect(page.locator("#hero-title")).toBeVisible();
 expect(requests.some(r=>r.includes("/music/open-"))).toBe(false);
 await expect(page.locator("canvas.invitation-webgl-canvas")).toHaveCount(0);
});

test("v1.7 no default theme or cover paints before saved settings resolve",async({page,request})=>{
 const data=await (await request.get("/api/settings")).json();
 const saved=structuredClone(data.settings);saved.theme="noir";saved.effects.coverStyle="folio";saved.effects.stageSurface="studio";
 await page.addInitScript(settings=>{
  localStorage.setItem("qu-studio-v12",JSON.stringify({settings,assets:[],tables:[],ops:[],audit:[],analytics:[]}));
  const seen:string[]=[];(window as typeof window&{__seenThemes?:string[]}).__seenThemes=seen;
  new MutationObserver(()=>{const root=document.querySelector(".wedding-root");if(root)seen.push(root.className)}).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
 },saved);
 await page.route("**/api/settings",async route=>{await new Promise(r=>setTimeout(r,900));await route.fulfill({json:data})});
 await page.goto("/",{waitUntil:"domcontentloaded"});
 await expect(page.locator(".wedding-bootstrap")).toBeVisible();
 await expect(page.locator(".wedding-root")).toHaveCount(0);
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-noir/);
 await expect(page.locator(".cover-folio")).toBeVisible();
 const seen=await page.evaluate(()=>(window as typeof window&{__seenThemes?:string[]}).__seenThemes||[]);
 expect(seen.some(c=>c.includes("theme-lumiere"))).toBe(false);
 await expect(page.locator(".wedding-bootstrap")).toHaveCount(0);
});

test("v1.9 all ten interactive arrivals animate and hand off to decoded hero",async({page,request})=>{
 test.setTimeout(120000);
 await page.emulateMedia({reducedMotion:"no-preference"});
 const data=await (await request.get("/api/settings")).json();
 await page.goto("/");
 for(const type of ["gatefold","ribbon","vellum","folio","envelope","curtain","monogram","portrait","heirloom","accordion"]){
  await page.evaluate(({settings,type})=>{const s=structuredClone(settings);s.effects.coverStyle=type;s.effects.openingEngine="css";s.effects.openingDuration=.7;s.effects.handoffDuration=.1;s.effects.musicAutoplay=false;s.effects.introPetals=false;localStorage.setItem("qu-studio-v12",JSON.stringify({settings:s,assets:[],tables:[],ops:[],audit:[],analytics:[]}))},{settings:data.settings,type});
  await page.reload();
  await expect(page.locator(type==="envelope"?".physical-envelope":".cover-"+type)).toBeVisible();
  await page.locator(".open-button").click();
  await expect(page.locator(type==="envelope"?".physical-envelope.is-opening":".cover-"+type+".artwork-opening")).toBeAttached();
  await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:12000});
  await expect(page.locator("#hero-title")).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
});
test("v1.7 direct entry skips invitation and never starts autoplay",async({page,request})=>{
 const data=await (await request.get("/api/settings")).json();
 const s=data.settings;s.effects.coverStyle="direct";
 await page.addInitScript(settings=>localStorage.setItem("qu-studio-v12",JSON.stringify({settings,assets:[],tables:[],ops:[],audit:[],analytics:[]})),s);
 await page.goto("/");
 await expect(page.locator(".intro-screen")).toHaveCount(0);
 await expect(page.locator("#hero-title")).toBeVisible();
 await expect(page.locator(".direct-bootstrap")).toHaveCount(0);
 expect(await page.locator("audio").evaluate((a:HTMLAudioElement)=>a.paused)).toBe(true);
 await expect(page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true})).toBeVisible();
});

test("v1.7 Quick Settings new scene and motion controls persist in Studio",async({page})=>{
 await page.goto("/");
 await page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true}).click();
 const panel=page.getByRole("region",{name:"Tinh chỉnh giao diện"});
 await panel.getByRole("button",{name:/Grand Theatre/}).click();
 await panel.getByLabel("Bề mặt sân khấu").selectOption("studio");
 await panel.getByLabel("Chế độ chuyển động").selectOption("minimal");
 await panel.getByLabel("Font nội dung").selectOption("serif");
 await panel.getByRole("button",{name:"Lưu",exact:true}).click();
 await expect(panel.locator(".quick-footer [role=status]")).toContainText("Đã lưu");
 await page.reload();
 await expect(page.locator(".wedding-root")).toHaveClass(/stage-studio.*motion-minimal/);
 await expect(page.locator(".cover-curtain")).toBeVisible();
 await page.goto("/studio");
 await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await expect(page.getByLabel("Kiểu màn hình mở")).toHaveValue("curtain");
 await expect(page.getByLabel("Bề mặt sân khấu")).toHaveValue("studio");
 await expect(page.getByLabel("Chế độ chuyển động")).toHaveValue("minimal");
});
test("v1.7 failed runtime settings remains neutral with retry, never paints defaults",async({page})=>{
 await page.route("**/api/settings",r=>r.fulfill({status:503,json:{error:"unavailable"}}));
 await page.goto("/");
 await expect(page.locator(".wedding-bootstrap").getByRole("alert")).toContainText("Không tải được cấu hình");
 await expect(page.locator(".wedding-root")).toHaveCount(0);
 await expect(page.getByRole("button",{name:"Thử tải lại"})).toBeVisible();
});

test("v1.8 Sunlit collection, finish and camera persist and expose licensed music catalogue",async({page})=>{
 await page.goto("/");
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-lumiere/);
 await expect(page.locator(".wedding-root")).toHaveClass(/stage-sunlight/);
 await page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true}).click();
 const panel=page.getByRole("region",{name:"Tinh chỉnh giao diện"});
 await panel.getByRole("button",{name:"Áp dụng Riviera Sky",exact:true}).click();
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-riviera/);
 await panel.getByLabel("Ép kim & chất liệu",{exact:true}).selectOption("pearl");
 await panel.getByLabel("Camera mở thiệp",{exact:true}).selectOption("orbit");
 await panel.getByLabel("Kiểu chuyển cảnh",{exact:true}).selectOption("cut");
 await panel.getByLabel("Bản nhạc",{exact:true}).selectOption("/music/vuon-xuan-co-doi.mp3");
 await expect(page.locator("audio")).toHaveAttribute("src","/music/vuon-xuan-co-doi.mp3");
 await panel.getByRole("button",{name:"Nghe thử",exact:true}).click();
 await expect(panel.getByRole("button",{name:"Tạm dừng",exact:true})).toBeVisible();
 await panel.getByRole("button",{name:"Tạm dừng",exact:true}).click();
 await panel.getByLabel("Gợi ý nhạc Việt (cần file cấp phép)").selectOption("Hơn cả yêu");
 await expect(panel.getByLabel("Bản nhạc",{exact:true})).not.toHaveValue("Hơn cả yêu");
 await panel.getByRole("button",{name:"Lưu",exact:true}).click();
 await page.reload();
 await expect(page.locator(".wedding-root")).toHaveClass(/theme-riviera/);
 await expect(page.locator(".wedding-root")).toHaveClass(/finish-pearl/);
 await expect(page.locator(".wedding-root")).toHaveClass(/camera-orbit/);
 await page.goto("/studio");await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await expect(page.getByLabel("Theme",{exact:true})).toHaveValue("riviera");
 await expect(page.getByLabel("Kiểu chuyển cảnh",{exact:true})).toHaveValue("cut");
});

test("v1.9 Maison recipe persists and Studio previews mobile invitations and hero",async({page})=>{
 await page.goto("/");
 await page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true}).click();
 const panel=page.getByRole("region",{name:"Tinh chỉnh giao diện"});
 await panel.getByRole("button",{name:/Maison Étoile/}).click();
 await expect(page.locator(".cover-heirloom")).toBeVisible();
 await panel.getByLabel("Ánh sáng sân khấu").selectOption("soft");
 await panel.getByLabel("Vị trí ảnh Hero").selectOption("top");
 await panel.getByRole("button",{name:"Lưu",exact:true}).click();
 await expect(panel.locator(".quick-footer [role=status]")).toContainText("Đã lưu");
 await page.reload();
 await expect(page.locator(".wedding-root")).toHaveClass(/light-soft/);
 await expect(page.locator(".cover-heirloom")).toBeVisible();
 await page.goto("/studio");
 await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await expect(page.getByLabel("Ánh sáng sân khấu")).toHaveValue("soft");
 await expect(page.getByLabel("Vị trí ảnh Hero")).toHaveValue("top");
 await page.getByRole("button",{name:"Mobile",exact:true}).click();
 await expect(page.locator(".studio-design-preview.preview-phone")).toBeVisible();
 await page.getByRole("button",{name:"Xem preview Hero",exact:true}).click();
 await expect(page.locator(".studio-hero-preview")).toBeVisible();
});

test("v1.9 paper drag opens a physical accordion and manual hero navigation works",async({page,request},testInfo)=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 const {settings:s}=await (await request.get("/api/settings")).json();
 s.effects.coverStyle="accordion";s.effects.openingGesture="both";s.effects.openingDuration=1.5;s.effects.introPetals=false;s.effects.hero="cinematic";s.effects.heroControls=true;s.effects.heroDissolve="cut";s.effects.shotDuration=12;
 await page.addInitScript(settings=>localStorage.setItem("qu-studio-v12",JSON.stringify({settings,assets:[],tables:[],ops:[],audit:[],analytics:[]})),s);
 await page.goto("/");
 const button=page.getByRole("button",{name:"Chạm tấm thiệp để mở"});
 await expect(button).toBeVisible();
 const box=(await button.boundingBox())!;
 const x=box.x+box.width/2,y=box.y+box.height/2;
 if(testInfo.project.name==="mobile"){
  const cdp=await page.context().newCDPSession(page);
  await cdp.send("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
  await cdp.send("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x,y:y-120}]});
  await expect(page.locator(".couture-interaction")).toHaveClass(/art-dragging/);
  await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 }else{
  await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x,y-160,{steps:12});
  await expect(page.locator(".couture-interaction")).toHaveClass(/art-dragging/);
  await page.mouse.up();
 }
 await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:20000});
 await expect(page.locator("#hero-title")).toBeVisible();
 const controls=page.getByRole("group",{name:"Điều khiển góc quay"});
 await expect(controls).toContainText("01 /");
 await controls.getByRole("button",{name:"Ảnh Hero tiếp"}).click();
 await expect(controls).toContainText("02 /");
});

test("v2 Haute Joaillerie timeline, comparison, portable theme and adaptive quality",async({page})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 await page.goto("/studio");
 await page.getByRole("button",{name:"Haute Joaillerie",exact:true}).click();
 await page.getByLabel("Chất liệu bề mặt").selectOption("velvet");
 await page.getByLabel("Chất lượng thích ứng").selectOption("eco");
 await page.getByLabel("Kết thúc tháo niêm phong").fill("32");
 await page.getByLabel("Tua khung hình mở thiệp").fill("50");
 const preview=page.locator(".joaillerie-preview").first();
 await expect(preview.locator(".artwork-opening")).toBeVisible();
 const paused=await preview.locator(".gate-left").evaluate(el=>el.getAnimations().some(a=>a.playState==="paused"));
 expect(paused).toBe(true);
 await page.getByRole("button",{name:"Chụp thiết kế A",exact:true}).click();
 await page.getByRole("button",{name:"Thiết kế",exact:true}).click();
 await page.getByLabel("Theme",{exact:true}).selectOption("riviera");
 await page.getByRole("button",{name:"Haute Joaillerie",exact:true}).click();
 await page.getByRole("button",{name:"Chụp thiết kế B",exact:true}).click();
 await expect(page.locator(".joaillerie-compare .theme-lumiere")).toBeVisible();
 await expect(page.locator(".joaillerie-compare .theme-riviera")).toBeVisible();
 await page.getByRole("button",{name:"Áp dụng A",exact:true}).click();
 const download=page.waitForEvent("download");await page.getByRole("button",{name:"Xuất Wedding Theme v2"}).click();
 const file=await download;expect(file.suggestedFilename()).toBe("tu-wedding-theme-v2.json");
 const path=await file.path();expect(path).toBeTruthy();
 await page.getByLabel("Chất liệu bề mặt").selectOption("satin");
 await page.getByLabel("Nhập Wedding Theme v2").setInputFiles(path!);
 await expect(page.getByLabel("Chất liệu bề mặt")).toHaveValue("velvet");
 await page.getByRole("button",{name:"Xuất bản",exact:true}).click();
 await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 await page.goto("/");
 await expect(page.locator(".wedding-root")).toHaveClass(/material-velvet/);
 await expect(page.locator(".tu-petals i")).toHaveCount(4);
 await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
 await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:15000});
 await expect(page.locator("#hero-title")).toBeVisible();
 await page.getByRole("button",{name:"Tinh chỉnh giao diện",exact:true}).click();
 const quick=page.getByRole("region",{name:"Tinh chỉnh giao diện"});
 await quick.getByRole("button",{name:"Áp dụng bộ thiết kế Rose Joaillerie",exact:true}).click();
 await expect(page.locator(".wedding-root").first()).toHaveClass(/theme-bloom.*material-satin/);
 await quick.getByRole("button",{name:"Mở chậm tinh tế",exact:true}).click();
 await quick.getByRole("button",{name:"Lưu",exact:true}).click();
 const persisted=await page.evaluate(()=>JSON.parse(localStorage.getItem("qu-studio-v12")!).settings);
 expect(persisted.effects.timeline.unfold).toBe(66);
});

test("v2 storyboard changes actual Hero sequence and per-shot camera",async({page,request})=>{
 await page.emulateMedia({reducedMotion:"no-preference"});
 const {settings:s}=await (await request.get("/api/settings")).json();
 await page.goto("/studio");
 await page.getByRole("button",{name:"Haute Joaillerie",exact:true}).click();
 await page.getByRole("button",{name:"Góc 2 lên",exact:true}).click();
 await page.getByLabel("Camera góc 1").selectOption("static");
 await page.getByLabel("Vị trí góc 1").selectOption("top");
 await page.getByLabel("Thời lượng góc 1").fill("20");
 await page.getByLabel("Camera góc 2").selectOption("pan");
 await page.getByLabel("Kiểu chuyển góc 2").selectOption("cut");
 await page.getByRole("button",{name:"Xuất bản",exact:true}).click();
 await expect(page.getByRole("status")).toHaveText("Đã cập nhật.");
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("qu-studio-v12")!).settings);
 expect(saved.effects.storyboard[0].sourceIndex).toBe(1);expect(saved.effects.storyboard[0].focus).toBe("top");
 expect(saved.hero).toBe(s.hero);
 await page.evaluate(()=>{const data=JSON.parse(localStorage.getItem("qu-studio-v12")!);data.settings.effects.coverStyle="direct";localStorage.setItem("qu-studio-v12",JSON.stringify(data))});
 await page.goto("/");
 await expect(page.locator(".cinema-shot.current")).toHaveClass(/motion-static/);
 await expect(page.locator(".cinema-shot.current img")).toHaveCSS("object-position","50% 24%");
 await page.getByRole("button",{name:"Ảnh Hero tiếp"}).click();
 await expect(page.locator(".cinema-shot.current")).toHaveClass(/motion-pan/);
});

test("v2 Gatefold and Heirloom render separate Three.js mesh scenes",async({page,request})=>{
 test.setTimeout(90000);
 await page.emulateMedia({reducedMotion:"no-preference"});
 const {settings}=await (await request.get("/api/settings")).json();
 await page.goto("/");
 for(const cover of ["gatefold","heirloom"]){
  await page.evaluate(({settings,cover})=>{const s=structuredClone(settings);s.effects.coverStyle=cover;s.effects.openingEngine="webgl";s.effects.performancePolicy="premium";s.effects.webglQuality="low";s.effects.openingDuration=3.2;s.effects.musicAutoplay=false;s.effects.timeline={release:30,unfold:60,present:87};localStorage.setItem("qu-studio-v12",JSON.stringify({settings:s,assets:[],tables:[],ops:[],audit:[],analytics:[]}))},{settings,cover});
  await page.reload();
  await expect(page.locator(".cover-"+cover)).toBeVisible();
  await page.getByRole("button",{name:"Mở thiệp cưới"}).click();
  await expect(page.locator(".webgl-opening[data-cover='"+cover+"'] .webgl-scene[data-rendered=true]")).toBeAttached({timeout:15000});
  await expect(page.locator("canvas.invitation-webgl-canvas")).toBeVisible();
  await expect(page.locator(".intro-screen")).toHaveCount(0,{timeout:20000});
  await expect(page.locator("#hero-title")).toBeVisible();
  await expect(page.locator("canvas.invitation-webgl-canvas")).toHaveCount(0);
 }
});
