import { Baby, PawPrint, ShieldCheck } from "lucide-react";

const items = [
  {
    title: "Dzieci",
    desc: "Podczas odpluskwiania metodami chemicznymi dzieci powinny przebywać poza mieszkaniem. Przed rozpoczęciem zabiegu przekazujemy dokładne informacje dotyczące przygotowania pomieszczeń, wietrzenia oraz bezpiecznego powrotu do domu.",
    icon: Baby,
  },
  {
    title: "Zwierzęta domowe",
    desc: "Uwzględniamy obecność zwierząt przy planowaniu zabiegu usuwania pluskiew. Informujemy, jak przygotować mieszkanie, zabezpieczyć akwaria i terraria oraz kiedy zwierzęta mogą bezpiecznie wrócić do pomieszczeń.",
    icon: PawPrint,
  },
  {
    title: "Kobiety w ciąży",
    desc: "Szczególną uwagę zwracamy na bezpieczeństwo kobiet w ciąży. W przypadku zabiegów chemicznych zalecamy opuszczenie mieszkania na czas określony zgodnie z wymaganiami zastosowanych preparatów i metod odpluskwiania.",
    icon: ShieldCheck,
  },
];

const safetyCSS = `
.zp-safety {
  background:linear-gradient(180deg,#fff,#f6f9fc);
  color:#102942;
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
}
.zp-safety,.zp-safety * {box-sizing:border-box}
.zp-safety .zpsf-wrap {max-width:1280px;margin:0 auto;padding:64px 32px 48px}
.zp-safety h2,.zp-safety h3,.zp-safety p,.zp-safety ul {margin:0;padding:0}
.zp-safety .zpsf-label {
  display:inline-block;padding:6px 13px;border-radius:22px;
  background:#e5f4ef;color:#186856;font-size:14px;font-weight:650;
}
.zp-safety h2 {
  margin-top:16px;color:#102942;font-size:clamp(36px,3.8vw,50px);
  font-weight:760;letter-spacing:-.048em;line-height:1.1;text-wrap:balance;
}
.zp-safety h2 span {color:#1958c8}
.zp-safety p {color:#415870;line-height:1.6;text-wrap:pretty}
.zp-safety .zpsf-intro {max-width:790px;margin-top:16px;font-size:18px}
.zp-safety ul {
  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
  gap:clamp(16px,1.8vw,24px);margin-top:34px;list-style:none;
}
.zp-safety li {
  padding:clamp(20px,2vw,28px);border:1px solid #d5e0e8;
  border-radius:22px;background:#fff;box-shadow:0 16px 38px -28px #16395940;
}
.zp-safety h3 {
  display:flex;align-items:center;gap:12px;color:#102942;
  font-size:clamp(18px,1.5vw,20px);font-weight:700;letter-spacing:-.02em;line-height:1.3;
}
.zp-safety svg {flex:none}
.zp-safety h3 svg {
  box-sizing:content-box;padding:11px;border-radius:14px;background:#e8f0fc;color:#2156a6;
}
.zp-safety li:nth-child(2) svg {background:#e5f4ef;color:#186856}
.zp-safety li p {font-size:clamp(15px,1.2vw,16px);margin-top:15px}
.zp-safety .zpsf-note {
  display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 15px;
  padding:22px 26px;margin-top:24px;
  border:1px solid #cce6df;background:#edf8f5;border-radius:20px;
}
.zp-safety .zpsf-note svg {grid-row:span 2;color:#186856}
.zp-safety .zpsf-note h3 {font-size:18px}
.zp-safety .zpsf-note p {max-width:95ch;font-size:15px}
@media (max-width:959px) {
  .zp-safety .zpsf-wrap {max-width:670px;padding:44px 24px}
  .zp-safety ul {
    grid-template-columns:minmax(0,1fr);gap:0;margin-top:24px;padding:0 22px;
    background:#fff;border:1px solid #d5e0e8;border-radius:22px;
    box-shadow:0 16px 38px -28px #16395940;
  }
  .zp-safety li {padding:20px 0;background:none;border:0;border-radius:0;box-shadow:none}
  .zp-safety li + li {border-top:1px solid #dce6ed}
  .zp-safety li p {margin-top:10px}
  .zp-safety .zpsf-note {margin-top:18px;padding:20px}
}
@media (max-width:600px) {
  .zp-safety .zpsf-wrap {padding:32px 18px}
  .zp-safety .zpsf-label {font-size:13px;padding:5px 11px}
  .zp-safety h2 {margin-top:14px;font-size:clamp(26px,7.8vw,38px)}
.zp-safety .zpsf-intro {
  display:none;
}  .zp-safety ul {margin-top:18px;padding:0 16px;border-radius:19px}
  .zp-safety li {padding:16px 0}
  .zp-safety h3 {gap:10px;font-size:17px}
  .zp-safety h3 svg {padding:8px;border-radius:12px}
  .zp-safety li p {margin-top:8px;font-size:15px;line-height:1.55}
  .zp-safety .zpsf-note {padding:16px;gap:9px 10px;align-items:center;margin-top:14px;border-radius:18px}
  .zp-safety .zpsf-note svg {grid-row:auto}
  .zp-safety .zpsf-note h3 {font-size:16px}
  .zp-safety .zpsf-note p {grid-column:1/-1;line-height:1.55}
}
`;

export default function SafetySection() {
  return (
    <section className="zp-safety" aria-labelledby="zp-safety-title">
      <style>{safetyCSS}</style>
      <div className="zpsf-wrap">
        <span className="zpsf-label">Bezpieczeństwo zabiegu</span>
        <h2 id="zp-safety-title">
          Bezpieczeństwo podczas <span>usuwania pluskiew</span>
        </h2>
        <p className="zpsf-intro">
          Profesjonalne odpluskwianie to nie tylko zwalczanie
          insektów, ale również odpowiednia troska o zdrowie
          domowników i zwierząt. Przed każdym zabiegiem
          przekazujemy szczegółowe zalecenia dotyczące
          przygotowania mieszkania oraz bezpiecznego powrotu
          do pomieszczeń po zakończeniu prac.
        </p>

        <ul role="list">
          {items.map(({ title, desc, icon: Icon }) => (
            <li key={title}>
              <h3>
                <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                {title}
              </h3>
              <p>{desc}</p>
            </li>
          ))}
        </ul>

        <div className="zpsf-note">
          <ShieldCheck size={24} aria-hidden="true" />
          <h3>Wszystko wyjaśnimy przed zabiegiem</h3>
          <p>
            Nie musisz samodzielnie zastanawiać się, jak
            przygotować mieszkanie do odpluskwiania.
            Podczas rozmowy telefonicznej przekażemy Ci
            wszystkie niezbędne informacje i odpowiemy
            na Twoje pytania.
          </p>
        </div>
      </div>
    </section>
  );
}
