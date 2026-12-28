"use client";

import { type FormEvent, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Send, MapPin, Camera, ChevronRight, Copy, Mail, MessageCircle, MessageSquare, Phone, X } from "lucide-react";

const email = "kontakt@zeropluskiew.pl";
const phone = "+48531774225";
// Wpisz adresy profili, aby pokazać dodatkowe opcje w oknie kontaktowym.
const whatsappUrl = "";
const messengerUrl = "";
const displayPhone = "531 774 225";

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

function PhotoContact() {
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
      <button className="zc-photo" type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <Camera size={21} aria-hidden="true" /> Wyślij zdjęcie owada
        <ArrowRight size={18} aria-hidden="true" />
      </button>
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
  ["Stalowa Wola", "stalowawola"], ["Rzeszów", "rzeszow"],
  ["Tarnobrzeg", "tarnobrzeg"], ["Sandomierz", "sandomierz"],
  ["Lublin", "lublin"], ["Kraśnik", "krasnik"],
  ["Biłgoraj", "bilgoraj"], ["Leżajsk", "lezajsk"],
  ["Nisko", "nisko"], ["Ostrowiec Świętokrzyski", "ostrowiecswietokrzyski"],
] as const;

function ContactForm() {
  const id = useId();
  const busy = useRef(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState({ok: false, text: ""});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const phoneValue = String(data.get("phone") ?? "").trim();
    const reply = String(data.get("reply") ?? "").trim();
    const digits = phoneValue.replace(/\D/g, "");
    if (!phoneValue && !reply) {
      setFeedback({ok:false, text:"Podaj e-mail lub numer telefonu, abyśmy mogli odpowiedzieć."});
      form.querySelector<HTMLInputElement>('input[name="reply"]')?.focus();
      return;
    }
    if (phoneValue && (!/^\+?[0-9 ()-]{7,25}$/.test(phoneValue) || digits.length < 7 || digits.length > 15)) {
      setFeedback({ok:false, text:"Sprawdź numer telefonu. Powinien zawierać od 7 do 15 cyfr."});
      form.querySelector<HTMLInputElement>('input[name="phone"]')?.focus();
      return;
    }
    if (!String(data.get("details") ?? "").trim()) {
      setFeedback({ok:false, text:"Opisz krótko problem."});
      form.querySelector<HTMLTextAreaElement>("textarea")?.focus();
      return;
    }
    const file = data.get("photo");
    if (file instanceof File && file.size > 3 * 1024 * 1024) {
      setFeedback({ok:false, text:"Zdjęcie jest za duże. Wybierz plik do 3 MB."});
      return;
    }
    busy.current = true;
    setSending(true);
    setFeedback({ok:false, text:""});
    try {
      const response = await fetch("/api/kontakt", {method:"POST", body:data});
      const result = await response.json().catch(() => null);
      if (response.ok && result?.ok === true) {
        form.reset();
        setFeedback({ok:true, text:"Dziękujemy! Wiadomość została wysłana."});
      } else {
        const text = response.status === 429 ? "Za dużo prób. Spróbuj za kilka minut."
          : response.status === 413 ? "Wybierz zdjęcie do 3 MB."
          : response.status === 415 ? "Załącz zdjęcie JPG, PNG lub WebP."
          : response.status === 400 ? "Sprawdź dane i podaj prawidłowy e-mail lub numer telefonu."
          : "Nie udało się potwierdzić wysyłki. Spróbuj później lub zadzwoń.";
        setFeedback({ok:false, text});
      }
    } catch {
      setFeedback({ok:false, text:"Nie udało się potwierdzić wysyłki. Sprawdź połączenie lub zadzwoń."});
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  return (
    <form className="zc-form" aria-labelledby={id} method="post" action="/api/kontakt"
      encType="multipart/form-data" onSubmit={submit} aria-busy={sending}
      onInput={() => setFeedback({ok:false,text:""})}>
      <h3 id={id}>Napisz do nas</h3>
      <p>Opisz problem i podaj e-mail lub telefon, żebyśmy mogli odpowiedzieć.</p>
      <fieldset disabled={sending}>
        <input hidden name="website" tabIndex={-1} autoComplete="off" />
        <div className="zc-fields">
          <label>Miejscowość
            <input name="city" autoComplete="address-level2" placeholder="np. Stalowa Wola" maxLength={70} pattern=".*\S.*" required />
          </label>
          <label>Rodzaj obiektu
            <select name="place" defaultValue="" required>
              <option value="" disabled>Wybierz obiekt</option>
              <option>Mieszkanie</option><option>Dom</option>
              <option>Hotel lub pensjonat</option><option>Biuro lub lokal</option><option>Inny obiekt</option>
            </select>
          </label>
        </div>
        <div className="zc-fields">
          <label>Twój e-mail
            <input type="email" name="reply" autoComplete="email" maxLength={254} placeholder="np. jan@example.com" />
          </label>
          <label>Numer telefonu
            <input type="tel" name="phone" autoComplete="tel" maxLength={25} placeholder="np. 500 123 456" />
          </label>
        </div>
        <label>Wiadomość
          <textarea name="details" rows={4} maxLength={1500} required
            placeholder="Gdzie i kiedy pojawiły się pierwsze ślady? Ilu pomieszczeń dotyczy problem?" />
        </label>
        <label>Dodaj zdjęcie <span>(opcjonalnie, JPG, PNG lub WebP do 3 MB)</span>
          <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" />
        </label>
        <button className="zc-primary" type="submit">
          <Send size={18} aria-hidden="true" />{sending ? "Wysyłanie…" : "Wyślij wiadomość"}
        </button>
      </fieldset>
      <p className="zc-note" role="status" data-success={feedback.ok}>{feedback.text}</p>
    </form>
  );
}

export default function ContactSection() {
  const heading = useId();
  return (
    <section className="zpc" id="kontakt" aria-labelledby={heading}>
      <style>{contactCSS}</style>
      <div className="zc-wrap">
        <div className="zc-grid">
          <div className="zc-info">
            <h1 id={heading}>Kontakt z <span>ZeroPluskiew.pl</span></h1>
            <p className="zc-lead">
              <strong className="zc-question"></strong>
              Brak zdjęcia nie wyklucza obecności pluskiew.
              {" "}<strong>Nie czekaj, aż uda Ci się sfotografować owada.</strong>{" "}
              Zadzwoń lub opisz, co Cię niepokoi. Podpowiemy, gdzie szukać śladów i co zrobić dalej.
            </p>
            <address>
              <a href={`tel:${phone}`}>
                <Phone size={23} aria-hidden="true" />
                <span><small>Telefon · pilne zgłoszenia</small>{displayPhone}</span>
                <ChevronRight size={20} aria-hidden="true" />
              </a>
              <a href={`mailto:${email}`}>
                <Mail size={23} aria-hidden="true" />
                <span><small>Adres e-mail</small>{email}</span>
                <ChevronRight size={20} aria-hidden="true" />
              </a>
            </address>
            <div className="zc-box">
              <h3>Czy to pluskwa?</h3>
              <p>Zrób ostre zdjęcie owada z bliska, najlepiej w dobrym świetle. Dodaj je do formularza lub wyślij osobno MMS-em albo e-mailem.</p>
              <PhotoContact />
            </div>
          </div>
          <ContactForm />
        </div>
        <div className="zc-area">
          <h3><MapPin size={22} aria-hidden="true" />Obszar działania</h3>
          <nav aria-label="Odpluskwianie w Twojej miejscowości">
            {cities.map(([name, slug]) => <Link key={slug} href={`/pluskwy/${slug}`}>{name}</Link>)}
          </nav>
        </div>
      </div>
    </section>
  );
}

const contactCSS = `
.zpc .zc-form fieldset {margin:0;padding:0;border:0;min-width:0}
.zpc .zc-form [hidden] {display:none}
.zpc .zc-form .zc-primary {width:100%}
.zpc .zc-form fieldset:disabled button {opacity:.68;cursor:wait}
.zpc .zc-form .zc-note:empty {display:none}
.zpc .zc-form .zc-note {color:#963323;font-weight:600}
.zpc .zc-form .zc-note[data-success=true] {color:#12624f}
.zpc .zc-form input[type=file] {font-size:14px;padding:8px;cursor:pointer}
.zpc .zc-form input::file-selector-button {color:#164997;background:#edf4fc;border:0;border-radius:8px;padding:9px;margin-right:10px;cursor:pointer}

.zpc {
  --ink:#102942;--blue:#1958c8;--body:#415870;
  scroll-margin-top:96px;color:var(--ink);
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
  background:linear-gradient(115deg,#fff 10%,#f6f9fc 58%,#e9f3fa);
}
.zpc,.zpc * {box-sizing:border-box}
.zpc :is(h1,h2,h3,p,address) {margin:0}
.zpc a {text-decoration:none;color:inherit}
.zpc svg {flex:none}
.zpc button {cursor:pointer;font:inherit}
.zpc :is(a,button,input,textarea,select):focus-visible {outline:3px solid #3676cb;outline-offset:3px}
.zpc .zc-wrap {max-width:1280px;padding:64px 32px;margin:auto}
.zpc .zc-grid {display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(36px,6vw,92px);align-items:center}
.zpc .zc-info>h1 {font-size:clamp(37px,3.8vw,50px);letter-spacing:-.048em;font-weight:760;line-height:1.1}
.zpc .zc-info>h1 span {color:var(--blue);display:inline-block}
.zpc h3 {font-size:22px;letter-spacing:-.03em;line-height:1.24;font-weight:720}
.zpc p {color:var(--body);line-height:1.6;text-wrap:pretty}
.zpc .zc-question {display:block;margin-bottom:8px;font-size:1.15em;line-height:1.32;letter-spacing:-.02em;color:var(--ink);text-wrap:balance}
.zpc .zc-lead strong {font-weight:680}
.zpc .zc-lead {font-size:18px;margin:18px 0 12px}
.zpc address {font-style:normal}
.zpc address a {display:flex;align-items:center;gap:16px;padding:18px 0;font-size:clamp(18px,1.65vw,23px);font-weight:680;letter-spacing:-.025em;overflow-wrap:anywhere}
.zpc address a:first-child {font-size:29px;border-bottom:1px solid #d5e0e8}
.zpc address small {display:block;font-size:14px;letter-spacing:0;font-weight:500;color:var(--body)}
.zpc address svg:first-child {box-sizing:content-box;padding:14px;border-radius:16px;background:#e6efff;color:var(--blue)}
.zpc address svg:last-child {margin-left:auto;color:#52749d}
.zpc address a:hover {color:var(--blue)}
.zpc .zc-box {margin-top:14px;background:#e7f5f1;border-radius:20px;padding:24px}
.zpc .zc-box p,.zpc .zc-form>h3+p {margin:8px 0 18px;font-size:15px}
.zpc :is(.zc-photo,.zc-primary) {display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:50px;border-radius:14px;padding:12px 18px;font-size:16px;font-weight:650;border:1px solid transparent}
.zpc .zc-photo {background:white;color:#164997;border-color:#bfcee4}
.zpc .zc-form {background:white;padding:clamp(24px,3vw,40px);border:1px solid #d5e0e8;border-radius:24px;box-shadow:0 20px 46px -28px #16395945}
.zpc .zc-form h3 {font-size:29px}
.zpc .zc-fields {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.zpc label {display:block;font-size:15px;font-weight:620;margin-bottom:16px}
.zpc label span {color:var(--body);font-weight:400}
.zpc :is(input,textarea,select) {display:block;width:100%;margin-top:7px;min-height:48px;padding:11px 12px;border:1px solid #c7d6e4;border-radius:12px;background:white;color:var(--ink);font-family:inherit;font-weight:400;font-size:16px;line-height:1.45}
.zpc textarea {resize:vertical;min-height:110px}
.zpc ::placeholder {color:#62768b;opacity:1}
.zpc .zc-controls {display:flex;flex-wrap:wrap;gap:10px}
.zpc .zc-primary {flex:1 0 auto;background:var(--blue);color:white}
.zpc .zc-primary:hover {background:#1046a5}
.zpc :is(.zc-photo):hover {border-color:#759ad5;background:#f4f8ff}
.zpc .zc-note {margin-top:14px;font-size:14px;overflow-wrap:anywhere}
.zpc .zc-area {border-top:1px solid #d5e0e8;padding-top:26px;margin-top:42px;display:flex;gap:20px 42px;align-items:baseline}
.zpc .zc-area h3 {display:flex;align-items:center;gap:9px;flex:none;font-size:20px}
.zpc .zc-area svg {color:var(--blue)}
.zpc .zc-area nav {display:flex;flex-wrap:wrap;gap:4px 20px}
.zpc .zc-area a {color:#1955af;font-weight:550;font-size:15px;padding:5px 0}
.zpc .zc-area a:hover {text-decoration:underline}
.zpc .zp-dialog {padding:0;border:0;border-radius:22px;background:#fff;color:var(--ink);font:inherit;overflow:auto;box-shadow:0 12px 48px #10294230}
.zpc .zp-dialog::backdrop {background:#0b223d75}
.zpc .zp-dialog > div {padding:20px}
.zpc .zp-dialog h2 {margin:0;font-size:20px;font-weight:700}
.zpc .zp-dialog p {font-size:14px;color:var(--body);margin:12px 0}
.zpc .zp-dialog p:empty {display:none}
.zpc .zp-dialog a {color:var(--blue);font-weight:600;text-decoration:none}
.zpc .zp-dialog button {display:flex;align-items:center;gap:4px;cursor:pointer;background:#edf4fc;color:#184891;border:0;border-radius:10px;padding:10px;font-size:13px}
.zpc .zp-row,.zpc .zp-channel,.zpc .zp-channel a {display:flex;align-items:center;justify-content:space-between;gap:6px}
.zpc .zp-channel {margin:10px 0;padding:10px;border:1px solid #d5e0e8;border-radius:14px}
.zpc .zp-channel a {flex:1;min-width:0;font-size:15px;overflow-wrap:anywhere}
.zpc .zp-channel a span {flex:1}
.zpc .zp-channel small {display:block;color:var(--body);font-size:13px;user-select:all}
.zpc .zp-channel svg {flex:none}

.zpc .zp-dialog .zp-channel a {min-height:44px}
.zpc .zp-dialog .zp-channel a span {min-width:0}
.zpc .zp-dialog button {min-height:42px}
.zpc .zp-dialog .zp-channel:hover {border-color:#85abe1}
@media(max-width:959px){
  .zpc .zc-wrap {max-width:680px;padding:44px 24px}
  .zpc .zc-grid {grid-template-columns:minmax(0,1fr);gap:26px}
  .zpc .zc-area {display:grid;gap:12px;margin-top:30px}
}
@media(max-width:600px){
  .zpc .zc-wrap {padding:34px 18px}
  .zpc .zc-info>h1 {font-size:clamp(28px,8vw,38px)}
  .zpc .zc-lead {font-size:16px;margin:14px 0 6px}
  .zpc address a {gap:10px;font-size:clamp(15px,4.3vw,18px);padding:14px 0}
  .zpc address a:first-child {font-size:24px}
  .zpc address svg:first-child {padding:10px}
  .zpc address svg:last-child {display:none}
  .zpc .zc-box,.zpc .zc-form {padding:18px;border-radius:18px}
  .zpc .zc-form h3 {font-size:24px}
  .zpc .zc-fields,.zpc .zc-controls {grid-template-columns:minmax(0,1fr);display:grid}
  .zpc .zc-fields {gap:0}
  .zpc .zc-photo {width:100%;padding:12px 6px;font-size:15px;gap:6px}
  .zpc .zc-area a {padding:9px 0}
}
@media(max-width:370px){
  .zpc .zc-photo svg:last-child {display:none}
  .zpc .zp-dialog>div {padding:14px}
  .zpc .zp-channel {flex-wrap:wrap}
  .zpc .zp-channel a {flex-basis:100%}
}
`;
