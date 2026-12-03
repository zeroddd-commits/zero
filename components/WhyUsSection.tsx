import {
  Target,
  ShieldCheck,
  Clock,
} from "lucide-react";

export default function WhyUsSection() {
  const items = [
    {
      title: "Specjalizacja w usuwaniu pluskiew",
      desc: "Koncentrujemy się wyłącznie na zwalczaniu pluskiew domowych. Dobieramy profesjonalne metody odpluskwiania do skali problemu, miejsc bytowania insektów oraz warunków panujących w danym obiekcie.",
      icon: Target,
    },
    {
      title: "Pełna dyskrecja",
      desc: "Wiemy, jak ważna jest prywatność naszych klientów. Dojeżdżamy nieoznakowanym samochodem i przeprowadzamy zabiegi odpluskwiania z zachowaniem dyskrecji na każdym etapie realizacji usługi.",
      icon: ShieldCheck,
    },
    {
      title: "Szybka pomoc",
      desc: "Nie musisz czekać tygodniami na rozwiązanie problemu z pluskwami. W wielu przypadkach realizujemy zabieg jeszcze tego samego lub następnego dnia. Jesteśmy dostępni telefonicznie przez całą dobę.",
      icon: Clock,
    },
  ];

  return (
    <section className="bg-zinc-50 py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-700 ring-1 ring-zinc-200">
            Nasze atuty
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Dlaczego warto wybrać ZeroPluskiew.pl?
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600">
            Usuwanie pluskiew to nasza specjalizacja. Zapewniamy
            profesjonalne podejście, dyskretną obsługę i szybką
            pomoc w rozwiązaniu problemu z pluskwami domowymi.
          </p>
        </div>

        {/* CARDS */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative h-full rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg"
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

      </div>
    </section>
  );
}