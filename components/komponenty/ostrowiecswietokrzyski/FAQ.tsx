import { ChevronDown, MessageCircle, Phone } from "lucide-react";

const faqLeft = [
  {
    mobile: true,
    q: "Ile kosztuje usuwanie pluskiew w Ostrowcu Świętokrzyskim?",
    a: "W mieszkaniu do 80 m² jedna wizyta kosztuje 650 zł, a dwie łącznie 1300 zł. Za każdą wizytę płacisz osobno. Cena obejmuje dojazd i nie zależy od liczby pokoi. Większe mieszkania, domy i obiekty komercyjne wyceniamy indywidualnie.",
  },
  {
    mobile: true,
    q: "Czy możecie przyjechać dziś do Ostrowca Świętokrzyskiego?",
    a: "Tak, jeśli mamy wolny termin i możemy dziś do Ciebie dojechać. Zadzwoń i podaj adres, a sprawdzimy dostępność. Odbieramy telefon przez całą dobę, również w weekendy.",
  },
  {
    mobile: true,
    q: "Czy poza granicami Ostrowca Świętokrzyskiego dojazd jest płatny?",
    a: "Dojazd do okolicznych miejscowości jest w cenie zabiegu. Pracujemy też w Bodzechowie, Kunowie i Ćmielowie. Opłatę za dojazd w wysokości 100 zł pobieramy wyłącznie wtedy, gdy nie możemy wykonać zabiegu z powodu nieprzygotowania mieszkania zgodnie z zaleceniami.",
  },
  {
    mobile: true,
    q: "Jak sprawdzić, czy to pluskwa?",
    a: "Wybierz „Wyślij zdjęcie owada” na górze strony i dodaj wyraźne zdjęcie z bliska. Oddzwonimy i pomożemy Ci rozpoznać owada.",
  },
  {
    mobile: true,
    q: "Ile wizyt potrzeba, żeby pozbyć się pluskiew?",
    a: "Standardowo wykonujemy dwa zabiegi. Podczas drugiej wizyty sprawdzamy efekty i powtarzamy zabieg. Jeśli potrzebne będą dodatkowe prace, wcześniej omówimy z Tobą ich zakres i koszt.",
  },
  {
    mobile: false,
    q: "Jak długo trwa zabieg?",
    a: "Zwykle od 30 minut do 2 godzin. Dokładniejszy czas podamy przez telefon po ustaleniu liczby pomieszczeń i skali problemu.",
  },
  {
    mobile: false,
    q: "Czy udzielacie gwarancji?",
    a: "Tak. Przed zabiegiem wyjaśnimy, co obejmuje gwarancja, jak długo obowiązuje i na jakich warunkach możesz z niej skorzystać.",
  },
];

const faqRight = [
  {
    mobile: true,
    q: "Jak przygotować mieszkanie do zabiegu?",
    a: "Zapewnij dostęp do łóżek, materaców i listew przypodłogowych. Zabezpiecz żywność i rzeczy osobiste według naszych wskazówek. Nie przenoś niezabezpieczonych rzeczy do innych pokoi.",
  },
  {
    mobile: true,
    q: "Czy warto użyć sprayu przed Waszą wizytą?",
    a: "Nie rób oprysku na własną rękę. Spray może wypłoszyć pluskwy do innych pomieszczeń i utrudnić ich zwalczenie. Jeśli oprysk już był, powiedz nam, czego użyto, gdzie i kiedy.",
  },
  {
    mobile: true,
    q: "Czy na czas zabiegu trzeba wyjść z domu?",
    a: "Przy zabiegu chemicznym wszyscy domownicy i zwierzęta muszą opuścić mieszkanie. Przed wizytą powiemy Ci, na jak długo i jak przygotować mieszkanie do bezpiecznego powrotu.",
  },
  {
    mobile: true,
    q: "Czy po zabiegu mogę spać we własnym łóżku?",
    a: "Tak, nawet tej samej nocy, jeśli do tego czasu minie okres oczekiwania wskazany przez technika i spełnisz wszystkie zalecenia, w tym dotyczące wietrzenia.",
  },
  {
    mobile: true,
    q: "Kiedy zobaczę efekty odpluskwiania?",
    a: "Już pierwszego dnia możesz zauważyć wyraźnie mniej pluskiew. Po oprysku preparat może działać jeszcze przez kolejne dni.",
  },
  {
    mobile: false,
    q: "Czy muszę wyrzucić łóżko lub materac?",
    a: "Zwykle nie. Zanim wyniesiesz meble, skonsultuj się z nami. Przenosząc niezabezpieczony materac, możesz roznieść pluskwy po mieszkaniu.",
  },
  {
    mobile: false,
    q: "Czy wizyta jest dyskretna?",
    a: "Tak. Przyjeżdżamy nieoznakowanym samochodem i nie informujemy sąsiadów o celu wizyty.",
  },
];

const faqCSS = `
.zp-faq {
  scroll-margin-top:96px;
  color:#102942;background:linear-gradient(180deg,#f6f9fc,#fff 85%);
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
}
.zp-faq,.zp-faq * {box-sizing:border-box}
.zp-faq .zpf-wrap {max-width:1280px;margin:auto;padding:64px 32px}
.zp-faq h2,.zp-faq h3,.zp-faq p {margin:0}
.zp-faq .zpf-label {
  display:inline-flex;align-items:center;gap:8px;
  padding:6px 13px;border-radius:22px;background:#e5f4ef;
  color:#186856;font-size:14px;font-weight:650;
}
.zp-faq h2 {
  margin-top:16px;font-size:clamp(36px,3.8vw,50px);font-weight:760;
  line-height:1.1;letter-spacing:-.048em;text-wrap:balance;color:#102942;
}
.zp-faq h2 span {color:#1958c8}
.zp-faq p {color:#415870;line-height:1.6;text-wrap:pretty}
.zp-faq .zpf-intro {max-width:760px;margin-top:16px;font-size:18px}
.zp-faq .zpf-grid {
  display:grid;grid-template-columns:repeat(2,minmax(0,1fr));
  align-items:start;gap:24px;margin-top:32px;
}
.zp-faq .zpf-panel {
  background:#fff;border:1px solid #d5e0e8;border-radius:24px;
  padding:4px 24px;box-shadow:0 16px 38px -28px #16395940;
}
.zp-faq details {border-bottom:1px solid #dce6ed}
.zp-faq details:last-child {border-bottom:0}
.zp-faq summary {
  list-style:none;cursor:pointer;display:flex;align-items:center;
  justify-content:space-between;gap:16px;min-height:70px;padding:15px 0;
  font-size:16px;line-height:1.4;font-weight:650;color:#102942;
}
.zp-faq summary::-webkit-details-marker {display:none}
.zp-faq summary svg {
  flex:none;box-sizing:content-box;padding:7px;border-radius:11px;
  color:#2156a6;background:#e8f0fc;
}
.zp-faq details[open] summary,.zp-faq summary:hover {color:#1958c8}
.zp-faq details[open] summary svg {background:#1958c8;color:#fff;transform:rotate(180deg)}
.zp-faq details p {font-size:15px;padding:0 16px 20px 0}
.zp-faq :focus-visible {outline:3px solid #3676cb;outline-offset:3px;border-radius:10px}
.zp-faq .zpf-contact {
  display:flex;align-items:center;justify-content:space-between;gap:24px;
  margin-top:26px;padding:26px 30px;background:#edf8f5;
  border:1px solid #cce6df;border-radius:22px;
}
.zp-faq h3 {font-size:21px;font-weight:700;color:#102942;line-height:1.3;letter-spacing:-.025em}
.zp-faq .zpf-contact p {margin-top:5px;font-size:15px}
.zp-faq .zpf-contact a {
  display:flex;align-items:center;justify-content:center;gap:10px;
  min-height:56px;padding:12px 22px;flex:none;border-radius:15px;
  background:#1958c8;color:#fff;text-decoration:none;font-size:17px;
  font-weight:650;line-height:1.3;box-shadow:0 7px 15px #1e57b721;
}
.zp-faq .zpf-contact a:hover {background:#1046a5}
@media (prefers-reduced-motion:no-preference) {
  .zp-faq summary svg {transition:transform .18s ease,background .18s ease}
}
@media (max-width:959px) {
  .zp-faq .zpf-wrap {max-width:670px;padding:44px 24px}
  .zp-faq .zpf-grid {grid-template-columns:minmax(0,1fr);margin-top:24px;gap:18px}
  .zp-faq .zpf-contact {display:grid;grid-template-columns:minmax(0,1fr);gap:16px;padding:22px}
}
@media (max-width:767px) {
  .zp-faq .zpf-intro,.zp-faq details[data-mobile="no"] {display:none}
  .zp-faq .zpf-wrap {padding:32px 18px}
  .zp-faq .zpf-label {font-size:13px;padding:5px 11px}
  .zp-faq h2 {margin-top:14px;font-size:clamp(27px,7.8vw,38px)}
  .zp-faq .zpf-grid {
    display:block;margin-top:18px;padding:2px 16px;background:#fff;
    border:1px solid #d5e0e8;border-radius:19px;box-shadow:0 16px 38px -28px #16395940;
  }
  .zp-faq .zpf-panel {display:contents}
  .zp-faq details,.zp-faq details:last-child {border:0}
  .zp-faq details[data-mobile="yes"] ~ details[data-mobile="yes"],
  .zp-faq .zpf-panel + .zpf-panel details[data-mobile="yes"] {border-top:1px solid #dce6ed}
  .zp-faq summary {min-height:54px;font-size:15px;padding:13px 0;gap:10px}
  .zp-faq summary svg {padding:5px;border-radius:9px}
  .zp-faq details p {font-size:15px;line-height:1.55;padding:0 0 16px}
  .zp-faq .zpf-contact {margin-top:16px;padding:18px;gap:14px;border-radius:19px}
  .zp-faq h3 {font-size:18px}
  .zp-faq .zpf-contact p {font-size:14px}
  .zp-faq .zpf-contact a {padding:12px;font-size:16px}
}
`;

export default function FAQ() {
  return (
    <section id="faq" className="zp-faq" aria-labelledby="zpf-title">
      <style>{faqCSS}</style>
      <div className="zpf-wrap">
        <span className="zpf-label">
          <MessageCircle size={16} aria-hidden="true" />
          Pytania i odpowiedzi
        </span>
        <h2 id="zpf-title">
          Usuwanie pluskiew w Ostrowcu Świętokrzyskim <span>– najczęstsze pytania</span>
        </h2>
        <p className="zpf-intro">
          Mieszkasz w Ostrowcu Świętokrzyskim lub w okolicy? Sprawdź, ile kosztuje zabieg, czy dojazd jest w cenie i kiedy możesz wrócić do własnego łóżka.
        </p>

        <div className="zpf-grid">
          {[faqLeft, faqRight].map((group) => (
            <div className="zpf-panel" key={group[0]?.q}>
              {group.map(({ q, a, mobile }) => (
                <details key={q} data-mobile={mobile ? "yes" : "no"}>
                  <summary>
                    <span>{q}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          ))}
        </div>

        <div className="zpf-contact">
          <div>
            <h3>Masz dodatkowe pytania dotyczące pluskiew?</h3>
            <p>
              Zadzwoń do nas. Odpowiemy na Twoje pytania
              i przygotujemy bezpłatną wycenę odpluskwiania.
            </p>
          </div>
          <a href="tel:+48531774225">
            <Phone size={19} aria-hidden="true" />
            <span>Zadzwoń: 531&nbsp;774&nbsp;225</span>
          </a>
        </div>
      </div>
    </section>
  );
}
