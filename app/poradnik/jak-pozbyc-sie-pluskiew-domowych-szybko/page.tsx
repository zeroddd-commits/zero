import Link from "next/link";
import {
  Phone,
  ArrowRight,
  Search,
  Bug,
  BedDouble,
  Fingerprint,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  MapPin,
} from "lucide-react";

const signs = [
  {
    title: "Jak wyglądają pluskwy domowe?",
    description:
      "Dorosłe pluskwy domowe (Cimex lectularius) to niewielkie, bezskrzydłe owady o owalnym, spłaszczonym ciele. Mają zazwyczaj od 4 do 7 mm długości i brązowe lub czerwonobrązowe ubarwienie. Po pobraniu krwi ich ciało staje się bardziej wydłużone i wypukłe.",
    image: "/images/pluskwa_stalowa_wola.jpg",
    alt: "Wygląd dorosłej pluskwy domowej w powiększeniu",
    icon: Bug,
    href: "/poradnik/pluskwy-objawy-obecnosci",
  },
  {
    title: "Jak wyglądają ugryzienia pluskwy?",
    description:
      "Ugryzienia pluskiew mogą powodować zaczerwienienie, obrzęk i intensywne swędzenie skóry. Zmiany często występują na rękach, nogach, szyi oraz innych odsłoniętych częściach ciała. Mogą układać się w linie lub skupiska, jednak sam wygląd ugryzień nie potwierdza obecności pluskiew.",
    image: "/images/ugryzienia-pluskiew.webp",
    alt: "Przykładowe zmiany skórne przypominające ugryzienia pluskiew",
    icon: Fingerprint,
    href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
  },
  {
    title: "Ślady pluskiew na materacu i pościeli",
    description:
      "Charakterystycznymi oznakami obecności pluskiew są niewielkie ciemne punkty będące ich odchodami, rdzawe plamki na pościeli, jasne wylinki oraz drobne, białawe jaja. Szczególnie dokładnie warto sprawdzić szwy materaca, zagłówki oraz konstrukcję łóżka.",
    image: "/images/slady-pluskiew.webp",
    alt: "Ślady obecności pluskiew domowych na materacu",
    icon: Search,
    href: "/poradnik/pluskwy-objawy-obecnosci",
  },
  {
    title: "Gdzie najczęściej ukrywają się pluskwy?",
    description:
      "Pluskwy wybierają przede wszystkim miejsca znajdujące się w pobliżu śpiącego człowieka. Ukrywają się w materacach, ramach łóżek, kanapach, zagłówkach i szczelinach mebli. Przy większej infestacji mogą występować również za listwami przypodłogowymi, tapetami i w innych zakamarkach pomieszczeń.",
    image: "/images/pluskwy-na-materacu.webp",
    alt: "Kryjówki pluskiew w szwach materaca i konstrukcji łóżka",
    icon: BedDouble,
    href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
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
      "Poznaj metody zwalczania pluskiew i dowiedz się, od czego rozpocząć walkę z insektami.",
    href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
  },
  {
    title: "Pluskwy w domu – co robić?",
    description:
      "Najważniejsze działania, które warto podjąć po wykryciu pluskiew w mieszkaniu.",
    href: "/poradnik/pluskwy-w-domu-co-robic",
  },
  {
    title: "Jak sprawdzić, czy są pluskwy w łóżku?",
    description:
      "Dowiedz się, gdzie szukać owadów, jaj, wylinek oraz charakterystycznych śladów.",
    href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
  },
  {
    title: "Jak wyglądają ugryzienia pluskwy?",
    description:
      "Poznaj możliwe objawy ukąszeń i dowiedz się, dlaczego same zmiany skórne nie wystarczą do rozpoznania pluskiew.",
    href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
  },
];

export default function InfestationInfo() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}

        <div className="max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
            <BookOpen size={15} />
            Poradnik eksperta
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-zinc-900 sm:text-4xl">
            Jak rozpoznać pluskwy w mieszkaniu?
          </h2>

          <p className="mt-5 text-lg leading-8 text-zinc-600">
            Pluskwy domowe to niewielkie owady żywiące się
            krwią, które najczęściej ukrywają się w pobliżu
            miejsc snu i odpoczynku człowieka. Ich obecność
            początkowo może być trudna do zauważenia.
            Wczesne rozpoznanie problemu pozwala ograniczyć
            jego rozprzestrzenianie się i odpowiednio
            zaplanować odpluskwianie mieszkania.
          </p>

          <p className="mt-3 leading-7 text-zinc-600">
            Sprawdź, jak wyglądają pluskwy, jakie ślady
            pozostawiają oraz w których miejscach
            najczęściej można je znaleźć.
          </p>

        </div>


        {/* 4 OZNAKI OBECNOŚCI PLUSKIEW */}

        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {signs.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl"
              >

                {/* ZDJĘCIE */}

                <div className="relative overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/7] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
                    <Icon size={24} />
                  </div>

                </div>

                {/* TREŚĆ */}

                <div className="flex flex-1 flex-col p-6 lg:p-7">

                  <h3 className="text-xl font-bold text-zinc-900">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-600">
                    {item.description}
                  </p>

                  <Link
                    href={item.href}
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    Przeczytaj więcej

                    <ArrowRight
                      size={17}
                      className="transition group-hover:translate-x-1"
                    />

                  </Link>

                </div>

              </article>
            );
          })}

        </div>


        {/* WAŻNA INFORMACJA */}

        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-6">

          <AlertTriangle
            size={24}
            className="mt-1 shrink-0 text-blue-600"
          />

          <div>

            <h3 className="font-bold text-zinc-900">
              Same ugryzienia nie oznaczają obecności pluskiew
            </h3>

            <p className="mt-2 text-sm leading-7 text-zinc-600">
              Zmiany skórne po ugryzieniach pluskiew mogą
              przypominać reakcje na ukąszenia innych owadów
              lub problemy dermatologiczne. Nie każda osoba
              reaguje również w ten sam sposób na ukąszenie.
              Dlatego przed rozpoczęciem odpluskwiania warto
              potwierdzić obecność owadów lub charakterystycznych
              śladów ich bytowania.
            </p>

          </div>

        </div>


        {/* ROZBUDOWANA TREŚĆ SEO */}

        <div className="mt-16 grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr]">

          {/* LEWA STRONA */}

          <div>

            <h2 className="text-3xl font-bold leading-tight text-zinc-900">
              Skąd biorą się pluskwy w domu?
            </h2>

            <div className="mt-5 space-y-5 leading-8 text-zinc-600">

              <p>
                Obecność pluskiew w mieszkaniu nie musi
                świadczyć o braku czystości. Owady te mogą
                pojawić się zarówno w starszych budynkach,
                jak i nowoczesnych apartamentach.
                Najczęściej są przenoszone wraz z bagażem,
                odzieżą, używanymi meblami oraz innymi
                przedmiotami.
              </p>

              <p>
                W budynkach wielorodzinnych pluskwy mogą
                również przemieszczać się pomiędzy lokalami
                przez szczeliny konstrukcyjne. Z tego względu
                ważne jest odpowiednio wczesne rozpoznanie
                problemu i ustalenie zakresu niezbędnych
                działań.
              </p>

            </div>


            <h2 className="mt-10 text-2xl font-bold text-zinc-900">
              Co zrobić po wykryciu pluskiew?
            </h2>

            <p className="mt-4 leading-7 text-zinc-600">
              Jeżeli podejrzewasz obecność pluskiew,
              zachowaj ostrożność i unikaj działań,
              które mogą doprowadzić do ich przeniesienia
              do kolejnych pomieszczeń.
            </p>

            <div className="mt-6 space-y-4">

              {[
                "Sprawdź materac, konstrukcję łóżka oraz najbliższe meble.",
                "Nie przenoś niezabezpieczonej pościeli i wyposażenia do innych pomieszczeń.",
                "Nie wyrzucaj pochopnie łóżka, materaca ani mebli.",
                "Unikaj przypadkowego stosowania i mieszania preparatów owadobójczych.",
                "Jeżeli znajdziesz owada, wykonaj wyraźne zdjęcie lub zabezpiecz go w zamkniętym pojemniku.",
                "Skontaktuj się ze specjalistą, aby ustalić dalsze działania.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3"
                >

                  <CheckCircle2
                    size={20}
                    className="mt-1 shrink-0 text-blue-600"
                  />

                  <p className="text-sm leading-7 text-zinc-700">
                    {item}
                  </p>

                </div>
              ))}

            </div>


            <h2 className="mt-10 text-2xl font-bold text-zinc-900">
              Czy można samodzielnie pozbyć się pluskiew?
            </h2>

            <p className="mt-4 leading-8 text-zinc-600">
              Samodzielne zwalczanie pluskiew bywa trudne
              ze względu na ich niewielkie rozmiary,
              liczne kryjówki oraz obecność jaj. Domowe
              działania mogą ograniczyć liczebność owadów,
              ale nie zawsze prowadzą do usunięcia całej
              populacji.
            </p>

            <p className="mt-4 leading-8 text-zinc-600">
              Profesjonalne odpluskwianie opiera się na
              doborze odpowiednich metod termicznych
              i chemicznych oraz zaplanowaniu zakresu
              zabiegów odpowiednio do sytuacji.
            </p>

            <Link
              href="/uslugi/pluskwy"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 hover:underline"
            >
              Poznaj nasze metody usuwania pluskiew
              <ArrowRight size={18} />
            </Link>

          </div>


          {/* PRAWA STRONA – CTA */}

          <div className="space-y-6 lg:sticky lg:top-24">

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-xl">

              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

              <div className="relative">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                  <ShieldCheck size={30} />
                </div>

                <h3 className="mt-6 text-3xl font-bold leading-tight">
                  Podejrzewasz
                  <span className="block text-blue-400">
                    obecność pluskiew?
                  </span>
                </h3>

                <p className="mt-5 text-sm leading-7 text-slate-300">
                  Skontaktuj się z nami. Pomożemy Ci
                  rozpoznać problem, wyjaśnimy możliwe
                  metody zwalczania i przygotujemy
                  bezpłatną wycenę odpluskwiania.
                </p>

                <div className="mt-7 space-y-4">

                  {[
                    "Bezpłatna konsultacja telefoniczna",
                    "Specjalizacja w zwalczaniu pluskiew",
                    "Dyskretny, nieoznakowany samochód",
                    "Kontakt telefoniczny 24/7",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3"
                    >

                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-blue-400"
                      />

                      <span className="text-sm text-slate-200">
                        {item}
                      </span>

                    </div>
                  ))}

                </div>

                <a
                  href="tel:+48572512543"
                  className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-lg font-bold text-white transition hover:bg-blue-500"
                >
                  <Phone size={22} />
                  572 512 543
                </a>

                <Link
                  href="/#cennik"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-blue-500 hover:bg-blue-500/10"
                >
                  Sprawdź cennik odpluskwiania
                  <ArrowRight size={17} />
                </Link>

              </div>

            </div>


            {/* OBSŁUGIWANY OBSZAR */}

            <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6">

              <div className="flex items-center gap-3">

                <MapPin
                  size={23}
                  className="text-blue-600"
                />

                <h3 className="text-lg font-bold text-zinc-900">
                  Gdzie usuwamy pluskwy?
                </h3>

              </div>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Dojeżdżamy do klientów na terenie
                Podkarpacia, Lubelszczyzny oraz
                województwa świętokrzyskiego.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">

                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/pluskwy/${city.slug}`}
                    className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-600"
                  >
                    {city.name}
                  </Link>
                ))}

              </div>

              <p className="mt-4 text-xs leading-5 text-zinc-500">
                Obsługujemy również okoliczne miejscowości.
              </p>

            </div>

          </div>

        </div>


        {/* POWIĄZANE ARTYKUŁY – LINKOWANIE WEWNĘTRZNE */}

        <div className="mt-16 border-t border-zinc-200 pt-12">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <BookOpen size={25} />
            </div>

            <h2 className="text-2xl font-bold text-zinc-900 sm:text-3xl">
              Dowiedz się więcej o pluskwach
            </h2>

          </div>

          <p className="mt-4 max-w-3xl leading-7 text-zinc-600">
            Poznaj nasze poradniki dotyczące rozpoznawania,
            zwalczania oraz ograniczania ryzyka
            rozprzestrzeniania się pluskiew domowych.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {articles.map((article) => (
              <Link
                key={article.href}
                href={article.href}
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-500 hover:shadow-lg"
              >

                <h3 className="text-base font-bold leading-6 text-zinc-900 transition group-hover:text-blue-600">
                  {article.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {article.description}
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


        {/* ŹRÓDŁA MERYTORYCZNE */}

        <div className="mt-10 border-t border-zinc-100 pt-5 text-xs leading-6 text-zinc-500">

          <p>
            Źródła informacji dotyczących biologii,
            rozpoznawania i objawów obecności pluskiew:
          </p>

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

      </div>
    </section>
  );
}