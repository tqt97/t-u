import {describe,it,expect} from "vitest";
import {calendarUrl,countdown,guestName,rsvpSchema,wishSchema} from "../src/lib/wedding";
describe("Wedding domain",()=>{
 it("counts down to the second",()=>expect(countdown("2027-12-12T11:30:00+07:00",Date.parse("2027-12-11T10:28:58+07:00"))).toEqual({days:1,hours:1,minutes:1,seconds:2}));
 it("clamps an elapsed wedding date",()=>expect(countdown("2020-01-01T00:00:00Z",Date.now())).toEqual({days:0,hours:0,minutes:0,seconds:0}));
 it("uses timezone-safe calendar timestamps",()=>expect(new URL(calendarUrl("QU", "2027-12-12T11:30:00+07:00","2027-12-12T14:00:00+07:00","Venue")).searchParams.get("dates")).toBe("20271212T043000Z/20271212T070000Z"));
 it("handles missing guest name",()=>expect(guestName(null)).toBe("Bạn & gia đình"));
 it("validates positive guest counts",()=>expect(rsvpSchema.safeParse({name:"Tuấn",attending:"yes",count:0}).success).toBe(false));
 it("validates declined invitation",()=>expect(rsvpSchema.safeParse({name:"Tuấn",attending:"no",count:0}).success).toBe(true));
 it("rejects bad declined counts",()=>expect(rsvpSchema.safeParse({name:"Tuấn",attending:"no",count:1}).success).toBe(false));
 it("validates wish text",()=>{expect(wishSchema.safeParse({name:"A",message:"Hi"}).success).toBe(false);expect(wishSchema.safeParse({name:"Anh Minh",message:"Chúc hai bạn hạnh phúc!"}).success).toBe(true)});
});
