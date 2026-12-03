import Link from "next/link";
import {
  Phone,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Fingerprint,
  Clock,
  Search,
  BedDouble,
  BookOpen,
  MapPin,
  HeartPulse,
  Bug,
} from "lucide-react";

const symptoms = [
  {
    title: "Czerwone lub różowe zmiany skórne",
    description:
      "Ugryzienia pluskiew mogą przypominać niewielkie, wypukłe grudki lub bąble. Ich wygląd zależy od indywidualnej reakcji organizmu oraz koloru skóry.",
    icon: Fingerprint,
  },
  {
    title: "Ugryzienia w linii lub skupiskach",
    description:
      "Ślady po ukąszeniach mogą występować pojedynczo, w grupach lub układać się w charakterystyczne linie. Nie jest to jednak jednoznaczny dowód obecności pluskiew.",
    icon: Search,
  },
  {
    title: "Swędzenie i obrzęk",
    description:
      "Zmianom skórnym może towarzyszyć intensywne swędzenie, zaczerwienienie oraz miejscowy obrzęk. Nasilenie objawów jest indywidualne.",
    icon: HeartPulse,
  },
  {
    title: "Opóźniona reakcja skóry",
    description:
      "Ślady po ugryzieniach nie zawsze pojawiają się bezpośrednio po ukąszeniu. U niektórych osób reakcja może wystąpić dopiero po kilku dniach.",
    icon: Clock,
  },
];

const faq = [
  {
    q: "Czy ugryzienia pluskiew zawsze swędzą?",
    a: "Nie. Reakcja organizmu na ugryzienia pluskiew jest indywidualna. U części osób występuje intensywne swędzenie, natomiast inne mogą nie zauważyć żadnych widocznych zmian skórnych.",
  },
  {
    q: "Czy pluskwy zawsze gryzą po trzy razy?",
    a: "Nie. Ugryzienia pluskiew mogą występować pojedynczo, w skupiskach lub w liniach. Popularna teoria o trzech ugryzieniach nie stanowi wiarygodnej metody rozpoznawania obecności owadów.",
  },
  {
    q: "Po jakim czasie pojawiają się ugryzienia pluskiew?",
    a: "Zmiany skórne mogą pojawić się po kilku godzinach lub dniach od ukąszenia. U niektórych osób reakcja występuje nawet po około 14 dniach, dlatego moment pojawienia się śladów nie zawsze wskazuje dokładny czas ugryzienia.",
  },
  {
    q: "Czy pluskwy mogą gryźć tylko jedną osobę w łóżku?",
    a: "Może się wydawać, że pluskwy gryzą tylko jednego domownika. Poszczególne osoby mogą jednak reagować na ukąszenia w różny sposób, a u niektórych nie pojawiają się żadne zauważalne ślady.",
  },
  {
    q: "Czy pluskwy gryzą przez ubranie?",
    a: "Pluskwy zazwyczaj żerują na dostępnych fragmentach skóry. Mogą przedostawać się pod luźną odzież, dlatego ubranie nie zapewnia pełnej ochrony przed ukąszeniami.",
  },
  {
    q: "Jak długo utrzymują się ślady po ugryzieniach pluskiew?",
    a: "U wielu osób zmiany ustępują samoistnie w ciągu około tygodnia. Czas ich utrzymywania się zależy od reakcji organizmu. Drapanie może prowadzić do podrażnień i wtórnych zakażeń skóry.",
  },
  {
    q: "Czy pluskwy przenoszą choroby?",
    a: "Obecnie nie ma potwierdzonych dowodów, że pluskwy domowe przenoszą choroby zakaźne na ludzi. Ich obecność może jednak powodować reakcje skórne, zaburzenia snu oraz znaczny dyskomfort psychiczny.",
  },
  {
    q: "Czy pluskwy żyją na skórze człowieka?",
    a: "Pluskwy nie bytują stale na skórze człowieka. Po pobraniu pokarmu zazwyczaj wracają do swoich kryjówek, znajdujących się między innymi w łóżkach, materacach i szczelinach mebli.",
  },
  {
    q: "Czy brak ugryzień oznacza, że nie ma pluskiew?",
    a: "Nie. Nie każda osoba reaguje widocznymi zmianami skórnymi na ugryzienia pluskiew. Obecność owadów najlepiej potwierdzać na podstawie znalezionych osobników, jaj, wylinek oraz śladów ich bytowania.",
  },
  {
    q: "Co zrobić, jeśli podejrzewam ugryzienia pluskiew?",
    a: "Sprawdź okolice łóżka, szwy materaca i pobliskie meble. Poszukaj owadów oraz charakterystycznych śladów. W przypadku problemów skórnych skonsultuj się z lekarzem, a w przypadku podejrzenia obecności pluskiew skorzystaj z pomocy specjalisty od odpluskwiania.",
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
    description:
      "Sprawdź, jakie działania podjąć po wykryciu pluskiew w mieszkaniu.",
    href: "/poradnik/pluskwy-w-domu-co-robic",
  },
  {
    title: "Jak sprawdzić, czy są pluskwy w łóżku?",
    description:
      "Poznaj najczęstsze kryjówki owadów i charakterystyczne ślady ich obecności.",
    href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
  },
  {
    title: "Pluskwy – objawy obecności",
    description:
      "Dowiedz się, jak rozpoznać pluskwy domowe oraz pozostawiane przez nie ślady.",
    href: "/poradnik/pluskwy-objawy-obecnosci",
  },
  {
    title: "Jak szybko pozbyć się pluskiew?",
    description:
      "Poznaj profesjonalne metody zwalczania pluskiew domowych.",
    href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
  },
];

const contents = [
  ["Jak wyglądają ugryzienia pluskiew?", "wyglad-ugryzien"],
  ["Gdzie najczęściej gryzą pluskwy?", "miejsca-ugryzien"],
  ["Kiedy pojawiają się ślady?", "czas-reakcji"],
  ["Pluskwa, komar czy pchła?", "porownanie"],
  ["Jak długo utrzymują się ugryzienia?", "czas-gojenia"],
  ["Jak złagodzić swędzenie?", "lagodzenie-objawow"],
  ["Jak potwierdzić obecność pluskiew?", "rozpoznanie"],
  ["Jak pozbyć się problemu?", "odpluskwianie"],
  ["Najczęściej zadawane pytania", "pytania"],
];

export default function BedbugBitesInfo() {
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
            Ugryzienia pluskiew
          </span>
        </nav>

        {/* HERO ARTYKUŁU */}

        <div className="max-w-4xl">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
            <BookOpen size={15} />
            Poradnik eksperta
          </span>

          <h1 className="mt-5 text-4xl font-black leading-tight tracking-tight text-zinc-900 lg:text-5xl">
            Ugryzienia pluskiew –{" "}
            <span className="text-blue-600">
              jak wyglądają?
            </span>
          </h1>

          <p className="mt-3 text-xl font-semibold text-zinc-700 lg:text-2xl">
            Zdjęcia, objawy i charakterystyczne ślady na skórze
          </p>

          <p className="mt-6 text-lg leading-8 text-zinc-600">
            Budzisz się rano ze swędzącymi zmianami na skórze?
            Zauważasz czerwone grudki na rękach, nogach lub
            szyi i zastanawiasz się, czy mogą to być ugryzienia
            pluskiew?
          </p>

          <p className="mt-4 leading-8 text-zinc-600">
            W tym poradniku wyjaśniamy, jak mogą wyglądać
            ślady po ukąszeniach pluskwy domowej, kiedy się
            pojawiają, jak długo mogą się utrzymywać oraz
            w jaki sposób potwierdzić obecność owadów
            w mieszkaniu.
          </p>

        </div>

        {/* GŁÓWNY UKŁAD */}

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">

          {/* LEWA STRONA – ARTYKUŁ */}

          <article>

            {/* GŁÓWNE ZDJĘCIE */}

            <figure className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-50">

              <img
                src="/images/ugryzienia-pluskiew.webp"
                alt="Przykładowe czerwone zmiany skórne przypominające ugryzienia pluskiew"
                className="aspect-[16/9] w-full object-cover"
                width={1200}
                height={675}
              />

              <figcaption className="px-5 py-4 text-xs leading-5 text-zinc-500">
                Przykładowy wygląd zmian skórnych przypominających
                ukąszenia pluskiew. Sam wygląd zmian nie pozwala
                jednoznacznie ustalić ich przyczyny.
              </figcaption>

            </figure>

            {/* SZYBKA ODPOWIEDŹ */}

            <div className="mt-8 rounded-2xl border border-blue-200 bg-blue-50/60 p-6">

              <h2 className="text-xl font-bold text-zinc-900">
                Jak rozpoznać ugryzienia pluskwy?
              </h2>

              <p className="mt-3 leading-7 text-zinc-700">
                Ugryzienia pluskiew mogą wyglądać jak niewielkie,
                swędzące grudki lub bąble. Często występują na
                odsłoniętych fragmentach skóry i mogą układać się
                w linie albo skupiska. Podobne objawy mogą jednak
                powodować inne owady oraz choroby skóry, dlatego
                rozpoznanie wymaga dodatkowych informacji.
              </p>

            </div>

            {/* SPIS TREŚCI */}

            <nav
              aria-label="Spis treści artykułu"
              className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6"
            >

              <h2 className="font-bold text-zinc-900">
                Spis treści
              </h2>

              <div className="mt-5 space-y-3">

                {contents.map(([label, id], index) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="flex items-start gap-3 text-sm text-zinc-700 transition hover:text-blue-600"
                  >
                    <span className="font-semibold text-blue-600">
                      {index + 1}.
                    </span>

                    {label}
                  </a>
                ))}

              </div>

            </nav>

            {/* WYGLĄD UGRYZIEŃ */}

            <div
              id="wyglad-ugryzien"
              className="mt-12 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak wyglądają ugryzienia pluskiew domowych?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Ugryzienia pluskiew mogą przyjmować różną postać.
                Najczęściej są to niewielkie zmiany skórne,
                którym może towarzyszyć świąd lub miejscowy
                obrzęk. Ich intensywność zależy od wrażliwości
                organizmu na substancje obecne w ślinie owada.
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
                        {item.description}
                      </p>

                    </div>
                  );
                })}

              </div>

              <p className="mt-6 leading-8 text-zinc-600">
                Nie wszystkie ugryzienia pluskwy wyglądają tak samo.
                U części osób mogą pojawić się większe,
                silnie swędzące zmiany, natomiast u innych
                ukąszenia mogą pozostać niezauważone.
              </p>

            </div>

            {/* MIEJSCA UGRYZIEŃ */}

            <div
              id="miejsca-ugryzien"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Gdzie pluskwy najczęściej gryzą człowieka?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Pluskwy domowe wykazują aktywność przede wszystkim
                w porze nocnej, kiedy człowiek odpoczywa.
                Najczęściej żerują na fragmentach skóry,
                do których mają łatwy dostęp.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">

                {[
                  "Ręce i przedramiona",
                  "Ramiona i barki",
                  "Nogi oraz kostki",
                  "Szyja i kark",
                  "Twarz",
                  "Plecy i inne dostępne obszary skóry",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm font-medium text-zinc-700"
                  >

                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-blue-600"
                    />

                    {item}

                  </div>
                ))}

              </div>

              <p className="mt-6 leading-8 text-zinc-600">
                Lokalizacja zmian skórnych nie pozwala jednak
                samodzielnie ustalić, jaki owad spowodował
                ukąszenie. Warto zwrócić uwagę również na
                ślady występujące w sypialni.
              </p>

            </div>

            {/* CZAS REAKCJI */}

            <div
              id="czas-reakcji"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Po jakim czasie pojawiają się ślady po pluskwach?
              </h2>

              <div className="mt-5 space-y-5 leading-8 text-zinc-600">

                <p>
                  Ugryzienie pluskwy może pozostać niezauważone
                  w momencie żerowania. Widoczna reakcja skóry
                  może wystąpić dopiero po kilku godzinach
                  lub dniach.
                </p>

                <p>
                  U niektórych osób zmiany skórne pojawiają się
                  nawet po około dwóch tygodniach od ukąszenia.
                  Oznacza to, że ślady zauważone rano nie muszą
                  pochodzić wyłącznie z poprzedniej nocy.
                </p>

                <p>
                  Jeżeli tylko jeden z domowników ma widoczne
                  ugryzienia, nie oznacza to automatycznie,
                  że pozostali nie zostali ukąszeni.
                  Każdy organizm może reagować inaczej.
                </p>

              </div>

            </div>

            {/* PORÓWNANIE */}

            <div
              id="porownanie"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Ugryzienia pluskwy, komara i pchły – różnice
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Ukąszenia różnych owadów mogą wyglądać bardzo
                podobnie. Poniższe zestawienie przedstawia
                typowe cechy, które mogą pomóc w analizie
                sytuacji, ale nie zastępują rozpoznania.
              </p>

              <div className="mt-7 overflow-x-auto rounded-2xl border border-zinc-200">

                <table className="w-full min-w-[560px] text-left text-sm">

                  <thead className="bg-slate-950 text-white">

                    <tr>
                      <th className="p-4 font-semibold">
                        Cecha
                      </th>

                      <th className="p-4 font-semibold">
                        Pluskwa
                      </th>

                      <th className="p-4 font-semibold">
                        Komar
                      </th>

                      <th className="p-4 font-semibold">
                        Pchła
                      </th>
                    </tr>

                  </thead>

                  <tbody className="divide-y divide-zinc-200 text-zinc-600">

                    <tr>
                      <th
                        scope="row"
                        className="bg-zinc-50 p-4 font-semibold text-zinc-900"
                      >
                        Układ śladów
                      </th>

                      <td className="p-4">
                        Pojedyncze, linie lub skupiska
                      </td>

                      <td className="p-4">
                        Pojedyncze lub rozproszone
                      </td>

                      <td className="p-4">
                        Często skupiska
                      </td>
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="bg-zinc-50 p-4 font-semibold text-zinc-900"
                      >
                        Miejsce
                      </th>

                      <td className="p-4">
                        Dostępne fragmenty skóry
                      </td>

                      <td className="p-4">
                        Odsłonięta skóra
                      </td>

                      <td className="p-4">
                        Często nogi i kostki
                      </td>
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="bg-zinc-50 p-4 font-semibold text-zinc-900"
                      >
                        Aktywność
                      </th>

                      <td className="p-4">
                        Najczęściej podczas odpoczynku i snu
                      </td>

                      <td className="p-4">
                        Zależnie od gatunku
                      </td>

                      <td className="p-4">
                        W różnych porach dnia
                      </td>
                    </tr>

                    <tr>
                      <th
                        scope="row"
                        className="bg-zinc-50 p-4 font-semibold text-zinc-900"
                      >
                        Swędzenie
                      </th>

                      <td className="p-4">
                        Możliwe
                      </td>

                      <td className="p-4">
                        Możliwe
                      </td>

                      <td className="p-4">
                        Możliwe
                      </td>
                    </tr>

                  </tbody>

                </table>

              </div>

              {/* OSTRZEŻENIE */}

              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">

                <AlertTriangle
                  size={23}
                  className="mt-0.5 shrink-0 text-amber-600"
                />

                <div>

                  <h3 className="font-bold text-zinc-900">
                    Same ugryzienia nie potwierdzają obecności pluskiew
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-zinc-600">
                    Podobne zmiany mogą być wynikiem ukąszeń innych
                    owadów, reakcji alergicznych lub problemów
                    dermatologicznych. Przed zamówieniem zabiegu
                    warto potwierdzić obecność pluskiew lub śladów
                    ich bytowania.
                  </p>

                </div>

              </div>

            </div>

            {/* CZAS GOJENIA */}

            <div
              id="czas-gojenia"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak długo utrzymują się ugryzienia pluskiew?
              </h2>

              <div className="mt-5 space-y-5 leading-8 text-zinc-600">

                <p>
                  Zmiany skórne po ugryzieniach pluskiew
                  u wielu osób ustępują samoistnie w ciągu
                  około tygodnia. Czas gojenia zależy
                  od indywidualnej reakcji organizmu.
                </p>

                <p>
                  Intensywne drapanie może prowadzić do
                  uszkodzenia skóry i wtórnych zakażeń,
                  które wydłużają proces gojenia.
                </p>

                <p>
                  Jeżeli pojawiają się kolejne zmiany skórne,
                  warto sprawdzić, czy w otoczeniu nadal
                  występują owady. Nowe ślady mogą być jednak
                  również opóźnioną reakcją na wcześniejsze
                  ukąszenia.
                </p>

              </div>

            </div>

            {/* ŁAGODZENIE OBJAWÓW */}

            <div
              id="lagodzenie-objawow"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak złagodzić swędzenie po ugryzieniu pluskwy?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                W przypadku łagodnych zmian skórnych można
                zastosować podstawowe działania pielęgnacyjne,
                które pomagają zmniejszyć dyskomfort.
              </p>

              <div className="mt-6 space-y-3">

                {[
                  "Delikatnie umyj skórę wodą z mydłem.",
                  "Zastosuj chłodny, czysty okład.",
                  "Unikaj drapania i uszkadzania skóry.",
                  "W przypadku nasilonego świądu skonsultuj się z farmaceutą lub lekarzem.",
                  "Nie stosuj preparatów owadobójczych bezpośrednio na skórę.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl bg-zinc-50 p-4"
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

              <div className="mt-6 rounded-2xl border border-red-100 bg-red-50/60 p-6">

                <div className="flex items-center gap-3">

                  <HeartPulse
                    size={24}
                    className="shrink-0 text-red-600"
                  />

                  <h3 className="font-bold text-zinc-900">
                    Kiedy skonsultować się z lekarzem?
                  </h3>

                </div>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  Skontaktuj się z lekarzem, jeżeli zmiany
                  skórne nasilają się, pojawia się rozległy
                  obrzęk, narastający ból, gorączka lub
                  podejrzenie zakażenia.
                </p>

                <p className="mt-3 text-sm font-semibold leading-7 text-zinc-800">
                  W przypadku trudności z oddychaniem,
                  obrzęku języka lub gardła albo innych
                  objawów ciężkiej reakcji alergicznej
                  należy natychmiast zadzwonić pod numer 112.
                </p>

              </div>

            </div>

            {/* POTWIERDZENIE OBECNOŚCI PLUSKIEW */}

            <div
              id="rozpoznanie"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak sprawdzić, czy ugryzienia są od pluskiew?
              </h2>

              <p className="mt-5 leading-8 text-zinc-600">
                Najbardziej wiarygodnym sposobem potwierdzenia
                obecności pluskiew jest odnalezienie owadów
                lub charakterystycznych śladów ich bytowania.
                W pierwszej kolejności warto dokładnie
                obejrzeć okolice łóżka.
              </p>

              <figure className="mt-7 overflow-hidden rounded-2xl border border-zinc-200">

                <img
                  src="/images/slady-pluskiew.webp"
                  alt="Charakterystyczne ślady obecności pluskiew na materacu i w jego szwach"
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={675}
                  className="aspect-video w-full object-cover"
                />

                <figcaption className="bg-zinc-50 p-4 text-xs leading-5 text-zinc-500">
                  Ślady bytowania pluskiew w okolicy materaca
                  mogą pomóc potwierdzić obecność owadów.
                </figcaption>

              </figure>

              <div className="mt-6 space-y-4">

                {[
                  "Ciemne punkty i ślady odchodów na materacu.",
                  "Niewielkie rdzawe plamki na pościeli.",
                  "Jasne wylinki pozostawiane przez młode osobniki.",
                  "Drobne jaja znajdujące się w szczelinach.",
                  "Żywe pluskwy w konstrukcji łóżka i mebli.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3"
                  >

                    <Search
                      size={19}
                      className="mt-1 shrink-0 text-blue-600"
                    />

                    <p className="leading-7 text-zinc-700">
                      {item}
                    </p>

                  </div>
                ))}

              </div>

              <Link
                href="/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku"
                className="mt-7 inline-flex items-center gap-2 font-semibold text-blue-600 hover:underline"
              >
                Sprawdź, jak znaleźć pluskwy w łóżku
                <ArrowRight size={18} />
              </Link>

            </div>

            {/* PROFESJONALNE ODPLUSKWIANIE */}

            <div
              id="odpluskwianie"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Jak pozbyć się pluskiew i ograniczyć kolejne ugryzienia?
              </h2>

              <div className="mt-5 space-y-5 leading-8 text-zinc-600">

                <p>
                  Łagodzenie zmian skórnych nie usuwa przyczyny
                  problemu. Jeżeli w mieszkaniu występują pluskwy,
                  konieczne jest podjęcie działań ukierunkowanych
                  na zwalczenie ich populacji.
                </p>

                <p>
                  ZeroPluskiew.pl specjalizuje się wyłącznie
                  w profesjonalnym usuwaniu pluskiew domowych.
                  Stosujemy metody termiczne i chemiczne,
                  dobierając zakres zabiegów do skali problemu
                  oraz warunków panujących w obiekcie.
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
                  Poznaj metody odpluskwiania
                  <ArrowRight size={17} />
                </Link>

                <Link
                  href="/#cennik"
                  className="inline-flex items-center rounded-xl border border-blue-200 px-5 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50"
                >
                  Sprawdź cennik
                </Link>

              </div>

            </div>

            {/* FAQ */}

            <div
              id="pytania"
              className="mt-14 scroll-mt-24"
            >

              <h2 className="text-3xl font-bold text-zinc-900">
                Ugryzienia pluskiew – najczęściej zadawane pytania
              </h2>

              <div className="mt-7 space-y-3">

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

            {/* ŹRÓDŁA MERYTORYCZNE */}

            <div className="mt-10 border-t border-zinc-200 pt-5 text-xs leading-6 text-zinc-500">

              <p className="font-semibold text-zinc-700">
                Źródła merytoryczne:
              </p>

              <div className="mt-3 space-y-2">

                <a
                  href="https://www.cdc.gov/bed-bugs/about/index.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-blue-600 hover:underline"
                >
                  CDC – informacje o pluskwach domowych
                </a>

                <a
                  href="https://www.epa.gov/bedbugs/how-find-bed-bugs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-blue-600 hover:underline"
                >
                  EPA – rozpoznawanie obecności pluskiew
                </a>

                <a
                  href="https://www.nhs.uk/conditions/bedbugs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-blue-600 hover:underline"
                >
                  NHS – objawy i postępowanie po ukąszeniach
                </a>

              </div>

              <p className="mt-4">
                Artykuł ma charakter informacyjny i nie zastępuje
                konsultacji medycznej. Rozpoznanie zmian skórnych
                należy do lekarza.
              </p>

            </div>

          </article>

          {/* PRAWA STRONA – PANEL KONTAKTOWY */}

          <aside className="space-y-6">

            <div className="lg:sticky lg:top-24">

              {/* CTA */}

              <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-7 text-white shadow-xl lg:p-8">

                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="relative">

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
                    <ShieldCheck size={30} />
                  </div>

                  <h2 className="mt-6 text-3xl font-bold leading-tight">
                    Podejrzewasz
                    <span className="block text-blue-400">
                      obecność pluskiew?
                    </span>
                  </h2>

                  <p className="mt-5 text-sm leading-7 text-slate-300">
                    Pomożemy Ci ustalić, gdzie szukać śladów
                    obecności pluskiew, wyjaśnimy dostępne
                    metody zwalczania i przygotujemy
                    bezpłatną wycenę zabiegu.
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

                  <p className="mt-4 text-center text-xs text-slate-400">
                    Bezpłatna wycena bez zobowiązań
                  </p>

                </div>

              </div>

            </div>

            {/* CENNIK */}

            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6">

              <div className="flex items-center gap-3">

                <Bug
                  size={22}
                  className="text-blue-600"
                />

                <h3 className="font-bold text-zinc-900">
                  Profesjonalne usuwanie pluskiew
                </h3>

              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-2">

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
                Cena zależy od powierzchni mieszkania,
                wybranej metody oraz zakresu zabiegu.
              </p>

              <Link
                href="/#cennik"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
              >
                Zobacz pełny cennik
                <ArrowRight size={17} />
              </Link>

            </div>

            {/* OBSŁUGIWANY OBSZAR */}

            <div className="rounded-2xl border border-zinc-200 bg-white p-6">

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
                Obsługujemy klientów na terenie Podkarpacia,
                Lubelszczyzny oraz województwa świętokrzyskiego.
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

              <p className="mt-4 text-xs leading-5 text-zinc-500">
                Dojeżdżamy również do okolicznych miejscowości.
              </p>

            </div>

            {/* POWIĄZANY PORADNIK */}

            <Link
              href="/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku"
              className="group block rounded-2xl border border-zinc-200 bg-white p-6 transition hover:border-blue-600 hover:shadow-lg"
            >

              <BedDouble
                size={28}
                className="text-blue-600"
              />

              <h3 className="mt-4 font-bold text-zinc-900">
                Jak sprawdzić, czy w łóżku są pluskwy?
              </h3>

              <p className="mt-3 text-sm leading-6 text-zinc-600">
                Dowiedz się, gdzie szukać owadów, jaj,
                wylinek i śladów ich obecności.
              </p>

              <div className="mt-4 flex items-center gap-2 text-sm font-semibold text-blue-600">
                Przeczytaj poradnik

                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </div>

            </Link>

          </aside>

        </div>

        {/* POWIĄZANE ARTYKUŁY */}

        <div className="mt-16 border-t border-zinc-200 pt-12">

          <h2 className="text-3xl font-bold text-zinc-900">
            Dowiedz się więcej o pluskwach
          </h2>

          <p className="mt-4 max-w-3xl leading-7 text-zinc-600">
            Poznaj nasze poradniki dotyczące rozpoznawania,
            zwalczania oraz ograniczania rozprzestrzeniania
            się pluskiew domowych.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            {articles.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg"
              >

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <BookOpen size={20} />
                </div>

                <h3 className="mt-4 font-bold leading-6 text-zinc-900 group-hover:text-blue-600">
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
                Podejrzewasz pluskwy w swoim mieszkaniu?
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