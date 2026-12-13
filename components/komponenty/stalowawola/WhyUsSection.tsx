import {
  Target,
  ShieldCheck,
  Clock,
} from "lucide-react";

export default function WhyUsSection() {
  const items = [
    {
      title: "Specjalizacja w pluskwach",
      desc: "Zajmujemy się wyłącznie usuwaniem pluskiew domowych. Każde zlecenie rozpoczynamy od oględzin mieszkania, a metodę zwalczania dobieramy indywidualnie do skali problemu i miejsc występowania owadów.",
      icon: Target,
    },
    {
      title: "Dyskretna obsługa",
      desc: "Do klientów w Stalowej Woli i okolicach dojeżdżamy nieoznakowanym samochodem. Szanujemy Twoją prywatność i dbamy o dyskrecję zarówno podczas wizyty w bloku, jak i w domu jednorodzinnym.",
      icon: ShieldCheck,
    },
    {
      title: "Szybkie terminy realizacji",
      desc: "Jesteśmy dostępni telefonicznie przez całą dobę, również w weekendy. Podczas rozmowy bezpłatnie wycenimy usługę i zaproponujemy najbliższy dostępny termin odpluskwiania.",
      icon: Clock,
    },
  ];

  return (
    <section className="bg-zinc-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* NAGŁÓWEK */}
        <div className="max-w-3xl">

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Nasze atuty
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Dlaczego warto wybrać{" "}
            <span className="text-blue-600">
              ZeroPluskiew.pl?
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600">
            Szukasz firmy specjalizującej się w{" "}
            <strong>usuwaniu pluskiew w Stalowej Woli?</strong>{" "}
            Zapewniamy dyskretny dojazd, przejrzyste ceny
            oraz indywidualnie dobrane metody odpluskwiania.
            Jeszcze przed umówieniem wizyty poznasz koszt
            usługi i dowiesz się, jak przygotować mieszkanie
            do zabiegu.
          </p>

        </div>

        {/* KARTY KORZYŚCI */}
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">

          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg lg:p-8"
              >

                {/* IKONA */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors duration-300 group-hover:bg-blue-700">
                  <Icon
                    size={23}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>

                {/* TYTUŁ */}
                <h3 className="text-lg font-bold leading-7 text-slate-900 transition-colors group-hover:text-blue-600 lg:text-xl">
                  {item.title}
                </h3>

                {/* OPIS */}
                <p className="mt-3 text-sm leading-7 text-zinc-600 lg:text-[15px]">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}