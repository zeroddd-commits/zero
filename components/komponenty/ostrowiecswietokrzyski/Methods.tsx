import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda łączona",
      desc: "To kompleksowe podejście stosowane przy zwalczaniu pluskiew w Ostrowcu Świętokrzyskim. Łączy oprysk chemiczny, zamgławianie ULV oraz – w zależności od sytuacji – metody termiczne. Dzięki temu możliwe jest jednoczesne działanie na dorosłe osobniki, nimfy oraz jaja ukryte w trudno dostępnych miejscach. Takie połączenie technologii znacząco zwiększa skuteczność całego procesu i ogranicza ryzyko nawrotu infestacji.",
    },
    {
      title: "Zamgławianie ULV",
      desc: "Technologia ULV polega na wytwarzaniu ultra drobnej mgły, która przenika do szczelin, materacy, listew przypodłogowych oraz innych miejsc bytowania pluskiew. W warunkach Ostrowca Świętokrzyskiego metoda ta jest szczególnie skuteczna w mieszkaniach i budynkach wielorodzinnych, gdzie owady ukrywają się w trudno dostępnych przestrzeniach.",
    },
    {
      title: "Oprysk ciśnieniowy",
      desc: "Precyzyjna metoda punktowa stosowana w zwalczaniu pluskiew w Ostrowcu Świętokrzyskim. Preparat aplikowany jest bezpośrednio w miejsca ich bytowania – szczeliny, pęknięcia, meble, ramy łóżek oraz listwy przypodłogowe. Dzięki specjalistycznemu sprzętowi możliwe jest dotarcie do najbardziej ukrytych kryjówek owadów.",
    },
  ];

  return (
    <section className="mt-8 pb-20 bg-white lg:mt-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Zwalczanie pluskiew – Ostrowiec Świętokrzyski
          </h2>

          <p className="mt-6 mb-10 text-lg leading-relaxed text-zinc-600">
            Skuteczne usuwanie pluskiew w Ostrowcu Świętokrzyskim wymaga indywidualnego podejścia oraz
            dobrania odpowiedniej technologii do skali infestacji i warunków obiektu. Każde zlecenie
            rozpoczyna się od dokładnej analizy problemu.
          </p>
        </div>

        {/* CONTENT */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">

          {/* LEWA - KARTY */}
          <div className="grid gap-5">
            {methods.map((method, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="flex gap-4">
                  <div className="mt-1">
                    <ShieldCheck className="h-5 w-5 text-blue-600" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-zinc-900 transition group-hover:text-blue-600">
                      {method.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {method.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* PRAWA - TEKST SEO */}
          <div className="space-y-6">

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Profesjonalne zwalczanie pluskiew w Ostrowcu Świętokrzyskim
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Skuteczna dezynsekcja wymaga zastosowania metod, które eliminują pluskwy na każdym etapie
                ich rozwoju. W Ostrowcu Świętokrzyskim coraz częściej spotyka się infestacje w budynkach
                wielorodzinnych, dlatego kluczowe jest szybkie i precyzyjne działanie.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dlaczego pluskwy wracają?
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                W blokach i kamienicach w Ostrowcu Świętokrzyskim pluskwy mogą przemieszczać się między
                lokalami poprzez instalacje, szczeliny w ścianach i piony wentylacyjne. Z tego powodu
                niepełna dezynsekcja często prowadzi do ponownego pojawienia się problemu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dobór technologii
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Każda dezynsekcja pluskiew w Ostrowcu Świętokrzyskim poprzedzona jest analizą stopnia
                infestacji oraz warunków w obiekcie. Na tej podstawie dobierana jest odpowiednia metoda
                działania – oprysk, ULV lub rozwiązania termiczne – aby zapewnić maksymalną skuteczność.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-sm font-medium leading-relaxed text-blue-700">
                Każdy przypadek wymaga indywidualnej oceny. Warunki techniczne budynku w Ostrowcu
                Świętokrzyskim mogą wpływać na skuteczność zabiegu, dlatego kluczowe jest kompleksowe
                podejście i prawidłowy dobór technologii.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}