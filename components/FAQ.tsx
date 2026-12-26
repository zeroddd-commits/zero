"use client";

import { useState, useId } from "react";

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

function AccordionItem({ q, a, mobile }: { q: string; a: string; mobile: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-zinc-200 py-5" data-faq-mobile={mobile ? "yes" : "no"}>
      <button
        type="button"
        id={`${id}-button`}
        aria-expanded={open}
        aria-controls={`${id}-answer`}
        onClick={() => setOpen(!open)}
        className="group flex w-full items-center justify-between gap-5 text-left"
      >
        <span
          className={`font-semibold transition-colors ${
            open
              ? "text-blue-600"
              : "text-zinc-900 group-hover:text-blue-600"
          }`}
        >
          {q}
        </span>

        <span
          aria-hidden="true"
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-lg font-medium transition-colors ${
            open
              ? "bg-blue-600 text-white"
              : "bg-zinc-100 text-zinc-600 group-hover:bg-blue-50 group-hover:text-blue-600"
          }`}
        >
          {open ? "−" : "+"}
        </span>
      </button>

      <div
        id={`${id}-answer`}
        aria-labelledby={`${id}-button`}
        hidden={!open}
      >
        <p className="mt-4 pr-8 text-sm leading-7 text-zinc-600">
          {a}
        </p>
      </div>
    </div>
  );
}

export default function Faq() {
  return (
    <section
      id="faq"
      className="scroll-mt-8 bg-white py-16"
    >
      <style>{`
        @media (max-width: 767px) {
          #faq .faq-intro, #faq [data-faq-mobile="no"] { display: none; }
          #faq .faq-heading { margin-bottom: 20px; }
        }
      `}</style>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="faq-heading mx-auto mb-12 max-w-3xl text-center">

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Pytania i odpowiedzi
          </span>

          <h2 className="mt-5 text-3xl font-bold text-zinc-900 sm:text-4xl">
            Najczęściej zadawane pytania o usuwanie pluskiew
          </h2>

          <p className="faq-intro mt-4 leading-7 text-zinc-600">
            Dowiedz się, jak wygląda profesjonalne odpluskwianie,
            ile kosztuje zabieg, jak przygotować mieszkanie oraz
            czego możesz spodziewać się po wykonaniu usługi.
          </p>
        </div>

        {/* FAQ GRID */}
        <div className="grid items-start gap-x-12 lg:grid-cols-2">

          <div>
            {faqLeft.map((item) => (
              <AccordionItem
                key={item.q}
                q={item.q}
                a={item.a}
                mobile={item.mobile}
              />
            ))}
          </div>

          <div>
            {faqRight.map((item) => (
              <AccordionItem
                key={item.q}
                q={item.q}
                a={item.a}
                mobile={item.mobile}
              />
            ))}
          </div>

        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 text-center sm:flex-row sm:text-left lg:p-8">

          <div>
            <h3 className="text-xl font-bold text-zinc-900">
              Masz dodatkowe pytania dotyczące pluskiew?
            </h3>

            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Zadzwoń do nas. Odpowiemy na Twoje pytania
              i przygotujemy bezpłatną wycenę odpluskwiania.
            </p>
          </div>

          <a
            href="tel:+48572512543"
            className="shrink-0 whitespace-nowrap rounded-xl bg-blue-600 px-7 py-4 text-center text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700"
          >
            Zadzwoń: 572 512 543
          </a>

        </div>

      </div>
    </section>
  );
}