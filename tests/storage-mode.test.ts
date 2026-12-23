import {afterEach,describe,it,expect,vi} from "vitest";
vi.mock("server-only",()=>({}));
import {configured} from "../src/lib/storage";
import {signUpload,signDownload,inspectObject,deleteObject} from "../src/lib/object-storage";
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals()});
describe("explicit mode and storage protocol",()=>{
 it("local does not activate remote with credentials alone",()=>{vi.stubEnv("WEDDING_MODE","local");vi.stubEnv("SUPABASE_URL","https://example.test");vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","test");expect(configured()).toBe(false)});
 it("production never falls back to local even with absent credentials",()=>{vi.stubEnv("WEDDING_MODE","production");vi.stubEnv("SUPABASE_URL","");vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","");expect(configured()).toBe(true)});
 it("uses signed storage upload and download endpoints, exact object metadata and private deletion",async()=>{
  vi.stubEnv("SUPABASE_URL","https://example.test");vi.stubEnv("SUPABASE_SERVICE_ROLE_KEY","server-key");
  const id="01234567-89ab-4def-8abc-123456789012";
  const fetcher=vi.fn().mockResolvedValueOnce(Response.json({url:"/object/upload/sign/tu-wedding-media/"+id+"?token=upload"})).mockResolvedValueOnce(Response.json({signedURL:"/object/sign/tu-wedding-media/"+id+"?token=download"})).mockResolvedValueOnce(Response.json([{name:"wrong",metadata:{size:1}},{name:id,metadata:{size:3_000_000,mimetype:"video/mp4"}}])).mockResolvedValueOnce(Response.json([]));
  vi.stubGlobal("fetch",fetcher);
  expect(await signUpload(id)).toBe("https://example.test/storage/v1/object/upload/sign/tu-wedding-media/"+id+"?token=upload");
  expect(await signDownload(id)).toContain("/object/sign/");
  expect(await inspectObject(id)).toEqual({size:3_000_000,mimetype:"video/mp4"});
  await deleteObject(id);
  expect(fetcher.mock.calls[0][1].headers.Authorization).toBe("Bearer server-key");
  expect(fetcher.mock.calls[3][1].method).toBe("DELETE");
 });
});
