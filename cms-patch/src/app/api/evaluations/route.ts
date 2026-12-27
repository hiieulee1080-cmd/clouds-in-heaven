import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
export const runtime="nodejs";
const validRating=(v:unknown)=>v===null||v===undefined||(Number.isInteger(v)&&Number(v)>=1&&Number(v)<=7);
export async function POST(request:Request){
 try{
  const body=await request.json();
  if(!["chiaroscuro","peach","floral"].includes(body.fragranceSlug))return NextResponse.json({error:"Choose a valid fragrance."},{status:400});
  if(body.consentResearch!==true)return NextResponse.json({error:"Consent is required."},{status:400});
  const ratings=body.ratings||{};const keys=["pleasantness","distinctiveness","balance","everyday","freshness","sweetness","intensity"];
  if(!keys.every(k=>validRating(ratings[k])))return NextResponse.json({error:"Ratings must be between 1 and 7."},{status:400});
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if(!url||!key)return NextResponse.json({error:"Hệ thống lưu đánh giá chưa được cấu hình. Chưa có dữ liệu nào được lưu."},{status:503});
  const supabase=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
  const {error}=await supabase.from("fragrance_evaluations").insert({
   fragrance_slug:body.fragranceSlug,first_impression:typeof body.firstImpression==="string"?body.firstImpression.slice(0,1200):null,
   pleasantness:ratings.pleasantness??null,distinctiveness:ratings.distinctiveness??null,balance:ratings.balance??null,
   everyday_suitability:ratings.everyday??null,freshness:ratings.freshness??null,sweetness:ratings.sweetness??null,intensity:ratings.intensity??null,
   development_notes:typeof body.development==="string"?body.development.slice(0,1200):null,
   character_descriptors:Array.isArray(body.character)?body.character.filter((v:unknown)=>typeof v==="string").slice(0,20):[],
   reexperience_intent:["yes","maybe","no"].includes(body.reexperience)?body.reexperience:null,
   purchase_intent:["yes","maybe","no","unsure"].includes(body.purchaseIntent)?body.purchaseIntent:null,
   liked_most:typeof body.liked==="string"?body.liked.slice(0,1000):null,
   suggested_change:typeof body.change==="string"?body.change.slice(0,1000):null,
   comments:typeof body.comments==="string"?body.comments.slice(0,1500):null,consent_research:true
  });
  if(error)return NextResponse.json({error:"Không thể lưu đánh giá. Vui lòng thử lại sau."},{status:400});
  return NextResponse.json({ok:true});
 }catch{return NextResponse.json({error:"Yêu cầu không hợp lệ. Chưa có dữ liệu nào được lưu."},{status:400});}
}
