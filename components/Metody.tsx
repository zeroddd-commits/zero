import { Check, Phone } from "lucide-react";

export default function PricingPreview() {
  const prices = [
    {
      title: "Oprysk szczegółowy",
      price: "Od 400 zł / zabieg",
      desc: "Precyzyjne zwalczanie pluskiew",
      featured: false,
      features: [
        "Inspekcja miejsc bytowania pluskiew",
        "Indywidualny dobór preparatu",
        "Precyzyjny oprysk kontaktowy",
        "Zalecenia po wykonaniu zabiegu",
      ],
    },
    {
      title: "Zamgławianie ULV",
      price: "Od 400 zł / zabieg",
      desc: "Chemiczna metoda odpluskwiania",
      featured: false,
      features: [
        "Profesjonalne zamgławianie ULV",
        "Rozprowadzenie preparatu",
        "Dobór metody do warunków lokalowych",
        "Zalecenia po wykonaniu zabiegu",
      ],
    },
    {
      title: "Parowanie",
      price: "Od 400 zł / zabieg",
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
      desc: "Kompleksowe usuwanie pluskiew",
      featured: true,
      features: [
        "Połączenie kilku metod zwalczania",
        "Indywidualny plan odpluskwiania",
        "Działanie w miejscach bytowania",
        "Dobór liczby zabiegów do problemu",
      ],
    },
  ];

  return (
    <section
      id="cennik"
      className="scroll-mt-16 bg-white pb-16 pt-12"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-10 max-w-3xl">

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Przejrzyste ceny
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-zinc-900 sm:text-4xl">
            Cennik usuwania pluskiew
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600">
            Koszt odpluskwiania zależy od powierzchni
            mieszkania, liczby pomieszczeń, stopnia
            rozprzestrzenienia się pluskiew oraz zastosowanej
            metody. Oferujemy bezpłatną wycenę telefoniczną
            jeszcze przed umówieniem zabiegu.
          </p>

          <a
            href="tel:+48572512543"
            className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
          >
            <Phone size={18} />
            Zadzwoń: 572 512 543
          </a>
        </div>

        {/* GRID */}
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

              {/* TITLE */}
              <h3 className="text-xl font-bold text-zinc-900">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-6 text-zinc-500">
                {item.desc}
              </p>

              {/* PRICE */}
              <div className="mt-5 flex min-h-[65px] items-center">
                <p className="text-2xl font-extrabold text-blue-600">
                  {item.price}
                </p>
              </div>

              {/* SEPARATOR */}
              <div className="my-4 h-px bg-zinc-200" />

              {/* FEATURES */}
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

              {/* CTA */}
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

        {/* INFORMACJA POD CENNIKIEM */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6">
          <h3 className="font-semibold text-zinc-900">
            Od czego zależy cena odpluskwiania?
          </h3>

          <p className="mt-2 text-sm leading-7 text-zinc-600">
            Każdy przypadek występowania pluskiew jest inny.
            Na koszt usługi wpływa metraż mieszkania,
            liczba pomieszczeń, stopień rozprzestrzenienia się
            insektów oraz zakres niezbędnych zabiegów.
            Podczas bezpłatnej rozmowy telefonicznej pomożemy
            dobrać odpowiednią metodę i przedstawimy
            indywidualną wycenę.
          </p>
        </div>

      </div>
    </section>
  );
}