import Link from "next/link";
import { ArrowRight, Building2, Hotel, House } from "lucide-react";

const photos = [
  { src: "/images/dom.webp", alt: "Jasny salon z beżową sofą" },
  { src: "/images/hotel.webp", alt: "Pokój hotelowy z podwójnym łóżkiem" },
  { src: "/images/biuro.webp", alt: "Biuro ze stanowiskami komputerowymi" },
];

const services = [
  {
    title: "Odpluskwianie mieszkań i domów",
    description: "Usuwanie pluskiew z mieszkań, domów jednorodzinnych oraz apartamentów. Dobieramy metody zwalczania do indywidualnych warunków i skali problemu.",
    icon: House,
    href: "/#cennik",
    label: "Zobacz cennik",
  },
  {
    title: "Odpluskwianie hoteli",
    description: "Dyskretne zwalczanie pluskiew w hotelach, hostelach, pensjonatach i obiektach noclegowych, z uwzględnieniem specyfiki ich funkcjonowania.",
    icon: Hotel,
    href: "/uslugi/dlafirm",
    label: "Oferta dla hoteli",
  },
  {
    title: "Usuwanie pluskiew dla firm",
    description: "Odpluskwianie obiektów firmowych, lokali użytkowych i budynków instytucji. Indywidualne podejście do każdego zlecenia.",
    icon: Building2,
    href: "/uslugi/dlafirm",
    label: "Oferta dla firm",
  },
];

const servicesCSS = `
.zp-services {
  background:linear-gradient(180deg,#fff,#f6f9fc);
  color:#102942;font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
}
.zp-services,.zp-services * {box-sizing:border-box}
.zp-services .zpv-wrap {max-width:1280px;margin:auto;padding:60px 32px}
.zp-services h2,.zp-services h3,.zp-services p {margin:0}
.zp-services h2 {
  color:#102942;font-size:clamp(36px,3.8vw,50px);font-weight:760;
  line-height:1.1;letter-spacing:-.048em;text-wrap:balance;
}
.zp-services h2 span {color:#1958c8}
.zp-services p {color:#415870;line-height:1.6;text-wrap:pretty}
.zp-services .zpv-intro {max-width:760px;margin-top:16px;font-size:18px}
.zp-services .zpv-grid {
  display:grid;grid-template-columns:repeat(3,minmax(0,1fr));
  gap:20px 24px;margin-top:32px;
}
.zp-services .zpv-photo {
  display:block;width:100%;height:auto;aspect-ratio:1.55;object-fit:cover;
  border-radius:20px;background:#e8f0fc;
}
.zp-services .zpv-card {
  display:flex;flex-direction:column;align-items:flex-start;min-width:0;
  padding:24px;border:1px solid #d5e0e8;border-radius:22px;
  background:#fff;color:#102942;text-decoration:none;
  box-shadow:0 16px 38px -28px #16395940;
}
.zp-services .zpv-icon {
  box-sizing:content-box;padding:12px;border-radius:15px;
  color:#2156a6;background:#e8f0fc;flex:none;
}
.zp-services .zpv-card:nth-of-type(2) .zpv-icon {color:#186856;background:#e5f4ef}
.zp-services h3 {
  margin:16px 0 10px;font-size:21px;line-height:1.25;letter-spacing:-.024em;
  font-weight:700;color:inherit;text-wrap:balance;
}
.zp-services .zpv-link {
  display:inline-flex;align-items:center;gap:8px;
  margin-top:auto;padding-top:20px;color:#1958c8;font-size:15px;font-weight:650;
}
.zp-services .zpv-card:focus-visible {outline:3px solid #3676cb;outline-offset:4px}
@media (hover:hover) {
  .zp-services .zpv-card:hover {border-color:#85abe1;color:#1958c8}
}
@media (hover:hover) and (prefers-reduced-motion:no-preference) {
  .zp-services .zpv-link svg {transition:transform .18s ease}
  .zp-services .zpv-card:hover .zpv-link svg {transform:translateX(4px)}
}
@media (max-width:959px) {
  .zp-services .zpv-wrap {max-width:670px;padding:44px 24px}
  .zp-services .zpv-grid {gap:14px 10px;margin-top:24px}
  .zp-services .zpv-photo {height:auto;aspect-ratio:1.25;border-radius:15px}
  .zp-services .zpv-card {
    grid-column:1/-1;display:grid;grid-template-columns:auto minmax(0,1fr);
    gap:0 12px;align-items:center;padding:18px;border-radius:20px;
  }
  .zp-services .zpv-icon {padding:9px;border-radius:12px}
  .zp-services h3 {margin:0;font-size:19px}
  .zp-services .zpv-card p,.zp-services .zpv-link {grid-column:1/-1;padding-top:12px}
}
@media (max-width:600px) {
  .zp-services .zpv-wrap {padding:34px 18px}
  .zp-services h2 {font-size:clamp(27px,7.8vw,38px)}
  .zp-services .zpv-intro {margin-top:14px;font-size:16px;line-height:1.5}
  .zp-services .zpv-grid {gap:9px 8px;margin-top:16px}
  .zp-services .zpv-photo {aspect-ratio:1.12;border-radius:13px}
  .zp-services h3 {font-size:18px}
  .zp-services .zpv-card {
    grid-template-columns:auto minmax(0,1fr) auto;
    gap:10px;padding:12px 14px;min-height:64px;border-radius:16px;
  }
  .zp-services .zpv-card p {display:none}
  .zp-services .zpv-card h3 {font-size:16px;line-height:1.3;text-wrap:pretty}
  .zp-services .zpv-icon {padding:8px}
  .zp-services .zpv-link {
    grid-column:3;align-self:center;gap:0;padding:0;margin:0;font-size:0;
  }
  .zp-services .zpv-link svg {width:19px;height:19px}
}
`;

export default function Services() {
  return (
    <section className="zp-services" aria-labelledby="zp-services-title">
      <style>{servicesCSS}</style>
      <div className="zpv-wrap">
        <h2 id="zp-services-title">
          Komu pomagamy <span>w zwalczaniu pluskiew?</span>
        </h2>
        <p className="zpv-intro">
          Specjalizujemy się w zwalczaniu pluskiew domowych.
          Realizujemy zabiegi odpluskwiania dla klientów indywidualnych,
          firm oraz obiektów noclegowych.
        </p>
        <div className="zpv-grid">
          {photos.map((photo) => (
            <img key={photo.alt} className="zpv-photo" src={photo.src}
              alt={photo.alt} loading="lazy" decoding="async" />
          ))}
          {services.map(({ title, description, href, icon: Icon, label }) => (
            <Link key={title} className="zpv-card" href={href}>
              <Icon size={23} className="zpv-icon" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="zpv-link">
                {label}
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
