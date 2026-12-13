import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda wieloetapowa",
      desc: "Łączy oprysk chemiczny, technologię ULV oraz – w zależności od skali problemu – metody termiczne, co pozwala działać wielotorowo w różnych warunkach. Oprysk usuwa dorosłe osobniki i miejsca ich bytowania, ULV dociera do trudno dostępnych szczelin, a wysoka temperatura pomaga eliminować także formy ukryte, w tym jaja. Takie połączenie metod zwiększa skuteczność zabiegu i ogranicza ryzyko przetrwania pasożytów.",
    },
    {
      title: "Oprysk pod ciśnieniem",
      desc: "Drobna mgła dociera do szczelin, materacy oraz innych trudno dostępnych miejsc, penetrując nawet głęboko ukryte kryjówki pluskiew i zapewniając skuteczność tam, gdzie standardowe metody są niewystarczające.",
    },
    {
      title: "Dezynsekcja metodą ULV",
      desc: "Podstawowa metoda punktowego zwalczania pluskiew polegająca na precyzyjnym nanoszeniu preparatu w miejscach ich występowania i ukrycia. Zabieg wykonywany jest przy użyciu specjalistycznego sprzętu, który umożliwia dotarcie do szczelin, pęknięć, listew przypodłogowych, mebli oraz innych trudno dostępnych przestrzeni.",
    },
  ];

  return (
<section className="mt-8 pb-12 bg-white lg:mt-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Techniki eliminacji pluskiew
          </h2>

 <p className="mt-6 mb-10 text-lg leading-relaxed text-zinc-600">
Wybór metody uzależniamy od stopnia infestacji oraz specyfiki obiektu. Każdy przypadek wymaga indywidualnej oceny i dopasowania technologii działania.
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
Profesjonalne usuwanie pluskiew z mieszkań         </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
               Profesjonalne zwalczanie pluskiew opiera się na sprawdzonych i skutecznych metodach, które umożliwiają eliminację owadów na wszystkich etapach rozwoju – od jaj, przez nimfe, aż po dorosłe osobniki.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dlaczego pluskwy ponownie się pojawiają?
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
W budynkach wielorodzinnych pluskwy mogą swobodnie migrować między mieszkaniami, wykorzystując szczeliny w ścianach, instalacje elektryczne oraz piony wentylacyjne. Dlatego niepełna lub nieprawidłowo wykonana dezynsekcja często prowadzi do szybkiego powrotu problemu.              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Selekcja metody i technologii
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Każda <strong>dezynsekcja pluskiew.</strong>{" "}
                jest dokładną analizą stopnia infestacji oraz warunków panujących w obiekcie. Na tej podstawie dobieramy odpowiednią technologię działania – oprysk ciśnieniowy, zamgławianie ULV lub metody termiczne – aby zapewnić maksymalną skuteczność i trwały efekt zwalczania.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-sm font-medium leading-relaxed text-blue-700">
Każdy przypadek analizowany jest indywidualnie, ponieważ warunki panujące w obiekcie mogą znacząco wpływać na skuteczność działań. Zastosowanie nieodpowiedniej metody często prowadzi jedynie do częściowego usunięcia problemu, a w efekcie do jego nawrotu. Dlatego tak ważne jest precyzyjne działanie oraz kompleksowe podejście do całego procesu zwalczania.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}