import {
  Baby,
  PawPrint,
  ShieldCheck,
} from "lucide-react";

export default function SafetySection() {
  const items = [
    {
      title: "Dzieci",
      desc: "Podczas odpluskwiania metodami chemicznymi dzieci powinny przebywać poza mieszkaniem. Przed rozpoczęciem zabiegu przekazujemy dokładne informacje dotyczące przygotowania pomieszczeń, wietrzenia oraz bezpiecznego powrotu do domu.",
      icon: Baby,
    },
    {
      title: "Zwierzęta domowe",
      desc: "Uwzględniamy obecność zwierząt przy planowaniu zabiegu usuwania pluskiew. Informujemy, jak przygotować mieszkanie, zabezpieczyć akwaria i terraria oraz kiedy zwierzęta mogą bezpiecznie wrócić do pomieszczeń.",
      icon: PawPrint,
    },
    {
      title: "Kobiety w ciąży",
      desc: "Szczególną uwagę zwracamy na bezpieczeństwo kobiet w ciąży. W przypadku zabiegów chemicznych zalecamy opuszczenie mieszkania na czas określony zgodnie z wymaganiami zastosowanych preparatów i metod odpluskwiania.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="bg-white pb-10 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Bezpieczeństwo zabiegu
          </span>

          <h2 className="mt-5 text-3xl font-bold text-zinc-900 sm:text-4xl">
            Bezpieczeństwo podczas usuwania pluskiew
          </h2>

          <p className="mt-4 leading-7 text-zinc-600">
            Profesjonalne odpluskwianie to nie tylko zwalczanie
            insektów, ale również odpowiednia troska o zdrowie
            domowników i zwierząt. Przed każdym zabiegiem
            przekazujemy szczegółowe zalecenia dotyczące
            przygotowania mieszkania oraz bezpiecznego powrotu
            do pomieszczeń po zakończeniu prac.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-600 hover:bg-white hover:shadow-lg"
              >

                {/* ICON */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Icon size={22} />
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-semibold text-zinc-900 transition-colors group-hover:text-blue-600">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* DODATKOWA INFORMACJA */}
        <div className="mt-6 flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
          <ShieldCheck
            size={24}
            className="mt-0.5 shrink-0 text-blue-600"
          />

          <div>
            <p className="font-semibold text-zinc-900">
              Wszystko wyjaśnimy przed zabiegiem
            </p>

            <p className="mt-1 text-sm leading-6 text-zinc-600">
              Nie musisz samodzielnie zastanawiać się, jak
              przygotować mieszkanie do odpluskwiania.
              Podczas rozmowy telefonicznej przekażemy Ci
              wszystkie niezbędne informacje i odpowiemy
              na Twoje pytania.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}