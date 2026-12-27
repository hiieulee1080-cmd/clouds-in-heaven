import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/cms/auth";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const directory=process.env.CMS_DATA_DIR||"/data/cms";
const filename=path.join(directory,"evaluations.jsonl");
const ratings=["pleasantness","distinctiveness","balance","everyday","freshness","sweetness","intensity"] as const;
type Evaluation={id:string;createdAt:string;status:"new";fragranceSlug:string;firstImpression:string;development:string;ratings:Record<string,number|null>;consentResearch:true};
const rateWindow=new Map<string,{count:number;at:number}>();
export async function GET(){
 if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const text=await readFile(filename,"utf8");const entries=text.split("\n").filter(Boolean).map(line=>JSON.parse(line)).slice(-1000).reverse();return NextResponse.json(entries,{headers:{"Cache-Control":"no-store"}});}
 catch(e){if((e as NodeJS.ErrnoException).code==="ENOENT")return NextResponse.json([],{headers:{"Cache-Control":"no-store"}});return NextResponse.json({error:"Không thể đọc kho đánh giá."},{status:500});}
}
export async function POST(request:Request){
 try{
  const len=Number(request.headers.get("content-length")||"0");if(len>16000)return NextResponse.json({error:"Nội dung quá dài."},{status:413});
  const body=await request.json();
  if(typeof body.website==="string"&&body.website.trim())return NextResponse.json({ok:true});
  if(!["chiaroscuro","peach","floral"].includes(body.fragranceSlug))return NextResponse.json({error:"Vui lòng chọn một mùi hương hợp lệ."},{status:400});
  if(body.consentResearch!==true)return NextResponse.json({error:"Bạn cần xác nhận đồng ý gửi phản hồi."},{status:400});
  const ip=(request.headers.get("x-forwarded-for")||"unknown").split(",")[0].trim();
  const now=Date.now(),state=rateWindow.get(ip);
  if(state&&now-state.at<60_000&&state.count>=4)return NextResponse.json({error:"Bạn đã gửi nhiều đánh giá trong thời gian ngắn. Vui lòng thử lại sau."},{status:429});
  if(!state||now-state.at>=60_000)rateWindow.set(ip,{count:1,at:now});else rateWindow.set(ip,{...state,count:state.count+1});
  const incoming=body.ratings||{},clean:Record<string,number|null>={};
  for(const key of ratings){const value=incoming[key];if(value!==null&&value!==undefined&&(!Number.isInteger(value)||value<1||value>7))return NextResponse.json({error:"Điểm đánh giá phải nằm trong khoảng 1–7."},{status:400});clean[key]=value??null;}
  const entry:Evaluation={id:randomUUID(),createdAt:new Date().toISOString(),status:"new",fragranceSlug:body.fragranceSlug,firstImpression:typeof body.firstImpression==="string"?body.firstImpression.slice(0,1200):"",development:typeof body.development==="string"?body.development.slice(0,1200):"",ratings:clean,consentResearch:true};
  await mkdir(directory,{recursive:true});await appendFile(filename,JSON.stringify(entry)+"\n",{encoding:"utf8",mode:0o600});
  return NextResponse.json({ok:true,id:entry.id});
 }catch{return NextResponse.json({error:"Không thể tiếp nhận đánh giá. Chưa có dữ liệu nào được lưu."},{status:400});}
}
