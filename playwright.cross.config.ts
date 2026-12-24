import {defineConfig,devices} from "@playwright/test";
export default defineConfig({testDir:"./tests",testMatch:"lumiere.cross.ts",timeout:60000,expect:{timeout:15000},
 use:{baseURL:"http://127.0.0.1:3001",reducedMotion:"reduce"},
 projects:[
  {name:"chromium",use:{...devices["Desktop Chrome"],launchOptions:{...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:["--enable-unsafe-swiftshader","--use-angle=swiftshader"]}}},
  {name:"firefox",use:{...devices["Desktop Firefox"]}},
  {name:"webkit",use:{...devices["Desktop Safari"]}}
 ],
 webServer:{command:"npm run start -- --hostname 127.0.0.1 --port 3001",url:"http://127.0.0.1:3001",reuseExistingServer:!process.env.CI,timeout:45000}});
