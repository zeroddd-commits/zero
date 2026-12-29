"use client";

import { usePathname } from "next/navigation";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Camera, CheckCircle, MessageCircle, Phone, X } from "lucide-react";

export default function MobileCallButton() {
  const panel = useRef<HTMLDialogElement>(null);
  const tab = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const button = tab.current;
    if (!button) return;
    const mobile = window.matchMedia("(max-width:767px)");
    let frame = 0;
    function measure() {
      frame = 0;
      const group = document.querySelector<HTMLElement>(".zph .zp-actions, .zp-actions");
      const passed = group && group.getClientRects().length
        ? group.getBoundingClientRect().bottom <= 0
        : window.scrollY >= window.innerHeight;
      button?.classList.toggle("zq-tab-ready", mobile.matches && passed);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    const hero = document.querySelector(".zph");
    if (hero) observer.observe(hero);
    window.addEventListener("scroll", schedule, {passive:true});
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      cancelAnimationFrame(frame);
      button.classList.remove("zq-tab-ready");
    };
  }, [pathname]);
  const picker = useRef<HTMLInputElement>(null);
  const busy = useRef(false);
  const [photo, setPhoto] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const wide = window.matchMedia("(min-width:768px)");
    const close = () => panel.current?.close();
    wide.addEventListener("change", close);
    window.addEventListener("open-cookie-settings", close);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("open-cookie-settings", close);
    };
  }, []);

  function choose(file?: File) {
    if (picker.current) picker.current.value = "";
    setError("");
    setPhoto(null);
    if (!file) return;
    if (!file.size || file.size > 3145728 || !["image/jpeg","image/png","image/webp"].includes(file.type)) {
      setError("Wybierz zdjęcie JPG, PNG lub WebP do 3 MB.");
      return;
    }
    setPhoto(file);
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const tel = String(data.get("phone") || "").trim();
    if (!/^\+?[0-9 ()-]{7,25}$/.test(tel) || !/^\d{7,15}$/.test(tel.replace(/\D/g,""))) {
      setError("Sprawdź numer telefonu. Wpisz od 7 do 15 cyfr.");
      return;
    }
    if (photo) data.set("photo",photo);
    busy.current = true;
    setSending(true);
    setError("");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch("/api/szybki-kontakt", {method:"POST",body:data,signal:controller.signal});
      if (response.ok && (await response.json()).ok === true) {
        form.reset();
        setDone(true);
      } else if ([413,415].includes(response.status)) {
        setError("Nie udało się odczytać zdjęcia. Wybierz JPG, PNG lub WebP do 3 MB.");
      } else if (response.status === 429) {
        setError("Za dużo prób. Spróbuj za kilka minut lub zadzwoń.");
      } else {
        setError("Nie udało się potwierdzić wysyłki. Zadzwoń lub spróbuj ponownie.");
      }
    } catch {
      setError("Nie udało się potwierdzić wysyłki. Sprawdź połączenie lub zadzwoń.");
    } finally {
      clearTimeout(timer);
      busy.current = false;
      setSending(false);
    }
  }

  return <>
    <button ref={tab} className="zq-tab" aria-label="Otwórz formularz szybkiego kontaktu" type="button" aria-haspopup="dialog" aria-controls="zq-panel"
      onClick={() => panel.current?.showModal()}>
      <MessageCircle size={26} strokeWidth={2.1} aria-hidden="true"/>
    </button>
    <dialog ref={panel} id="zq-panel" aria-labelledby="zq-title"
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onClose={() => { if (done) { setDone(false); setPhoto(null); } }}>
      <div className="zq-body">
        <button type="button" className="zq-x" aria-label="Zamknij" onClick={()=>panel.current?.close()}><X size={21}/></button>
        {done ? <div className="zq-done" role="status">
          <CheckCircle size={44} color="#07836a"/>
          <h2 id="zq-title">Zgłoszenie wysłane</h2>
          <p>{photo ? "Zdjęcie dotarło razem ze zgłoszeniem. Obejrzymy je i oddzwonimy." : "Dziękujemy! Oddzwonimy tak szybko, jak to możliwe."}</p>
          <button type="button" className="zq-send" onClick={()=>panel.current?.close()}>Zamknij</button>
        </div> : <>
          <h2 id="zq-title">Szybki kontakt</h2>
          <p>Zostaw numer. Oddzwonimy tak szybko, jak to możliwe.</p>
          <form onSubmit={send}>
            <label>Imię <span>(opcjonalnie)</span>
              <input name="name" type="text" autoComplete="given-name" maxLength={60} disabled={sending}/>
            </label>
            <label>Numer telefonu
              <input name="phone" type="tel" autoComplete="tel" placeholder="np. 500 123 456" maxLength={25} required disabled={sending}/>
            </label>
            <div className="zq-id">
              <strong>Identyfikacja pluskwy ze zdjęcia</strong>
              <p>Dodaj zdjęcie owada. Pomożemy Ci ustalić, czy to pluskwa.</p>
              <input hidden ref={picker} type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>choose(e.target.files?.[0])}/>
              {photo ? <button type="button" disabled={sending} onClick={()=>choose()}><X size={18}/> Usuń zdjęcie <span>{photo.name}</span></button>
                : <button type="button" disabled={sending} onClick={()=>picker.current?.click()}><Camera size={19}/> Dodaj zdjęcie (opcjonalnie)</button>}
            </div>
            <label className="zq-agree"><input type="checkbox" name="consent" value="yes" required disabled={sending}/>Zgadzam się na kontakt telefoniczny w sprawie zgłoszenia.</label>
            {error && <div role="alert">{error}</div>}
            <button type="submit" className="zq-send" disabled={sending}>{sending ? "Wysyłanie…" : photo ? "Wyślij zdjęcie i poproś o kontakt" : "Poproś o szybki kontakt"}</button>
          </form>
          <a href="tel:+48531774225"><Phone size={17}/> Zadzwoń 531 774 225</a>
        </>}
      </div>
    </dialog>
    <style>{styles}</style>
  </>;
}

const styles = `
.zq-tab,#zq-panel:not([open]){display:none}
@media(max-width:767px){
.zq-tab.zq-tab-ready{
  display:grid;place-items:center;position:fixed;z-index:90;bottom:calc(24px + env(safe-area-inset-bottom,0px));
  right:calc(16px + env(safe-area-inset-right,0px));transform:none;
  box-sizing:border-box;width:52px;height:52px;padding:0;margin:0;
  background:#fff;color:#102942;border:1px solid #dfe9f3;border-radius:50%;
  box-shadow:0 4px 16px #10294224,0 1px 3px #10294210;
  cursor:pointer;touch-action:manipulation;
}
.zq-tab.zq-tab-ready svg{display:block;width:26px;height:26px}
.zq-tab.zq-tab-ready::after,.zq-tab.zq-tab-ready::before{
  content:"";position:absolute;top:0;right:0;width:14px;height:14px;
  pointer-events:none;box-sizing:border-box;border-radius:50%;
}
.zq-tab.zq-tab-ready::after{background:#099873;border:2px solid white}
.zq-tab.zq-tab-ready:active{background:#edf5ff}
.zq-tab.zq-tab-ready:focus-visible{outline:3px solid #1957c6;outline-offset:3px}
@media(prefers-reduced-motion:no-preference){
 .zq-tab.zq-tab-ready::before{background:#099873;animation:zq-dot-pulse 2.4s ease-out infinite}
 @keyframes zq-dot-pulse{0%{opacity:.32;transform:scale(.9)}70%,100%{opacity:0;transform:scale(1.95)}}
}
}
html:has(#zq-panel[open]){overflow:hidden}
#zq-panel{position:fixed;inset:0;margin:auto;padding:0;width:min(410px,94vw);max-width:94vw;max-height:92vh;max-height:92dvh;border:0;border-radius:23px;background:white;color:#102942;overflow:auto;overscroll-behavior:contain;box-shadow:0 20px 70px #001c4630;font:15px/1.4 var(--font-geist-sans,Arial),sans-serif}
#zq-panel::backdrop{background:rgba(5,26,52,.52)}
#zq-panel *{box-sizing:border-box}
#zq-panel .zq-body{padding:24px 20px 12px}
#zq-panel h2{color:#102942;font-size:23px;letter-spacing:-.7px;font-weight:800;line-height:1.2;margin:0 32px 7px 0}
#zq-panel p{font-size:14px;color:#425870;margin:0 0 16px;line-height:1.4}
#zq-panel button,#zq-panel a{font:inherit;font-weight:700;display:flex;justify-content:center;align-items:center;gap:7px;min-height:44px;cursor:pointer;text-decoration:none;color:#154fae}
#zq-panel button{border:0;background:transparent;padding:6px}
#zq-panel .zq-x{position:absolute;right:9px;top:10px;width:44px;border-radius:50%;background:#f2f6fc}
#zq-panel form{display:grid;grid-template-columns:minmax(0,1fr);gap:13px}
#zq-panel label{font-size:14px;font-weight:650}
#zq-panel label span{font-weight:400;color:#53697e}
#zq-panel input:not([type=checkbox]):not([type=file]){display:block;width:100%;margin-top:4px;padding:10px 12px;height:45px;border:1px solid #bdcddd;border-radius:11px;background:white;color:#102942;font:400 16px Arial,sans-serif}
#zq-panel input:focus-visible,#zq-panel button:focus-visible{outline:2px solid #1957c6;outline-offset:2px}
#zq-panel .zq-id{padding:12px;background:#f0f6ff;border-radius:15px}
#zq-panel .zq-id p{margin:4px 0 9px;font-size:13px}
#zq-panel .zq-id button{background:white;border:1px solid #c9daed;border-radius:10px;width:100%;font-size:14px}
#zq-panel .zq-id span{max-width:42%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
#zq-panel .zq-agree{display:flex;gap:10px;align-items:center;font-size:13px;font-weight:400;min-height:40px}
#zq-panel input[type=checkbox]{width:22px;height:22px;flex-shrink:0;margin:0;accent-color:#1957c6}
#zq-panel .zq-send{color:white;background:#1957c6;border-radius:13px;width:100%;min-height:49px}
#zq-panel a{margin-top:4px;font-size:14px}
#zq-panel [role=alert]{color:#a12727;font-size:14px}
#zq-panel .zq-done{text-align:center;padding:24px 0 10px}
#zq-panel .zq-done svg{margin:0 auto 15px}
#zq-panel .zq-done h2{margin:0 0 10px}
#zq-panel button:disabled{opacity:.65}
@media(prefers-reduced-motion:no-preference){
#zq-panel[open]{animation:zqIn .28s cubic-bezier(.22,.8,.25,1)}
@keyframes zqIn{from{transform:translateX(110vw)}to{transform:translateX(0)}}
}
`;
