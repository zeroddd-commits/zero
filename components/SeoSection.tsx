import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import treatment from "../public/images/ddd.webp";
import bedbugs from "../public/images/ddd2.webp";

const seoCSS = `
.zp-seo {
  color:#102942;
  background:linear-gradient(180deg,#f6f9fc,#fff 50%,#f2faf8);
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
}
.zp-seo,.zp-seo * {box-sizing:border-box}
.zp-seo .zpe-wrap {max-width:1280px;margin:0 auto;padding:68px 32px}
.zp-seo article {
  display:grid;
  grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);
  grid-template-areas:"heading photo" "body photo";
  column-gap:clamp(36px,5vw,68px);row-gap:20px;
}
.zp-seo article + article {
  grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);
  grid-template-areas:"photo heading" "photo body";
  margin-top:54px;padding-top:54px;border-top:1px solid #d5e0e8;
}
.zp-seo .zpe-heading {grid-area:heading;align-self:end}
.zp-seo .zpe-label {
  display:inline-block;color:#2156a6;background:#e8f0fc;
  padding:6px 13px;border-radius:22px;font-size:14px;font-weight:650;
  line-height:1.4;text-wrap:balance;
}
.zp-seo article + article .zpe-label {color:#186856;background:#e5f4ef}
.zp-seo h2 {
  margin:18px 0 0;color:#102942;font-size:clamp(36px,3.8vw,50px);
  font-weight:760;line-height:1.08;letter-spacing:-.048em;text-wrap:balance;
}
.zp-seo h2 span {display:block;color:#1958c8}
.zp-seo .zpe-body {grid-area:body;align-self:start;max-width:58ch}
.zp-seo p {margin:0;color:#415870;font-size:17px;line-height:1.6;text-wrap:pretty}
.zp-seo p + p {margin-top:14px}
.zp-seo strong {color:#102942;font-weight:650}
.zp-seo a {color:#1958c8;text-decoration:none;font-weight:600}
.zp-seo a:hover {color:#1046a5;text-decoration:underline;text-underline-offset:3px}
.zp-seo a:focus-visible {outline:3px solid #3676cb;outline-offset:4px;border-radius:5px}
.zp-seo .zpe-link {
  display:inline-flex;align-items:center;gap:9px;min-height:44px;
  margin-top:12px;line-height:1.4;font-weight:650;
}
.zp-seo .zpe-link svg {flex:none}
.zp-seo .zpe-photo {
  grid-area:photo;align-self:center;min-width:0;overflow:hidden;
  border-radius:26px;border:1px solid #d5e0e8;
  box-shadow:0 22px 48px -26px #16395955;background:#fff;
}
.zp-seo .zpe-photo img {display:block;width:100%;height:auto}
@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  .zp-seo .zpe-link svg {transition:transform .18s ease}
  .zp-seo .zpe-link:hover svg {transform:translateX(4px)}
}
@media (max-width:959px) {
  .zp-seo .zpe-wrap {max-width:670px;padding:46px 24px}
  .zp-seo article,.zp-seo article + article {
    grid-template-columns:minmax(0,1fr);
    grid-template-areas:"heading" "photo" "body";gap:20px;
  }
  .zp-seo article + article {margin-top:32px;padding-top:36px}
  .zp-seo .zpe-body {max-width:none}
  .zp-seo .zpe-photo {border-radius:22px}
}
@media (max-width:600px) {
  .zp-seo .zpe-wrap {padding:32px 18px}
  .zp-seo article,.zp-seo article + article {gap:16px}
  .zp-seo article + article {margin-top:22px;padding-top:28px}
  .zp-seo .zpe-label {font-size:13px;padding:5px 11px}
  .zp-seo h2 {margin-top:14px;font-size:clamp(26px,7.8vw,38px)}
  .zp-seo .zpe-photo {border-radius:19px;box-shadow:0 12px 30px -20px #16395944}
  .zp-seo p {font-size:16px;line-height:1.55}
  .zp-seo p + p {margin-top:12px}
  .zp-seo .zpe-link {margin-top:8px;font-size:15px;gap:7px}
}
`;

function Photo({ src, alt }: { src: typeof treatment; alt: string }) {
  return (
    <div className="zpe-photo">
      <Image src={src} alt={alt} unoptimized loading="eager" />
    </div>
  );
}

export default function SeoSection() {
  return (
    <section className="zp-seo">
      <style>{seoCSS}</style>
      <div className="zpe-wrap">
        <article>
          <div className="zpe-heading">
            <span className="zpe-label">Przyczyny występowania pluskiew</span>
            <h2>Dlaczego pluskwy <span>pojawiają się w domu?</span></h2>
          </div>
          <Photo
            src={bedbugs}
            alt="Pluskwy domowe, jaja i ciemne ślady na szwie materaca"
          />
          <div className="zpe-body">
            <p>
              Pojawienie się <strong>pluskiew domowych</strong> nie świadczy o
              braku czystości. Problem może wystąpić zarówno w zadbanym
              mieszkaniu, domu jednorodzinnym, jak i nowoczesnym apartamencie
              czy hotelu.
            </p>
            <p>
              Pluskwy mogą trafić do mieszkania wraz z bagażem po podróży,
              odzieżą, używanymi meblami oraz innymi przedmiotami. W budynkach
              wielorodzinnych mogą również przemieszczać się pomiędzy
              sąsiednimi lokalami przez szczeliny i przestrzenie wokół
              instalacji.
            </p>
            <p>
              Niewielkie rozmiary owadów oraz ich liczne kryjówki utrudniają
              szybkie wykrycie problemu. Dlatego warto reagować już po
              zauważeniu pierwszych oznak ich obecności.
            </p>
            <Link href="/poradnik/pluskwy-objawy-obecnosci" className="zpe-link">
              Jak rozpoznać obecność pluskiew?{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>
        <article>
          <div className="zpe-heading">
            <span className="zpe-label">Przebieg usługi</span>
            <h2>Jak przebiega <span>odpluskwianie?</span></h2>
          </div>
          <Photo
            src={treatment}
            alt="Technik wykonuje oprysk w pokoju przy oknie"
          />
          <div className="zpe-body">
            <p>
              Każde zgłoszenie rozpoczynamy od rozmowy telefonicznej i
              bezpłatnej wyceny. Podczas pierwszej wizyty przeprowadzamy
              oględziny mieszkania, ustalamy miejsca występowania pluskiew
              oraz dobieramy odpowiednią metodę dezynsekcji.
            </p>
            <p>
              Pełna usługa usuwania pluskiew obejmuje{" "}
              <strong>dwie wizyty</strong> wykonywane w ustalonym odstępie
              czasu. Podczas drugiej wizyty sprawdzamy efekty wcześniejszych
              działań i przeprowadzamy kolejny zabieg.
            </p>
            <p>
              Realizujemy profesjonalne odpluskwianie między innymi w{" "}
              <Link href="/pluskwy/stalowawola">Stalowej Woli</Link>,{" "}
              <Link href="/pluskwy/rzeszow">Rzeszowie</Link>{" "}
              oraz <Link href="/pluskwy/lublin">Lublinie</Link>.
              Dojeżdżamy również do okolicznych miejscowości, zapewniając
              dyskretną obsługę.
            </p>
            <Link href="#cennik" className="zpe-link">
              Sprawdź cennik usuwania pluskiew{" "}
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
