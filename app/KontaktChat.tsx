"use client";

import { createPortal } from "react-dom";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { CheckCircle, MessageCircle, Phone, X } from "lucide-react";

const consent = "Zgadzam się na kontakt telefoniczny w sprawie mojego zgłoszenia.";

async function requestCall(form: HTMLFormElement) {
  const data = new FormData(form);
  const city = String(data.get("city") ?? "").trim();
  if (!city || city.length > 70 || /[\r\n]/.test(city)) return "Wpisz miejscowość.";
  const phone = String(data.get("phone") ?? "").trim();
  if (!/^\+?[0-9 ()-]{7,25}$/.test(phone) || !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))
    return "Sprawdź numer telefonu. Powinien zawierać od 7 do 15 cyfr.";
  if (data.get("consent") !== "yes") return "Zaznacz zgodę na telefon.";
  data.set("phone", phone);
  data.set("city", city);
  // Wymagane pole istniejącego formularza. Klient nie wybiera typu obiektu.
  data.set("place", "Inny obiekt");
  data.set("details", [
    "Prośba o oddzwonienie – " + phone,
    "Źródło: okienko kontaktowe na stronie.",
    "Adres i rodzaj obiektu do ustalenia telefonicznie.",
    "Zaznaczona zgoda: " + consent,
  ].join("\n"));
  const fallback = "Nie udało się potwierdzić wysyłki. Spróbuj ponownie lub zadzwoń.";
  try {
    const response = await fetch("/api/kontakt", { method: "POST", body: data });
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
          <div><strong>ZeroPluskiew.pl</strong><small>Bezpłatna wycena</small></div>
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
              <p>Podaj miejscowość i numer telefonu. Oddzwonimy, żeby omówić problem i wycenić zabieg.</p>
              <form onSubmit={submit}>
                <label>Miejscowość
                  <input type="text" name="city" autoComplete="address-level2" placeholder="np. Tarnobrzeg"
                    maxLength={70} required readOnly={sending} onChange={() => setError("")} />
                </label>
                <label>Numer telefonu
                  <input type="tel" name="phone" autoComplete="tel" placeholder="np. 500 123 456"
                    maxLength={25} required readOnly={sending} onChange={() => setError("")} />
                </label>
                <label className="zpc-check">
                  <input type="checkbox" name="consent" value="yes" required disabled={sending} />
                  {consent}
                </label>
                {error && <div role="alert">{error}</div>}
                <button className="zpc-submit" type="submit" disabled={sending}>
                  <Phone size={17} aria-hidden />{sending ? "Wysyłanie…" : "Poproś o telefon"}
                </button>
              </form>
            </>
          )}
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
.zp-callback-widget .zpc-launch{border-radius:100px;box-shadow:0 6px 22px #10294238}
.zp-callback-widget .zpc-card{width:352px;max-height:calc(100dvh - 112px);overflow:auto;background:white;border-radius:21px;box-shadow:0 12px 50px #10294233,0 0 0 1px #10294212}
.zp-callback-widget .zpc-top{display:flex;align-items:center;gap:12px;background:#102942;color:white;padding:16px 18px}
.zp-callback-widget small{display:block;color:#ceebff;font-size:13px}
.zp-callback-widget .zpc-top button{margin-left:auto;background:#ffffff16;border-radius:50%;padding:8px}
.zp-callback-widget .zpc-body{padding:20px}
.zp-callback-widget p{background:#edf4ff;padding:13px 15px;border-radius:4px 16px 16px;margin:0 0 18px;font:inherit;font-size:15px;color:#102942}
.zp-callback-widget label{display:block;font-size:14px;font-weight:650}
.zp-callback-widget input[type=text]{margin-bottom:12px}
.zp-callback-widget input[type=text],.zp-callback-widget input[type=tel]{display:block;background:white;width:100%;margin-top:5px;border:1px solid #aebfd3;border-radius:10px;padding:12px;color:#102942;font:inherit;font-size:16px;font-weight:400}
.zp-callback-widget .zpc-check{display:flex;align-items:flex-start;gap:9px;color:#415870;margin:14px 0;font-size:13px;font-weight:400;cursor:pointer}
.zp-callback-widget input[type=checkbox]{flex:none;width:17px;height:17px;margin:1px 0;accent-color:#1958c8}
.zp-callback-widget .zpc-submit{width:100%}
.zp-callback-widget button:disabled{opacity:.7;cursor:wait}
.zp-callback-widget a{display:block;text-align:center;margin-top:16px;color:#1958c8;font-size:14px;font-weight:600}
.zp-callback-widget [role=alert]{color:#a22626;font-size:14px;margin-bottom:12px}
.zp-callback-widget .zpc-done{display:grid;justify-items:center;gap:8px;text-align:center;padding:14px 0}
.zp-callback-widget .zpc-done svg{color:#16725b}
`;
