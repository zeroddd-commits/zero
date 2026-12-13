import { Phone } from "lucide-react";
const columns = [
  [
    [
      "Ile kosztuje usuwanie pluskiew w Ostrowcu Świętokrzyskim?",
      "Oprysk, zamgławianie ULV lub parowanie kosztują od 400 zł za zabieg, czyli od 800 zł za dwie wizyty. Metoda łączona kosztuje od 450 zł za zabieg, czyli od 900 zł za obie wizyty. Wycena telefoniczna jest bezpłatna.",
    ],
    [
      "Kiedy płacę 100 zł za dojazd?",
      "Dojazd jest w cenie każdego wykonanego zabiegu. Opłatę 100 zł pobieramy tylko wtedy, gdy nie stwierdzimy oznak obecności pluskiew lub nie możemy wykonać zabiegu z powodu nieprzygotowania mieszkania przez klienta.",
    ],
    [
      "Jak szybko można umówić wizytę w Ostrowcu Świętokrzyskim?",
      "Zadzwoń o dowolnej porze, także w weekend. Sprawdzimy najbliższy termin pod wskazanym adresem. Przyjazd tego samego dnia zależy od dostępności technika.",
    ],
    [
      "Czy wycena jednego mieszkania obejmuje sąsiednie lokale?",
      "Wycena dotyczy uzgodnionego zakresu prac. Jeżeli oględziny mają objąć więcej mieszkań, zgłoś to podczas rozmowy, abyśmy mogli ustalić łączny koszt.",
    ],
    [
      "Czy dojeżdżacie poza miasto?",
      "Tak, obsługujemy również okolice. Przy zgłoszeniu podaj nazwę miejscowości i kod pocztowy, abyśmy mogli sprawdzić dostępność terminu.",
    ],
    [
      "Ile zabiegów potrzeba, aby pozbyć się pluskiew?",
      "Standardowa usługa odpluskwiania obejmuje dwie wizyty wykonywane w ustalonym odstępie czasu. Podczas pierwszej wizyty oceniamy sytuację i przeprowadzamy zabieg. Podczas drugiej sprawdzamy efekty i wykonujemy kolejny zabieg. Jeżeli sytuacja wymaga dodatkowych działań, omawiamy ich zakres oraz ewentualne koszty z klientem.",
    ],
    [
      "Ile trwa zabieg usuwania pluskiew?",
      "Standardowy zabieg odpluskwiania trwa zazwyczaj od 30 minut do około 2 godzin. Czas realizacji zależy od powierzchni mieszkania, liczby pomieszczeń, stopnia rozprzestrzenienia się pluskiew oraz zastosowanej metody zwalczania. Orientacyjny czas wykonania usługi podajemy podczas rozmowy telefonicznej.",
    ],
    [
      "Czy usuwanie pluskiew odbywa się dyskretnie?",
      "Tak. Szanujemy prywatność naszych klientów i rozumiemy, że obecność pluskiew może być dla wielu osób krępującym problemem. Dojeżdżamy nieoznakowanym samochodem oraz wykonujemy zabiegi z zachowaniem dyskrecji. Nie informujemy sąsiadów ani osób postronnych o celu naszej wizyty.",
    ],
    [
      "Czy udzielacie gwarancji na usuwanie pluskiew?",
      "Oferujemy gwarancję na wykonane usługi odpluskwiania zgodnie z ustalonymi warunkami. Jej szczegóły przedstawiamy przed rozpoczęciem prac. Okres gwarancji nie oznacza, że zabieg działa wyłącznie przez określony czas. Celem odpluskwiania jest usunięcie istniejącej populacji owadów, natomiast warunki gwarancji określają zakres naszej odpowiedzialności po wykonaniu usługi.",
    ],
    [
      "Jak przygotować mieszkanie do odpluskwiania?",
      "Odpowiednie przygotowanie mieszkania ma duże znaczenie dla skuteczności zabiegu. Należy zapewnić dostęp do łóżek, materaców, mebli oraz listew przypodłogowych, zabezpieczyć żywność i przedmioty osobiste zgodnie z otrzymanymi zaleceniami. Nie należy przenosić niezabezpieczonych rzeczy do innych pomieszczeń. Szczegółową instrukcję przygotowania mieszkania przekazujemy przed wizytą.",
    ],
  ],
  [
    [
      "Jak rozpoznać obecność pluskiew w domu?",
      "Do charakterystycznych oznak obecności pluskiew należą ciemne ślady odchodów na materacu, niewielkie plamki krwi na pościeli, pozostawione wylinki oraz widoczne owady w szczelinach łóżek i mebli. Swędzące zmiany skórne pojawiające się po nocy mogą również sugerować obecność pluskiew, jednak same ugryzienia nie wystarczają do potwierdzenia ich występowania.",
    ],
    [
      "Skąd biorą się pluskwy w mieszkaniu?",
      "Pluskwy najczęściej trafiają do mieszkań wraz z bagażem podróżnym, używanymi meblami, odzieżą oraz innymi przedmiotami. W budynkach wielorodzinnych mogą również przemieszczać się pomiędzy lokalami. Ich obecność nie świadczy o braku higieny. Problem może wystąpić zarówno w starszych mieszkaniach, jak i nowoczesnych apartamentach.",
    ],
    [
      "Gdzie najczęściej ukrywają się pluskwy?",
      "Pluskwy najczęściej ukrywają się w pobliżu miejsc, w których człowiek śpi lub odpoczywa. Można je znaleźć w szwach materaców, konstrukcjach łóżek, zagłówkach, kanapach, szczelinach mebli oraz przy listwach przypodłogowych. Przy bardziej zaawansowanym problemie mogą występować również w innych częściach mieszkania.",
    ],
    [
      "Czy przy pluskwach trzeba wyrzucać łóżko i materac?",
      "W większości przypadków nie ma konieczności wyrzucania łóżka, materaca ani pozostałych mebli. Profesjonalne metody odpluskwiania umożliwiają zwalczanie owadów w wielu trudno dostępnych miejscach. Decyzję o ewentualnym usunięciu wyposażenia warto podjąć dopiero po konsultacji ze specjalistą, ponieważ wynoszenie niezabezpieczonych mebli może prowadzić do rozprzestrzenienia się pluskiew.",
    ],
    [
      "Jakie metody zwalczania pluskiew stosujecie?",
      "Wykorzystujemy parowanie, zamgławianie ULV, oprysk szczegółowy oraz metodę łączoną. Każda z tych technik ma określone zastosowanie. Dobieramy sposób działania do warunków panujących w mieszkaniu, miejsc bytowania pluskiew oraz stopnia rozprzestrzenienia się populacji.",
    ],
    [
      "Czy podczas odpluskwiania trzeba opuścić mieszkanie?",
      "W przypadku zabiegów chemicznych domownicy oraz zwierzęta powinni opuścić mieszkanie na czas wykonywania prac i okres wskazany przez technika. Dokładny czas bezpiecznego powrotu zależy od zastosowanej metody oraz rodzaju użytych preparatów. Wszystkie zalecenia przekazujemy przed rozpoczęciem zabiegu.",
    ],
    [
      "Czy odpluskwianie jest bezpieczne?",
      "Zabiegi odpluskwiania wykonujemy zgodnie z procedurami bezpieczeństwa oraz zaleceniami producentów stosowanych preparatów. Przed rozpoczęciem prac informujemy klientów o sposobie przygotowania mieszkania, wymaganym czasie opuszczenia pomieszczeń oraz zasadach bezpiecznego powrotu do domu.",
    ],
    [
      "Czy odpluskwianie niszczy również jaja pluskiew?",
      "Skuteczność działania na jaja pluskiew zależy od zastosowanej metody. Odpowiednio wykonany zabieg gorącą parą pozwala eliminować jaja w miejscach, do których dociera wymagana temperatura. Nie wszystkie preparaty chemiczne działają bezpośrednio na jaja, dlatego stosujemy odpowiednio dobrane techniki oraz w razie potrzeby planujemy kolejne zabiegi.",
    ],
    [
      "Czy po odpluskwianiu można spać we własnym łóżku?",
      "Powrót do normalnego użytkowania sypialni jest możliwy po upływie czasu wskazanego przez technika oraz wykonaniu wszystkich zaleconych czynności, w tym odpowiedniego wietrzenia, jeśli jest wymagane. Nie należy korzystać z pomieszczeń wcześniej, niż pozwalają na to zalecenia dotyczące zastosowanych preparatów.",
    ],
    [
      "Czy pluskwy mogą wrócić po odpluskwianiu?",
      "Celem profesjonalnego odpluskwiania jest wyeliminowanie istniejącej populacji pluskiew. Ponowne pojawienie się owadów może wynikać z ich zawleczenia z zewnątrz lub przetrwania części populacji wymagającej kolejnego zabiegu. Dlatego istotne jest przestrzeganie zaleceń technika oraz wykonanie wszystkich zaplanowanych zabiegów.",
    ],
  ],
];
export default function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Pytania i odpowiedzi
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Usuwanie pluskiew w Ostrowcu Świętokrzyskim –{" "}
            <span className="text-blue-600">najczęstsze pytania</span>
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Sprawdź koszt dwóch wizyt, zasady dojazdu i sposób przygotowania
            mieszkania.
          </p>
        </div>
        <div className="mt-10 grid items-start gap-x-12 lg:grid-cols-2">
          {columns.map((column) => (
            <div key={column[0][0]}>
              {column.map(([question, answer]) => (
                <details
                  key={question}
                  className="group border-b border-zinc-200"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-semibold text-slate-900 hover:text-blue-600 group-open:text-blue-600 [&::-webkit-details-marker]:hidden">
                    {question}
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xl group-open:bg-blue-600 group-open:text-white"
                    >
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <p className="pb-5 pr-5 text-[15px] leading-7 text-zinc-600">
                    {answer}
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 text-center sm:flex-row sm:text-left lg:p-8">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Potrzebujesz pomocy w Ostrowcu Świętokrzyskim?
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              Zadzwoń po bezpłatną wycenę i sprawdź najbliższy termin. Telefon
              odbieramy przez całą dobę.
            </p>
          </div>
          <a
            href="tel:+48572512543"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-4 font-semibold text-white hover:bg-blue-700 sm:w-auto"
          >
            <Phone size={19} aria-hidden="true" />
            572 512 543
          </a>
        </div>
      </div>
    </section>
  );
}
