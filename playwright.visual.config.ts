import {defineConfig,devices} from "@playwright/test";
export default defineConfig({testDir:"./tests",testMatch:"lumiere.visual.ts",timeout:60000,expect:{timeout:15000,toHaveScreenshot:{animations:"disabled",maxDiffPixelRatio:.015}},
 use:{baseURL:"http://127.0.0.1:3002",reducedMotion:"reduce",locale:"vi-VN",timezoneId:"Asia/Ho_Chi_Minh"},
 projects:[{name:"firefox-visual",use:{...devices["Desktop Firefox"],viewport:{width:1280,height:900},deviceScaleFactor:1}}],
 snapshotPathTemplate:"{testDir}/visual-baselines-atelier/{projectName}/{arg}{ext}",
 webServer:{command:"npm run start -- --hostname 127.0.0.1 --port 3002",url:"http://127.0.0.1:3002",reuseExistingServer:!process.env.CI,timeout:45000}});
