import { hasLab,runLab } from '../../../../lib/labs/index.mjs';
export async function POST(request,{params}){
 const {kind}=await params;
 if(!hasLab(kind))return Response.json({error:'Unknown lab.'},{status:404});
 try{
   const text=await request.text();
   if(text.length>100000)return Response.json({error:'Request is too large.'},{status:413});
   let data;
   try{data=JSON.parse(text);}catch{return Response.json({error:'Invalid JSON.'},{status:400});}
   return Response.json(runLab(kind,data),{headers:{'Cache-Control':'no-store'}});
 }catch(error){
   if(error instanceof RangeError)return Response.json({error:error.message},{status:400});
   return Response.json({error:'Invalid or unsupported input.'},{status:400});
 }
}
