import Link from "next/link";
import {
  Phone,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  BookOpen,
  MapPin,
  Bug,
  Search,
  Fingerprint,
  BedDouble,
  Wind,
  Droplets,
} from "lucide-react";

const symptoms = [
  {
    title: "Swędzące ugryzienia na skórze",
    desc: "Zmiany skórne mogą pojawiać się na rękach, nogach, szyi oraz innych dostępnych fragmentach ciała. Niekiedy występują w skupiskach lub liniach. Same ugryzienia nie potwierdzają jednak obecności pluskiew.",
    icon: Fingerprint,
  },
  {
    title: "Ciemne kropki na materacu",
    desc: "Niewielkie czarne lub ciemnobrązowe punkty mogą być odchodami pluskiew. Najczęściej występują w szwach materaca, na konstrukcji łóżka oraz w szczelinach mebli.",
    icon: Search,
  },
  {
    title: "Plamki krwi na pościeli",
    desc: "Drobne czerwone lub rdzawe zabrudzenia na prześcieradle i pościeli mogą powstawać w wyniku przypadkowego zgniecenia pluskwy.",
    icon: Droplets,
  },
  {
    title: "Jaja i wylinki pluskiew",
    desc: "W kryjówkach owadów można znaleźć niewielkie, białawe jaja oraz jasne osłonki pozostawiane przez nimfy podczas kolejnych etapów rozwoju.",
    icon: BedDouble,
  },
  {
    title: "Żywe pluskwy domowe",
    desc: "Dorosłe osobniki mają owalne, spłaszczone ciało i brązowe ubarwienie. Ich długość wynosi zazwyczaj kilka milimetrów. Najłatwiej znaleźć je w pobliżu miejsc snu.",
    icon: Bug,
  },
  {
    title: "Charakterystyczny zapach",
    desc: "Przy licznej populacji pluskiew może pojawić się specyficzny, słodkawy lub stęchły zapach. Jego brak nie wyklucza jednak obecności owadów.",
    icon: Wind,
  },
];

const faq = [
  {
    q: "Jakie są pierwsze objawy obecności pluskiew?",
    a: "Pierwszymi sygnałami mogą być podejrzane zmiany skórne, pojedyncze ciemne punkty na materacu, wylinki lub znalezienie żywego owada. Przy niewielkiej populacji oznaki mogą być trudne do zauważenia.",
  },
  {
    q: "Czy można mieć pluskwy i nie mieć ugryzień?",
    a: "Tak. Nie każdy organizm reaguje widocznymi zmianami skórnymi na ukąszenia pluskiew. Brak śladów na skórze nie wyklucza ich obecności w mieszkaniu.",
  },
  {
    q: "Czy pluskwy są widoczne gołym okiem?",
    a: "Tak, dorosłe pluskwy są widoczne gołym okiem. Młode osobniki oraz jaja są znacznie mniejsze, dlatego podczas poszukiwań warto użyć latarki.",
  },
  {
    q: "Czy pluskwy zawsze pozostawiają ślady na pościeli?",
    a: "Nie. Przy niewielkiej populacji widoczne ślady mogą być nieliczne lub znajdować się wyłącznie w ukrytych miejscach, takich jak szczeliny konstrukcji łóżka.",
  },
  {
    q: "Czy pluskwy występują w czystych mieszkaniach?",
    a: "Tak. Obecność pluskiew nie świadczy o braku higieny. Owady mogą zostać przypadkowo przyniesione wraz z bagażem, odzieżą lub używanymi meblami.",
  },
  {
    q: "Co zrobić po zauważeniu objawów obecności pluskiew?",
    a: "Warto dokładnie sprawdzić miejsca odpoczynku, zabezpieczyć znalezionego owada lub wykonać jego zdjęcie. Nie należy przenosić niezabezpieczonych rzeczy do innych pomieszczeń. W przypadku potwierdzenia problemu warto skonsultować dalsze działania ze specjalistą.",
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
    title: "Jak sprawdzić, czy są pluskwy w łóżku?",
    href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
  },
  {
    title: "Ugryzienia pluskiew – jak wyglądają?",
    href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
  },
  {
    title: "Pluskwy w domu – co robić?",
    href: "/poradnik/pluskwy-w-domu-co-robic",
  },
  {
    title: "Jak szybko pozbyć się pluskiew?",
    href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
  },
];

export default function BedbugsSymptomsInfo() {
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
            Pluskwy – objawy obecności
          </span>
        </nav>

        {/* HEADER */}
        <div className="max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
            <BookOpen size={15} />
            Praktyczny poradnik
          </span>

          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-zinc-900 lg:text-5xl">
            Pluskwy –{" "}
            <span className="text-blue-600">
              objawy obecności
            </span>{" "}
            w mieszkaniu
          </h1>

          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Jak rozpoznać, że w domu są pluskwy?
            Obecność tych owadów nie zawsze jest widoczna
            od razu. Początkowo mogą ukrywać się w niewielkich
            szczelinach, pozostawiając jedynie pojedyncze
            ślady. Poznaj najczęstsze oznaki występowania
            pluskiew domowych i dowiedz się, kiedy warto
            podjąć działania.
          </p>

        </div>

        {/* GŁÓWNY UKŁAD */}
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">

          {/* LEWA STRONA */}
          <article>

            {/* ZDJĘCIE GŁÓWNE */}
            <figure className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50">

              <img
                src="/images/slady-pluskiew.webp"
                alt="Charakterystyczne ślady obecności pluskiew domowych na materacu"
                width={1200}
                height={675}
                className="aspect-video w-full object-cover"
              />

              <figcaption className="p-4 text-xs leading-5 text-zinc-500">
                Ciemne punkty, wylinki oraz żywe owady
                mogą świadczyć o obecności pluskiew
                w mieszkaniu.
              </figcaption>

            </figure>

            {/* SZYBKA ODPOWIEDŹ */}
            <div className="mt-7 rounded-2xl border border-blue-200 bg-blue-50/60 p-6">

              <h2 className="text-xl font-bold text-zinc-900">
                Po czym poznać, że w domu są pluskwy?
              </h2>

              <p className="mt-3 leading-7 text-zinc-700">
                Najczęstsze oznaki obecności pluskiew to
                ciemne ślady odchodów, rdzawe plamki
                na pościeli, jaja, wylinki oraz znalezione
                żywe osobniki. Dodatkowym sygnałem mogą
                być swędzące zmiany skórne pojawiające się
                po odpoczynku lub śnie.
              </p>

            </div>

            {/* 6 OBJAWÓW */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                6 najczęstszych objawów obecności pluskiew
              </h2>

              <p className="mt-4 leading-7 text-zinc-600">
                Występowanie kilku poniższych oznak
                powinno skłonić do dokładnego sprawdzenia
                mieszkania, szczególnie miejsc snu
                i odpoczynku.
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">

                {symptoms.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-zinc-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md"
                    >

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <Icon size={22} />
                      </div>

                      <h3 className="mt-4 font-bold text-zinc-900">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-zinc-600">
                        {item.desc}
                      </p>

                    </div>
                  );
                })}

              </div>

            </div>

            {/* POCZĄTKOWA INFESTACJA */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Pierwsze oznaki pluskiew w mieszkaniu
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Na początkowym etapie infestacji, czyli
                zasiedlenia mieszkania przez pluskwy,
                zauważenie owadów może być trudne.
                Pojedyncze osobniki ukrywają się w szczelinach
                łóżek, materaców oraz pobliskich mebli.
              </p>

              <p className="mt-4 leading-8 text-zinc-600">
                Warto zwrócić uwagę na powtarzające się
                podejrzane ślady na pościeli, niewielkie
                zabrudzenia w szwach materaca oraz
                obecność owadów w miejscach, które
                wcześniej nie budziły podejrzeń.
              </p>

              <figure className="mt-6 overflow-hidden rounded-2xl border border-zinc-200">

                <img
                  src="/images/pluskwa_stalowa_wola.jpg"
                  alt="Dorosła pluskwa domowa Cimex lectularius w powiększeniu"
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full object-cover"
                />

                <figcaption className="bg-zinc-50 p-4 text-xs leading-5 text-zinc-500">
                  Dorosła pluskwa domowa ma spłaszczone,
                  owalne ciało i brązowe ubarwienie.
                </figcaption>

              </figure>

            </div>

            {/* ZAAWANSOWANA INFESTACJA */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Objawy większej infestacji pluskiew
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Wraz ze wzrostem liczebności populacji
                oznaki obecności owadów mogą stać się
                bardziej widoczne. Pluskwy mogą zajmować
                kolejne kryjówki, nie tylko w łóżku,
                ale również w innych miejscach mieszkania.
              </p>

              <div className="mt-6 space-y-3">

                {[
                  "Liczne ciemne ślady na materacu i meblach.",
                  "Widoczne skupiska owadów w szczelinach.",
                  "Obecność jaj i wylinek w wielu miejscach.",
                  "Pluskwy występujące poza sypialnią.",
                  "Możliwy charakterystyczny zapach.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4"
                  >

                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-blue-600"
                    />

                    <p className="text-sm leading-6 text-zinc-700">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

              <p className="mt-5 text-sm leading-7 text-zinc-600">
                Na podstawie samych śladów nie zawsze
                można dokładnie określić wielkość populacji.
                W tym celu warto przeprowadzić szczegółową
                inspekcję pomieszczeń.
              </p>

            </div>

            {/* WAŻNA INFORMACJA */}
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">

              <AlertTriangle
                size={24}
                className="mt-0.5 shrink-0 text-amber-600"
              />

              <div>

                <h3 className="font-bold text-zinc-900">
                  Brak ugryzień nie oznacza braku pluskiew
                </h3>

                <p className="mt-2 text-sm leading-7 text-zinc-600">
                  Nie wszystkie osoby reagują widocznymi
                  zmianami skórnymi na ukąszenia. Dlatego
                  podczas rozpoznawania problemu należy
                  zwrócić uwagę przede wszystkim na
                  obecność owadów, jaj, wylinek oraz
                  charakterystycznych śladów ich bytowania.
                </p>

                <Link
                  href="/poradnik/ugryzienia-pluskwy-jak-wygladaja"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline"
                >
                  Dowiedz się więcej o ugryzieniach pluskiew
                  <ArrowRight size={16} />
                </Link>

              </div>

            </div>

            {/* GDZIE SZUKAĆ */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Gdzie szukać śladów pluskiew w domu?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Pluskwy najczęściej ukrywają się w pobliżu
                miejsc, w których człowiek regularnie
                przebywa i odpoczywa. Warto dokładnie
                sprawdzić następujące obszary:
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">

                {[
                  "Szwy i krawędzie materaca",
                  "Ramy i stelaże łóżek",
                  "Zagłówki i szafki nocne",
                  "Kanapy oraz fotele",
                  "Listwy przypodłogowe",
                  "Szczeliny mebli i ścian",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-700"
                  >

                    <Search
                      size={18}
                      className="shrink-0 text-blue-600"
                    />

                    {item}

                  </div>
                ))}

              </div>

              <Link
                href="/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 hover:underline"
              >
                Jak dokładnie sprawdzić łóżko i materac?
                <ArrowRight size={18} />
              </Link>

            </div>

            {/* CO DALEJ */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Co zrobić po wykryciu objawów pluskiew?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Jeżeli zauważysz charakterystyczne oznaki
                obecności pluskiew, nie ignoruj problemu.
                Spróbuj potwierdzić obecność owadów,
                wykonaj zdjęcia znalezionych śladów
                i unikaj przenoszenia niezabezpieczonych
                przedmiotów do innych pomieszczeń.
              </p>

              <p className="mt-4 leading-8 text-zinc-600">
                ZeroPluskiew.pl specjalizuje się w profesjonalnym
                zwalczaniu pluskiew domowych. Dobieramy metody
                odpluskwiania indywidualnie, uwzględniając
                wielkość mieszkania, miejsca występowania
                owadów oraz skalę problemu.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">

                <Link
                  href="/poradnik/pluskwy-w-domu-co-robic"
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Sprawdź, co robić dalej
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/#cennik"
                  className="rounded-xl border border-blue-200 px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  Cennik usuwania pluskiew
                </Link>

              </div>

            </div>

            {/* FAQ */}
            <div className="mt-12">

              <h2 className="text-3xl font-bold text-zinc-900">
                Pluskwy – najczęściej zadawane pytania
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
                  Zauważyłeś{" "}
                  <span className="block text-blue-400">
                    objawy obecności pluskiew?
                  </span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  Skontaktuj się z nami. Pomożemy Ci
                  ustalić dalsze działania, dobierzemy
                  odpowiednią metodę odpluskwiania
                  i przedstawimy bezpłatną wycenę.
                </p>

                <div className="mt-6 space-y-4">

                  {[
                    "Bezpłatna konsultacja telefoniczna",
                    "Specjalizacja wyłącznie w pluskwach",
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

                <MapPin
                  size={23}
                  className="text-blue-600"
                />

                <h3 className="font-bold text-zinc-900">
                  Gdzie usuwamy pluskwy?
                </h3>

              </div>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Profesjonalne odpluskwianie na terenie
                województwa podkarpackiego, lubelskiego
                i świętokrzyskiego.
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

              <p className="mt-4 text-xs text-zinc-500">
                Obsługujemy również okoliczne miejscowości.
              </p>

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