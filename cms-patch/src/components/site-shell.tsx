"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useState} from "react";
import {contact,brand} from "@/lib/content";
const nav=[{href:"/",label:"TRANG CHÍNH"},{href:"/fragrances",label:"BỘ SƯU TẬP"},{href:"/evaluate",label:"THAM GIA ĐÁNH GIÁ"},{href:"/contact",label:"LIÊN HỆ"}];
export function SiteHeader(){
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <header className="cih-header"><Link className="cih-wordmark" href="/">{brand.name}</Link><nav className="cih-nav">{nav.map(x=><Link key={x.href} href={x.href} aria-current={path===x.href?"page":undefined}>{x.label}</Link>)}</nav><button className="cih-menu-toggle" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?"ĐÓNG":"MENU"} <span>☰</span></button>{open&&<nav className="cih-mobile-nav">{nav.map(x=><Link key={x.href} href={x.href} onClick={()=>setOpen(false)}>{x.label}</Link>)}</nav>}</header>;
}
export function SiteFooter(){
 return <footer className="cih-footer"><div><Link className="cih-wordmark" href="/">{brand.name}</Link><p>INDEPENDENT FRAGRANCE PROJECT · DEVELOPMENT 2027</p></div><div className="cih-footer-links"><Link href="/fragrances">BỘ SƯU TẬP</Link><Link href="/evaluate">THAM GIA ĐÁNH GIÁ</Link><Link href="/contact">LIÊN HỆ</Link><Link href="/privacy">PRIVACY</Link></div><a href={contact.facebook} target="_blank" rel="noreferrer">FACEBOOK ↗</a><small>© {new Date().getFullYear()} CLOUDS IN HEAVEN</small></footer>;
}
