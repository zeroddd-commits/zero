import React from "react";
import { CheckCircle, Phone } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Dokładna analiza problemu i miejsca występowania",
      desc: "Każde zlecenie rozpoczynamy od dokładnej oceny skali infestacji pluskiew. Sprawdzamy miejsca ich ukrycia, poziom rozprzestrzenienia oraz warunki sprzyjające ich bytowaniu.",
    },
    {
      title: "2. Dobór indywidualnej metody dezynsekcji",
      desc: "Na podstawie inspekcji wybieramy odpowiednią metodę zwalczania: oprysk chemiczny, zamgławianie ULV, dostosowaną do sytuacji.",
    },
    {
      title: "3. Profesjonalne zwalczanie pluskiew",
      desc: "Przeprowadzamy zabieg obejmujący wszystkie miejsca występowania pluskiew: materace, łóżka, meble tapicerowane, listwy i szczeliny ścian.",
    },
    {
      title: "4. Eliminacja całych kolonii i cyklu rozwojowego",
      desc: "Usuwamy nie tylko dorosłe osobniki, ale także jaja i nimfy, co pozwala skutecznie przerwać cykl rozwojowy i zapobiec nawrotom.",
    },
    {
      title: "5. Kontrola skuteczności i zalecenia po zabiegu",
      desc: "Po zakończeniu prac przekazujemy szczegółowe zalecenia dotyczące dalszego postępowania, które pomagają utrzymać efekt dezynsekcji i ograniczyć ryzyko ponownego pojawienia się szkodników. W razie potrzeby wykonujemy również kontrolę skuteczności zabiegu.",
    },
  ];

  return (
    <section className="mt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-stretch gap-12 lg:grid-cols-2">
          {/* LEWA STRONA */}
          <div className="flex h-full flex-col justify-between">
            <div>
              <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
                Profesjonalna dezynsekcja pluskiew –
                <strong> jak przebiega proces?</strong>
              </h2>

              <p className="mt-6 text-zinc-600 leading-relaxed text-base">
                Skuteczne usuwanie <strong>pluskiew</strong> wymaga nie tylko
                odpowiednich preparatów, ale przede wszystkim doświadczenia i
                dokładnej analizy miejsca infestacji. Te pasożyty potrafią
                ukrywać się w szczelinach mebli, materacach, listwach
                przypodłogowych czy za tapetami, przez co ich samodzielne
                zwalczanie często okazuje się nieskuteczne.
              </p>

              <p className="mt-4 text-zinc-600 leading-relaxed text-base">
                W odróżnieniu od domowych sposobów, profesjonalna dezynsekcja{" "}
                <strong>pluskiew w Stalowej Woli</strong> pozwala skutecznie
                zwalczyć wszystkie stadia rozwoju tych owadów – od jaj, przez
                nimfy, aż po dorosłe osobniki. To kluczowe, ponieważ same
                preparaty dostępne w sklepach często nie działają na jaja, co
                prowadzi do szybkiego nawrotu problemu.
              </p>

              <p className="mt-4 text-zinc-600 leading-relaxed text-base">
                Specjaliści wykorzystują metody dobrane do skali infestacji
                oraz specyfiki pomieszczeń, co umożliwia dotarcie do miejsc, w
                których pluskwy najczęściej się ukrywają. Dzięki temu eliminacja
                odbywa się kompleksowo, a nie tylko powierzchownie, co znacząco
                zwiększa skuteczność całego procesu.
              </p>
            </div>

{/* CTA */}
<div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm text-center">

  <h3 className="mt-2 text-2xl font-bold text-zinc-900">
    Umów szybką interwencję
  </h3>

  <a
    href="tel:+48123456789"
    className="mt-5 inline-flex items-center justify-center gap-3 rounded-xl border border-green-300 bg-white px-4 py-4 text-lg font-bold text-zinc-900 shadow-sm transition hover:border-green-500 mx-auto"
  >
    <span className="rounded-lg bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
      Stalowa Wola
    </span>

    <Phone size={20} className="text-green-600" />

    <span>+48 123 456 789</span>
  </a>
</div>
          </div>

          {/* PRAWA STRONA */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <CheckCircle className="text-green-600 shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-zinc-900 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}