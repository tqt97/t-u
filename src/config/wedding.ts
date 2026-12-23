/** Replace all sample content and assets before sharing with guests. */
export const wedding = {
  groom: "Quốc Tuấn",
  bride: "Kiều Uyên",
  monogram: "TU",
  date: "2027-12-12T11:30:00+07:00",
  timezone: "Asia/Ho_Chi_Minh",
  dateLabel: "12.12.2027",
  note: "Ngày giờ, địa điểm và câu chuyện đang là dữ liệu minh họa.",
  demo: true,
  hero: "/images/hero.webp",
  bridePhoto: "/images/bride.webp",
  groomPhoto: "/images/groom.webp",
  music: {src:"/music/rose-couture.mp3", title:"Ngày đôi ta — Rose Couture", artist:"TU – hòa tấu Việt, bản gốc AI"},
  story: [
    {date:"Chương đầu",title:"Ngày ta gặp nhau",description:"Giữa những ngày bình thường, chúng mình đã tìm thấy một điều thật đặc biệt."},
    {date:"Chương hai",title:"Những ngày bên nhau",description:"Từ các cuộc hẹn nhỏ đến những chuyến đi xa, mỗi khoảnh khắc đều là một kỷ niệm."},
    {date:"Chương ba",title:"Một lời hứa",description:"Không cần một câu chuyện hoàn hảo, chỉ cần cùng nhau viết tiếp những ngày mai."},
    {date:"Chương mãi mãi",title:"Về chung một nhà",description:"Và hôm nay, chúng mình muốn chia sẻ niềm hạnh phúc này cùng những người thương yêu."},
  ],
  events: [
    {title:"Lễ thành hôn",time:"10:00",date:"Chủ nhật, 12.12.2027",venue:"Tư gia nhà trai",address:"Địa chỉ sẽ được cập nhật",mapQuery:"", start:"2027-12-12T10:00:00+07:00",end:"2027-12-12T11:00:00+07:00"},
    {title:"Tiệc cưới",time:"11:30",date:"Chủ nhật, 12.12.2027",venue:"Địa điểm tiệc cưới",address:"Địa chỉ sẽ được cập nhật",mapQuery:"",start:"2027-12-12T11:30:00+07:00",end:"2027-12-12T14:00:00+07:00"},
  ],
  gallery: [
    {src:"/images/hero.webp",alt:"Ảnh mẫu cặp đôi trong khu vườn"},
    {src:"/images/bride.webp",alt:"Ảnh mẫu chân dung cô dâu"},
    {src:"/images/groom.webp",alt:"Ảnh mẫu chân dung chú rể"},
    {src:"/images/walk.webp",alt:"Ảnh mẫu cặp đôi đi dạo"},
  ],
  film: {enabled:true,src:"/video/wedding-preview.mp4",poster:"/images/hero.webp"},
  // Never publish a dummy payment QR. Set enabled=true only after verifying bank details.
  gifts: [
    {label:"MỪNG CƯỚI CHÚ RỂ",holder:"Quốc Tuấn",enabled:false,bank:"",account:"",qr:""},
    {label:"MỪNG CƯỚI CÔ DÂU",holder:"Kiều Uyên",enabled:false,bank:"",account:"",qr:""},
  ],
  thankYou:{enabled:false,autoAfterWedding:true,message:"Cảm ơn bạn đã dành những lời chúc và khoảnh khắc quý giá cho chúng mình. Những yêu thương ấy sẽ luôn là một phần trong câu chuyện của Quốc Tuấn và Kiều Uyên."},
  closingPhoto:"/images/walk.webp",
} as const;
