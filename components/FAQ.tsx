import { ChevronDown, MessageCircle, Phone } from "lucide-react";

const faqLeft = [
  {
    mobile: false,
    q: "Na czym polega profesjonalne usuwanie pluskiew?",
    a: "Profesjonalne usuwanie pluskiew polega na zwalczaniu owadów w miejscach ich występowania oraz przerwaniu ich cyklu rozwojowego. Wykorzystujemy metody termiczne i chemiczne, takie jak parowanie, zamgławianie ULV oraz oprysk szczegółowy. Sposób odpluskwiania dobieramy indywidualnie do skali problemu, rodzaju pomieszczeń oraz miejsc bytowania insektów.",
  },
  {
    mobile: true,
    q: "Czy odpluskwianie jest bezpieczne?",
    a: "Zabiegi odpluskwiania wykonujemy zgodnie z procedurami bezpieczeństwa oraz zaleceniami producentów stosowanych preparatów. Przed rozpoczęciem prac informujemy klientów o sposobie przygotowania mieszkania, wymaganym czasie opuszczenia pomieszczeń oraz zasadach bezpiecznego powrotu do domu.",
  },
  {
    mobile: true,
    q: "Ile trwa zabieg usuwania pluskiew?",
    a: "Standardowy zabieg odpluskwiania trwa zazwyczaj od 30 minut do około 2 godzin. Czas realizacji zależy od powierzchni mieszkania, liczby pomieszczeń, stopnia rozprzestrzenienia się pluskiew oraz zastosowanej metody zwalczania. Orientacyjny czas wykonania usługi podajemy podczas rozmowy telefonicznej.",
  },
  {
    mobile: true,
    q: "Czy podczas odpluskwiania trzeba opuścić mieszkanie?",
    a: "W przypadku zabiegów chemicznych domownicy oraz zwierzęta powinni opuścić mieszkanie na czas wykonywania prac i okres wskazany przez technika. Dokładny czas bezpiecznego powrotu zależy od zastosowanej metody oraz rodzaju użytych preparatów. Wszystkie zalecenia przekazujemy przed rozpoczęciem zabiegu.",
  },
  {
    mobile: true,
    q: "Ile zabiegów potrzeba, aby pozbyć się pluskiew?",
    a: "Standardowa usługa odpluskwiania obejmuje dwie wizyty wykonywane w ustalonym odstępie czasu. Podczas pierwszej wizyty oceniamy sytuację i przeprowadzamy zabieg. Podczas drugiej sprawdzamy efekty i wykonujemy kolejny zabieg. Jeżeli sytuacja wymaga dodatkowych działań, omawiamy ich zakres oraz ewentualne koszty z klientem.",
  },
  {
    mobile: true,
    q: "Jak przygotować mieszkanie do odpluskwiania?",
    a: "Odpowiednie przygotowanie mieszkania ma duże znaczenie dla skuteczności zabiegu. Należy zapewnić dostęp do łóżek, materaców, mebli oraz listew przypodłogowych, zabezpieczyć żywność i przedmioty osobiste zgodnie z otrzymanymi zaleceniami. Nie należy przenosić niezabezpieczonych rzeczy do innych pomieszczeń. Szczegółową instrukcję przygotowania mieszkania przekazujemy przed wizytą.",
  },
  {
    mobile: false,
    q: "Czy pluskwy mogą wrócić po odpluskwianiu?",
    a: "Celem profesjonalnego odpluskwiania jest wyeliminowanie istniejącej populacji pluskiew. Ponowne pojawienie się owadów może wynikać z ich zawleczenia z zewnątrz lub przetrwania części populacji wymagającej kolejnego zabiegu. Dlatego istotne jest przestrzeganie zaleceń technika oraz wykonanie wszystkich zaplanowanych zabiegów.",
  },
  {
    mobile: false,
    q: "Czy odpluskwianie niszczy również jaja pluskiew?",
    a: "Skuteczność działania na jaja pluskiew zależy od zastosowanej metody. Odpowiednio wykonany zabieg gorącą parą pozwala eliminować jaja w miejscach, do których dociera wymagana temperatura. Nie wszystkie preparaty chemiczne działają bezpośrednio na jaja, dlatego stosujemy odpowiednio dobrane techniki oraz w razie potrzeby planujemy kolejne zabiegi.",
  },
  {
    mobile: true,
    q: "Po jakim czasie od zabiegu znikają pluskwy?",
    a: "Pierwsze efekty odpluskwiania mogą być widoczne już w dniu wykonania zabiegu. W przypadku metod chemicznych proces eliminacji owadów może następować stopniowo. Czas potrzebny do całkowitego rozwiązania problemu zależy od liczebności populacji, zastosowanych metod oraz konieczności przeprowadzenia kolejnych zabiegów.",
  },
  {
    mobile: true,
    q: "Czy po odpluskwianiu można spać we własnym łóżku?",
    a: "Powrót do normalnego użytkowania sypialni jest możliwy po upływie czasu wskazanego przez technika oraz wykonaniu wszystkich zaleconych czynności, w tym odpowiedniego wietrzenia, jeśli jest wymagane. Nie należy korzystać z pomieszczeń wcześniej, niż pozwalają na to zalecenia dotyczące zastosowanych preparatów.",
  },
];

const faqRight = [
  {
    mobile: true,
    q: "Ile kosztuje usuwanie pluskiew?",
    a: "Cena odpluskwiania zależy od powierzchni mieszkania, liczby pomieszczeń, stopnia występowania pluskiew oraz wybranej metody zwalczania. Oferujemy bezpłatną wycenę telefoniczną, dzięki której możesz poznać przewidywany koszt usługi jeszcze przed umówieniem wizyty. Aktualne informacje o cenach znajdziesz również w naszym cenniku.",
  },
  {
    mobile: false,
    q: "Skąd biorą się pluskwy w mieszkaniu?",
    a: "Pluskwy najczęściej trafiają do mieszkań wraz z bagażem podróżnym, używanymi meblami, odzieżą oraz innymi przedmiotami. W budynkach wielorodzinnych mogą również przemieszczać się pomiędzy lokalami. Ich obecność nie świadczy o braku higieny. Problem może wystąpić zarówno w starszych mieszkaniach, jak i nowoczesnych apartamentach.",
  },
  {
    mobile: true,
    q: "Jak rozpoznać obecność pluskiew w domu?",
    a: "Do charakterystycznych oznak obecności pluskiew należą ciemne ślady odchodów na materacu, niewielkie plamki krwi na pościeli, pozostawione wylinki oraz widoczne owady w szczelinach łóżek i mebli. Swędzące zmiany skórne pojawiające się po nocy mogą również sugerować obecność pluskiew, jednak same ugryzienia nie wystarczają do potwierdzenia ich występowania.",
  },
  {
    mobile: false,
    q: "Czy przy pluskwach trzeba wyrzucać łóżko i materac?",
    a: "W większości przypadków nie ma konieczności wyrzucania łóżka, materaca ani pozostałych mebli. Profesjonalne metody odpluskwiania umożliwiają zwalczanie owadów w wielu trudno dostępnych miejscach. Decyzję o ewentualnym usunięciu wyposażenia warto podjąć dopiero po konsultacji ze specjalistą, ponieważ wynoszenie niezabezpieczonych mebli może prowadzić do rozprzestrzenienia się pluskiew.",
  },
  {
    mobile: false,
    q: "Jakie metody zwalczania pluskiew stosujecie?",
    a: "Wykorzystujemy parowanie, zamgławianie ULV, oprysk szczegółowy oraz metodę łączoną. Każda z tych technik ma określone zastosowanie. Dobieramy sposób działania do warunków panujących w mieszkaniu, miejsc bytowania pluskiew oraz stopnia rozprzestrzenienia się populacji.",
  },
  {
    mobile: false,
    q: "Gdzie najczęściej ukrywają się pluskwy?",
    a: "Pluskwy najczęściej ukrywają się w pobliżu miejsc, w których człowiek śpi lub odpoczywa. Można je znaleźć w szwach materaców, konstrukcjach łóżek, zagłówkach, kanapach, szczelinach mebli oraz przy listwach przypodłogowych. Przy bardziej zaawansowanym problemie mogą występować również w innych częściach mieszkania.",
  },
  {
    mobile: false,
    q: "Czy domowe sposoby na pluskwy są skuteczne?",
    a: "Domowe sposoby mogą pomóc ograniczyć liczbę pluskiew, jednak samodzielne wyeliminowanie całej populacji jest często trudne ze względu na liczne kryjówki owadów oraz ich jaja. Nieprawidłowe stosowanie preparatów może dodatkowo utrudnić późniejsze zwalczanie. W przypadku potwierdzonej obecności pluskiew warto skorzystać z profesjonalnej pomocy.",
  },
  {
    mobile: false,
    q: "Czy udzielacie gwarancji na usuwanie pluskiew?",
    a: "Oferujemy gwarancję na wykonane usługi odpluskwiania zgodnie z ustalonymi warunkami. Jej szczegóły przedstawiamy przed rozpoczęciem prac. Okres gwarancji nie oznacza, że zabieg działa wyłącznie przez określony czas. Celem odpluskwiania jest usunięcie istniejącej populacji owadów, natomiast warunki gwarancji określają zakres naszej odpowiedzialności po wykonaniu usługi.",
  },
  {
    mobile: false,
    q: "Czy usuwanie pluskiew odbywa się dyskretnie?",
    a: "Tak. Szanujemy prywatność naszych klientów i rozumiemy, że obecność pluskiew może być dla wielu osób krępującym problemem. Dojeżdżamy nieoznakowanym samochodem oraz wykonujemy zabiegi z zachowaniem dyskrecji. Nie informujemy sąsiadów ani osób postronnych o celu naszej wizyty.",
  },
  {
    mobile: true,
    q: "Czy można zamówić odpluskwianie jeszcze tego samego dnia?",
    a: "Tak, w zależności od dostępności terminów oraz lokalizacji klienta możemy wykonać zabieg usuwania pluskiew jeszcze tego samego dnia. Jesteśmy dostępni telefonicznie przez całą dobę, również w weekendy. Skontaktuj się z nami, aby uzyskać bezpłatną wycenę i ustalić najbliższy możliwy termin realizacji.",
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

export default function Faq() {
  return (
    <section id="faq" className="zp-faq" aria-labelledby="zpf-title">
      <style>{faqCSS}</style>
      <div className="zpf-wrap">
        <span className="zpf-label">
          <MessageCircle size={16} aria-hidden="true" />
          Pytania i odpowiedzi
        </span>
        <h2 id="zpf-title">
          Najczęściej zadawane pytania <span>o usuwanie pluskiew</span>
        </h2>
        <p className="zpf-intro">
          Dowiedz się, jak wygląda profesjonalne odpluskwianie,
          ile kosztuje zabieg, jak przygotować mieszkanie oraz
          czego możesz spodziewać się po wykonaniu usługi.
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
          <a href="tel:+48572512543">
            <Phone size={19} aria-hidden="true" />
            <span>Zadzwoń: 572&nbsp;512&nbsp;543</span>
          </a>
        </div>
      </div>
    </section>
  );
}
