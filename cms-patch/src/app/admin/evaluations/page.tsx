import { readFile } from "node:fs/promises";
import path from "node:path";
import { isAdmin } from "@/lib/cms/auth";
import { redirect } from "next/navigation";
export const runtime="nodejs";
export const dynamic="force-dynamic";
type Entry={id:string;createdAt:string;fragranceSlug:string;firstImpression:string;development:string;ratings:Record<string,number|null>};
export default async function EvaluationsAdminPage(){
 if(!(await isAdmin()))redirect("/admin/editor");
 let entries:Entry[]=[];
 try{const raw=await readFile(path.join(process.env.CMS_DATA_DIR||"/data/cms","evaluations.jsonl"),"utf8");entries=raw.split("\n").filter(Boolean).map(v=>JSON.parse(v)).reverse();}
 catch{}
 const csv=["id,created_at,fragrance,first_impression,development,pleasantness,distinctiveness,balance,everyday,freshness,sweetness,intensity",...entries.map(e=>[e.id,e.createdAt,e.fragranceSlug,e.firstImpression,e.development,...["pleasantness","distinctiveness","balance","everyday","freshness","sweetness","intensity"].map(k=>e.ratings?.[k]??"")].map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(","))].join("\n");
 return <main style={{maxWidth:1100,margin:"0 auto",padding:"48px 24px",color:"#242321"}}><p style={{letterSpacing:".16em",fontSize:11}}>CLOUDS IN HEAVEN / PRIVATE ADMIN</p><h1 style={{fontSize:36,fontWeight:400}}>Customer evaluations</h1><p>{entries.length} phản hồi đã nhận</p><a href={"data:text/csv;charset=utf-8,"+encodeURIComponent(csv)} download="clouds-in-heaven-evaluations.csv" style={{display:"inline-block",padding:"12px 18px",background:"#242321",color:"white",textDecoration:"none"}}>EXPORT CSV ↓</a>{entries.length===0?<p style={{marginTop:40}}>Chưa có đánh giá nào.</p>:<div style={{display:"grid",gap:18,marginTop:32}}>{entries.map(e=><article key={e.id} style={{borderTop:"1px solid #ccc",paddingTop:18}}><p style={{fontSize:11,letterSpacing:".12em"}}>{new Date(e.createdAt).toLocaleString("vi-VN")} · {e.fragranceSlug}</p><p><b>Ấn tượng đầu:</b> {e.firstImpression||"—"}</p><p><b>Sau một thời gian:</b> {e.development||"—"}</p><p><b>Điểm:</b> {Object.entries(e.ratings||{}).map(([k,v])=>k+": "+(v??"—")).join(" · ")}</p></article>)}</div>}</main>
}