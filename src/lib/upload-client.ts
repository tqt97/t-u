export async function uploadLive(file:File){
 const post=async(data:unknown)=>{const r=await fetch("/api/media/upload",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const b=await r.json();if(!r.ok)throw Error(b.error);return b};
 const {id,url}=await post({action:"prepare",name:file.name.slice(0,100),mime:file.type,size:file.size});
 const form=new FormData();form.append("cacheControl","3600");form.append("",file);
 const res=await fetch(url,{method:"PUT",body:form});if(!res.ok)throw Error("Tải trực tiếp lên Storage thất bại; kiểm tra hạn mức bucket.");
 await post({action:"finalize",id});
}
/** Downsize photos in the browser before sending through Vercel's bounded request body. */
export async function shrinkGuestPhoto(file:File):Promise<File>{
 if(file.size>10_000_000||!["image/jpeg","image/png","image/webp"].includes(file.type))throw Error("Chọn ảnh tối đa 10 MB.");
 if(file.size<=1_900_000)return file;
 const image=await createImageBitmap(file);try{
  const canvas=document.createElement("canvas");const ratio=Math.min(1,1600/Math.max(image.width,image.height));canvas.width=Math.round(image.width*ratio);canvas.height=Math.round(image.height*ratio);canvas.getContext("2d")!.drawImage(image,0,0,canvas.width,canvas.height);
  const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,"image/jpeg",.8));if(!blob||blob.size>1_900_000)throw Error("Không thể nén ảnh; chọn ảnh nhỏ hơn.");
  return new File([blob],"guest-photo.jpg",{type:"image/jpeg"});
 }finally{image.close()}
}
