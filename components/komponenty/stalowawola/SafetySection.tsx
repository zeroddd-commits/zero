import {
  Baby,
  PawPrint,
  ShieldCheck,
  Phone,
} from "lucide-react";

export default function SafetySection() {
  const items = [
    {
      title: "Dzieci",
      desc: "Jeżeli w mieszkaniu przebywają dzieci, poinformuj nas o tym podczas umawiania wizyty. Wyjaśnimy, jak przygotować pokoje dziecięce, zabezpieczyć zabawki oraz kiedy dzieci będą mogły wrócić do domu po zabiegu.",
      icon: Baby,
    },
    {
      title: "Zwierzęta domowe",
      desc: "Masz psa, kota lub inne zwierzęta? Podczas ustalania terminu omówimy zasady ich nieobecności w mieszkaniu, przygotowania akwariów i terrariów oraz powrotu zwierząt po zakończeniu prac.",
      icon: PawPrint,
    },
    {
      title: "Kobiety w ciąży",
      desc: "Obecność kobiet w ciąży uwzględniamy już na etapie planowania odpluskwiania. Przed wizytą przedstawiamy wymagania dotyczące opuszczenia mieszkania oraz powrotu do pomieszczeń po zabiegu.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section
      id="bezpieczenstwo"
      className="scroll-mt-16 bg-white pb-10 pt-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* ================================== */}
        {/* NAGŁÓWEK */}
        {/* ================================== */}

        <div className="max-w-4xl">

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Bezpieczeństwo zabiegu
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">

            Bezpieczeństwo podczas{" "}

            <span className="text-blue-600">
              odpluskwiania
            </span>

          </h2>

          <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600">

            Planujesz{" "}

            <strong className="font-semibold text-zinc-900">
              usuwanie pluskiew w Stalowej Woli
            </strong>{" "}

            i zastanawiasz się, jak przygotować mieszkanie?
            Przed każdą wizytą omawiamy z klientem przebieg
            zabiegu, zasady przygotowania pomieszczeń
            oraz warunki powrotu domowników i zwierząt.
            Zalecenia dostosowujemy do wybranej metody
            i wymagań zastosowanych preparatów.

          </p>

        </div>

        {/* ================================== */}
        {/* KAFELKI BEZPIECZEŃSTWA */}
        {/* ================================== */}

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">

          {items.map((item) => {
            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:bg-white hover:shadow-lg"
              >

                {/* IKONA */}
                <div className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors duration-300 group-hover:bg-blue-700">

                  <Icon
                    size={22}
                    strokeWidth={2}
                    aria-hidden="true"
                  />

                </div>

                {/* TYTUŁ */}
                <h3 className="text-lg font-semibold text-zinc-900 transition-colors group-hover:text-blue-600">
                  {item.title}
                </h3>

                {/* OPIS */}
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {item.desc}
                </p>

              </div>

            );
          })}

        </div>

        {/* ================================== */}
        {/* DODATKOWA INFORMACJA */}
        {/* ================================== */}

        <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-start gap-4">

            <ShieldCheck
              size={25}
              className="mt-0.5 shrink-0 text-blue-600"
              aria-hidden="true"
            />

            <div>

              <h3 className="font-semibold text-zinc-900">
                Masz pytania dotyczące bezpieczeństwa zabiegu?
              </h3>

              <p className="mt-1 max-w-3xl text-sm leading-6 text-zinc-600">

                Zadzwoń i opowiedz nam o swojej sytuacji.
                Wyjaśnimy, jak przygotować mieszkanie,
                co należy zabezpieczyć przed wizytą oraz
                jak zaplanować powrót do domu po odpluskwianiu.

              </p>

            </div>

          </div>

          {/* PRZYCISK TELEFONU */}
          <a
            href="tel:+48572512543"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-blue-500/15 transition-all duration-300 hover:bg-blue-700 lg:w-auto"
          >

            <Phone
              size={18}
              aria-hidden="true"
            />

            Zadzwoń: 572 512 543

          </a>

        </div>

      </div>
    </section>
  );
}