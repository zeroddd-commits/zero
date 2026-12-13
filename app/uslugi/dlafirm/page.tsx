import Link from "next/link";
import {
  Phone,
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
      "Profesjonalne zwalczanie pluskiew w pokojach hotelowych, apartamentach oraz obiektach noclegowych. Dyskretna realizacja z uwzględnieniem komfortu gości.",
    icon: Hotel,
  },
  {
    title: "Apartamenty i hostele",
    description:
      "Usuwanie pluskiew z mieszkań na wynajem krótkoterminowy, hosteli i apartamentów. Pomagamy ograniczyć czas wyłączenia obiektu z użytkowania.",
    icon: BedDouble,
  },
  {
    title: "Firmy i instytucje",
    description:
      "Indywidualnie dopasowane zabiegi odpluskwiania w biurach, lokalach użytkowych oraz budynkach należących do przedsiębiorstw i instytucji.",
    icon: Building2,
  },
  {
    title: "Zarządcy nieruchomości",
    description:
      "Wsparcie wspólnot mieszkaniowych, spółdzielni oraz administratorów budynków w przypadku wystąpienia pluskiew w lokalach mieszkalnych.",
    icon: House,
  },
  {
    title: "Akademiki i internaty",
    description:
      "Zwalczanie pluskiew w obiektach zbiorowego zakwaterowania z uwzględnieniem liczby mieszkańców, pomieszczeń i specyfiki budynku.",
    icon: GraduationCap,
  },
  {
    title: "Kwatery pracownicze",
    description:
      "Profesjonalne odpluskwianie hoteli pracowniczych, mieszkań służbowych oraz obiektów przeznaczonych do zakwaterowania pracowników.",
    icon: Users,
  },
];

const advantages = [
  {
    title: "Dyskrecja i ochrona reputacji",
    description:
      "Rozumiemy, jak ważny jest wizerunek Twojej firmy. Dojeżdżamy nieoznakowanym samochodem i realizujemy usługi z zachowaniem prywatności.",
    icon: LockKeyhole,
  },
  {
    title: "Szybkie interwencje",
    description:
      "Pluskwy mogą powodować reklamacje, utratę rezerwacji i konieczność wyłączenia pomieszczeń. W miarę dostępności terminów reagujemy jeszcze tego samego dnia.",
    icon: Clock,
  },
  {
    title: "Specjalizacja w pluskwach",
    description:
      "Koncentrujemy się wyłącznie na zwalczaniu pluskiew domowych. Dobieramy metody działania do specyfiki obiektu oraz miejsc występowania insektów.",
    icon: ShieldCheck,
  },
  {
    title: "Indywidualna organizacja zabiegów",
    description:
      "Ustalamy zakres i harmonogram prac z uwzględnieniem funkcjonowania obiektu, dostępności pomieszczeń oraz potrzeb pracowników i klientów.",
    icon: ClipboardCheck,
  },
];

const steps = [
  {
    number: "01",
    title: "Kontakt i konsultacja",
    description:
      "Ustalamy rodzaj obiektu, skalę problemu i dostępność pomieszczeń. Przedstawiamy orientacyjny koszt oraz możliwy termin realizacji.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Ocena sytuacji",
    description:
      "Analizujemy miejsca występowania pluskiew i warunki panujące w obiekcie. Dobieramy odpowiednie metody oraz zakres zabiegu.",
    icon: Search,
  },
  {
    number: "03",
    title: "Profesjonalne odpluskwianie",
    description:
      "Przeprowadzamy zabieg z wykorzystaniem odpowiednio dobranych technik termicznych, chemicznych lub metody łączonej.",
    icon: SprayCan,
  },
  {
    number: "04",
    title: "Zalecenia i dalsze działania",
    description:
      "Przekazujemy zalecenia dotyczące użytkowania pomieszczeń i ograniczenia ryzyka rozprzestrzeniania się pluskiew. W razie potrzeby ustalamy kolejne zabiegi.",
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

export default function ForCompanies() {
  return (
    <main className="bg-white">

      {/* ====================================== */}
      {/* HERO */}
      {/* ====================================== */}

      <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-20">

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.10),transparent_45%)]" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            {/* LEWA STRONA */}

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-blue-700">
                <Building2 size={15} />
                Oferta dla firm i hoteli
              </span>

              <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
                Profesjonalne
                <span className="block text-blue-600">
                  usuwanie pluskiew
                </span>
                dla firm i hoteli.
              </h1>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                Obecność pluskiew w hotelu, apartamencie
                lub obiekcie firmowym może wpływać na
                reputację, komfort klientów oraz ciągłość
                działalności.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-600">
                ZeroPluskiew.pl zapewnia profesjonalne
                odpluskwianie obiektów komercyjnych,
                dyskretne interwencje oraz indywidualne
                podejście do każdego zgłoszenia.
              </p>

              {/* CTA */}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <a
                  href="tel:+48572512543"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700"
                >
                  <Phone size={19} />
                  572 512 543
                </a>

                <a
                  href="mailto:kontakt@zeropluskiew.pl"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
                >
                  <Mail size={19} />
                  Zapytaj o ofertę
                </a>

              </div>

              {/* KORZYŚCI */}

              <div className="mt-8 grid gap-4 text-sm font-medium text-slate-600 sm:grid-cols-2">

                {[
                  "Kontakt telefoniczny 24/7",
                  "Nieoznakowany samochód",
                  "Bezpłatna wycena",
                  "Indywidualne terminy zabiegów",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2
                      size={17}
                      className="shrink-0 text-blue-600"
                    />
                    {item}
                  </div>
                ))}

              </div>

            </div>

            {/* PRAWA STRONA */}

            <div className="relative overflow-hidden rounded-[32px] bg-slate-950 p-8 text-white shadow-2xl lg:p-10">

              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600">
                  <ShieldCheck size={34} />
                </div>

                <h2 className="mt-7 text-3xl font-bold leading-tight">
                  Zadbaj o reputację
                  <span className="block text-blue-400">
                    swojego obiektu.
                  </span>
                </h2>

                <p className="mt-4 leading-7 text-slate-300">
                  Wiemy, że w przypadku działalności
                  biznesowej liczy się nie tylko
                  zwalczenie pluskiew, ale również
                  szybka reakcja, dyskrecja i ograniczenie
                  zakłóceń w funkcjonowaniu obiektu.
                </p>

                <div className="my-7 h-px bg-slate-800" />

                <div className="space-y-5">

                  {[
                    "Pilne interwencje w przypadku zgłoszenia",
                    "Dyskretna obsługa klientów biznesowych",
                    "Dobór metod do specyfiki obiektu",
                    "Możliwość zaplanowania kolejnych zabiegów",
                    "Zalecenia dla właścicieli i personelu",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2
                        size={20}
                        className="mt-0.5 shrink-0 text-blue-400"
                      />

                      <span className="text-sm leading-6 text-slate-200">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>

                <div className="mt-8 rounded-xl border border-blue-500/20 bg-blue-500/10 p-4">

                  <p className="text-sm font-semibold text-blue-300">
                    Potrzebujesz pilnej interwencji?
                  </p>

                  <a
                    href="tel:+48572512543"
                    className="mt-2 inline-flex items-center gap-2 text-lg font-bold text-white transition hover:text-blue-300"
                  >
                    <Phone size={18} />
                    +48 572 512 543
                  </a>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ====================================== */}
      {/* OBSŁUGIWANE OBIEKTY */}
      {/* ====================================== */}

      <section className="bg-white py-16 lg:py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="max-w-3xl">

            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
              Klienci biznesowi
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Jakie obiekty obsługujemy?
            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">
              Oferujemy profesjonalne zwalczanie pluskiew
              w obiektach komercyjnych, noclegowych
              i mieszkalnych. Każde zlecenie dostosowujemy
              do charakteru prowadzonej działalności,
              liczby pomieszczeń i skali problemu.
            </p>

          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {objects.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl"
                >

                  <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-blue-600 p-3 text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                </article>
              );
            })}

          </div>
        </div>
      </section>


      {/* ====================================== */}
      {/* DLACZEGO MY */}
      {/* ====================================== */}

      <section className="border-y border-slate-100 bg-slate-50 py-16 lg:py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

            {/* LEWA STRONA */}

            <div>

              <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-blue-600 ring-1 ring-blue-200">
                Dlaczego ZeroPluskiew.pl?
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Profesjonalne podejście
                <span className="block text-blue-600">
                  do klientów biznesowych.
                </span>
              </h2>

              <p className="mt-5 leading-8 text-slate-600">
                Zwalczanie pluskiew w obiektach
                komercyjnych wymaga odpowiedniej
                organizacji, precyzji i znajomości
                specyfiki danego miejsca.
              </p>

              <p className="mt-4 leading-8 text-slate-600">
                Współpracujemy z właścicielami,
                administratorami i osobami odpowiedzialnymi
                za funkcjonowanie obiektów. Ustalamy
                przebieg zabiegów tak, aby w możliwie
                największym stopniu ograniczyć zakłócenia
                w codziennej działalności.
              </p>

              <a
                href="tel:+48572512543"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
              >
                Porozmawiajmy o Twoim obiekcie
                <ArrowRight size={18} />
              </a>

            </div>

            {/* PRAWA STRONA */}

            <div className="grid gap-5 sm:grid-cols-2">

              {advantages.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-lg"
                  >

                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <Icon size={23} />
                    </div>

                    <h3 className="mt-4 font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>
        </div>
      </section>


      {/* ====================================== */}
      {/* PLUSKWY W HOTELACH */}
      {/* ====================================== */}

      <section className="bg-white py-16 lg:py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">

            <div>

              <span className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
                Branża hotelarska
              </span>

              <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Pluskwy w hotelu?
                <span className="block text-blue-600">
                  Szybka reakcja ma znaczenie.
                </span>
              </h2>

              <div className="mt-6 space-y-5 leading-8 text-slate-600">

                <p>
                  Pluskwy domowe mogą pojawić się
                  w każdym obiekcie noclegowym,
                  niezależnie od jego standardu
                  oraz poziomu utrzymywanej czystości.
                  Najczęściej są przenoszone wraz
                  z bagażem i rzeczami osobistymi gości.
                </p>

                <p>
                  Ich obecność może prowadzić do
                  reklamacji, negatywnych opinii,
                  utraty rezerwacji oraz konieczności
                  czasowego wyłączenia pokoi
                  z użytkowania.
                </p>

                <p>
                  Profesjonalne odpluskwianie hoteli
                  wymaga rozpoznania miejsc bytowania
                  owadów, odpowiedniego przygotowania
                  pomieszczeń oraz dobrania metod
                  zwalczania do warunków panujących
                  w obiekcie.
                </p>

              </div>
            </div>

            {/* PANEL INFORMACYJNY */}

            <div className="rounded-3xl border border-blue-100 bg-blue-50/60 p-7 lg:p-9">

              <Hotel size={35} className="text-blue-600" />

              <h3 className="mt-5 text-2xl font-bold text-slate-900">
                Co zrobić po wykryciu pluskiew w pokoju?
              </h3>

              <div className="mt-6 space-y-5">

                {[
                  "Czasowo wyłącz podejrzany pokój z użytkowania.",
                  "Nie przenoś niezabezpieczonych materaców, pościeli i wyposażenia do innych pomieszczeń.",
                  "Poinformuj osoby odpowiedzialne za utrzymanie obiektu.",
                  "Unikaj przypadkowego stosowania preparatów owadobójczych.",
                  "Skontaktuj się ze specjalistą, aby ustalić zakres dalszych działań.",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="flex items-start gap-4"
                  >

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                      {index + 1}
                    </div>

                    <p className="pt-1 text-sm leading-6 text-slate-700">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

              <a
                href="tel:+48572512543"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                <Phone size={18} />
                Skonsultuj problem z pluskwami
              </a>

            </div>

          </div>
        </div>
      </section>


      {/* ====================================== */}
      {/* PROCES WSPÓŁPRACY */}
      {/* ====================================== */}

      <section className="bg-slate-50 py-16 lg:py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
              Przejrzysty proces
            </span>

            <h2 className="mt-5 text-3xl font-bold text-slate-900 sm:text-4xl">
              Jak przebiega współpraca?
            </h2>

            <p className="mt-4 leading-7 text-slate-600">
              Od pierwszego kontaktu po zakończenie
              zabiegów. Jasne zasady, indywidualna
              wycena i profesjonalna organizacja prac.
            </p>

          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="relative h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >

                  <div className="flex items-center justify-between">

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                      <Icon size={23} />
                    </div>

                    <span className="text-4xl font-black text-blue-100">
                      {step.number}
                    </span>

                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {step.description}
                  </p>

                </div>
              );
            })}

          </div>
        </div>
      </section>


      {/* ====================================== */}
      {/* STAŁA WSPÓŁPRACA */}
      {/* ====================================== */}

      <section className="bg-white py-16 lg:py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 lg:p-12">

            <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-2">

              <div>

                <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300">
                  Współpraca B2B
                </span>

                <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Jednorazowe interwencje
                  <span className="block text-blue-400">
                    i stała współpraca.
                  </span>
                </h2>

                <p className="mt-5 leading-7 text-slate-300">
                  Prowadzisz hotel, zarządzasz wieloma
                  apartamentami lub odpowiadasz za
                  funkcjonowanie obiektu noclegowego?
                  Skontaktuj się z nami, aby ustalić
                  indywidualne warunki współpracy
                  w zakresie zwalczania pluskiew.
                </p>

                <a
                  href="mailto:kontakt@zeropluskiew.pl"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white transition hover:bg-blue-500"
                >
                  <Mail size={18} />
                  Zapytaj o współpracę
                </a>

              </div>

              <div className="space-y-3">

                {[
                  "Indywidualne warunki współpracy",
                  "Interwencje dostosowane do potrzeb obiektu",
                  "Możliwość obsługi wielu lokalizacji",
                  "Zalecenia dotyczące profilaktyki",
                  "Doradztwo dla właścicieli i personelu",
                  "Ustalenie zakresu dokumentacji zabiegów",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-800 bg-white/5 px-5 py-4"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-400"
                    />

                    <p className="text-sm font-medium text-slate-200">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

            </div>
          </div>
        </div>
      </section>


      {/* ====================================== */}
      {/* OBSZAR DZIAŁANIA */}
      {/* ====================================== */}

      <section className="bg-slate-50 py-14">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
              <MapPin size={24} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Gdzie obsługujemy firmy?
            </h2>

          </div>

          <p className="mt-5 max-w-4xl leading-7 text-slate-600">
            Realizujemy profesjonalne usuwanie pluskiew
            dla firm i hoteli na terenie województwa
            podkarpackiego, lubelskiego oraz
            świętokrzyskiego. Obsługujemy zarówno
            większe miasta, jak i okoliczne miejscowości.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/pluskwy/${city.slug}`}
                className="group flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
              >

                {city.name}

                <ArrowRight
                  size={16}
                  className="shrink-0 text-blue-600 transition group-hover:translate-x-1"
                />

              </Link>
            ))}

          </div>

          <p className="mt-6 text-sm text-slate-600">
            Nie widzisz swojej miejscowości?{" "}
            <a
              href="tel:+48572512543"
              className="font-semibold text-blue-600 hover:underline"
            >
              Skontaktuj się z nami
            </a>
            , aby sprawdzić możliwość dojazdu.
          </p>

        </div>
      </section>


      {/* ====================================== */}
      {/* FAQ DLA FIRM */}
      {/* ====================================== */}

      <section className="bg-white py-16 lg:py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl">

            <h2 className="text-center text-3xl font-bold text-slate-900 sm:text-4xl">
              Najczęściej zadawane pytania firm
            </h2>

            <p className="mt-4 text-center leading-7 text-slate-600">
              Informacje dotyczące profesjonalnego
              odpluskwiania obiektów biznesowych.
            </p>

            <div className="mt-10 space-y-3">

              {[
                {
                  q: "Ile kosztuje usuwanie pluskiew w hotelu?",
                  a: "Cena pojedynczego zabiegu usuwania pluskiew zaczyna się od 400 zł, a w przypadku metody łączonej od 450 zł. Standardowa usługa obejmuje dwie wizyty, których łączny koszt wynosi odpowiednio od 800 zł lub od 900 zł. Dojazd jest wliczony w cenę wykonanego zabiegu. Dokładną wycenę przedstawiamy telefonicznie przed umówieniem terminu.",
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
              ].map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-slate-200 bg-white px-5 py-5 transition open:border-blue-300"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">

                    {item.q}

                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600 transition group-open:rotate-45">
                      +
                    </span>

                  </summary>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {item.a}
                  </p>

                </details>
              ))}

            </div>
          </div>
        </div>
      </section>


      {/* ====================================== */}
      {/* KOŃCOWE CTA */}
      {/* ====================================== */}

      <section className="bg-white pb-16">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="rounded-3xl bg-blue-600 px-6 py-10 shadow-xl shadow-blue-600/15 lg:px-12 lg:py-12">

            <div className="flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">

              <div className="max-w-2xl">

                <h2 className="text-3xl font-bold text-white sm:text-4xl">
                  Pluskwy w Twoim obiekcie?
                </h2>

                <p className="mt-4 leading-7 text-blue-100">
                  Nie czekaj, aż problem obejmie kolejne
                  pomieszczenia. Skontaktuj się z nami,
                  uzyskaj bezpłatną wycenę i ustal
                  najbliższy dostępny termin interwencji.
                </p>

              </div>

              <div className="flex shrink-0 flex-col gap-3">

                <a
                  href="tel:+48572512543"
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-blue-600 transition hover:bg-blue-50"
                >
                  <Phone size={20} />
                  572 512 543
                </a>

                <a
                  href="mailto:kontakt@zeropluskiew.pl"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  <Mail size={18} />
                  kontakt@zeropluskiew.pl
                </a>

                <p className="text-center text-xs text-blue-100">
                  Bezpłatna wycena • Kontakt 24/7
                </p>

              </div>

            </div>
          </div>
        </div>
      </section>

    </main>
  );
}