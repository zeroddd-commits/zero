import {
  Check,
  Phone,
  CalendarDays,
  Car,
  Info,
} from "lucide-react";

export default function PricingPreview() {
  const prices = [
    {
      title: "Oprysk szczegółowy",
      price: "Od 400 zł / zabieg",
      total: "Dwie wizyty od 800 zł",
      desc: "Precyzyjne zwalczanie pluskiew",
      featured: false,
      features: [
        "Inspekcja miejsc występowania pluskiew",
        "Indywidualny dobór preparatu",
        "Precyzyjny oprysk kontaktowy",
        "Zalecenia po wykonaniu zabiegu",
      ],
    },
    {
      title: "Zamgławianie ULV",
      price: "Od 400 zł / zabieg",
      total: "Dwie wizyty od 800 zł",
      desc: "Chemiczna metoda odpluskwiania",
      featured: false,
      features: [
        "Inspekcja pomieszczeń",
        "Indywidualny dobór preparatu",
        "Zamgławianie pomieszczeń",
        "Zalecenia po wykonaniu zabiegu",
      ],
    },
    {
      title: "Parowanie",
      price: "Od 400 zł / zabieg",
      total: "Dwie wizyty od 800 zł",
      desc: "Termiczne zwalczanie pluskiew",
      featured: false,
      features: [
        "Działanie wysoką temperaturą",
        "Zwalczanie pluskiew i ich jaj",
        "Parowanie materaców i mebli",
        "Precyzyjna praca w kryjówkach",
      ],
    },
    {
      title: "Metoda łączona",
      price: "Od 450 zł / zabieg",
      total: "Dwie wizyty od 900 zł",
      desc: "Kompleksowe usuwanie pluskiew",
      featured: true,
      features: [
        "Połączenie kilku metod zwalczania",
        "Indywidualny plan odpluskwiania",
        "Inspekcja miejsc występowania pluskiew",
        "Zalecenia po wykonaniu zabiegu",
      ],
    },
  ];

  return (
    <section
      id="cennik"
      className="scroll-mt-16 bg-white pb-16 pt-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* NAGŁÓWEK */}
        <div className="mb-10 max-w-3xl">

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Przejrzyste ceny
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-zinc-900 sm:text-4xl">
            Cennik usuwania pluskiew
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600">
            Koszt odpluskwiania zależy od powierzchni mieszkania,
            liczby pomieszczeń, skali problemu oraz wybranej
            metody. Pełna usługa obejmuje dwie wizyty.
            Dokładną wycenę przedstawiamy bezpłatnie podczas
            rozmowy telefonicznej, jeszcze przed ustaleniem
            terminu zabiegu.
          </p>

          <a
            href="tel:+48572512543"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
          >
            <Phone size={18} />
            Zadzwoń: 572 512 543
          </a>

        </div>

        {/* KARTY CENNIKA */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {prices.map((item) => (

            <div
              key={item.title}
              className={`relative flex h-full flex-col rounded-2xl bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                item.featured
                  ? "border-2 border-blue-600 shadow-md"
                  : "border border-zinc-200 hover:border-blue-600"
              }`}
            >

              {/* TYTUŁ */}
              <h3 className="text-xl font-bold text-zinc-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {item.desc}
              </p>

              {/* CENA */}
              <div className="mt-5 flex min-h-[65px] flex-col justify-center">

                <p className="text-2xl font-extrabold text-blue-600">
                  {item.price}
                </p>

                <p className="mt-1 text-sm font-medium text-zinc-500">
                  {item.total}
                </p>

              </div>

              {/* SEPARATOR */}
              <div className="my-4 h-px bg-zinc-200" />

              {/* ZAKRES USŁUGI */}
              <ul className="space-y-4 text-sm text-zinc-600">

                {item.features.map((feature) => (

                  <li
                    key={feature}
                    className="flex items-start gap-2"
                  >

                    <Check
                      size={17}
                      className="mt-0.5 shrink-0 text-blue-600"
                    />

                    <span className="leading-6">
                      {feature}
                    </span>

                  </li>

                ))}

              </ul>

              {/* PRZYCISK */}
              <div className="mt-auto pt-8">

                <a
                  href="tel:+48572512543"
                  className={`block w-full rounded-xl px-4 py-3 text-center text-sm font-semibold transition ${
                    item.featured
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "border border-blue-200 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white"
                  }`}
                >
                  Zapytaj o wycenę
                </a>

              </div>

            </div>

          ))}

        </div>

        {/* ZASADY REALIZACJI USŁUGI */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 lg:p-8">

          <h3 className="text-xl font-bold text-zinc-900">
            Co warto wiedzieć przed umówieniem wizyty?
          </h3>

          <div className="mt-6 grid gap-8 md:grid-cols-3">

            {/* DWIE WIZYTY */}
            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <CalendarDays size={22} />
              </div>

              <div>

                <h4 className="font-semibold text-zinc-900">
                  Dwie wizyty
                </h4>

                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Pełna usługa odpluskwiania obejmuje dwa
                  zabiegi wykonywane w ustalonym odstępie
                  czasu. Każda wizyta jest rozliczana osobno,
                  zgodnie z przedstawioną wcześniej wyceną.
                </p>

              </div>

            </div>

            {/* DOJAZD */}
            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Car size={22} />
              </div>

              <div>

                <h4 className="font-semibold text-zinc-900">
                  Dojazd w cenie zabiegu
                </h4>

                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Jeżeli zabieg zostanie wykonany, dojazd
                  technika jest wliczony w cenę usługi.
                  Dotyczy to zarówno pierwszej, jak i drugiej
                  wizyty. Nie pobieramy dodatkowych opłat
                  za dojazd do wykonanego zabiegu.
                </p>

              </div>

            </div>

            {/* OPŁATA ZA DOJAZD */}
            <div className="flex items-start gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Info size={22} />
              </div>

              <div>

                <h4 className="font-semibold text-zinc-900">
                  Kiedy dojazd kosztuje 100 zł?
                </h4>

                <p className="mt-2 text-sm leading-6 text-zinc-600">
                  Jeżeli po przyjeździe nie możemy wykonać
                  zabiegu, np. z powodu nieprzygotowania
                  mieszkania lub braku stwierdzonych oznak
                  obecności pluskiew, pobieramy wyłącznie
                  opłatę za dojazd w wysokości{" "}
                  <strong className="font-semibold text-zinc-900">
                    100 zł.
                  </strong>
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}