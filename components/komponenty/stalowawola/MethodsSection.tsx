export default function MethodsSection() {
  const methods = [
    {
      title: "Zwalczanie pluskiew gorącą parą",
      type: "Metoda termiczna",
      desc: "Podczas odpluskwiania mieszkań wykorzystujemy gorącą parę, która pozwala zwalczać dorosłe pluskwy, nimfy oraz jaja w miejscach, do których dociera odpowiednio wysoka temperatura. Szczególną uwagę poświęcamy materacom, szwom tapicerki, konstrukcjom łóżek oraz szczelinom mebli. Parowanie może również stanowić uzupełnienie pozostałych metod dezynsekcji.",
    },
    {
      title: "Zamgławianie ULV",
      type: "Metoda chemiczna",
      desc: "Zamgławianie ULV wykorzystujemy podczas zwalczania pluskiew w mieszkaniach, domach oraz obiektach noclegowych. Metoda polega na rozprowadzaniu preparatu owadobójczego w postaci bardzo drobnych kropelek. Przed jej zastosowaniem oceniamy układ pomieszczeń, rozmieszczenie kryjówek pluskiew oraz skalę problemu.",
    },
    {
      title: "Oprysk szczegółowy",
      type: "Precyzyjna aplikacja preparatu",
      desc: "Oprysk szczegółowy umożliwia precyzyjne zwalczanie pluskiew w miejscach ich występowania. Podczas zabiegu koncentrujemy się na konstrukcjach łóżek, szczelinach mebli, listwach przypodłogowych oraz innych potencjalnych kryjówkach owadów. Preparaty dobieramy indywidualnie, uwzględniając warunki panujące w mieszkaniu i zakres dezynsekcji.",
    },
    {
      title: "Metoda łączona",
      type: "Kompleksowe odpluskwianie",
      desc: "W przypadku bardziej zaawansowanego problemu z pluskwami możemy połączyć kilka metod dezynsekcji. W zależności od sytuacji wykorzystujemy parowanie, oprysk szczegółowy oraz zamgławianie ULV. Zakres prac ustalamy po przeprowadzeniu oględzin mieszkania, uwzględniając miejsca występowania pluskiew oraz stopień ich rozprzestrzenienia.",
    },
  ];

  return (
    <section
      id="metody"
      className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* NAGŁÓWEK */}
        <div className="max-w-3xl">

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Metody odpluskwiania
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Jak zwalczamy pluskwy{" "}
            <span className="text-blue-600">
              w Stalowej Woli?
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600">
            Profesjonalne{" "}
            <strong>usuwanie pluskiew w Stalowej Woli</strong>{" "}
            rozpoczynamy od oględzin pomieszczeń i ustalenia
            miejsc występowania owadów. W zależności od skali
            problemu, rodzaju wyposażenia oraz powierzchni
            mieszkania dobieramy odpowiednie metody termiczne
            i chemiczne. Obsługujemy mieszkania w blokach,
            domy jednorodzinne, hotele oraz inne obiekty
            noclegowe.
          </p>

        </div>

        {/* KARTY METOD */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">

          {methods.map((item) => (

            <div
              key={item.title}
              className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg lg:p-8"
            >

              {/* TYTUŁ */}
              <h3 className="text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                {item.title}
              </h3>

              {/* RODZAJ METODY */}
              <p className="mt-2 text-sm font-semibold text-blue-600">
                {item.type}
              </p>

              {/* OPIS */}
              <p className="mt-4 text-base leading-7 text-zinc-600">
                {item.desc}
              </p>

            </div>

          ))}

        </div>

        {/* DODATKOWA INFORMACJA */}
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-6 lg:p-8">

          <h3 className="text-xl font-bold text-slate-900">
            Którą metodę odpluskwiania wybrać?
          </h3>

          <p className="mt-3 text-base leading-7 text-zinc-600">
            Nie musisz samodzielnie wybierać metody
            zwalczania pluskiew. Podczas bezpłatnej rozmowy
            telefonicznej omówimy Twój problem, a po
            oględzinach dobierzemy odpowiedni sposób działania.
            Pełna usługa odpluskwiania w Stalowej Woli
            i okolicach obejmuje{" "}
            <strong className="text-slate-900">
              dwie wizyty w ustalonym odstępie czasu.
            </strong>
          </p>

          <a
            href="#cennik"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
          >
            Sprawdź cennik odpluskwiania
            <span aria-hidden="true">→</span>
          </a>

        </div>

      </div>
    </section>
  );
}