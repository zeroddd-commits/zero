"use client";

import { type FormEvent, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  Send,
  X,
  Plus,
  Mail,
  ShieldCheck,
  Hotel,
  BedDouble,
  Building2,
  House,
  GraduationCap,
  Users,
  Clock,
  CheckCircle2,
  ClipboardCheck,
  ArrowRight,
  MapPin,
  Search,
  SprayCan,
  MessageSquare,
  LockKeyhole,
} from "lucide-react";

const objects = [
  {
    title: "Hotele i pensjonaty",
    description:
      "Ustalamy z recepcją, które pokoje trzeba sprawdzić i kiedy można do nich wejść.",
    icon: Hotel,
  },
  {
    title: "Apartamenty i hostele",
    description:
      "Planujemy wizyty z uwzględnieniem rezerwacji i godzin wymeldowania gości.",
    icon: BedDouble,
  },
  {
    title: "Firmy i instytucje",
    description:
      "Uzgadniamy dostęp do biur, lokali usługowych i pomieszczeń wspólnych.",
    icon: Building2,
  },
  {
    title: "Zarządcy nieruchomości",
    description:
      "Pomagamy administratorom zaplanować kontrolę mieszkań i kontakt z lokatorami.",
    icon: House,
  },
  {
    title: "Akademiki i internaty",
    description:
      "Z opiekunem budynku ustalamy kolejność prac w pokojach i częściach wspólnych.",
    icon: GraduationCap,
  },
  {
    title: "Kwatery pracownicze",
    description:
      "Dopasowujemy terminy wizyt do zmian pracowników i dostępności kwater.",
    icon: Users,
  },
];

const advantages = [
  {
    title: "Dyskretny dojazd",
    description:
      "Przyjeżdżamy nieoznakowanym samochodem. Szczegóły wizyty ustalamy z wyznaczoną osobą.",
    icon: LockKeyhole,
  },
  {
    title: "Szybkie interwencje",
    description:
      "Sprawdzamy najbliższy wolny termin. Jeśli to możliwe, przyjeżdżamy jeszcze tego samego dnia.",
    icon: Clock,
  },
  {
    title: "Specjalizacja w pluskwach",
    description:
      "Zajmujemy się wyłącznie pluskwami domowymi. Dobieramy metodę do miejsc, w których znaleziono ślady owadów.",
    icon: ShieldCheck,
  },
  {
    title: "Praca etapami",
    description:
      "Ustalamy kolejność prac, żeby ograniczyć przerwy w pracy firmy lub wyłączenie pokoi z rezerwacji.",
    icon: ClipboardCheck,
  },
];

const steps = [
  {
    number: "01",
    title: "Rozmowa i wycena",
    description:
      "Podaj miejscowość, rodzaj obiektu i liczbę pomieszczeń. Wstępnie wycenimy usługę i zaproponujemy termin.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Kontrola pomieszczeń",
    description:
      "Sprawdzamy zgłoszone miejsca i określamy, które pomieszczenia wymagają zabiegu.",
    icon: Search,
  },
  {
    number: "03",
    title: "Odpluskwianie",
    description:
      "Stosujemy metodę termiczną, chemiczną lub łączoną, zależnie od warunków w obiekcie.",
    icon: SprayCan,
  },
  {
    number: "04",
    title: "Zalecenia po zabiegu",
    description:
      "Wyjaśniamy, kiedy można wrócić do pomieszczeń i jak je użytkować. Ustalamy termin kolejnej wizyty.",
    icon: ClipboardCheck,
  },
];

const cities = [
  { name: "Rzeszów", slug: "rzeszow" },
  { name: "Stalowa Wola", slug: "stalowawola" },
  { name: "Sandomierz", slug: "sandomierz" },
  { name: "Lublin", slug: "lublin" },
  { name: "Kraśnik", slug: "krasnik" },
  {
    name: "Ostrowiec Świętokrzyski",
    slug: "ostrowiecswietokrzyski",
  },
  { name: "Biłgoraj", slug: "bilgoraj" },
  { name: "Tarnobrzeg", slug: "tarnobrzeg" },
  { name: "Leżajsk", slug: "lezajsk" },
  { name: "Nisko", slug: "nisko" },
];

const faq = [
  {
    q: "Ile kosztuje usuwanie pluskiew w hotelu?",
    a: "Odpluskwianie hoteli wyceniamy indywidualnie. Koszt zależy od liczby pokoi wymagających zabiegu, skali problemu i wybranej metody. Podaj miejscowość i liczbę pokoi, których dotyczy zgłoszenie. Bezpłatnie przygotujemy wycenę przed ustaleniem terminu.",
  },
  {
    q: "Czy obsługujecie pilne zgłoszenia?",
    a: "Tak. W zależności od lokalizacji i dostępności terminów możemy zorganizować interwencję jeszcze tego samego dnia. Kontakt telefoniczny jest dostępny przez całą dobę.",
  },
  {
    q: "Czy konieczne jest zamknięcie całego hotelu?",
    a: "Nie w każdym przypadku. Zakres wyłączenia pomieszczeń zależy od miejsc występowania pluskiew, skali problemu i zastosowanej metody. Ustalamy go indywidualnie po ocenie sytuacji.",
  },
  {
    q: "Czy zabiegi wykonywane są dyskretnie?",
    a: "Tak. Dojeżdżamy nieoznakowanym samochodem, a sposób organizacji zabiegów ustalamy z osobą odpowiedzialną za obiekt.",
  },
  {
    q: "Czy możliwa jest obsługa kilku obiektów?",
    a: "Zakres współpracy możemy ustalić indywidualnie, uwzględniając liczbę obiektów, ich lokalizację oraz potrzeby firmy.",
  },
  {
    q: "Czy można otrzymać dokumentację zabiegu?",
    a: "Zakres wymaganej dokumentacji oraz zaleceń dla personelu ustalamy przed rozpoczęciem współpracy, zgodnie z potrzebami danego obiektu.",
  },
];

const phoneLabel = "572 512 543";
const phone = "tel:+48" + phoneLabel.replace(/\s/g, "");

function DesktopPhone() {
  return (
    <span className="zb-pc-number">
      <Phone size={19} aria-hidden />
      <strong>{phoneLabel}</strong>
    </span>
  );
}
const email = "kontakt@zeropluskiew.pl";
const actions = [
  "Czasowo wyłącz podejrzany pokój z użytkowania.",
  "Nie przenoś niezabezpieczonej pościeli, materaców ani wyposażenia do innych pomieszczeń.",
  "Poinformuj osoby odpowiedzialne za utrzymanie obiektu.",
  "Unikaj przypadkowego stosowania preparatów owadobójczych.",
  "Skonsultuj ze specjalistą, które pokoje trzeba sprawdzić.",
];

function OfferDialog({ dialog }: { dialog: { readonly current: HTMLDialogElement | null } }) {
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
        setFeedback({ok:true, text:"Dziękujemy! Zapytanie zostało wysłane."});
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
    <>
      <dialog ref={dialog} className="zb-dialog" aria-labelledby={id}
        aria-describedby={id + "-intro"}
        onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => {
          if (!busy.current && feedback.ok) setFeedback({ok:false, text:""});
        }}>
      <form className="zc-form" aria-labelledby={id} method="post" action="/api/kontakt"
      encType="multipart/form-data" onSubmit={submit} aria-busy={sending}
      onInput={() => setFeedback({ok:false,text:""})}>
      <div className="zb-dialog-head">
        <h2 id={id}>Zapytaj o ofertę</h2>
        <button type="button" aria-label="Zamknij formularz" onClick={() => dialog.current?.close()}>
          <X size={21} aria-hidden />
        </button>
      </div>
      <p id={id + "-intro"}>Podaj e-mail lub telefon, żebyśmy mogli się z Tobą skontaktować.</p>
      {feedback.ok ? (
        <p className="zc-note" role="status" data-success="true">{feedback.text}</p>
      ) : (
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
          <textarea name="details" rows={3} maxLength={1500} required
            placeholder="Ilu pomieszczeń dotyczy zgłoszenie? Jaki termin Ci odpowiada?" />
        </label>
        <label>Dodaj zdjęcie <span>(opcjonalnie, JPG, PNG lub WebP do 3 MB)</span>
          <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" />
        </label>
        <button className="zc-primary" type="submit">
          <Send size={18} aria-hidden="true" />{sending ? "Wysyłanie…" : "Wyślij zapytanie"}
        </button>
        <p className="zc-note" role="status">{feedback.text}</p>
      </fieldset>
      )}
      </form>
      </dialog>
    </>
  );
}

function ContactLinks({ openOffer, footer = false }: { openOffer: () => void; footer?: boolean }) {
  return (
    <div className="zb-buttons">
      <button className="zb-open" type="button" aria-haspopup="dialog" onClick={openOffer}>
        <Mail size={19} aria-hidden />{footer ? "Poproś o wycenę" : "Zapytaj o ofertę"}
      </button>
      <DesktopPhone />
      <a className="zb-call" href={phone}><Phone size={19} aria-hidden />{phoneLabel}</a>
    </div>
  );
}

function Inquiry({ children, openOffer }: { children: string; openOffer: () => void }) {
  return (
    <button className="zb-inquiry" type="button" aria-haspopup="dialog" onClick={openOffer}>
      {children}<ArrowRight size={17} aria-hidden />
    </button>
  );
}

export default function ForCompanies() {
  const dialog = useRef<HTMLDialogElement>(null);
  const openOffer = () => dialog.current?.showModal();
  return (
    <main className="zpb">
      <style>{styles}</style>
      <section className="zb-hero">
        <div className="zb-wrap zb-split">
          <div>
            <p className="zb-kicker"><Building2 size={18} aria-hidden />ZeroPluskiew.pl dla biznesu</p>
            <h1>Usuwanie pluskiew <span>dla firm i hoteli</span></h1>
            <p className="zb-lead">Gość zauważył owada w pokoju? Pracownicy zgłaszają ukąszenia? Powiemy, co sprawdzić, oszacujemy koszt zabiegu i ustalimy termin wizyty.</p>
            <ContactLinks openOffer={openOffer} />
            <ul className="zb-points">
              {["Telefon 24/7", "Bezpłatna wycena", "Dojazd w cenie zabiegu"].map(text =>
                <li key={text}><CheckCircle2 size={17} aria-hidden />{text}</li>)}
            </ul>
          </div>
          <div className="zb-picture">
            <Image src="/images/hotel.webp" alt="Pokój hotelowy z podwójnym łóżkiem" width={960} height={640}
              priority sizes="(max-width: 959px) 100vw, (max-width: 1280px) 47vw, 560px" />
            <div className="zb-tag"><ShieldCheck size={26} aria-hidden />
              <div><strong>Dyskretny dojazd</strong>Nieoznakowany samochód</div>
            </div>
          </div>
        </div>
      </section>

      <section className="zb-wrap">
        <h2>Jakie obiekty <span>obsługujemy?</span></h2>
        <div className="zb-cards">
          {objects.map(({title, description, icon: Icon}) => (
            <article key={title}>
              <Icon className="zb-icon" size={23} aria-hidden />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="zb-tint">
        <div className="zb-wrap zb-split">
          <div>
            <h2>Jak planujemy <span>zabieg w firmie?</span></h2>
            <p className="zb-intro">Przed wizytą uzgadniamy z administratorem godziny wejścia do obiektu i sposób przygotowania pomieszczeń.</p>
            <Image className="zb-office" src="/images/biuro.webp" alt="Stanowiska pracy w biurze z salą spotkań" width={960} height={640}
              sizes="(max-width: 959px) 100vw, (max-width: 1280px) 46vw, 555px" />
          </div>
          <div className="zb-benefits">
            {advantages.map(({title, description, icon: Icon}) => (
              <div key={title}>
                <Icon className="zb-icon" size={22} aria-hidden />
                <div><h3>{title}</h3><p>{description}</p></div>
              </div>
            ))}
            <Inquiry openOffer={openOffer}>Porozmawiajmy o Twoim obiekcie</Inquiry>
          </div>
        </div>
      </section>

      <section className="zb-wrap zb-split">
        <div>
          <p className="zb-kicker"><Hotel size={19} aria-hidden />Dla właścicieli i recepcji</p>
          <h2>Gość zgłasza <span>pluskwy w pokoju?</span></h2>
          <p className="zb-intro">Zapisz numer pokoju, godzinę zgłoszenia i miejsce, w którym gość zauważył owada. Te informacje pomogą nam ustalić, co sprawdzić w pierwszej kolejności.</p>
          <p className="zb-note"><strong>Nie masz zdjęcia?</strong> Brak zdjęcia nie wyklucza obecności pluskiew. Jeśli gość zgłasza ukąszenia, opisz sytuację bez czekania na fotografię.</p>
        </div>
        <div className="zb-guide">
          <h3>Co zrobić po zgłoszeniu gościa?</h3>
          <ol>{actions.map(text => <li key={text}>{text}</li>)}</ol>
        </div>
      </section>

      <section className="zb-tint">
        <div className="zb-wrap">
          <h2>Jak przebiega <span>współpraca?</span></h2>
          <ol className="zb-steps">
            {steps.map(({number, title, description, icon: Icon}) => (
              <li key={number}>
                <div><Icon size={22} aria-hidden /><span aria-hidden>{number}</span></div>
                <h3>{title}</h3><p>{description}</p>
              </li>
            ))}
          </ol>
          <div className="zb-partner">
            <div>
              <h3>Zarządzasz kilkoma obiektami?</h3>
              <p>Możemy ustalić wspólny sposób zgłaszania problemów, zakres dokumentacji i osobny harmonogram dla każdej lokalizacji.</p>
            </div>
            <Inquiry openOffer={openOffer}>Zapytaj o współpracę</Inquiry>
          </div>
        </div>
      </section>

      <section className="zb-wrap">
        <h2>Gdzie <span>dojeżdżamy?</span></h2>
        <p className="zb-intro">Obsługujemy miasta i okoliczne miejscowości w województwach podkarpackim, lubelskim i świętokrzyskim.</p>
        <nav className="zb-cities" aria-label="Odpluskwianie według miasta">
          {cities.map(({slug,name}) =>
            <Link key={slug} href={`/pluskwy/${slug}`}><MapPin size={17} aria-hidden />{name}<ArrowRight size={16} aria-hidden /></Link>)}
        </nav>
        <div className="zb-travel">
          <p>Nie widzisz swojej miejscowości?</p>
          <Inquiry openOffer={openOffer}>Zapytaj o dojazd</Inquiry>
        </div>
      </section>

      <section className="zb-tint" aria-labelledby="zb-faq-title">
        <div className="zb-wrap zb-faq">
          <h2 id="zb-faq-title">Pytania <span>firm i hoteli</span></h2>
          <p className="zb-intro">Dowiedz się, jak ustalamy cenę, kiedy możemy przyjechać i jak organizujemy zabieg.</p>
          <div className="zb-questions">
            {faq.map(({q,a}) => (
              <details key={q}>
                <summary>{q}<Plus size={20} aria-hidden /></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="zb-wrap zb-end">
        <div>
          <div>
            <h2>Ile będzie kosztował zabieg?</h2>
            <p>Podaj miejscowość i liczbę pomieszczeń. Bezpłatnie przygotujemy indywidualną wycenę i sprawdzimy najbliższy wolny termin.</p>
          </div>
          <div className="zb-final">
            <ContactLinks openOffer={openOffer} footer />
            <span className="zb-copy-email">{email}</span>
          </div>
        </div>
      </section>
      <OfferDialog dialog={dialog} />
    </main>
  );
}

const styles = `
.zpb {
  --ink:#102942;--blue:#1958c8;--body:#415870;--edge:#d5e0e8;
  color:var(--ink);background:white;font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
}
.zpb,.zpb * {box-sizing:border-box}
.zpb :is(h1,h2,h3,p,ul,ol) {margin:0;padding:0}
.zpb :is(ul,ol) {list-style:none}
.zpb :is(h1,h2,h3) {color:var(--ink);font-weight:760;text-wrap:balance}
.zpb h1 {font-size:clamp(44px,4.85vw,66px);line-height:1.04;letter-spacing:-.054em}
.zpb h2 {font-size:clamp(35px,3.55vw,48px);line-height:1.1;letter-spacing:-.048em}
.zpb h3 {font-size:21px;line-height:1.26;letter-spacing:-.024em;font-weight:700}
.zpb :is(h1,h2) span,.zpb a {color:var(--blue)}
.zpb h1 span {display:block}
.zpb p {color:var(--body);line-height:1.6;text-wrap:pretty}
.zpb a {text-decoration:none;font-weight:650}
.zpb :is(a,summary):focus-visible {outline:3px solid #4693eb;outline-offset:4px}
.zpb svg {flex:none}
.zpb .zb-wrap {max-width:1280px;margin:auto;padding:62px 32px}
.zpb .zb-split {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:center;gap:clamp(36px,5vw,76px)}
.zpb .zb-tint {background:linear-gradient(180deg,#f6f9fc,#f1f7fc)}
.zpb .zb-hero {background:linear-gradient(112deg,#fff 21%,#f6f9fc 62%,#e7f2f7)}
.zpb .zb-hero .zb-wrap {grid-template-columns:minmax(0,1.08fr) minmax(0,1fr)}
.zpb .zb-kicker {display:flex;align-items:center;gap:9px;color:#186856;font-size:15px;font-weight:650;margin-bottom:20px}
.zpb .zb-lead {font-size:clamp(17px,1.45vw,20px);margin:24px 0}
.zpb .zb-buttons,.zpb .zb-points {display:flex;gap:12px;flex-wrap:wrap}
.zpb .zb-buttons :is(a,.zb-open) {display:inline-flex;align-items:center;justify-content:center;gap:10px;border-radius:15px;min-height:56px;padding:12px 20px;line-height:1.3}
.zpb .zb-call {background:#fff;color:var(--blue);border:1px solid #b6ccea}
.zpb .zb-buttons .zb-open {background:var(--blue);color:white;border:0;box-shadow:0 7px 15px #1e57b721}
.zpb .zb-hero .zb-open:hover {background:#1046a5}
.zpb .zb-buttons {align-items:center;gap:12px 22px}
.zpb .zb-pc-number {display:none}
.zpb .zb-final {flex:none;text-align:center}
.zpb .zb-copy-email {display:block;margin-top:8px;font-size:15px}
.zpb .zb-note {margin-top:20px;padding:3px 0 3px 16px;border-left:3px solid #64b49e}
.zpb .zb-note strong {color:#116551}
.zpb .zb-partner,.zpb .zb-travel {display:flex;align-items:center;gap:4px 18px;flex-wrap:wrap}
.zpb .zb-partner {margin-top:30px;background:#fff;border:1px solid var(--edge);border-radius:18px;padding:22px 26px;justify-content:space-between}
.zpb .zb-partner>div {flex:1 1 420px;max-width:760px}
.zpb .zb-partner p {margin-top:5px}
.zpb .zb-benefits .zb-inquiry {margin-top:12px}
.zpb .zb-inquiry {display:inline-flex;align-items:center;gap:8px;min-height:44px}
.zpb .zb-inquiry:hover {text-decoration:underline;text-underline-offset:4px}
.zpb .zb-inquiry svg {flex:none}
.zpb .zb-points {margin-top:22px;gap:9px 18px;font-size:14px;color:#305069}
.zpb .zb-points li {display:flex;gap:8px;align-items:center}
.zpb .zb-points svg {color:#168569}
.zpb .zb-picture {position:relative}
.zpb img {display:block;width:100%;height:auto;object-fit:cover;border-radius:24px}
.zpb .zb-picture img {aspect-ratio:1.22}
.zpb .zb-tag {position:absolute;bottom:20px;left:20px;display:flex;align-items:center;gap:13px;border-radius:16px;padding:13px 18px;background:white;color:var(--body);font-size:14px;box-shadow:0 8px 32px #10294224}
.zpb .zb-tag strong {display:block;color:var(--ink);font-size:17px}
.zpb .zb-tag svg {color:#186856}
.zpb .zb-intro {max-width:760px;margin-top:16px;font-size:18px}
.zpb .zb-cards,.zpb .zb-steps,.zpb .zb-cities {display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px;margin-top:32px}
.zpb article,.zpb .zb-guide {padding:24px;border:1px solid var(--edge);border-radius:22px;background:#fff;box-shadow:0 16px 38px -28px #16395940}
.zpb .zb-icon {display:block;box-sizing:content-box;padding:12px;background:#e8f0fc;color:#2156a6;border-radius:15px}
.zpb article:nth-child(3n+2) .zb-icon,.zpb .zb-benefits>div:nth-child(even) .zb-icon {color:#186856;background:#e5f4ef}
.zpb article h3,.zpb .zb-steps h3 {margin-top:16px}
.zpb h3+p {margin-top:9px}
.zpb .zb-office {margin-top:26px;aspect-ratio:1.65}
.zpb .zb-benefits>div {display:flex;gap:16px;padding:19px 0;border-bottom:1px solid var(--edge)}
.zpb .zb-benefits>div:first-child {padding-top:0}
.zpb .zb-benefits h3 {font-size:19px}
.zpb .zb-benefits p {font-size:15px;margin-top:5px}
.zpb .zb-guide {background:#edf8f5;border-color:#cfe7df;padding:32px;box-shadow:none}
.zpb .zb-guide ol {margin-top:18px;counter-reset:guide}
.zpb .zb-guide li {display:flex;align-items:flex-start;gap:13px;counter-increment:guide}
.zpb .zb-guide li+li {margin-top:15px}
.zpb .zb-guide li::before {content:counter(guide);flex:none;display:grid;place-items:center;width:27px;height:27px;border-radius:50%;background:#fff;color:#186856;font-size:14px;font-weight:700}
.zpb .zb-steps {grid-template-columns:repeat(4,minmax(0,1fr))}
.zpb .zb-steps li>div {display:flex;align-items:center;justify-content:space-between;color:var(--blue);font-weight:700;border-bottom:2px solid #c1d6f1;padding-bottom:15px}
.zpb .zb-steps h3 {font-size:20px}
.zpb .zb-cities {grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin:26px 0 20px}
.zpb .zb-cities a {display:flex;gap:9px;align-items:center;border:1px solid var(--edge);padding:13px 14px;background:white;color:var(--ink);border-radius:14px;font-size:15px}
.zpb .zb-cities a {overflow-wrap:anywhere}
.zpb .zb-cities svg {color:var(--blue)}
.zpb .zb-cities svg:last-child {margin-left:auto}
.zpb .zb-faq .zb-intro {margin:10px 0 20px}
.zpb .zb-questions {background:#fff;border:1px solid var(--edge);border-radius:20px;box-shadow:0 10px 32px -22px #16395940}
.zpb details+details {border-top:1px solid var(--edge)}
.zpb summary {display:flex;align-items:center;justify-content:space-between;gap:16px;cursor:pointer;list-style:none;font-weight:650;font-size:17px;padding:15px 24px}
.zpb summary::-webkit-details-marker {display:none}
.zpb summary svg {color:var(--blue);background:#edf4ff;padding:6px;box-sizing:content-box;border-radius:50%}
.zpb details[open] summary {color:var(--blue)}
.zpb details[open] svg {transform:rotate(45deg);background:var(--blue);color:white}
.zpb details p {padding:0 72px 22px 24px}
.zpb .zb-end>div {display:flex;justify-content:space-between;align-items:center;gap:32px;background:linear-gradient(110deg,#124392,#1958c8);padding:42px 48px;border-radius:24px}
.zpb .zb-end h2 {color:white;font-size:clamp(30px,3vw,40px)}
.zpb .zb-end p {color:#ebf3ff;margin-top:12px;max-width:630px}
.zpb .zb-end .zb-buttons {flex-direction:column;flex:none}
.zpb .zb-end .zb-call {background:transparent;color:white;border-color:#ffffff75}
.zpb .zb-end a:focus-visible {outline-color:white}
@media(hover:hover) {
  .zpb .zb-cities a:hover,.zpb summary:hover {color:var(--blue);border-color:#85abe1}
}
@media(prefers-reduced-motion:no-preference) {
  .zpb summary svg,.zpb .zb-buttons a,.zpb .zb-cities a {transition:transform .18s ease,background .18s ease,border-color .18s ease}
}
@media(max-width:1100px) {
  .zpb .zb-cities {grid-template-columns:repeat(3,minmax(0,1fr))}
  .zpb .zb-steps {grid-template-columns:repeat(2,minmax(0,1fr))}
  .zpb .zb-cards {gap:16px}
  .zpb article {padding:20px}
}
@media(max-width:959px) {
  .zpb .zb-wrap {padding:44px 24px;max-width:750px}
  .zpb .zb-split,.zpb .zb-hero .zb-wrap {grid-template-columns:minmax(0,1fr);gap:26px}
  .zpb .zb-picture img {aspect-ratio:1.75}
  .zpb .zb-cards {grid-template-columns:repeat(2,minmax(0,1fr))}
  .zpb .zb-end>div {display:block;padding:30px}
  .zpb .zb-end .zb-buttons {flex-direction:row;margin-top:22px;justify-content:center}
}
@media(max-width:600px) {
  .zpb .zb-wrap {padding:34px 18px}
  .zpb h1 {font-size:clamp(29px,8.7vw,43px)}
  .zpb h2 {font-size:clamp(27px,7.8vw,36px)}
  .zpb h3,.zpb .zb-steps h3,.zpb .zb-benefits h3 {font-size:18px}
  .zpb .zb-lead,.zpb .zb-intro {font-size:16px;margin-top:14px}
  .zpb .zb-kicker {margin-bottom:13px;font-size:14px}
  .zpb .zb-buttons,.zpb .zb-end .zb-buttons {display:grid;grid-template-columns:minmax(0,1fr);gap:10px}
  .zpb .zb-buttons :is(a,.zb-open) {min-height:52px;padding:12px 8px}
  .zpb .zb-points {gap:7px 14px;margin-top:16px}
  .zpb img {border-radius:17px}
  .zpb .zb-picture img {aspect-ratio:1.4}
  .zpb .zb-tag {left:12px;bottom:12px;padding:9px 12px;gap:9px;font-size:12px}
  .zpb .zb-tag strong {font-size:15px}
  .zpb .zb-cards,.zpb .zb-steps {grid-template-columns:minmax(0,1fr);margin-top:20px;gap:12px}
  .zpb article {display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:10px 12px}
  .zpb article h3 {margin:0;text-wrap:pretty}
  .zpb article p {grid-column:1/-1;margin:0;font-size:15px}
  .zpb .zb-icon {padding:9px;border-radius:12px}
  .zpb article,.zpb .zb-guide {padding:17px;border-radius:17px}
  .zpb .zb-benefits>div {gap:12px}
  .zpb .zb-steps li {padding:10px 0}
  .zpb .zb-steps li>div {padding-bottom:10px}
  .zpb .zb-cities {grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .zpb .zb-cities a {padding:11px 9px;gap:5px;font-size:14px;overflow-wrap:anywhere;min-height:46px}
  .zpb .zb-cities svg:last-child {display:none}
  .zpb summary {padding:14px 15px;font-size:16px;line-height:1.4;gap:10px}
  .zpb .zb-faq .zb-intro {margin:8px 0 14px}
  .zpb .zb-partner {margin-top:18px;padding:17px}
  .zpb .zb-travel {gap:0}
  .zpb .zb-travel .zb-inquiry {flex-basis:100%}
  .zpb .zb-steps li {position:relative;padding-left:44px}
  .zpb .zb-steps li>div {position:absolute;left:0;top:8px;border:0;background:#e4efff;border-radius:50%;width:32px;height:32px;display:grid;place-items:center;padding:0;font-size:14px}
  .zpb .zb-steps li>div svg {display:none}
  .zpb .zb-steps h3 {margin-top:0}
  .zpb .zb-steps p {font-size:15px;margin-top:5px}
  .zpb details p {padding:0 16px 16px}
  .zpb .zb-end>div {padding:24px 16px;border-radius:19px}
}

.zpb .zb-inquiry {border:0;background:transparent;padding:0;color:var(--blue);font:inherit;font-weight:650;cursor:pointer;text-align:left}
.zpb .zb-open {font:inherit;font-weight:650;cursor:pointer}
.zpb :is(button,input,textarea,select):focus-visible {outline:3px solid #3676cb;outline-offset:2px}
html:has(.zb-dialog[open]) {overflow:hidden}
.zpb .zb-dialog {
  position:fixed;inset:0;margin:auto;padding:0;width:min(516px,calc(100% - 24px));
  height:fit-content;max-width:none;max-height:92vh;max-height:92dvh;
  border:0;border-radius:22px;background:#fff;color:var(--ink);font:inherit;
  box-shadow:0 20px 70px #10294240;overflow:auto;overscroll-behavior:contain;
}
.zpb .zb-dialog::backdrop {background:#0b223d80;backdrop-filter:blur(3px)}
.zpb .zc-form {padding:22px 26px 26px}
.zpb .zb-dialog-head {display:flex;align-items:center;justify-content:space-between;gap:8px}
.zpb .zb-dialog-head h2 {font-size:26px;letter-spacing:-.035em}
.zpb .zb-dialog-head button {display:grid;place-items:center;flex:none;width:40px;height:40px;border:0;border-radius:12px;background:#edf4fc;color:#164997;cursor:pointer}
.zpb .zc-form>p {font-size:15px;margin:6px 0 16px}
.zpb .zc-form fieldset {margin:0;padding:0;border:none;min-width:0}
.zpb .zc-fields {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.zpb .zc-form label {display:block;min-width:0;font-size:14px;font-weight:650;margin-bottom:12px}
.zpb .zc-form label span {font-weight:400;color:var(--body);font-size:13px}
.zpb .zc-form :is(input:not([hidden]),textarea,select) {display:block;width:100%;min-width:0;margin-top:5px;border:1px solid #c7d6e4;border-radius:11px;padding:10px;background:white;color:var(--ink);font:inherit;font-size:16px;font-weight:400;line-height:1.35;min-height:44px}
.zpb .zc-form textarea {resize:vertical;min-height:80px}
.zpb .zc-form input[type=file] {font-size:14px;padding:6px}
.zpb .zc-form input::file-selector-button {color:#164997;background:#edf4fc;border:0;border-radius:8px;padding:8px;cursor:pointer;margin-right:8px}
.zpb .zc-primary {display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:50px;border:0;border-radius:14px;font:inherit;font-weight:650;color:white;background:var(--blue);cursor:pointer}
.zpb .zc-primary:hover {background:#1046a5}
.zpb .zc-primary:disabled {opacity:.65;cursor:wait}
.zpb .zc-form .zc-note {margin:12px 0 0;font-size:15px;color:#983c23}
.zpb .zc-form .zc-note:empty {display:none}
.zpb .zc-form .zc-note[data-success] {color:#125f4d;background:#e5f4ef;padding:18px;border-radius:14px}
@media(max-width:480px) {
  .zpb .zc-form {padding:14px 16px 18px}
  .zpb .zc-fields {grid-template-columns:minmax(0,1fr);gap:0}
  .zpb .zb-dialog-head h2 {font-size:22px}
}
.zpb .zb-copy-email {color:white;text-align:center;user-select:all;overflow-wrap:anywhere}
.zpb .zb-end .zb-open {background:white;color:var(--blue);border-color:white}
.zpb .zb-end .zb-open:hover {background:#edf5ff}
.zpb .zb-end .zb-open:focus-visible {outline-color:white}
@media (min-width:960px), (hover:hover) and (pointer:fine) {
  .zpb .zb-buttons a.zb-call {display:none}
  .zpb .zb-pc-number {display:inline-flex;align-items:center;gap:10px;color:var(--blue);font-size:21px;white-space:nowrap;cursor:text}
  .zpb .zb-pc-number strong {-webkit-user-select:all;user-select:all;letter-spacing:.02em}
  .zpb .zb-end .zb-pc-number {color:white}
}
@media(min-width:960px) {
  .zpb .zb-final {min-width:224px}
  .zpb .zb-end .zb-open {width:100%}
}
@media(min-width:601px) {
  .zpb article {display:grid;grid-template-columns:auto minmax(0,1fr);align-content:start;align-items:center;gap:12px}
  .zpb article h3,.zpb article p {margin:0}
  .zpb article p {grid-column:1/-1}
}
`;
