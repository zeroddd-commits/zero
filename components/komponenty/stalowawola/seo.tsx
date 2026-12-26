import { MapPin, ArrowRight } from "lucide-react";

const localCSS = `
.zpc-local {scroll-margin-top:96px;font:16px/1.6 var(--font-geist-sans,Arial),Arial,sans-serif;background:#fff;color:#fff}
.zpc-local,.zpc-local * {box-sizing:border-box}
.zpc-local .zpc-out {max-width:1280px;margin:auto;padding:36px 32px}
.zpc-local .zpc-box {
 display:grid;grid-template-columns:1.15fr 1fr;gap:52px;align-items:center;
 background:radial-gradient(ellipse at 100% 0%,#142b48,transparent 58%),#090d13;
 border-radius:28px;padding:clamp(32px,4vw,54px);
}
.zpc-local .zpc-place {display:inline-flex;align-items:center;gap:8px;font-size:14px;font-weight:650;color:#96e6cf;background:#15342f;border-radius:24px;padding:6px 13px}
.zpc-local h2 {margin:16px 0 0;color:#fff;font-size:clamp(32px,3.2vw,44px);line-height:1.1;letter-spacing:-.04em;font-weight:760;text-wrap:balance}
.zpc-local h3 {margin:0;font-size:21px;color:#a6caff;line-height:1.3;font-weight:700}
.zpc-local p {margin:14px 0 0;color:#d0dbe8;text-wrap:pretty}
.zpc-local .zpc-advice {padding:26px;border-radius:20px;border:1px solid #364355;background:#ffffff08}
.zpc-local a {display:inline-flex;align-items:center;gap:8px;color:#a6caff;font-weight:650;min-height:44px;margin-top:12px;text-decoration:none}
.zpc-local a:hover {text-decoration:underline}
.zpc-local a:focus-visible {outline:3px solid #96e6cf;outline-offset:3px}
@media(max-width:959px){
 .zpc-local .zpc-out {max-width:670px;padding:26px 24px}
 .zpc-local .zpc-box {grid-template-columns:1fr;gap:22px;padding:28px}
}
@media(max-width:600px){
 .zpc-local .zpc-out {padding:18px 0}
 .zpc-local .zpc-box {padding:30px 18px;gap:18px;border-radius:0}
 .zpc-local .zpc-advice {padding:16px 16px 10px}
 .zpc-local h2 {font-size:clamp(26px,7.8vw,36px)}
 .zpc-local h3 {font-size:18px}
 .zpc-local p,.zpc-local a {font-size:15px;margin-top:10px}
}
`;

export default function Seo() {
  return (
    <section id="lokalnie" className="zpc-local">
      <style>{localCSS}</style>
      <div className="zpc-out">
        <div className="zpc-box">
          <div>
            <span className="zpc-place"><MapPin size={16} aria-hidden="true" />Stalowa Wola i okolice</span>
            <h2>Jak zgłosić ślady pluskiew w kilku pokojach?</h2>
            <p>Jeśli w mieszkaniu w Stalowej Woli ślady pojawiły się w różnych miejscach, opisz każdy pokój osobno. Na przykład w sypialni widzisz ciemne kropki na szwie materaca, a w salonie udało Ci się zrobić zdjęcie owada na kanapie.</p>
          </div>
          <div className="zpc-advice">
            <h3>Co zapisać przed drugą wizytą?</h3>
            <p>Zanotuj datę i miejsce każdej nowej obserwacji. Jeśli robisz zdjęcia, przypisz je do konkretnych pokoi. Dzięki temu podczas drugiej wizyty technik będzie mógł porównać te miejsca z ustaleniami z pierwszych oględzin.</p>
            <a href="#cennik">Sprawdź koszt dwóch wizyt <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
