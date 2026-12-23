"use client";
import {useState} from "react";
import {StudioImage as Image} from "./StudioSupport";
import {Copy,Gift} from "lucide-react";
import type {Settings} from "@/lib/studio";

export default function WeddingGift({wedding}:{wedding:Settings}){
 const [status,setStatus]=useState("");
 return <section className="section gift-section" id="gift"><header className="section-title" data-reveal><span className="eyebrow">A LITTLE GIFT</span><h2>Hộp mừng cưới</h2><p>Sự hiện diện của bạn là món quà quý giá nhất.</p></header><div className="gift-grid">{wedding.gifts.map(g=><article key={g.label} className="gift-card" data-reveal><Gift size={24}/><span className="eyebrow">{g.label}</span><h3>{g.holder}</h3>{g.enabled&&g.qr&&g.bank&&g.account?<><div className="gift-qr"><Image src={g.qr} alt={"QR ngân hàng "+g.holder} fill sizes="200px" className="object-contain"/></div><p>{g.bank}</p><strong>{g.account}</strong><button className="button outline" onClick={async()=>{try{await navigator.clipboard.writeText(g.account);setStatus("Đã sao chép số tài khoản.")}catch{setStatus("Không thể sao chép. Vui lòng chọn số tài khoản.")}}}><Copy size={15}/> Sao chép tài khoản</button></>:<>{wedding.demo&&wedding.demoQR?<><div className="gift-qr demo-qr"><Image src="/images/demo-qr.png" alt="QR minh họa, không dùng thanh toán" fill sizes="160px" className="object-contain"/></div><span className="demo-qr-label">QR DEMO · KHÔNG THANH TOÁN</span><p>Chỉ dùng để xem thử bố cục.</p></>:<p className="gift-placeholder">Thông tin mừng cưới sẽ được cập nhật sau.</p>}</>}</article>)}</div><p role="status" className="status">{status}</p></section>
}
