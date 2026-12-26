import Link from "next/link";
import { ArrowRight, ChevronDown, MapPin, Phone } from "lucide-react";

const linkedCities = [
  { name: "Rzeszów", slug: "rzeszow" },
  { name: "Stalowa Wola", slug: "stalowawola" },
  { name: "Sandomierz", slug: "sandomierz" },
  { name: "Lublin", slug: "lublin" },
  { name: "Kraśnik", slug: "krasnik" },
  { name: "Ostrowiec Świętokrzyski", slug: "ostrowiecswietokrzyski" },
  { name: "Biłgoraj", slug: "bilgoraj" },
  { name: "Tarnobrzeg", slug: "tarnobrzeg" },
  { name: "Leżajsk", slug: "lezajsk" },
  { name: "Nisko", slug: "nisko" },
];

const otherCities = [
  "Bodzechów",
  "Kunów",
  "Ćmielów",
  "Bałtów",
  "Waśniów",
  "Opatów"
];

const areaCSS = `
.zp-area {
  background:#fff;color:#fff;scroll-margin-top:88px;
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
}
.zp-area,.zp-area * {box-sizing:border-box}
.zp-area .zpa-wrap {max-width:1280px;margin:auto;padding:40px 32px}
.zp-area .zpa-panel {
  background:radial-gradient(ellipse at 100% 0%,#142b48 0%,transparent 55%),#090d13;
  border-radius:30px;padding:clamp(32px,4vw,54px);
  box-shadow:0 24px 54px -32px #10294280;
}
.zp-area h2,.zp-area h3,.zp-area p,.zp-area ul {margin:0;padding:0}
.zp-area ul {list-style:none}
.zp-area svg {flex:none}
.zp-area .zpa-label {
  display:inline-flex;align-items:center;gap:7px;border-radius:22px;
  background:#15342f;color:#96e6cf;font-size:14px;font-weight:650;padding:6px 13px;
}
.zp-area h2 {
  margin-top:17px;font-size:clamp(36px,3.8vw,50px);font-weight:760;
  color:#fff;line-height:1.1;letter-spacing:-.048em;text-wrap:balance;
}
.zp-area h2 span {color:#8fbdff}
.zp-area .zpa-intro {max-width:790px;color:#c4cfde;margin-top:16px;font-size:17px;line-height:1.6;text-wrap:pretty}
.zp-area .zpa-main {display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin:32px 0}
.zp-area .zpa-main :is(a,.zpa-current) {
  display:flex;align-items:center;justify-content:space-between;gap:8px;
  background:#ffffff0b;border:1px solid #364355;border-radius:15px;
  min-height:58px;height:100%;padding:12px 15px;color:#f5f8ff;
  text-decoration:none;font-size:15px;line-height:1.3;font-weight:600;
}
.zp-area .zpa-main span,.zp-area .zpa-more li {min-width:0;overflow-wrap:anywhere}
.zp-area .zpa-main svg {color:#8fbdff}
.zp-area .zpa-main .zpa-current {background:#15342f;border-color:#397668;color:#96e6cf}
.zp-area .zpa-main a:hover {background:#182f50;border-color:#6295df}
.zp-area :focus-visible {outline:3px solid #96e6cf;outline-offset:3px}
.zp-area h3 {color:#fff;font-size:18px;font-weight:650;line-height:1.35}
.zp-area .zpa-more {display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.zp-area .zpa-more li {
  padding:6px 13px;background:#ffffff08;color:#cbd6e5;font-size:14px;
  border:1px solid #303c4c;border-radius:20px;
}
.zp-area details {display:none}
.zp-area .zpa-contact {
  display:flex;align-items:center;justify-content:space-between;gap:36px;
  padding-top:28px;margin-top:32px;border-top:1px solid #303c4c;
}
.zp-area .zpa-help {max-width:570px;font-size:15px;color:#c4cfde;line-height:1.55;text-wrap:pretty}
.zp-area .zpa-help strong {display:block;font-size:18px;color:#fff;margin-bottom:5px;font-weight:650}
.zp-area .zpa-action {flex:none;text-align:center}
.zp-area .zpa-action a {
  display:flex;align-items:center;justify-content:center;gap:10px;
  min-height:56px;padding:12px 24px;border-radius:15px;background:#1958c8;
  color:#fff;text-decoration:none;font-size:17px;font-weight:650;
}
.zp-area .zpa-action a:hover {background:#1046a5}
.zp-area .zpa-action p {margin-top:9px;color:#bdcadd;font-size:13px}
@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  .zp-area .zpa-main svg {transition:transform .18s ease}
  .zp-area .zpa-main a:hover svg {transform:translateX(3px)}
}
@media (max-width:1100px) {
  .zp-area .zpa-main :is(a,.zpa-current) {padding:10px;font-size:14px}
}
@media (max-width:959px) {
  .zp-area .zpa-wrap {max-width:670px;padding:32px 24px}
  .zp-area .zpa-panel {padding:28px}
  .zp-area .zpa-main {grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:22px 0 14px}
  .zp-area .zpa-main :is(a,.zpa-current) {min-height:50px;padding:10px 13px;font-size:15px}
  .zp-area .zpa-wide {display:none}
  .zp-area details {display:block}
  .zp-area summary {
    cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;
    min-height:48px;color:#a6caff;font-size:15px;font-weight:600;
  }
  .zp-area summary::-webkit-details-marker {display:none}
  .zp-area summary svg {margin-left:auto}
  .zp-area details[open] summary svg {transform:rotate(180deg)}
  .zp-area .zpa-more {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 14px;margin:4px 0 16px}
  .zp-area .zpa-more li {background:none;border:0;padding:0}
  .zp-area .zpa-contact {display:grid;grid-template-columns:minmax(0,1fr);gap:16px;margin-top:6px;padding-top:20px}
}
@media (max-width:600px) {
  .zp-area .zpa-wrap {padding:24px 0}
  .zp-area .zpa-panel {border-radius:0;padding:30px 18px;box-shadow:none}
  .zp-area .zpa-label {padding:5px 11px;font-size:13px}
  .zp-area h2 {margin-top:14px;font-size:clamp(27px,7.8vw,38px)}
  .zp-area h2 span {display:block}
  .zp-area .zpa-intro {margin-top:12px;font-size:15px;line-height:1.5}
  .zp-area .zpa-extra {display:none}
  .zp-area .zpa-main {gap:8px;margin:18px 0 5px}
  .zp-area .zpa-main :is(a,.zpa-current) {padding:10px;gap:4px;border-radius:12px;min-height:48px;font-size:14px}
  .zp-area .zpa-main svg {width:15px}
  .zp-area .zpa-help {font-size:14px}
  .zp-area .zpa-help strong {font-size:16px}
  .zp-area .zpa-action a {padding:12px}
}
@media (max-width:359px) {
  .zp-area .zpa-main :is(a,.zpa-current) {padding:8px;font-size:13px}
  .zp-area .zpa-main svg {display:none}
}
`;

function OtherCities() {
  return (
    <ul className="zpa-more" role="list">
      {otherCities.map((city) => <li key={city}>{city}</li>)}
    </ul>
  );
}

export default function Miasta() {
  return (
    <section id="obszar-dzialania" style={{ scrollMarginTop: 96 }} className="zp-area" aria-labelledby="zpa-title">
      <style>{areaCSS}</style>
      <div className="zpa-wrap">
        <div className="zpa-panel">
          <span className="zpa-label"><MapPin size={16} aria-hidden="true" />Obszar działania</span>
          <h2 id="zpa-title">Ostrowiec Świętokrzyski <span>i okolice</span></h2>
          <p className="zpa-intro">
            Usuwamy pluskwy w Ostrowcu Świętokrzyskim i pobliskich miejscowościach.
            <span className="zpa-extra"> Dojeżdżamy do mieszkań, domów, hoteli oraz firm, zapewniając szybką i dyskretną obsługę.</span>
          </p>

          <ul className="zpa-main" role="list" aria-label="Wszystkie obsługiwane miasta">
            {linkedCities.map(({ name, slug }) => (
              <li key={slug}>
                {slug === "ostrowiecswietokrzyski" ? (
                  <span className="zpa-current" aria-current="page">{name}<MapPin size={16} aria-hidden="true" /></span>
                ) : <Link href={`/pluskwy/${slug}`}>
                  <span>{name}</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>}
              </li>
            ))}
          </ul>

          <div className="zpa-wide">
            <h3>Miejscowości w okolicy Ostrowca Świętokrzyskiego</h3>
            <OtherCities />
          </div>
          <details>
            <summary>
              Pobliskie miejscowości ({otherCities.length})
              <ChevronDown size={19} aria-hidden="true" />
            </summary>
            <OtherCities />
          </details>

          <div className="zpa-contact">
            <p className="zpa-help">
              <strong>Nie widzisz swojej miejscowości na liście?</strong>
              Obsługujemy również mniejsze miasta i wsie.
              Skontaktuj się z nami, aby sprawdzić możliwość dojazdu.
            </p>
            <div className="zpa-action">
              <a href="tel:+48572512543">
                <Phone size={19} aria-hidden="true" />
                <span>Zadzwoń: 572&nbsp;512&nbsp;543</span>
              </a>
              <p>Bezpłatna wycena telefoniczna • Kontakt 24/7</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
