import { Phone, Check, CalendarDays, Car, Info } from "lucide-react";
const prices = [
  {
    title: "Oprysk szczegółowy",
    price: 400,
    type: "Precyzyjna aplikacja",
    features: [
      "Oględziny kryjówek",
      "Dobór preparatu",
      "Oprysk kontaktowy",
      "Zalecenia po zabiegu",
    ],
    featured: false,
  },
  {
    title: "Zamgławianie ULV",
    price: 400,
    type: "Metoda chemiczna",
    features: [
      "Inspekcja pomieszczeń",
      "Dobór preparatu",
      "Zamgławianie pomieszczeń",
      "Zalecenia po zabiegu",
    ],
    featured: false,
  },
  {
    title: "Parowanie",
    price: 400,
    type: "Metoda termiczna",
    features: [
      "Ocena wyposażenia",
      "Parowanie wybranych powierzchni",
      "Praca w szczelinach mebli",
      "Zalecenia po zabiegu",
    ],
    featured: false,
  },
  {
    title: "Metoda łączona",
    price: 450,
    type: "Połączenie kilku technik",
    features: [
      "Oględziny mieszkania",
      "Indywidualny plan zabiegów",
      "Połączenie kilku metod",
      "Zalecenia po zabiegu",
    ],
    featured: true,
  },
];
const rules = [
  {
    icon: CalendarDays,
    title: "Dwie wizyty",
    text: "Terminy ustalamy z Tobą. Każdy zabieg rozliczamy osobno według uzgodnionej wyceny.",
  },
  {
    icon: Car,
    title: "Dojazd w cenie",
    text: "Na każdej z obu wizyt dojazd jest wliczony w cenę wykonanego zabiegu.",
  },
  {
    icon: Info,
    title: "Kiedy dojazd kosztuje 100 zł?",
    text: "Tylko gdy nie wykonamy zabiegu, bo podczas oględzin nie stwierdzimy oznak pluskiew lub klient nie przygotował mieszkania i uniemożliwia to wykonanie usługi.",
  },
];
export default function Metody() {
  return (
    <section id="cennik" className="scroll-mt-20 bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Przejrzyste ceny
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Cennik usuwania pluskiew{" "}
            <span className="text-blue-600">w Ostrowcu Świętokrzyskim</span>
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Pełna usługa obejmuje dwie wizyty. Koszt zależy od metrażu, liczby
            pomieszczeń, skali problemu i wybranej metody. Przed ustaleniem
            terminu bezpłatnie wycenimy usługę przez telefon.
          </p>
        </div>
        <a
          className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-700"
          href="tel:+48572512543"
        >
          <Phone size={18} aria-hidden="true" /> Zadzwoń: 572 512 543
        </a>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {prices.map(({ title, price, type, features, featured }) => (
            <div
              key={title}
              className={`flex flex-col rounded-2xl border bg-white p-6 transition hover:border-blue-600 hover:shadow-lg ${featured ? "border-blue-600 shadow-md ring-1 ring-blue-600" : "border-zinc-200"}`}
            >
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{type}</p>
              <p className="mt-6 text-2xl font-extrabold text-blue-600">
                Od {price} zł / zabieg
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-700">
                Dwie wizyty od {price * 2} zł
              </p>
              <ul className="my-6 space-y-4 border-t border-zinc-200 pt-5 text-sm leading-6 text-zinc-600">
                {features.map((feature) => (
                  <li className="flex gap-2" key={feature}>
                    <Check
                      size={17}
                      className="mt-1 shrink-0 text-blue-600"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="tel:+48572512543"
                className={`mt-auto rounded-xl px-4 py-3 text-center text-sm font-semibold ${featured ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white"}`}
              >
                Zapytaj o wycenę<span className="sr-only"> – {title}</span>
              </a>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 lg:p-8">
          <h3 className="text-xl font-bold">Co warto wiedzieć przed wizytą?</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {rules.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="mb-3 text-blue-600" aria-hidden="true" />
                <h4 className="font-semibold">{title}</h4>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
