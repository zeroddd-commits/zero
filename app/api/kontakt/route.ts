import nodemailer from "nodemailer";

export const runtime = "nodejs";

const maxFile = 3 * 1024 * 1024;
const maxBody = maxFile + 32768;
const attempts = new Map<string, number[]>();
const places = ["Dom", "Mieszkanie", "Hotel lub pensjonat", "Biuro lub lokal", "Inny obiekt"];

function limit(ip: string) {
  const now = Date.now();
  const times = (attempts.get(ip) ?? []).filter(t => t > now - 300000);
  if (times.length >= 5) return true;
  if (attempts.size >= 3000) attempts.delete(attempts.keys().next().value ?? "");
  attempts.set(ip, [...times, now]);
  return false;
}

function fail(status: number) {
  return Response.json({ok:false}, {status});
}

function imageType(b: Buffer) {
  if (b.subarray(0,3).equals(Buffer.from([255,216,255]))) return "jpeg";
  if (b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return "png";
  if (b.toString("ascii",0,4)==="RIFF" && b.toString("ascii",8,12)==="WEBP") return "webp";
  return null;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin && origin !== new URL(req.url).origin) return fail(403);
  const type = req.headers.get("content-type") ?? "";
  if (!type.startsWith("multipart/form-data") || !req.body) return fail(400);
  if (Number(req.headers.get("content-length")) > maxBody) return fail(413);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limit(ip)) return fail(429);

  let data: FormData;
  try {
    const reader = req.body.getReader();
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBody) { await reader.cancel(); return fail(413); }
      chunks.push(value);
    }
    data = await new Response(new Uint8Array(Buffer.concat(chunks)), {
      headers: {"Content-Type": type},
    }).formData();
  } catch { return fail(400); }

  function field(key: string) {
    const entry = data.get(key);
    return typeof entry === "string" ? entry.trim() : "";
  }
  const quick = field("mode") === "photo";
  const city = field("city"), place = field("place"), details = field("details");
  const phone = field("phone"), reply = quick ? "" : field("reply");
  if (field("website")) return fail(400);
  if (quick) {
    if (!phone || field("consent") !== "yes") return fail(400);
  } else if (!city || city.length > 70 || /[\r\n]/.test(city) ||
      !places.includes(place) || !details || details.length > 1500 ||
      (!reply && !phone)) return fail(400);
  if (reply && (reply.length > 254 || !/^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(reply))) return fail(400);
  if (phone && (!/^\+?[0-9 ()-]{7,25}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g,"")))) return fail(400);

  const attachments: {filename:string; content:Buffer; contentType:string}[] = [];
  const file = data.get("photo");
  if (file && typeof file !== "string" && file.size) {
    if (file.size > maxFile) return fail(413);
    const content = Buffer.from(await file.arrayBuffer());
    const ext = imageType(content);
    if (!ext || file.type !== "image/" + ext) return fail(415);
    attachments.push({filename:"zdjecie."+ext,content,contentType:file.type});
  }
  if (quick && attachments.length !== 1) return fail(400);

  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g,"");
  if (!user || !pass) return fail(503);
  try {
    const mail = nodemailer.createTransport({
      host:"smtp.gmail.com", port:465, secure:true, auth:{user,pass},
      connectionTimeout:10000, greetingTimeout:10000, socketTimeout:20000,
    });
    const result = await mail.sendMail({
      from:{name:"ZeroPluskiew.pl",address:user},
      to:user,
      ...(reply ? {replyTo:{name:"Klient",address:reply}} : {}),
      subject:quick ? "Zdjęcie owada – prośba o kontakt" : "Nowe zgłoszenie z ZeroPluskiew.pl",
      text:quick ? [
        "Telefon: "+phone,
        "Zaznaczona zgoda: Zgadzam się na kontakt telefoniczny w sprawie przesłanego zdjęcia.",
        "Data zgłoszenia: "+new Date().toISOString(),
      ].join("\n") : [
        "Miejscowość: "+city, "Obiekt: "+place,
        "Telefon: "+(phone || "brak"), "E-mail: "+(reply || "brak"),
        "", "Wiadomość:", details,
      ].join("\n"),
      attachments, disableFileAccess:true, disableUrlAccess:true,
    });
    if (!result.accepted.length) return fail(502);
    return Response.json({ok:true});
  } catch { return fail(502); }
}
