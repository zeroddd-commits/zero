export default function MethodsSection() {
  const methods = [
    {
      title: "Zwalczanie pluskiew gorącą parą",
      type: "Metoda termiczna",
      desc: "Parowanie to metoda zwalczania pluskiew wykorzystująca działanie wysokiej temperatury. Gorąca para pozwala eliminować dorosłe osobniki, nimfy oraz jaja w miejscach, do których dociera odpowiednia temperatura. Zabieg wykonujemy szczególnie dokładnie w obrębie materaców, szwów tapicerki, konstrukcji łóżek oraz szczelin mebli. Metoda termiczna stanowi również wartościowe uzupełnienie innych technik odpluskwiania.",
    },
    {
      title: "Zamgławianie ULV",
      type: "Metoda chemiczna",
      desc: "Zamgławianie ULV polega na rozprowadzaniu profesjonalnego preparatu owadobójczego w postaci bardzo drobnych kropelek. Technika ta umożliwia równomierne rozprowadzenie środka w odpowiednio przygotowanym pomieszczeniu. Zamgławianie stosujemy jako element profesjonalnego zwalczania pluskiew, uwzględniając rozmieszczenie ich kryjówek, wielkość pomieszczeń oraz stopień infestacji.",
    },
    {
      title: "Oprysk szczegółowy",
      type: "Precyzyjna aplikacja preparatu",
      desc: "Oprysk szczegółowy polega na precyzyjnym nanoszeniu odpowiednio dobranych preparatów owadobójczych w miejscach występowania pluskiew. Szczególną uwagę poświęcamy konstrukcjom łóżek, szczelinom mebli, listwom przypodłogowym oraz innym potencjalnym kryjówkom insektów. W zależności od zastosowanego preparatu metoda może zapewniać również działanie resztkowe po zakończeniu zabiegu.",
    },
    {
      title: "Metoda łączona – kompleksowe odpluskwianie",
      type: "Połączenie metod zwalczania pluskiew",
      desc: "Metoda łączona wykorzystuje zalety kilku technik zwalczania pluskiew, takich jak parowanie, zamgławianie ULV oraz oprysk szczegółowy. Poszczególne działania dobieramy indywidualnie do skali problemu, rodzaju obiektu oraz miejsc bytowania insektów. Takie podejście pozwala działać zarówno na dostępne kryjówki pluskiew, jak i ograniczać rozwój ich populacji. W razie potrzeby planujemy również kolejne zabiegi.",
    },
  ];

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Profesjonalne metody odpluskwiania
          </span>

          <h2 className="mt-5 text-3xl font-bold text-zinc-900 sm:text-4xl">
            Jak skutecznie zwalczamy pluskwy?
          </h2>

          <p className="mt-4 leading-7 text-zinc-600">
            Skuteczne usuwanie pluskiew wymaga odpowiedniej wiedzy,
            precyzji oraz właściwego doboru metod dezynsekcji.
            Wykorzystujemy profesjonalne techniki termiczne
            i chemiczne, dostosowując sposób odpluskwiania
            do skali problemu, miejsc występowania insektów
            oraz warunków panujących w danym obiekcie.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {methods.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-xl"
            >
              <h3 className="text-xl font-semibold text-zinc-900 transition-colors group-hover:text-blue-600">
                {item.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-blue-600">
                {item.type}
              </p>

              <p className="mt-4 leading-7 text-zinc-700">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}