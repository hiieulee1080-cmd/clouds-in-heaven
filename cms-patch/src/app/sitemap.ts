import type { MetadataRoute } from "next";
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||"https://clouds-in-heaven-web-production.up.railway.app";
export default function sitemap():MetadataRoute.Sitemap{
 const lastModified=new Date();
 const routes:Array<{path:string;priority:number;changeFrequency:MetadataRoute.Sitemap[number]["changeFrequency"]}>= [
  {path:"/",priority:1,changeFrequency:"weekly"},
  {path:"/fragrances",priority:.95,changeFrequency:"weekly"},
  {path:"/fragrances/chiaroscuro",priority:.9,changeFrequency:"weekly"},
  {path:"/fragrances/peach",priority:.5,changeFrequency:"monthly"},
  {path:"/fragrances/floral",priority:.5,changeFrequency:"monthly"},
  {path:"/evaluate",priority:.65,changeFrequency:"monthly"},
  {path:"/contact",priority:.55,changeFrequency:"monthly"},
  {path:"/privacy",priority:.25,changeFrequency:"yearly"},
  {path:"/terms",priority:.25,changeFrequency:"yearly"}
 ];
 return routes.map(({path,priority,changeFrequency})=>({url:new URL(path,siteUrl).toString(),lastModified,changeFrequency,priority}));
}