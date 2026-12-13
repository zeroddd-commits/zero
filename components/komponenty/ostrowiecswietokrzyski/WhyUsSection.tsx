import { Target, ShieldCheck, Clock } from "lucide-react";
const items = [
  {
    icon: Target,
    title: "Specjalizacja w pluskwach",
    desc: "Zajmujemy się wyłącznie pluskwami domowymi. Podczas oględzin sprawdzamy miejsca, w których zauważono owady, i dobieramy metodę do wyposażenia lokalu.",
  },
  {
    icon: ShieldCheck,
    title: "Dyskretna obsługa",
    desc: "Przyjeżdżamy nieoznakowanym samochodem. Szczegóły zlecenia omawiamy z Tobą bez informowania sąsiadów o celu wizyty.",
  },
  {
    icon: Clock,
    title: "Kontakt przez całą dobę",
    desc: "Możesz zadzwonić także w weekend. Podczas rozmowy bezpłatnie wycenimy obie wizyty i sprawdzimy najbliższy dostępny termin.",
  },
];
export default function WhyUsSection() {
  return (
    <section className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Nasze atuty
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Dlaczego warto wybrać{" "}
            <span className="text-blue-600">ZeroPluskiew.pl?</span>
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Szukasz pomocy w Ostrowcu Świętokrzyskim? Podaj metraż mieszkania,
            liczbę pokoi i opisz zauważone ślady. Wyjaśnimy, co obejmuje cena i
            jak przygotować lokal do pierwszej wizyty.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-blue-600 hover:shadow-lg lg:p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Icon size={23} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-zinc-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
