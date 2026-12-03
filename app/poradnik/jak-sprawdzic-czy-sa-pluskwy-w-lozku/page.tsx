import Link from "next/link";
import {
  Phone,
  Search,
  BedDouble,
  Bug,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    title: "Sprawdź materac i jego szwy",
    desc: "Zdejmij pościel i przy użyciu latarki dokładnie obejrzyj krawędzie materaca, przeszycia, zakładki materiału oraz okolice metek. To jedne z najczęstszych kryjówek pluskiew domowych.",
  },
  {
    title: "Obejrzyj ramę i stelaż łóżka",
    desc: "Skontroluj połączenia elementów konstrukcyjnych, otwory na śruby oraz szczeliny w drewnie. Pluskwy mogą ukrywać się również pod materacem i pomiędzy elementami stelaża.",
  },
  {
    title: "Sprawdź zagłówek i pobliskie meble",
    desc: "Obejrzyj tylną część zagłówka, szafki nocne, szuflady oraz meble tapicerowane znajdujące się w pobliżu łóżka.",
  },
  {
    title: "Skontroluj najbliższe otoczenie łóżka",
    desc: "Zwróć uwagę na listwy przypodłogowe, szczeliny ścian, krawędzie dywanów oraz inne dostępne zakamarki. Nie demontuj samodzielnie gniazdek elektrycznych.",
  },
];

const signs = [
  {
    title: "Ciemne kropki na materacu",
    desc: "Niewielkie, ciemne ślady mogą być odchodami pluskiew.",
  },
  {
    title: "Plamki krwi na pościeli",
    desc: "Rdzawe lub czerwone zabrudzenia mogą powstawać po przypadkowym zgnieceniu owada.",
  },
  {
    title: "Jaja i wylinki pluskiew",
    desc: "Drobne, jasne jaja oraz puste osłonki pozostawiane przez rozwijające się osobniki.",
  },
  {
    title: "Żywe osobniki",
    desc: "Niewielkie, spłaszczone owady o owalnym kształcie i brązowym ubarwieniu.",
  },
];

const faq = [
  {
    q: "Czy pluskwy można zobaczyć gołym okiem?",
    a: "Tak. Dorosłe pluskwy mają kilka milimetrów długości i są widoczne gołym okiem. Młode osobniki oraz jaja są znacznie mniejsze i trudniejsze do zauważenia.",
  },
  {
    q: "Czy pluskwy wychodzą z kryjówek w dzień?",
    a: "Pluskwy są aktywne głównie nocą, jednak mogą wychodzić z kryjówek również w ciągu dnia, szczególnie gdy poszukują pożywienia.",
  },
  {
    q: "Czy pluskwy występują tylko w materacu?",
    a: "Nie. Mogą ukrywać się również w konstrukcji łóżka, zagłówkach, kanapach, szafkach nocnych oraz szczelinach w otoczeniu miejsca snu.",
  },
  {
    q: "Czy jedna znaleziona pluskwa oznacza infestację?",
    a: "Pojedynczy znaleziony owad może być oznaką większego problemu, ale nie pozwala określić liczebności populacji. Warto dokładnie sprawdzić pozostałe kryjówki.",
  },
  {
    q: "Czy brak śladów na materacu wyklucza pluskwy?",
    a: "Nie. Przy niewielkiej liczbie owadów ich obecność może być trudna do wykrycia. Pluskwy mogą również ukrywać się poza materacem.",
  },
  {
    q: "Czy trzeba wyrzucić materac, jeżeli są w nim pluskwy?",
    a: "W wielu przypadkach nie jest to konieczne. Przed wyrzuceniem materaca warto skonsultować sytuację ze specjalistą i rozważyć profesjonalne odpluskwianie.",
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
    title: "Pluskwy w domu – co robić?",
    href: "/poradnik/pluskwy-w-domu-co-robic",
  },
  {
    title: "Ugryzienia pluskiew – jak wyglądają?",
    href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
  },
  {
    title: "Pluskwy – objawy obecności",
    href: "/poradnik/pluskwy-objawy-obecnosci",
  },
  {
    title: "Jak szybko pozbyć się pluskiew?",
    href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
  },
];

export default function BedbugsInBedInfo() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* BREADCRUMBS */}
        <nav
          aria-label="Ścieżka nawigacji"
          className="mb-8 flex flex-wrap items-center gap-2 text-sm text-zinc-500"
        >
          <Link href="/" className="hover:text-blue-600">
            Strona główna
          </Link>

          <span>/</span>
          <span>Poradnik</span>
          <span>/</span>

          <span
            aria-current="page"
            className="font-medium text-zinc-900"
          >
            Pluskwy w łóżku
          </span>
        </nav>

        {/* HEADER */}
        <div className="max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
            <BookOpen size={15} />
            Praktyczny poradnik
          </span>

          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-zinc-900 lg:text-5xl">
            Jak sprawdzić, czy są{" "}
            <span className="text-blue-600">
              pluskwy w łóżku?
            </span>
          </h1>

          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Podejrzewasz obecność pluskiew w sypialni?
            Sprawdź, jak samodzielnie przeprowadzić inspekcję
            łóżka, materaca oraz pobliskich mebli. Dowiedz się,
            gdzie szukać owadów i jakie ślady mogą świadczyć
            o ich obecności.
          </p>

        </div>

        {/* GŁÓWNY UKŁAD */}
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">

          {/* LEWA STRONA */}
          <article>

            {/* ZDJĘCIE GŁÓWNE */}
            <figure className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50">

              <img
                src="/images/pluskwy-na-materacu.webp"
                alt="Pluskwy domowe ukrywające się w szwach materaca"
                width={1200}
                height={675}
                className="aspect-video w-full object-cover"
              />

              <figcaption className="p-4 text-xs leading-5 text-zinc-500">
                Szwy, przeszycia i krawędzie materaca to miejsca,
                które warto dokładnie sprawdzić.
              </figcaption>

            </figure>

            {/* SZYBKA ODPOWIEDŹ */}
            <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50/60 p-6">

              <h2 className="text-xl font-bold text-zinc-900">
                Jak znaleźć pluskwy w łóżku?
              </h2>

              <p className="mt-3 leading-7 text-zinc-700">
                Zdejmij pościel i dokładnie sprawdź szwy materaca,
                ramę łóżka, zagłówek oraz stelaż. Szukaj żywych
                owadów, ciemnych kropek, jasnych wylinek, jaj
                oraz niewielkich śladów krwi. Do inspekcji
                przyda się mocna latarka.
              </p>

            </div>

            {/* INSTRUKCJA */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak sprawdzić łóżko krok po kroku?
              </h2>

              <p className="mt-4 leading-7 text-zinc-600">
                Pluskwy domowe potrafią ukrywać się w bardzo
                niewielkich szczelinach. Dlatego nie należy
                ograniczać poszukiwań wyłącznie do powierzchni
                materaca.
              </p>

              <div className="mt-7 space-y-4">

                {steps.map((step, index) => (
                  <div
                    key={step.title}
                    className="flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                      {index + 1}
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-zinc-900">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-sm leading-7 text-zinc-600">
                        {step.desc}
                      </p>
                    </div>

                  </div>
                ))}

              </div>

            </div>

            {/* ŚLADY PLUSKIEW */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak wyglądają ślady pluskiew na materacu?
              </h2>

              <p className="mt-4 leading-7 text-zinc-600">
                Nawet jeśli nie zauważysz żywego owada,
                jego obecność mogą sugerować charakterystyczne
                ślady pozostawiane w miejscach bytowania.
              </p>

              <figure className="mt-6 overflow-hidden rounded-2xl border border-zinc-200">

                <img
                  src="/images/slady-pluskiew.webp"
                  alt="Ciemne ślady odchodów, jaja i wylinki pluskiew na materacu"
                  width={1200}
                  height={675}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />

                <figcaption className="bg-zinc-50 p-4 text-xs text-zinc-500">
                  Charakterystyczne ślady bytowania pluskiew domowych.
                </figcaption>

              </figure>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {signs.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 p-5"
                  >

                    <CheckCircle2
                      size={22}
                      className="text-blue-600"
                    />

                    <h3 className="mt-3 font-bold text-zinc-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-zinc-600">
                      {item.desc}
                    </p>

                  </div>
                ))}

              </div>

            </div>

            {/* WAŻNA INFORMACJA */}
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">

              <AlertTriangle
                size={24}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <div>

                <h3 className="font-bold text-zinc-900">
                  Same ugryzienia nie wystarczą do rozpoznania pluskiew
                </h3>

                <p className="mt-2 text-sm leading-7 text-zinc-600">
                  Swędzące zmiany skórne mogą mieć różne przyczyny.
                  Obecność pluskiew najlepiej potwierdzić poprzez
                  identyfikację owadów lub charakterystycznych
                  śladów ich bytowania.
                </p>

                <Link
                  href="/poradnik/ugryzienia-pluskwy-jak-wygladaja"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
                >
                  Jak wyglądają ugryzienia pluskiew?
                  <ArrowRight size={16} />
                </Link>

              </div>

            </div>

            {/* CO DALEJ */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Co zrobić po znalezieniu pluskwy w łóżku?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Jeśli znajdziesz podejrzanego owada, wykonaj
                jego wyraźne zdjęcie lub zabezpiecz go
                w zamkniętym pojemniku. Nie przenoś
                niezabezpieczonej pościeli, materaca ani mebli
                do innych pomieszczeń.
              </p>

              <p className="mt-4 leading-8 text-zinc-600">
                W przypadku potwierdzenia obecności pluskiew
                warto ustalić zakres problemu i dobrać odpowiednią
                metodę odpluskwiania. Wczesne działanie może
                ograniczyć rozprzestrzenianie się owadów.
              </p>

              <Link
                href="/poradnik/pluskwy-w-domu-co-robic"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 hover:underline"
              >
                Sprawdź, co robić po wykryciu pluskiew
                <ArrowRight size={18} />
              </Link>

            </div>

            {/* FAQ */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Pluskwy w łóżku – najczęstsze pytania
              </h2>

              <div className="mt-6 space-y-3">

                {faq.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-xl border border-zinc-200 bg-white p-5 transition open:border-blue-300 open:bg-blue-50/30"
                  >

                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-zinc-900 [&::-webkit-details-marker]:hidden">

                      {item.q}

                      <span
                        aria-hidden="true"
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xl text-blue-600 transition group-open:rotate-45"
                      >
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
            <div className="mt-8 border-t border-zinc-200 pt-5 text-xs leading-6 text-zinc-500">

              Źródła merytoryczne:{" "}

              <a
                href="https://www.epa.gov/bedbugs/how-find-bed-bugs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                EPA – How to Find Bed Bugs
              </a>

              {" • "}

              <a
                href="https://www.cdc.gov/bed-bugs/about/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                CDC – About Bed Bugs
              </a>

            </div>

          </article>

          {/* PRAWA STRONA */}
          <aside className="space-y-6 lg:sticky lg:top-24">

            {/* PANEL KONTAKTOWY */}
            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-xl">

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                  <ShieldCheck size={30} />
                </div>

                <h2 className="mt-6 text-3xl font-bold leading-tight">
                  Podejrzewasz{" "}
                  <span className="block text-blue-400">
                    pluskwy w łóżku?
                  </span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Skontaktuj się z nami. Pomożemy Ci
                  rozpoznać problem, dobrać odpowiednią
                  metodę i przygotujemy bezpłatną
                  wycenę odpluskwiania.
                </p>

                <div className="mt-6 space-y-4">

                  {[
                    "Bezpłatna konsultacja",
                    "Specjalizacja w usuwaniu pluskiew",
                    "Dyskretny, nieoznakowany samochód",
                    "Kontakt telefoniczny 24/7",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-blue-400"
                      />

                      <span className="text-sm leading-6 text-slate-200">
                        {item}
                      </span>

                    </div>
                  ))}

                </div>

                <a
                  href="tel:+48572512543"
                  className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-5 py-4 text-lg font-bold text-white transition hover:bg-blue-500"
                >
                  <Phone size={22} />
                  572 512 543
                </a>

                <Link
                  href="/#cennik"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-500 hover:bg-blue-500/10"
                >
                  Zobacz cennik
                  <ArrowRight size={17} />
                </Link>

              </div>

            </div>

            {/* OBSŁUGIWANY OBSZAR */}
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">

              <div className="flex items-center gap-3">
                <MapPin size={23} className="text-blue-600" />

                <h3 className="font-bold text-zinc-900">
                  Gdzie usuwamy pluskwy?
                </h3>
              </div>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Obsługujemy klientów na terenie Podkarpacia,
                Lubelszczyzny oraz województwa świętokrzyskiego.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">

                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/pluskwy/${city.slug}`}
                    className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:border-blue-600 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {city.name}
                  </Link>
                ))}

              </div>

            </div>

          </aside>

        </div>

        {/* POWIĄZANE PORADNIKI */}
        <div className="mt-14 border-t border-zinc-200 pt-10">

          <h2 className="text-2xl font-bold text-zinc-900">
            Przeczytaj również
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {articles.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg"
              >

                <BookOpen
                  size={23}
                  className="text-blue-600"
                />

                <h3 className="mt-4 font-semibold leading-6 text-zinc-900 group-hover:text-blue-600">
                  {item.title}
                </h3>

                <div className="mt-auto flex items-center gap-2 pt-4 text-sm font-semibold text-blue-600">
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

      </div>
    </section>
  );
}