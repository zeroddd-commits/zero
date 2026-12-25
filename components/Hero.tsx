"use client";

import { useId, useRef, useState } from "react";
import { Calendar, Car, MapPin, Camera, ChevronRight, Copy, Mail, MessageCircle, MessageSquare, Phone, X } from "lucide-react";
import Link from "next/link";

const email = "kontakt@zeropluskiew.pl";
const phone = "+48572512543";
// Wpisz adresy profili, aby pokazać dodatkowe opcje w oknie kontaktowym.
const whatsappUrl = "";
const messengerUrl = "";
const displayPhone = "572 512 543";

const channels = [
  {
    label: "WhatsApp",
    href: whatsappUrl,
    icon: MessageCircle,
  },
  {
    label: "Messenger",
    href: messengerUrl,
    icon: MessageCircle,
  },
  {
    label: "MMS",
    href: `sms:${phone}`,
    icon: MessageSquare,
    detail: displayPhone,
  },
  {
    label: "E-mail",
    detail: email,
    href: `mailto:${email}?subject=${encodeURIComponent("Czy to pluskwa? Zdjęcie owada")}`,
    icon: Mail,
  },
];

function ContactButtons() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [copyStatus, setCopyStatus] = useState("");

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(phone);
      setCopyStatus("Skopiowano numer");
    } catch {
      setCopyStatus("Zaznacz i skopiuj numer");
    }
  }

  return (
    <>
      <div className="zp-actions">
        <a href={`tel:${phone}`}><Phone size={20} aria-hidden="true" />Zadzwoń {displayPhone}</a>
        <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          <Camera size={21} aria-hidden="true" />Wyślij zdjęcie owada
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={`${titleId}-description`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => setCopyStatus("")}
        style={{
          position: "fixed",
          inset: "50% auto auto 50%",
          margin: 0,
          transform: "translate(-50%, -50%)",
          boxSizing: "border-box",
          width: "min(390px, calc(100% - 2rem))",
          height: "fit-content",
          maxHeight: "90dvh",
        }}
        className="zp-dialog"
      >
        <div>
          <div className="zp-row">
            <h2 id={titleId}>Wyślij zdjęcie owada</h2>
            <button type="button" aria-label="Zamknij" onClick={() => dialog.current?.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <p id={`${titleId}-description`}>Zrób wyraźne zdjęcie z bliska. Wybierz sposób kontaktu i dołącz zdjęcie do wiadomości.</p>
          {channels.filter(({ href }) => Boolean(href)).map(({ label, href, icon: Icon, detail }) => (
            <div className="zp-channel" key={label}>
              <a href={href} onClick={() => dialog.current?.close()}>
                <Icon size={20} aria-hidden="true" />
                <span>{label}{detail && <small>{detail}</small>}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </a>
              {label === "MMS" && <button type="button" onClick={copyNumber} aria-label="Kopiuj numer telefonu">
                <Copy size={17} aria-hidden="true" /> Kopiuj
              </button>}
            </div>
          ))}
          <p role="status">{copyStatus}</p>
          <p>Nie masz zdjęcia? <a href={`tel:${phone}`}>Zadzwoń {displayPhone}</a></p>
        </div>
      </dialog>
    </>
  );
}

const cities = [
  { name: "Rzeszowie", slug: "rzeszow" },
  { name: "Stalowej Woli", slug: "stalowawola" },
  { name: "Sandomierzu", slug: "sandomierz" },
  { name: "Lublinie", slug: "lublin" },
  { name: "Kraśniku", slug: "krasnik" },
  {
    name: "Ostrowcu Świętokrzyskim",
    slug: "ostrowiecswietokrzyski",
  },
  { name: "Biłgoraju", slug: "bilgoraj" },
  { name: "Tarnobrzegu", slug: "tarnobrzeg" },
  { name: "Leżajsku", slug: "lezajsk" },
  { name: "Nisku", slug: "nisko" },
];

const heroCSS = `
.zph {
  --ink:#102942; --blue:#1958c8; --body:#415870;
  color:var(--ink);font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
  background:linear-gradient(112deg,#fff 21%,#f6f9fc 62%,#e7f2f7);
  overflow:hidden;isolation:isolate;
}
.zph,.zph * {box-sizing:border-box}
.zph .zp-wrap {margin:auto;max-width:1280px;padding:62px 32px 32px}
.zph .zp-grid {display:grid;grid-template-columns:minmax(0,1.14fr) minmax(0,1fr);align-items:center;gap:68px}
.zph .zp-status {display:flex;align-items:center;gap:12px;margin:0 0 24px;font-size:14px;font-weight:600;color:#305069}
.zph .zp-status::before {content:"";width:9px;height:9px;margin-left:5px;border-radius:50%;background:#168569;box-shadow:0 0 0 5px #def3eb}
.zph .zp-status span {padding-left:12px;border-left:1px solid #c9d6dd}
.zph h1 {margin:0;color:var(--ink);font-size:clamp(44px,5.05vw,66px);line-height:1.04;font-weight:760;letter-spacing:-.054em}
.zph h1 span {display:block}
.zph h1 em {position:relative;display:inline-block;font-style:normal;color:var(--blue)}
.zph h1 svg {position:absolute;width:72%;height:auto;bottom:-.16em;right:0;color:#6fb6aa}
.zph .zp-intro {margin:30px 0 26px;max-width:520px;color:var(--body);font-size:clamp(17px,1.45vw,20px);line-height:1.55;text-wrap:pretty}
.zph .zp-actions {display:flex;gap:12px;flex-wrap:wrap}
.zph .zp-actions > * {
  display:inline-flex;align-items:center;justify-content:center;gap:10px;
  min-height:58px;padding:13px 20px;font:inherit;font-weight:650;line-height:1.3;
  color:#164997;background:white;border:1px solid #bfcee4;border-radius:15px;
  text-decoration:none;cursor:pointer;
}
.zph .zp-actions > a {background:var(--blue);border-color:var(--blue);color:white;box-shadow:0 7px 15px #1e57b721}
.zph .zp-actions > a:hover {background:#1046a5}
.zph .zp-actions > button:hover {background:#f0f6ff;border-color:#759ad5}
.zph .zp-mail {margin-top:16px;display:inline-flex;align-items:center;gap:9px;color:var(--body);font-size:14px;text-decoration:none}
.zph .zp-mail:hover,.zph .zp-info a:hover {text-decoration:underline}
.zph :focus-visible {outline:3px solid #3676cb;outline-offset:4px}
.zph .zp-visual {position:relative;isolation:isolate;width:100%;max-width:498px;justify-self:center}
.zph .zp-visual::before {content:"";position:absolute;inset:4% -7% -3% 6%;border-radius:46% 52% 42% 52%;background:#cee6e8;transform:rotate(-12deg);z-index:-2}
.zph .zp-visual::after {content:"";position:absolute;inset:-3% -4% 5% 3%;border:1px solid #99c1cd;border-radius:32px 26% 32px 20%;transform:rotate(3deg);z-index:-1}
.zph .zp-visual img {display:block;width:100%;height:auto;max-width:498px;aspect-ratio:1199/1312;object-fit:contain;border-radius:32px 26% 32px 20%;box-shadow:0 24px 48px -24px #16395966}
.zph .zp-car {position:absolute;bottom:9%;left:-8%;display:flex;align-items:center;gap:13px;
  background:white;padding:15px 20px 15px 15px;border-radius:19px;box-shadow:0 12px 36px #19314b22;
  color:#516478;font-size:13px;line-height:1.5}
.zph .zp-car svg,.zph .zp-info > svg {flex:none;box-sizing:content-box;padding:11px;background:#e5f4ef;border-radius:14px;color:#186856}
.zph .zp-car b {display:block;font-size:16px;color:var(--ink)}
.zph .zp-bar {margin-top:60px;border-top:1px solid #d5e0e8;display:grid;grid-template-columns:1fr 1.18fr;gap:48px;padding-top:26px}
.zph .zp-info {display:flex;align-items:flex-start;gap:16px;font-size:15px;color:var(--body);line-height:1.65}
.zph .zp-info > svg {background:#e8f0fc;color:#2156a6}
.zph .zp-info b,.zph summary {display:block;color:var(--ink);font-size:17px;font-weight:700}
.zph .zp-info a {color:#1854b0;text-decoration:none;font-weight:600;display:inline-flex;align-items:center;gap:2px}
.zph details {min-width:0}
.zph summary {cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px}
.zph summary::-webkit-details-marker {display:none}
.zph summary svg {transform:rotate(90deg)}
.zph details[open] summary svg {transform:rotate(-90deg)}
.zph .zp-cities {margin:8px 0 0}
.zph .zp-cities a {font-weight:500;display:inline;text-decoration:underline;text-underline-offset:3px}
.zph .zp-dialog {padding:0;border:0;border-radius:22px;background:#fff;color:var(--ink);font:inherit;overflow:auto;box-shadow:0 12px 48px #10294230}
.zph .zp-dialog::backdrop {background:#0b223d75}
.zph .zp-dialog > div {padding:20px}
.zph .zp-dialog h2 {margin:0;font-size:20px;font-weight:700}
.zph .zp-dialog p {font-size:14px;color:var(--body);margin:12px 0}
.zph .zp-dialog p:empty {display:none}
.zph .zp-dialog a {color:var(--blue);font-weight:600;text-decoration:none}
.zph .zp-dialog button {display:flex;align-items:center;gap:4px;cursor:pointer;background:#edf4fc;color:#184891;border:0;border-radius:10px;padding:10px;font-size:13px}
.zph .zp-row,.zph .zp-channel,.zph .zp-channel a {display:flex;align-items:center;justify-content:space-between;gap:6px}
.zph .zp-channel {margin:10px 0;padding:10px;border:1px solid #d5e0e8;border-radius:14px}
.zph .zp-channel a {flex:1;min-width:0;font-size:15px;overflow-wrap:anywhere}
.zph .zp-channel a span {flex:1}
.zph .zp-channel small {display:block;color:var(--body);font-size:13px;user-select:all}
.zph .zp-channel svg {flex:none}
.zph details[open] + span {display:none}
@media(min-width:960px) and (max-width:1130px) {
  .zph .zp-grid {gap:44px}
  .zph .zp-actions > * {font-size:15px;padding:12px}
  .zph .zp-actions {gap:8px}
}
@media(max-width:959px) {
  .zph .zp-wrap {max-width:670px;padding:38px 24px 32px}
  .zph .zp-grid {grid-template-columns:minmax(0,1fr);gap:44px}
  .zph h1 {font-size:clamp(31px,9.45vw,58px)}
  .zph .zp-intro {margin:22px 0;font-size:17px}
  .zph .zp-car {left:3%;bottom:-12px}
  .zph .zp-bar {margin-top:56px;grid-template-columns:minmax(0,1fr);gap:24px}
}
@media(max-width:545px) {
  .zph .zp-wrap {padding:28px 20px}
  .zph .zp-status {font-size:13px;gap:9px;margin-bottom:18px}
  .zph .zp-actions > * {width:100%;min-height:53px}
  .zph .zp-actions {gap:10px}
  .zph .zp-info {gap:11px;font-size:14px}
  .zph .zp-info > svg {padding:8px}
  .zph .zp-car {padding:10px 14px;gap:10px}
}
@media(prefers-reduced-motion:no-preference) {
  .zph .zp-actions > * {transition:background .18s,transform .18s}
  .zph .zp-actions > *:hover {transform:translateY(-2px)}
  .zph .zp-car {animation:zp-arrive .6s ease-out both}
  .zph h1 path {animation:zp-line .75s .1s ease-out both;stroke-dasharray:1}
}
@keyframes zp-arrive {from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes zp-line {from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
`;

export default function Hero() {
  const titleId = useId();
  return (
    <section className="zph" aria-labelledby={titleId}>
      <style>{heroCSS}</style>
      <div className="zp-wrap">
        <div className="zp-grid">
          <div>
            <p className="zp-status">Kontakt 24/7 <span>Bezpłatna wycena</span></p>
            <h1 id={titleId}>
              Pluskwy w domu?{" "}
              <span>Odzyskaj</span>{" "}
              <em>spokojny sen.
                <svg viewBox="0 0 320 19" fill="none" aria-hidden="true">
                  <path pathLength="1" d="M4 15 Q146 -4 316 10" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </em>
            </h1>
            <p className="zp-intro">
              Specjalizujemy się w usuwaniu pluskiew domowych.
              Nie masz pewności, czy to pluskwa? Wyślij zdjęcie lub zadzwoń. Pomożemy Ci ją rozpoznać.
            </p>
            <ContactButtons />
            <a className="zp-mail" href={`mailto:${email}`}><Mail size={16} aria-hidden="true" />{email}</a>
          </div>
          <div className="zp-visual">
            <img src="/images/hero.png" width={1199} height={1312} fetchPriority="high"
              alt="Pluskwa domowa, zabieg odpluskwiania i ślady po ugryzieniach" />
            <div className="zp-car">
              <Car size={25} aria-hidden="true" />
              <div><b>Dyskretny dojazd</b>Nieoznakowany samochód</div>
            </div>
          </div>
        </div>
        <div className="zp-bar">
          <div className="zp-info">
            <Calendar size={23} aria-hidden="true" />
            <div>
              <b>Jak wygląda odpluskwianie?</b>
              Wykonujemy dwa zabiegi.{" "}
              <a href="#cennik">Sprawdź koszt obu wizyt <ChevronRight size={16} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="zp-info">
            <MapPin size={23} aria-hidden="true" />
            <div>
              <details open>
                <summary>Sprawdź, gdzie dojeżdżamy <ChevronRight size={17} aria-hidden="true" /></summary>
                <p className="zp-cities">
                  Usuwamy pluskwy w{" "}
                  {cities.map((city, index) => (
                    <span key={city.slug}>
                      <Link href={`/pluskwy/${city.slug}`}>{city.name}</Link>
                      {index < cities.length - 1 ? ", " : " "}
                    </span>
                  ))}
                  i okolicznych miejscowościach.
                </p>
              </details>
              <span>Rzeszów, Stalowa Wola, Lublin i okolice</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
