import {describe,it,expect} from "vitest";
import {invitationSchema,tokenSchema,invitationUrl,metrics,rsvpCsv,csvCell,emptyData} from "../src/lib/invitations";
import {weddingClosed} from "../src/lib/wedding";
describe("v1.1 invitation domain",()=>{
 it("validates token length and alphabet",()=>{expect(tokenSchema.safeParse("a".repeat(64)).success).toBe(true);expect(tokenSchema.safeParse("z".repeat(64)).success).toBe(false)});
 it("limits invitations to six people",()=>{expect(invitationSchema.safeParse({name:"Minh",max_guests:6}).success).toBe(true);expect(invitationSchema.safeParse({name:"Minh",max_guests:7}).success).toBe(false)});
 it("does not include guest name in private URL",()=>expect(invitationUrl("https://example.com","a".repeat(64))).toBe("https://example.com/?invite="+"a".repeat(64)));
 it("counts pending invite and confirmed people",()=>{
 const inv={id:"a",name:"Minh",max_guests:2,active:true,created_at:"2027-01-01"};
 const data={...emptyData,invitations:[inv,{...inv,id:"b"}],rsvps:[{name:"Minh",count:2,attending:"yes" as const,message:"",id:"r",invitation_id:"a",created_at:"2027-01-02"}]};
 expect(metrics(data)).toMatchObject({invited:2,pending:1,confirmed:1,people:2});
 });
 it("escapes csv and spreadsheet formulas",()=>{expect(csvCell('=2+3')).toBe("\"'=2+3\"");expect(csvCell('a"b')).toBe('"a""b"');expect(rsvpCsv([])).toContain("Tên")});
 it("closes RSVP automatically or via explicit switch",()=>{expect(weddingClosed(false,true,"2020-01-01T00:00:00Z")).toBe(true);expect(weddingClosed(false,false,"2020-01-01T00:00:00Z")).toBe(false);expect(weddingClosed(true,false,"2090-01-01T00:00:00Z")).toBe(true)});
});
