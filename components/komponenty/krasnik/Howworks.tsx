import React from "react";
import { CheckCircle } from "lucide-react";

export default function HowWeWork() {
  const steps = [
    {
      title: "1. Dokładna inspekcja i ocena skali infestacji",
      desc: "Każde zgłoszenie rozpoczynamy od szczegółowej kontroli miejsca występowania pluskiew. Analizujemy stopień ich rozprzestrzenienia, lokalizujemy gniazda oraz identyfikujemy warunki sprzyjające ich bytowaniu.",
    },
    {
      title: "2. Wybór skutecznej metody dezynsekcji",
      desc: "Na podstawie przeprowadzonej diagnozy dobieramy optymalną metodę zwalczania szkodników, w tym oprysk chemiczny lub zamgławianie ULV, dopasowane do rodzaju i skali problemu w danym obiekcie.",
    },
    {
      title: "3. Profesjonalne usuwanie pluskiew z całego obiektu",
      desc: "Realizujemy zabieg obejmujący wszystkie potencjalne kryjówki owadów, takie jak materace, łóżka, meble tapicerowane, listwy przypodłogowe oraz szczeliny i trudno dostępne przestrzenie w ścianach.",
    },
    {
      title: "4. Eliminacja wszystkich stadiów rozwoju owadów",
      desc: "Zwalczamy nie tylko dorosłe osobniki, ale również jaja oraz nimfy, co pozwala skutecznie przerwać cykl życia pluskiew i ograniczyć ryzyko ich ponownego pojawienia się.",
    },
    {
      title: "5. Kontrola efektów i zalecenia po zabiegu",
      desc: "Po zakończeniu działań przekazujemy klientowi szczegółowe wskazówki dotyczące dalszego postępowania, a w razie potrzeby wykonujemy również kontrolę skuteczności przeprowadzonej dezynsekcji.",
    },
  ];

  return (
    <section className="mt-16 pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-start gap-12 lg:grid-cols-2">
{/* LEWA STRONA */}
<div className="flex flex-col h-full">

  {/* TREŚĆ */}
  <div>
    <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
      Zwalczanie pluskiew – <strong>jak wygląda cały proces działania?</strong>
    </h2>

    <p className="mt-4 text-zinc-600 leading-relaxed text-base">
      Skuteczna eliminacja pluskiew wymaga nie tylko odpowiednich środków, ale przede wszystkim doświadczenia oraz precyzyjnego zlokalizowania ich kryjówek. Owady te potrafią ukrywać się w szczelinach mebli, materacach, listwach przypodłogowych czy za elementami wykończenia ścian, co znacząco utrudnia ich samodzielne zwalczanie.
    </p>

    <p className="mt-4 text-zinc-600 leading-relaxed text-base">
      Profesjonalna dezynsekcja działa na wszystkich etapach rozwoju pluskiew — od jaj, przez formy larwalne, aż po dorosłe osobniki. To kluczowe, ponieważ wiele preparatów dostępnych na rynku nie eliminuje jaj, co prowadzi do szybkiego nawrotu problemu.
    </p>

    <p className="mt-4 text-zinc-600 leading-relaxed text-base">
      Dobór odpowiedniej metody uzależniony jest od skali infestacji oraz warunków panujących w pomieszczeniu. Dzięki temu możliwe jest dotarcie do miejsc realnego bytowania owadów, a nie tylko ich widocznych skupisk.
    </p>

    <p className="mt-4 text-zinc-600 leading-relaxed text-base">
Celem całego procesu jest trwałe przerwanie cyklu rozwojowego pluskiew poprzez eliminację zarówno osobników dorosłych, jak i form młodocianych oraz jaj. Dzięki zastosowaniu odpowiednio dobranych metod oraz precyzyjnej kontroli efektów, możliwe jest znaczące ograniczenie ryzyka ponownego pojawienia się infestacji w przyszłości, co zapewnia długotrwały efekt i większe bezpieczeństwo sanitarne pomieszczeń.    </p>
  </div>

  {/* CTA */}
  <div className="mt-auto pt-10">
    <div className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">
      
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-zinc-900">
          Szybka interwencja
        </h3>

        <span className="rounded-lg bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
          Kraśnik
        </span>
      </div>

      <a
        href="tel:+48123456789"
        className="mt-5 inline-flex items-center gap-3 rounded-xl border border-green-300 bg-white px-4 py-4 text-lg font-bold text-zinc-900 shadow-sm transition hover:border-green-500"
      >
        +48 123 456 789
      </a>
    </div>
  </div>

</div>

          {/* PRAWA STRONA */}
          <div className="space-y-4">
            {steps.map((step, index) => (
              <div
                key={index}
                className="flex gap-4 p-5 rounded-xl border border-zinc-200 bg-white shadow-sm"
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