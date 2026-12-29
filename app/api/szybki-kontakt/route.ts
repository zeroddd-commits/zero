import nodemailer from "nodemailer";
export const runtime = "nodejs";
const attempts = new Map<string, number[]>();
const bad = (status:number) => Response.json({ok:false},{status});

export async function POST(request:Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && new URL(origin).host !== request.headers.get("host")) return bad(403);
    if (!request.headers.get("content-type")?.startsWith("multipart/form-data")) return bad(415);
    if (Number(request.headers.get("content-length")) > 3400000) return bad(413);
    const ip = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-forwarded-for")?.split(",")[0] || "local";
    const now = Date.now();
    const recent = (attempts.get(ip) || []).filter(t=>now-t < 300000);
    if (recent.length>=5) return bad(429);
    if (attempts.size>=4000) attempts.clear();
    attempts.set(ip,[...recent,now]);
    const data = await request.formData();
    const name=String(data.get("name")||"").trim();
    const phone=String(data.get("phone")||"").trim();
    if (data.get("consent")!=="yes" || name.length>60 || /[\r\n]/.test(name) ||
      !/^\+?[0-9 ()-]{7,25}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g,""))) return bad(400);
    const photo=data.get("photo");
    const attachments: {filename:string;content:Buffer;contentType:string}[]=[];
    if(photo!==null){
      if(typeof photo==="string" || photo.size<12) return bad(415);
      if(photo.size>3145728) return bad(413);
      const content=Buffer.from(await photo.arrayBuffer());
      const ext=content.subarray(0,3).toString("hex")==="ffd8ff" ? "jpeg" :
        content.subarray(0,8).toString("hex")==="89504e470d0a1a0a" ? "png" :
        content.toString("ascii",0,4)==="RIFF" && content.toString("ascii",8,12)==="WEBP" ? "webp" : "";
      if(!ext || photo.type!=="image/"+ext) return bad(415);
      attachments.push({filename:"owad."+ext,content,contentType:photo.type});
    }
    const user=process.env.GMAIL_USER?.trim(), pass=process.env.GMAIL_APP_PASSWORD?.replace(/\s/g,"");
    const to=user;
    if(!user || !pass || !to) return bad(503);
    const smtp=nodemailer.createTransport({service:"gmail", auth:{user,pass},connectionTimeout:8000,socketTimeout:15000});
    const result=await smtp.sendMail({from:user,to,attachments,
      subject: photo ? "ZeroPluskiew.pl – identyfikacja owada i kontakt" : "ZeroPluskiew.pl – prośba o szybki kontakt",
      text:["Telefon: "+phone,"Imię: "+(name||"Nie podano"),photo?"Klient prosi o identyfikację owada ze zdjęcia.":"Klient prosi o oddzwonienie.","Zaznaczono zgodę na kontakt telefoniczny w sprawie zgłoszenia."].join("\n")});
    if(!result.accepted?.length) return bad(502);
    return Response.json({ok:true});
  } catch {return bad(500)}
}
