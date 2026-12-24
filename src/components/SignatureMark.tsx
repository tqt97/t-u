import type {Settings} from "@/lib/studio";

/** The joined serif initials form a reusable, typographic brand asset. */
export function SignatureMark({w,small=false}:{w:Pick<Settings,"monogram">;small?:boolean}){
 return <span className={"signature-mark"+(small?" signature-small":"")} role="img" aria-label={w.monogram}>
  <i aria-hidden="true"/><span aria-hidden="true" className="signature-letters"><b>{w.monogram.slice(0,1)}</b><em>{w.monogram.slice(1)}</em></span><i aria-hidden="true"/>
 </span>
}
