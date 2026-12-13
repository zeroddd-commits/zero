import Link from "next/link";
import {
  Phone,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Search,
  BedDouble,
  Shirt,
  Package,
  XCircle,
  BookOpen,
  MapPin,
  Clock,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Potwierdź obecność pluskiew",
    description:
      "Dokładnie obejrzyj szwy materaca, konstrukcję łóżka, zagłówek oraz pobliskie meble. Szukaj żywych owadów, ciemnych śladów odchodów, jasnych wylinek oraz niewielkich jaj. Jeżeli znajdziesz podejrzanego owada, wykonaj jego wyraźne zdjęcie.",
    icon: Search,
  },
  {
    number: "02",
    title: "Ogranicz rozprzestrzenianie się owadów",
    description:
      "Nie przenoś niezabezpieczonych ubrań, pościeli, materaców ani mebli do innych pomieszczeń. Pluskwy mogą ukrywać się w tych przedmiotach, przez co nieprzemyślane działania mogą rozszerzyć problem na kolejne części mieszkania.",
    icon: Package,
  },
  {
    number: "03",
    title: "Zabezpiecz odzież i pościel",
    description:
      "Przed transportem tekstyliów umieść je w szczelnie zamkniętych workach. Jeżeli materiał na to pozwala, wykorzystaj suszarkę bębnową ustawioną na wysoką temperaturę przez co najmniej 30 minut. Oczyszczone rzeczy przechowuj oddzielnie w zamkniętych workach.",
    icon: Shirt,
  },
  {
    number: "04",
    title: "Nie wyrzucaj pochopnie wyposażenia",
    description:
      "Obecność pluskiew nie oznacza konieczności wymiany łóżka, materaca czy kanapy. W wielu przypadkach wyposażenie można poddać profesjonalnemu odpluskwianiu. Decyzję o jego usunięciu warto podjąć po ocenie sytuacji.",
    icon: BedDouble,
  },
  {
    number: "05",
    title: "Skonsultuj problem ze specjalistą",
    description:
      "Skontaktuj się z firmą specjalizującą się w zwalczaniu pluskiew. Ustal zakres niezbędnych działań, poznaj dostępne metody, koszt usługi oraz sposób przygotowania mieszkania do zabiegu.",
    icon: Phone,
  },
];

const mistakes = [
  {
    title: "Przenoszenie rzeczy do innych pomieszczeń",
    description:
      "Może spowodować przeniesienie owadów do miejsc, w których wcześniej nie występowały.",
  },
  {
    title: "Wyrzucanie niezabezpieczonych mebli",
    description:
      "Zwiększa ryzyko rozprzestrzeniania się pluskiew w mieszkaniu i częściach wspólnych budynku.",
  },
  {
    title: "Przypadkowe stosowanie preparatów",
    description:
      "Nieprawidłowo dobrane lub mieszane środki mogą być nieskuteczne i stwarzać zagrożenie dla domowników.",
  },
  {
    title: "Ignorowanie pierwszych oznak",
    description:
      "Odkładanie działań może sprzyjać dalszemu rozwojowi populacji pluskiew.",
  },
  {
    title: "Ocenianie problemu wyłącznie po ugryzieniach",
    description:
      "Zmiany skórne mogą mieć różne przyczyny. Warto potwierdzić obecność owadów lub śladów ich bytowania.",
  },
  {
    title: "Samodzielne nagrzewanie mieszkania",
    description:
      "Używanie przypadkowych urządzeń grzewczych w celu zwalczania pluskiew może być nieskuteczne i niebezpieczne.",
  },
];

const faq = [
  {
    q: "Czy jedna pluskwa oznacza większy problem?",
    a: "Znalezienie jednej pluskwy nie pozwala określić liczebności całej populacji. Może być to pojedynczy zawleczony osobnik, ale również oznaka większego problemu. Warto dokładnie sprawdzić miejsca snu i odpoczynku oraz skonsultować sytuację ze specjalistą.",
  },
  {
    q: "Czy pluskwy świadczą o brudzie w mieszkaniu?",
    a: "Nie. Pluskwy mogą występować zarówno w bardzo czystych mieszkaniach, jak i w zaniedbanych lokalach. Najczęściej są przenoszone wraz z bagażem, używanymi meblami, odzieżą lub innymi przedmiotami. Ich obecność nie świadczy o braku higieny.",
  },
  {
    q: "Czy samo pranie pościeli wystarczy?",
    a: "Samo pranie pościeli zazwyczaj nie rozwiązuje całego problemu, ponieważ pluskwy mogą ukrywać się w konstrukcji łóżka, materacu oraz innych szczelinach. Obróbka termiczna tekstyliów może być pomocna, ale należy uwzględnić również pozostałe miejsca bytowania owadów.",
  },
  {
    q: "Czy muszę wyrzucić materac i łóżko?",
    a: "Nie zawsze. W wielu przypadkach materac, łóżko i inne meble można poddać odpowiedniemu zabiegowi. Przed podjęciem decyzji o wyrzuceniu wyposażenia warto skonsultować się ze specjalistą.",
  },
  {
    q: "Czy pluskwy mogą przejść do sąsiedniego mieszkania?",
    a: "Tak. W budynkach wielorodzinnych pluskwy mogą przemieszczać się pomiędzy lokalami przez szczeliny konstrukcyjne lub wraz z przenoszonymi przedmiotami. W przypadku podejrzenia problemu obejmującego kilka mieszkań warto poinformować administratora budynku.",
  },
  {
    q: "Czy można pozbyć się pluskiew bez pomocy specjalisty?",
    a: "Samodzielne zwalczanie pluskiew jest możliwe, ale bywa czasochłonne i wymaga systematycznego działania. Trudność polega przede wszystkim na odnalezieniu wszystkich kryjówek, zwalczeniu jaj oraz monitorowaniu efektów. Przy rozległym lub nawracającym problemie warto rozważyć profesjonalną pomoc.",
  },
  {
    q: "Ile kosztuje profesjonalne odpluskwianie?",
    a: "Koszt zależy od metrażu mieszkania, liczby pomieszczeń, stopnia rozprzestrzenienia się pluskiew oraz zastosowanej metody. Oferujemy bezpłatną wycenę telefoniczną. Orientacyjne ceny poszczególnych metod znajdują się w naszym cenniku.",
  },
  {
    q: "Jak szybko możecie przyjechać?",
    a: "Termin realizacji ustalamy indywidualnie, uwzględniając lokalizację klienta oraz dostępność techników. W wielu przypadkach możliwa jest interwencja 	jeszcze w dniu zgłoszenia. Kontakt telefoniczny jest dostępny przez całą dobę.",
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

const articles = [
  {
    title: "Jak szybko pozbyć się pluskiew domowych?",
    description:
      "Poznaj dostępne metody zwalczania pluskiew oraz możliwości profesjonalnego odpluskwiania.",
    href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
  },
  {
    title: "Jak sprawdzić, czy są pluskwy w łóżku?",
    description:
      "Sprawdź najczęstsze kryjówki owadów oraz miejsca, które warto dokładnie obejrzeć.",
    href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
  },
  {
    title: "Jak wyglądają ugryzienia pluskwy?",
    description:
      "Dowiedz się, jakie zmiany skórne mogą pojawiać się po ukąszeniach pluskiew.",
    href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
  },
  {
    title: "Pluskwy – objawy obecności",
    description:
      "Poznaj charakterystyczne oznaki występowania pluskiew domowych w mieszkaniu.",
    href: "/poradnik/pluskwy-objawy-obecnosci",
  },
];

export default function HomeBedbugsInfo() {
  return (
    <section className="bg-white py-12 lg:py-16">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* BREADCRUMBS */}

        <nav
          aria-label="Ścieżka nawigacji"
          className="mb-8 flex flex-wrap items-center gap-2 text-sm text-zinc-500"
        >
          <Link
            href="/"
            className="transition hover:text-blue-600"
          >
            Strona główna
          </Link>

          <span>/</span>

          <span>Poradnik</span>

          <span>/</span>

          <span className="font-medium text-zinc-900">
            Pluskwy w domu – co robić?
          </span>
        </nav>


        {/* HERO ARTYKUŁU */}

        <div className="max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
            <BookOpen size={15} />
            Praktyczny poradnik
          </span>

          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-zinc-900 lg:text-5xl">
            Pluskwy w domu –{" "}
            <span className="text-blue-600">
              co robić?
            </span>
            <span className="mt-2 block text-3xl font-bold lg:text-4xl">
              Jak postępować po wykryciu pluskiew
            </span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-zinc-600">
            Zauważyłeś pluskwę na materacu, charakterystyczne
            ślady na pościeli lub podejrzane ugryzienia?
            Pojawienie się pluskiew w domu wymaga
            przemyślanych działań. Szybka reakcja może
            pomóc ograniczyć rozwój problemu i zapobiec
            przeniesieniu owadów do kolejnych pomieszczeń.
          </p>

          <p className="mt-4 leading-8 text-zinc-600">
            W tym poradniku wyjaśniamy, co zrobić po
            wykryciu pluskiew, jakich błędów unikać,
            jak zabezpieczyć mieszkanie oraz kiedy warto
            zdecydować się na profesjonalne odpluskwianie.
          </p>

        </div>


        {/* GŁÓWNY UKŁAD ARTYKUŁU */}

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">


          {/* LEWA STRONA – ARTYKUŁ */}

          <article>

            {/* SZYBKA ODPOWIEDŹ */}

            <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-6">

              <h2 className="text-xl font-bold text-zinc-900">
                Co zrobić, gdy znajdziesz pluskwy w domu?
              </h2>

              <p className="mt-3 leading-7 text-zinc-700">
                W pierwszej kolejności potwierdź obecność
                owadów, ogranicz przenoszenie przedmiotów
                między pomieszczeniami i zabezpiecz
                tekstylia. Nie wyrzucaj pochopnie mebli
                ani nie stosuj przypadkowych preparatów.
                Jeżeli problem jest potwierdzony,
                skonsultuj dalsze działania ze specjalistą
                od zwalczania pluskiew.
              </p>

            </div>


            {/* SPIS TREŚCI */}

            <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">

              <h2 className="font-bold text-zinc-900">
                Spis treści
              </h2>

              <div className="mt-4 space-y-3 text-sm">

                {[
                  ["Pierwsze działania krok po kroku", "pierwsze-dzialania"],
                  ["Jakich błędów unikać?", "najczestsze-bledy"],
                  ["Domowe sposoby na pluskwy", "domowe-sposoby"],
                  ["Przygotowanie mieszkania do zabiegu", "przygotowanie"],
                  ["Profesjonalne zwalczanie pluskiew", "profesjonalne-usuwanie"],
                  ["Najczęściej zadawane pytania", "pytania"],
                ].map(([label, id], index) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="flex items-center gap-3 text-zinc-700 transition hover:text-blue-600"
                  >
                    <span className="font-semibold text-blue-600">
                      {index + 1}.
                    </span>
                    {label}
                  </a>
                ))}

              </div>

            </div>


            {/* PIERWSZE DZIAŁANIA */}

            <div
              id="pierwsze-dzialania"
              className="mt-12 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Pluskwy w mieszkaniu – pierwsze działania
              </h2>

              <p className="mt-4 leading-8 text-zinc-600">
                Odpowiednie postępowanie od momentu
                wykrycia owadów może ułatwić ich późniejsze
                zwalczanie. Poniżej przedstawiamy
                najważniejsze kroki, które warto podjąć.
              </p>

              <div className="mt-8 space-y-5">

                {steps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <div
                      key={step.number}
                      className="rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md"
                    >

                      <div className="flex items-start gap-4">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                          <Icon size={24} />
                        </div>

                        <div className="flex-1">

                          <span className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                            Krok {step.number}
                          </span>

                          <h3 className="mt-1 text-xl font-bold text-zinc-900">
                            {step.title}
                          </h3>

                          <p className="mt-3 text-sm leading-7 text-zinc-600">
                            {step.description}
                          </p>

                        </div>

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>


            {/* NAJCZĘSTSZE BŁĘDY */}

            <div
              id="najczestsze-bledy"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Czego nie robić, gdy w domu są pluskwy?
              </h2>

              <p className="mt-4 leading-8 text-zinc-600">
                Niektóre działania podejmowane w pośpiechu
                mogą utrudnić późniejsze odpluskwianie.
                Warto unikać poniższych błędów.
              </p>

              <div className="mt-6 space-y-4">

                {mistakes.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-xl border border-red-100 bg-red-50/50 p-5"
                  >

                    <XCircle
                      size={22}
                      className="mt-0.5 shrink-0 text-red-500"
                    />

                    <div>

                      <h3 className="font-semibold text-zinc-900">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-zinc-600">
                        {item.description}
                      </p>

                    </div>

                  </div>
                ))}

              </div>

            </div>


            {/* DOMOWE SPOSOBY */}

            <div
              id="domowe-sposoby"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Czy domowe sposoby na pluskwy działają?
              </h2>

              <div className="mt-5 space-y-5 leading-8 text-zinc-600">

                <p>
                  Domowe metody zwalczania pluskiew mogą
                  stanowić element ograniczania liczebności
                  owadów. Odkurzanie, odpowiednia obróbka
                  termiczna tekstyliów czy zabezpieczanie
                  przedmiotów pomagają w przygotowaniu
                  mieszkania do dalszych działań.
                </p>

                <p>
                  Należy jednak pamiętać, że pluskwy
                  mogą ukrywać się głęboko w konstrukcji
                  mebli, szczelinach łóżek i innych trudno
                  dostępnych miejscach. Usunięcie widocznych
                  osobników nie oznacza automatycznie
                  wyeliminowania całej populacji.
                </p>

                <p>
                  Domowe preparaty powinny być stosowane
                  wyłącznie zgodnie z etykietą i przeznaczeniem.
                  Nie należy mieszać środków owadobójczych
                  ani używać substancji nieprzeznaczonych
                  do zwalczania pluskiew w pomieszczeniach.
                </p>

              </div>

              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">

                <AlertTriangle
                  size={23}
                  className="mt-1 shrink-0 text-amber-600"
                />

                <div>

                  <h3 className="font-bold text-zinc-900">
                    Brak ugryzień nie zawsze oznacza brak pluskiew
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-zinc-600">
                    Nie wszystkie osoby reagują na ukąszenia
                    w ten sam sposób. Efekty zwalczania warto
                    oceniać również na podstawie obecności
                    owadów i charakterystycznych śladów ich
                    bytowania.
                  </p>

                </div>

              </div>

            </div>


            {/* PRZYGOTOWANIE MIESZKANIA */}

            <div
              id="przygotowanie"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak przygotować mieszkanie do odpluskwiania?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Właściwe przygotowanie pomieszczeń ułatwia
                dostęp do miejsc bytowania pluskiew.
                Szczegółowy zakres przygotowań zależy od
                wybranej metody oraz warunków panujących
                w mieszkaniu.
              </p>

              <div className="mt-6 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">

                <div className="space-y-4">

                  {[
                    "Zapewnij dostęp do łóżek, materaców i mebli tapicerowanych.",
                    "Uporządkuj przestrzeń zgodnie z zaleceniami technika.",
                    "Zabezpiecz odzież, pościel i przedmioty osobiste.",
                    "Nie przenoś niezabezpieczonych przedmiotów do innych pomieszczeń.",
                    "Poinformuj technika o obecności dzieci, zwierząt i szczególnych potrzebach zdrowotnych domowników.",
                    "Przestrzegaj zaleceń dotyczących opuszczenia mieszkania oraz powrotu po zabiegu.",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={20}
                        className="mt-0.5 shrink-0 text-blue-600"
                      />

                      <p className="text-sm leading-7 text-zinc-700">
                        {item}
                      </p>

                    </div>
                  ))}

                </div>

              </div>

              <p className="mt-5 leading-8 text-zinc-600">
                Przed wizytą przekazujemy klientom
                indywidualne zalecenia dotyczące
                przygotowania mieszkania, aby ograniczyć
                niepotrzebne czynności i odpowiednio
                zaplanować przebieg zabiegu.
              </p>

            </div>


            {/* PROFESJONALNE USUWANIE */}

            <div
              id="profesjonalne-usuwanie"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Profesjonalne usuwanie pluskiew z domu
              </h2>

              <div className="mt-5 space-y-5 leading-8 text-zinc-600">

                <p>
                  ZeroPluskiew.pl specjalizuje się wyłącznie
                  w zwalczaniu pluskiew domowych. Realizujemy
                  zabiegi odpluskwiania mieszkań, domów,
                  hoteli oraz obiektów firmowych.
                </p>

                <p>
                  W zależności od skali problemu wykorzystujemy
                  parowanie, oprysk szczegółowy, zamgławianie
                  ULV oraz metodę łączoną. Dobór techniki
                  uwzględnia miejsca bytowania owadów,
                  warunki lokalowe oraz zakres niezbędnych
                  działań.
                </p>

              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">

                {[
                  "Parowanie wysokotemperaturowe",
                  "Oprysk szczegółowy",
                  "Zamgławianie ULV",
                  "Kompleksowa metoda łączona",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4 text-sm font-medium text-zinc-800"
                  >

                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-blue-600"
                    />

                    {item}

                  </div>
                ))}

              </div>

              <div className="mt-7 flex flex-wrap gap-3">

                <Link
                  href="/uslugi/pluskwy"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Poznaj nasze metody
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/#cennik"
                  className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  Sprawdź cennik
                </Link>

              </div>

            </div>


            {/* FAQ ARTYKUŁU */}

            <div
              id="pytania"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Pluskwy w domu – pytania i odpowiedzi
              </h2>

              <div className="mt-6 space-y-3">

                {faq.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-xl border border-zinc-200 bg-white p-5 transition open:border-blue-300 open:bg-blue-50/30"
                  >

                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-zinc-900 [&::-webkit-details-marker]:hidden">

                      {item.q}

                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600 transition group-open:rotate-45">
                        +
                      </span>

                    </summary>

                    <p className="mt-4 text-sm leading-7 text-zinc-600">
                      {item.a}
                    </p>

                  </details>
                ))}

              </div>

            </div>


            {/* ŹRÓDŁA */}

            <div className="mt-10 border-t border-zinc-200 pt-5 text-xs leading-6 text-zinc-500">

              <p>
                Źródła merytoryczne dotyczące przygotowania
                mieszkania i zwalczania pluskiew:
              </p>

              <a
                href="https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                EPA – Bed Bug Control
              </a>

              {" • "}

              <a
                href="https://www.epa.gov/bedbugs/preparing-treatment-against-bed-bugs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                EPA – Preparing for Treatment
              </a>

            </div>

          </article>


          {/* PRAWA STRONA – PANEL KONTAKTOWY */}

          <aside className="space-y-6 lg:sticky lg:top-24">


            {/* CTA */}

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-7 text-white shadow-xl lg:p-8">

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                  <ShieldCheck size={30} />
                </div>

                <h2 className="mt-6 text-3xl font-bold leading-tight">
                  Masz pluskwy
                  <span className="block text-blue-400">
                    w mieszkaniu?
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  Skontaktuj się z nami i dowiedz się,
                  jakie rozwiązanie będzie odpowiednie
                  w Twojej sytuacji. Oferujemy bezpłatną
                  konsultację oraz wycenę odpluskwiania.
                </p>

                <div className="mt-6 space-y-4">

                  {[
                    "Specjalizacja wyłącznie w pluskwach",
                    "Bezpłatna wycena telefoniczna",
                    "Dyskretny, nieoznakowany samochód",
                    "Indywidualny dobór metody",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-blue-400"
                      />

                      <p className="text-sm leading-6 text-slate-200">
                        {item}
                      </p>

                    </div>
                  ))}

                </div>

                <a
                  href="tel:+48572512543"
                  className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-4 text-lg font-bold text-white transition hover:bg-blue-500"
                >
                  <Phone size={22} />
                  572 512 543
                </a>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">

                  <Clock size={14} />

                  Kontakt telefoniczny 24/7

                </div>

              </div>

            </div>


            {/* CENNIK */}

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">

              <p className="text-sm font-medium text-zinc-500">
                Profesjonalne usuwanie pluskiew
              </p>

              <div className="mt-3 flex flex-wrap items-baseline gap-2">

                <span className="text-sm text-zinc-500">
                  od
                </span>

                <span className="text-4xl font-black text-blue-600">
                  400 zł
                </span>

                <span className="text-sm text-zinc-500">
                  / zabieg
                </span>

              </div>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Ostateczna cena zależy od metrażu,
                wybranej metody i zakresu zabiegu.
              </p>

              <Link
                href="/#cennik"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
              >
                Zobacz pełny cennik
                <ArrowRight size={17} />
              </Link>

            </div>


            {/* MIASTA */}

            <div className="rounded-2xl border border-zinc-200 bg-white p-6">

              <div className="flex items-center gap-3">

                <MapPin
                  size={23}
                  className="text-blue-600"
                />

                <h3 className="font-bold text-zinc-900">
                  Obszar działania
                </h3>

              </div>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Profesjonalne odpluskwianie na terenie
                Podkarpacia, Lubelszczyzny i województwa
                świętokrzyskiego.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">

                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/pluskwy/${city.slug}`}
                    className="rounded-lg border border-zinc-200 px-3 py-2 text-xs font-medium text-zinc-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {city.name}
                  </Link>
                ))}

              </div>

            </div>

          </aside>

        </div>


        {/* POWIĄZANE PORADNIKI */}

        <div className="mt-16 border-t border-zinc-200 pt-12">

          <h2 className="text-3xl font-bold text-zinc-900">
            Przeczytaj również
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-zinc-600">
            Dowiedz się więcej o rozpoznawaniu pluskiew,
            charakterystycznych oznakach ich obecności
            oraz dostępnych metodach zwalczania.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {articles.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BookOpen size={20} />
                </div>

                <h3 className="mt-4 font-bold leading-6 text-zinc-900 transition group-hover:text-blue-600">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {item.description}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-blue-600">

                  Czytaj poradnik

                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />

                </div>

              </Link>
            ))}

          </div>

        </div>


        {/* KOŃCOWE CTA */}

        <div className="mt-14 rounded-3xl bg-blue-600 p-8 text-white lg:p-10">

          <div className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">

            <div className="max-w-2xl">

              <h2 className="text-3xl font-bold">
                Nie pozwól pluskwom się rozprzestrzenić
              </h2>

              <p className="mt-4 leading-7 text-blue-100">
                Skorzystaj z bezpłatnej konsultacji,
                poznaj koszt profesjonalnego odpluskwiania
                i ustal najbliższy dostępny termin zabiegu.
              </p>

            </div>

            <a
              href="tel:+48572512543"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-600 transition hover:bg-blue-50"
            >
              <Phone size={20} />
              572 512 543
            </a>

          </div>

        </div>

      </div>

    </section>
  );
}