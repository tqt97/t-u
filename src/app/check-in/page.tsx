import CheckIn from "@/components/CheckIn";
import type {Metadata} from "next";
export const metadata:Metadata={title:"TU Check-in QR",robots:{index:false,follow:false}};
export default function Page(){return <CheckIn/>}
