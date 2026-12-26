"use client";

import { useId, useState } from "react";
import { ChevronDown, Cloud, Layers, SprayCan, Thermometer } from "lucide-react";

const methods = [
  {
    icon: Thermometer,
    title: "Zwalczanie pluskiew gorącą parą",
    type: "Metoda termiczna",
    intro: "Parowanie to metoda zwalczania pluskiew wykorzystująca działanie wysokiej temperatury.",
    rest: "Gorąca para pozwala eliminować dorosłe osobniki, nimfy oraz jaja w miejscach, do których dociera odpowiednia temperatura. Zabieg wykonujemy szczególnie dokładnie w obrębie materaców, szwów tapicerki, konstrukcji łóżek oraz szczelin mebli. Metoda termiczna stanowi również wartościowe uzupełnienie innych technik odpluskwiania.",
  },
  {
    icon: Cloud,
    title: "Zamgławianie ULV",
    type: "Metoda chemiczna",
    intro: "Zamgławianie ULV polega na rozprowadzaniu preparatu owadobójczego w postaci bardzo drobnych kropelek.",
    rest: "Technika ta umożliwia równomierne rozprowadzenie środka w odpowiednio przygotowanym pomieszczeniu. Zamgławianie stosujemy jako element zwalczania pluskiew, uwzględniając rozmieszczenie ich kryjówek, wielkość pomieszczeń oraz stopień infestacji.",
  },
  {
    icon: SprayCan,
    title: "Oprysk szczegółowy",
    type: "Precyzyjna aplikacja preparatu",
    intro: "Oprysk szczegółowy polega na precyzyjnym nanoszeniu odpowiednio dobranych preparatów owadobójczych w miejscach występowania pluskiew.",
    rest: "Szczególną uwagę poświęcamy konstrukcjom łóżek, szczelinom mebli, listwom przypodłogowym oraz innym potencjalnym kryjówkom insektów. W zależności od zastosowanego preparatu metoda może zapewniać również przedłużone działanie preparatu po zakończeniu zabiegu.",
  },
  {
    icon: Layers,
    title: "Metoda łączona – kompleksowe odpluskwianie",
    type: "Połączenie metod zwalczania pluskiew",
    intro: "Metoda łączona wykorzystuje zalety kilku technik zwalczania pluskiew, takich jak parowanie, zamgławianie ULV oraz oprysk szczegółowy.",
    rest: "Poszczególne działania dobieramy indywidualnie do skali problemu, rodzaju obiektu oraz miejsc bytowania insektów. Takie podejście pozwala działać zarówno na dostępne kryjówki pluskiew, jak i ograniczać rozwój ich populacji. W razie potrzeby planujemy również kolejne zabiegi.",
  },
];

const methodsCSS = `
.zp-methods {
  background:linear-gradient(180deg,#f8fafc,#fff);
  color:#102942;
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
  scroll-margin-top:96px;
}
.zp-methods,.zp-methods * {box-sizing:border-box}
.zp-methods .zpm-wrap {max-width:1280px;margin:auto;padding:64px 32px}
.zp-methods h2,.zp-methods h3,.zp-methods p {margin:0;color:inherit}
.zp-methods .zpm-label {
  display:inline-block;padding:6px 13px;border-radius:20px;
  background:#e5f4ef;color:#186856;font-size:14px;font-weight:650;
}
.zp-methods h2 {
  margin-top:16px;font-weight:760;font-size:clamp(36px,3.8vw,50px);
  line-height:1.1;letter-spacing:-.048em;text-wrap:balance;
}
.zp-methods h2 span {color:#1958c8}
.zp-methods p {color:#415870;line-height:1.65;text-wrap:pretty}
.zp-methods .zpm-intro {max-width:780px;margin-top:16px;font-size:18px;line-height:1.6}
.zp-methods .zpm-grid {
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:36px;
}
.zp-methods .zpm-card {
  min-width:0;background:#fff;border:1px solid #d5e0e8;
  border-radius:24px;padding:28px;box-shadow:0 16px 38px -28px #16395940;
}
.zp-methods .zpm-head {display:flex;align-items:flex-start;gap:14px;margin-bottom:16px}
.zp-methods .zpm-head > svg {
  flex:none;box-sizing:content-box;padding:12px;border-radius:15px;
  background:#e8f0fc;color:#2156a6;
}
.zp-methods .zpm-card:nth-child(4n+1) .zpm-head > svg,
.zp-methods .zpm-card:nth-child(4n) .zpm-head > svg {background:#e5f4ef;color:#186856}
.zp-methods h3 {font-size:21px;line-height:1.25;font-weight:700;letter-spacing:-.024em;text-wrap:balance}
.zp-methods .zpm-type {margin-top:5px;font-size:14px;line-height:1.4;font-weight:600;color:#1958c8}
.zp-methods .zpm-toggle {display:none}
@media (max-width:959px) {
  .zp-methods .zpm-wrap {padding:44px 24px}
  .zp-methods .zpm-grid {gap:16px;margin-top:28px}
  .zp-methods .zpm-card {padding:20px}
  .zp-methods h3 {font-size:19px}
  .zp-methods .zpm-head {gap:10px}
  .zp-methods .zpm-head > svg {padding:9px}
}
@media (max-width:767px) {
  .zp-methods .zpm-wrap {max-width:670px;padding:36px 18px}
  .zp-methods h2 {margin-top:13px;font-size:clamp(27px,7.8vw,38px)}
  .zp-methods .zpm-intro {font-size:16px;line-height:1.5;margin-top:14px}
  .zp-methods .zpm-grid {grid-template-columns:minmax(0,1fr);margin-top:22px;gap:14px}
  .zp-methods .zpm-card {border-radius:20px;padding:18px}
  .zp-methods .zpm-head {margin-bottom:12px;gap:11px}
  .zp-methods .zpm-head > svg {padding:8px;border-radius:12px}
  .zp-methods h3 {font-size:18px}
  .zp-methods .zpm-type {font-size:13px}
  .zp-methods .zpm-description {font-size:15px;line-height:1.55}
  @media (scripting:enabled) {
    .zp-methods .zpm-card {padding-bottom:10px}
    .zp-methods .zpm-card[data-open="false"] .zpm-rest {display:none}
    .zp-methods .zpm-toggle {
      display:inline-flex;align-items:center;gap:6px;min-height:44px;
      border:0;background:transparent;margin-top:4px;padding:0;
      font:inherit;font-size:15px;font-weight:650;color:#1958c8;cursor:pointer;
    }
    .zp-methods .zpm-toggle:focus-visible {outline:3px solid #3676cb;outline-offset:3px;border-radius:6px}
    .zp-methods .zpm-toggle[aria-expanded="true"] svg {transform:rotate(180deg)}
  }
}
@media (prefers-reduced-motion:no-preference) {
  .zp-methods .zpm-toggle svg {transition:transform .18s ease}
}
`;

function MethodCard({ method }: { method: (typeof methods)[number] }) {
  const [open, setOpen] = useState(false);
  const descriptionId = useId();
  const Icon = method.icon;
  const label = open ? "Zwiń" : "Czytaj więcej";

  return (
    <article className="zpm-card" data-open={open ? "true" : "false"}>
      <div className="zpm-head">
        <Icon size={23} aria-hidden="true" />
        <div>
          <h3>{method.title}</h3>
          <p className="zpm-type">{method.type}</p>
        </div>
      </div>
      <p className="zpm-description">
        {method.intro}
        <span id={descriptionId} className="zpm-rest">{" "}{method.rest}</span>
      </p>
      <button
        type="button"
        className="zpm-toggle"
        aria-expanded={open}
        aria-controls={descriptionId}
        aria-label={label + " – " + method.title}
        onClick={() => setOpen((value) => !value)}
      >
        {label}
        <ChevronDown size={18} aria-hidden="true" />
      </button>
    </article>
  );
}

export default function MethodsSection() {
  const headingId = useId();

  return (
    <section className="zp-methods" aria-labelledby={headingId}>
      <style>{methodsCSS}</style>
      <div className="zpm-wrap">
        <span className="zpm-label">Metody odpluskwiania</span>
        <h2 id={headingId}>Jak skutecznie <span>zwalczamy pluskwy?</span></h2>
        <p className="zpm-intro">
          Skuteczne usuwanie pluskiew wymaga odpowiedniej wiedzy,
          precyzji oraz właściwego doboru metod dezynsekcji.
          Wykorzystujemy techniki termiczne i chemiczne, dostosowując
          sposób odpluskwiania do skali problemu, miejsc występowania
          insektów oraz warunków panujących w danym obiekcie.
        </p>
        <div className="zpm-grid">
          {methods.map((method) => (
            <MethodCard key={method.title} method={method} />
          ))}
        </div>
      </div>
    </section>
  );
}
