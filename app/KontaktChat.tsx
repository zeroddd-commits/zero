"use client";

import { createPortal } from "react-dom";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle, MapPin, User, MessageCircle, Phone, X } from "lucide-react";

const cities = [
  "Biłgoraj", "Kraśnik", "Leżajsk", "Lublin", "Nisko",
  "Ostrowiec Świętokrzyski", "Rzeszów", "Sandomierz", "Stalowa Wola", "Tarnobrzeg",
];

const consent = "Zgadzam się na kontakt telefoniczny w sprawie mojego zgłoszenia.";

async function requestCall(form: HTMLFormElement) {
  const data = new FormData(form);
  const city = String(data.get("city") ?? "").trim();
  if (!cities.includes(city)) return "Wybierz najbliższe miasto.";
  const firstName = String(data.get("firstName") ?? "").trim();
  if (!firstName || firstName.length > 60 || /[\r\n]/.test(firstName)) return "Wpisz imię.";
  const phone = String(data.get("phone") ?? "").trim();
  if (!/^\+?[0-9 ()-]{7,25}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))
    return "Sprawdź numer telefonu. Powinien zawierać od 7 do 15 cyfr.";
  if (data.get("consent") !== "yes") return "Zaznacz zgodę na telefon.";
  data.set("phone", phone);
  data.set("city", city + " (najbliższe miasto)");
  // Wymagane pole istniejącego formularza. Klient nie wybiera typu obiektu.
  data.set("place", "Inny obiekt");
  data.set("details", [
    "Prośba o oddzwonienie – " + phone,
    "Imię: " + firstName,
    "Źródło: okienko kontaktowe na stronie.",
    "Adres i rodzaj obiektu do ustalenia telefonicznie.",
    "Zaznaczona zgoda: " + consent,
  ].join("\n"));
  const fallback = "Nie udało się potwierdzić wysyłki. Spróbuj ponownie lub zadzwoń.";
  try {
    let response = await fetch("/api/kontakt", { method: "POST", body: data });
    if (response.status === 415) {
      response = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
    }
    if (response.status === 429) return "Za dużo prób. Spróbuj ponownie za 5 minut.";
    if (response.ok && (await response.json())?.ok === true) return "";
  } catch { return fallback; }
  return fallback;
}

export default function KontaktChat() {
  const id = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 960px)");
    const sync = () => {
      setDesktop(query.matches);
      if (!query.matches) setOpen(false);
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  function close() {
    setOpen(false);
    toggle.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || sent) return;
    busy.current = true;
    setSending(true);
    setError("");
    try {
      const message = await requestCall(event.currentTarget);
      if (message) setError(message);
      else setSent(true);
    } finally {
      busy.current = false;
      setSending(false);
    }
  }

  if (!desktop) return null;
  return createPortal(
    <aside className="zp-callback-widget" aria-label="Kontakt telefoniczny"
      onKeyDown={e => { if (open && e.key === "Escape") close(); }}>
      <style>{styles}</style>
      <button ref={toggle} type="button" className="zpc-launch" aria-expanded={open}
        aria-controls={id} onClick={() => setOpen(!open)}>
        {open ? <X size={21} aria-hidden /> : <MessageCircle size={21} aria-hidden />}
        {open ? "Zamknij" : sent ? "Wysłano zgłoszenie" : "Szybki kontakt"}
      </button>
      <section id={id} hidden={!open} className="zpc-card" aria-label="Prośba o telefon">
        <div className="zpc-top">
          <MessageCircle size={25} aria-hidden />
          <div><strong>Zero<span style={{ color: "#77e3c9" }}>Pluskiew</span>.pl</strong><small>Bezpłatna wycena telefoniczna</small></div>
          <button type="button" onClick={close} aria-label="Zamknij okienko"><X size={20} aria-hidden /></button>
        </div>
        <div className="zpc-body">
          {sent ? (
            <div role="status" className="zpc-done">
              <CheckCircle size={31} aria-hidden />
              <strong>Dziękujemy za zgłoszenie!</strong>
              Oddzwonimy na podany numer.
            </div>
          ) : (
            <>
              <h2>Oddzwonimy do Ciebie</h2>
              <p>Omówimy problem i podamy koszt obu wizyt.</p>
              <form onSubmit={submit} onChange={() => setError("")}>
                <label>Imię
                  <span className="zpc-field">
                    <User size={17} aria-hidden />
                    <input type="text" name="firstName" autoComplete="given-name"
                      placeholder="Wpisz imię" maxLength={60} required readOnly={sending} />
                  </span>
                </label>
                <label>Numer telefonu
                  <span className="zpc-field">
                    <Phone size={17} aria-hidden />
                    <input type="tel" name="phone" autoComplete="tel" placeholder="np. 500 123 456"
                      maxLength={25} required readOnly={sending} />
                  </span>
                </label>
                <label>Najbliższe miasto
                  <span className="zpc-field">
                    <MapPin size={18} aria-hidden />
                    <select name="city" required defaultValue="" disabled={sending}
                      aria-describedby={id + "-hint"}>
                      <option value="" disabled>Wybierz miasto z listy</option>
                      {cities.map(city => <option key={city} value={city}>{city}</option>)}
                    </select>
                  </span>
                </label>
                <div id={id + "-hint"} className="zpc-hint">
                  Mieszkasz poza miastem? Wybierz najbliższe z listy. Dojeżdżamy też do okolicznych miejscowości.
                </div>
                <label className="zpc-check">
                  <input type="checkbox" name="consent" value="yes" required disabled={sending} />
                  {consent}
                </label>
                {error && <div role="alert">{error}</div>}
                <button className="zpc-submit" type="submit" disabled={sending}>
                  <Phone size={17} aria-hidden />{sending ? "Wysyłanie…" : "Poproś o oddzwonienie"}
                </button>
              </form>
            </>
          )}
          <a href="tel:+48572512543">Zadzwoń teraz · 572 512 543</a>
        </div>
      </section>
    </aside>,
    document.body
  );
}

const styles = `
.zp-callback-widget .zpc-card[hidden]{display:none}
body > aside.zp-callback-widget{display:flex;position:fixed;right:24px;bottom:24px;z-index:10000;align-items:flex-end;flex-direction:column-reverse;gap:12px;color:#102942;font:16px/1.45 var(--font-geist-sans,Arial),Arial,sans-serif;text-align:left}
.zp-callback-widget *{box-sizing:border-box}
.zp-callback-widget button{cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;border:none;color:white;background:#1958c8;font:inherit;font-weight:650;padding:14px 20px;border-radius:12px}
.zp-callback-widget button:hover{background:#12459f}
.zp-callback-widget :focus-visible{outline:3px solid #53bcc3;outline-offset:2px}
.zp-callback-widget .zpc-launch{border-radius:100px;font-size:17px;padding:16px 25px;box-shadow:0 6px 22px #10294238}
.zp-callback-widget .zpc-card{width:480px;max-height:calc(100dvh - 116px);overflow:auto;background:white;border-radius:21px;box-shadow:0 12px 50px #10294233,0 0 0 1px #10294212}
.zp-callback-widget .zpc-top{display:flex;align-items:center;gap:12px;background:linear-gradient(115deg,#102942,#164677);color:white;padding:20px 28px}
.zp-callback-widget small{display:block;color:#ceebff;font-size:14px}
.zp-callback-widget .zpc-top button{margin-left:auto;background:#ffffff16;border-radius:50%;padding:8px}
.zp-callback-widget .zpc-body{padding:24px 28px 28px}
.zp-callback-widget h2{margin:0 0 6px;color:#102942;font:inherit;font-weight:720;font-size:25px;letter-spacing:-.6px;line-height:1.2}
.zp-callback-widget p{margin:0 0 16px;font:inherit;font-size:16px;color:#415870}
.zp-callback-widget label{display:block;font-size:16px;font-weight:650;margin-top:12px}
.zp-callback-widget .zpc-field{display:block;position:relative;margin-top:5px}
.zp-callback-widget .zpc-field svg{position:absolute;left:13px;top:50%;transform:translateY(-50%);color:#37659b;pointer-events:none}
.zp-callback-widget .zpc-field :is(input,select){display:block;background:#f8fbff;width:100%;height:50px;border:1px solid #bbccde;border-radius:11px;padding:0 10px 0 40px;color:#102942;font:inherit;font-size:16px;font-weight:400}
.zp-callback-widget .zpc-field select{cursor:pointer;appearance:auto}
.zp-callback-widget .zpc-field select:invalid,.zp-callback-widget input::placeholder{color:#586e85;opacity:1}
.zp-callback-widget .zpc-field option{color:#102942}
.zp-callback-widget .zpc-hint{margin-top:8px;font-size:14px;color:#205748;background:#eef9f5;padding:10px 12px;border-radius:10px}
.zp-callback-widget .zpc-check{display:flex;align-items:flex-start;gap:9px;color:#415870;margin:16px 0;font-size:14px;font-weight:400;cursor:pointer}
.zp-callback-widget input[type=checkbox]{flex:none;width:21px;height:21px;margin:1px 0;accent-color:#1958c8}
.zp-callback-widget .zpc-submit{width:100%;font-size:17px;box-shadow:0 5px 14px #1958c828}
.zp-callback-widget button:disabled{opacity:.7;cursor:wait}
.zp-callback-widget a{display:block;text-align:center;margin-top:16px;color:#1958c8;font-size:16px;font-weight:600}
.zp-callback-widget [role=alert]{color:#a22626;font-size:16px;margin-bottom:12px}
.zp-callback-widget .zpc-done{display:grid;justify-items:center;gap:8px;text-align:center;padding:14px 0}
.zp-callback-widget .zpc-done svg{color:#16725b}
.zp-callback-widget .zpc-top strong{font-size:20px;letter-spacing:-.4px}
.zp-callback-widget .zpc-top > svg{box-sizing:content-box;padding:11px;background:#ffffff18;border-radius:15px;color:#91f0dc}
.zp-callback-widget .zpc-top button:hover{background:#ffffff33}
.zp-callback-widget .zpc-check input{appearance:auto}
@media(max-height:850px){
  .zp-callback-widget .zpc-top{padding:12px 24px}
  .zp-callback-widget .zpc-body{padding:16px 24px 20px}
  .zp-callback-widget label{margin-top:8px}
  .zp-callback-widget p{margin-bottom:10px}
  .zp-callback-widget .zpc-check{margin:12px 0}
  .zp-callback-widget .zpc-field :is(input,select){height:44px}
}
`;
