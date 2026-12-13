import { Baby, PawPrint, ShieldCheck } from "lucide-react";
const items = [
  {
    icon: Baby,
    title: "Dzieci",
    desc: "Przed wizytą powiedz nam, czy w domu są dzieci. Omówimy, jak przygotować pokój dziecięcy, zabawki i łóżeczko oraz kiedy będzie można ponownie korzystać z pokoju.",
  },
  {
    icon: PawPrint,
    title: "Zwierzęta domowe",
    desc: "Poinformuj nas, jakie zwierzęta mieszkają w domu. Wspomnij także o akwariach i terrariach. Przekażemy zalecenia dotyczące przygotowania pomieszczeń i powrotu zwierząt.",
  },
  {
    icon: ShieldCheck,
    title: "Kobiety w ciąży",
    desc: "Jeśli w domu mieszka kobieta w ciąży, poinformuj nas o tym przy ustalaniu terminu. Przed zabiegiem omówimy wymagania związane z wybraną metodą i czasem nieobecności w domu.",
  },
];
export default function SafetySection() {
  return (
    <section className="scroll-mt-20 bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Bezpieczeństwo zabiegu
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Jak przygotować dom do{" "}
            <span className="text-blue-600">odpluskwiania?</span>
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Przed wizytą w Ostrowcu Świętokrzyskim omówimy z Tobą przygotowanie
            mieszkania. Przy zabiegach chemicznych czas nieobecności domowników
            i zwierząt oraz zasady wietrzenia ustalamy zgodnie z etykietą
            zastosowanego preparatu.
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
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
          <h3 className="font-bold text-slate-900">
            Kiedy można wrócić do domu?
          </h3>
          <p className="mt-2 leading-7 text-zinc-600">
            Czas trwania wizyty i czas oczekiwania na powrót to dwie różne
            rzeczy. Przed rozpoczęciem prac podamy wymagany odstęp i wyjaśnimy,
            jakie czynności trzeba wykonać przed ponownym korzystaniem z
            mieszkania.
          </p>
        </div>
      </div>
    </section>
  );
}
