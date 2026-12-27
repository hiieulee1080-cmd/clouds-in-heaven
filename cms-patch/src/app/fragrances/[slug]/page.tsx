"use client";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useScene } from "@/components/motion/use-scene";
import { useRef } from "react";

const products = {
  chiaroscuro: {
    name:"CHIAROSCURO", line:"COLD LIGHT. SOFT PETALS. DARK VELVET.",
    description:[
      "Ngay khoảnh khắc chạm lên da, một tia flash vô hình bất chợt lóe sáng. Tổ hợp citrus và gia vị lạnh tạo nên vệt hương sắc nét, trong trẻo, mang phong thái thanh lịch và đầy cuốn hút.",
      "Ở tầng hương giữa, linh hồn của Chiaroscuro dần hiện diện: phấn lạnh, mềm mại và đầy quyến rũ. Hương nhài trắng, violet phấn và nét đào mượt mà hòa quyện, tạo nên vẻ đẹp tinh tế, kiêu kỳ như một bóng hình thấp thoáng sau màn sương.",
      "Khi ánh sáng dần lắng xuống, hoắc hương và nhũ hương mở ra chiều sâu trầm mặc. Nhựa Benzoin, gỗ mềm và tổ hợp xạ hương đan quyện, để lại một vệt hương ấm áp, sang trọng và vương vấn."
    ],
    signature:"Sang trọng, thanh lịch, nhưng vẫn mang chiều sâu ấm áp — đó là dấu ấn người khác cảm nhận được từ bạn.",
    notes:[
      {name:"01. TOP NOTES — Ánh sáng đầu tiên",items:"Bergamot · Grapefruit · Cardamom",body:"Tươi sáng, hơi the mát, có chút cay xanh và hiệu ứng ánh sáng lấp lánh."},
      {name:"02. HEART NOTES — Trái tim hoa",items:"Jasmine · Osmanthus · Soft Peach · Powdery Iris",body:"Hoa mềm như nhung, có sắc đào dịu và nét phấn lạnh thanh lịch, phảng phất note ấm mịn không quá ngọt tạo chiều sâu, mượt và lịch thiệp."},
      {name:"03. BASE NOTES — Dấu ấn cuối",items:"Skin Musk · Cashmere Woods · Cedarwood · Warm Amber · Benzoin",body:"Xạ hương mềm mại, gỗ ấm và nhựa thơm tạo cảm giác da mềm sạch, sang trọng, gợi cảm, và có dấu ấn riêng."}
    ]
  },
  peach:{name:"PEACH",line:"SOFT & WARM",description:["Một hướng hương đào mềm mại, ấm áp đang được nghiên cứu."],signature:"IN DEVELOPMENT",notes:[]},
  floral:{name:"FLORAL",line:"THE ART OF BLOOM",description:["Một hướng hoa thanh khiết, tinh tế đang được nghiên cứu."],signature:"IN DEVELOPMENT",notes:[]}
};
const visuals = [
  {src:"/chiaro/01-intimate-elegance.webp",alt:"Khung hình thân mật, ánh sáng ấm và trang phục tối màu"},
  {src:"/chiaro/02-couture-presence.webp",alt:"Thời trang couture đen trắng, phong thái hiện diện"},
  {src:"/chiaro/03-wild-instinct.webp",alt:"Báo hoa mai và chi tiết trang sức, gợi bản năng hoang dã"}
];
export default function FragranceDetailPage(){
 const {slug}=useParams<{slug:string}>();
 const product=products[slug as keyof typeof products];
 const ref=useRef<HTMLElement>(null);
 useScene(ref,({gsap,scope})=>{
   gsap.fromTo(scope.querySelectorAll(".chiaro-reveal"),{y:28,opacity:0},{y:0,opacity:1,duration:.85,stagger:.12,ease:"power2.out",scrollTrigger:{trigger:scope,start:"top 72%"}});
 });
 if(!product) return <main className="cih-description"><h1>FRAGRANCE NOT FOUND</h1><Link href="/fragrances">← BỘ SƯU TẬP</Link></main>;
 const isMain=slug==="chiaroscuro";
 return <main ref={ref} className="cih-product">
  <section className="cih-product-hero">
   <div className="cih-product-copy">
    <Link href="/fragrances" className="cih-back">← BỘ SƯU TẬP</Link>
    <p className="cih-kicker">FRAGRANCE 01 · CLOUDS IN HEAVEN</p>
    <h1>{product.name}</h1><p className="cih-product-line">{product.line}</p>
    {isMain ? <span className="cih-status">FRAGRANCE STUDY · 2027</span> : <span className="cih-status">ĐANG NGHIÊN CỨU</span>}
    <a className="cih-button" href="#customer-evaluation">ĐÁNH GIÁ MÙI HƯƠNG <span>↗</span></a>
   </div>
   <div className="cih-film-frame">
    <video className="cih-film" playsInline preload="none" poster="/chiaro/02-couture-presence.webp" aria-label="CHIAROSCURO visual film; upload the final film through the CMS editor" />
    <span className="cih-film-label">CHIAROSCURO · VISUAL FILM · MEDIA SLOT READY</span>
   </div>
  </section>
  <section className="cih-description">
   <p className="cih-kicker">THE FRAGRANCE</p><h2>{isMain ? "Một tia sáng. Một lớp nhung. Một dấu ấn còn lại." : product.line}</h2>
   {product.description.map((p,i)=><p key={i}>{p}</p>)}
   {isMain && <blockquote>{product.signature}</blockquote>}
  </section>
  {isMain && <>
   <section className="cih-visual-grid" aria-label="CHIAROSCURO visual direction">
    {visuals.map((v,i)=><figure className={"cih-visual cih-visual-"+i} key={v.src}><Image src={v.src} alt={v.alt} fill sizes="(max-width: 760px) 100vw, 33vw"/><figcaption>0{i+1} / CHIAROSCURO VISUAL STUDY</figcaption></figure>)}
   </section>
   <section className="cih-notes">
    <div className="cih-notes-head"><p className="cih-kicker">OLFACTIVE STRUCTURE</p><h2>Ba tầng hương. Một dấu ấn liền mạch.</h2></div>
    <div className="cih-note-list">{product.notes.map((n,i)=><article className="cih-note chiaro-reveal" key={n.name}><span className="cih-note-index">0{i+1}</span><div><h3>{n.name}</h3><p className="cih-note-items">{n.items}</p><p>{n.body}</p></div></article>)}</div>
   </section>
   <section className="cih-signature"><p className="cih-kicker">THE LASTING IMPRESSION</p><p>{product.signature}</p></section>
  </>}
  <section className="cih-evaluation" id="customer-evaluation">
    <div><p className="cih-kicker">YOUR EXPERIENCE MATTERS</p><h2>Bạn cảm nhận CHIAROSCURO như thế nào?</h2><p>Đánh giá sau khi đã trực tiếp trải nghiệm mùi hương. Phản hồi được dùng để nghiên cứu và hoàn thiện công thức.</p></div>
    <Link className="cih-button cih-button-light" href="/evaluate?fragrance=chiaroscuro">GỬI ĐÁNH GIÁ CHIAROSCURO <span>↗</span></Link>
  </section>
  <section className="cih-related"><p className="cih-kicker">EXPLORE THE COLLECTION</p><div><Link href="/fragrances/peach">PEACH <span>ĐANG NGHIÊN CỨU ↗</span></Link><Link href="/fragrances/floral">FLORAL <span>ĐANG NGHIÊN CỨU ↗</span></Link></div></section>
 </main>;
}
