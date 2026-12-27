import Image from "next/image";
import Link from "next/link";
export function HomeExperience(){return <main className="cih-home">
 <section className="cih-home-hero"><div className="cih-home-image"><Image src="/chiaro/02-couture-presence.webp" alt="Thời trang couture đen trắng, tinh thần CHIAROSCURO" fill priority sizes="(max-width: 760px) 100vw, 58vw"/></div><div className="cih-home-copy"><p className="cih-kicker">INDEPENDENT FRAGRANCE PROJECT · 2027</p><h1>CLOUDS<br/>IN HEAVEN</h1><p className="cih-home-tagline">Một làn hương thoảng qua có thể mở lại cả một căn phòng của ký ức.</p><Link className="cih-button" href="/fragrances">KHÁM PHÁ BỘ SƯU TẬP <span>↗</span></Link></div><span className="cih-home-index">01 / 03</span></section>
 <section className="cih-home-collection"><div className="cih-section-heading"><p className="cih-kicker">THE COLLECTION</p><h2>THREE SCENTS.<br/>THREE WORLDS.</h2><p>Ba hướng hương được phát triển từ ba cá tính và ba bầu không khí khác nhau.</p></div><div className="cih-collection-cards">
 <Link href="/fragrances/chiaroscuro" className="cih-collection-card cih-card-dark"><Image src="/chiaro/02-couture-presence.webp" alt="CHIAROSCURO couture visual" fill sizes="(max-width: 760px) 100vw, 33vw"/><span>01 / SIGNATURE FRAGRANCE</span><h3>CHIAROSCURO</h3><p>Cold light. Soft petals. Dark velvet.</p><b>KHÁM PHÁ ↗</b></Link>
 <Link href="/fragrances/peach" className="cih-collection-card cih-card-peach"><span>02 / IN DEVELOPMENT</span><h3>PEACH</h3><p>Soft & Warm</p><b>ĐANG NGHIÊN CỨU ↗</b></Link>
 <Link href="/fragrances/floral" className="cih-collection-card cih-card-floral"><span>03 / IN DEVELOPMENT</span><h3>FLORAL</h3><p>The Art of Bloom</p><b>ĐANG NGHIÊN CỨU ↗</b></Link>
 </div></section>
 <section className="cih-future"><div><p className="cih-kicker">BEYOND THE COLLECTION</p><h2>ĐANG PHÁT TRIỂN<br/> / ĐANG NGHIÊN CỨU</h2><p>Những hướng sáng tạo và nghiên cứu tiếp theo của CLOUDS IN HEAVEN sẽ được cập nhật tại đây.</p></div><Link href="/fragrances">XEM BỘ SƯU TẬP ↗</Link></section>
 </main>}
