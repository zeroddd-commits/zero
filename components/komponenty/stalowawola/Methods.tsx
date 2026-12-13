import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda łączona",
      desc: "Łączy oprysk chemiczny, technologię ULV oraz – w zależności od skali problemu – metody termiczne, co pozwala działać wielotorowo i skutecznie w różnych warunkach. Oprysk chemiczny eliminuje dorosłe osobniki oraz miejsca ich bytowania, ULV dociera do trudno dostępnych szczelin i przestrzeni, a temperatura pozwala zwalczać również owady w fazie ukrytej, w tym jaja. Takie połączenie metod zwiększa skuteczność zabiegu i minimalizuje ryzyko przetrwania pasożytów.",
    },
    {
      title: "Zamgławianie ULV ",
      desc: "Mikroskopijna mgła wnika w szczeliny, materace oraz inne trudno dostępne miejsca, docierając nawet do głęboko ukrytych kryjówek pluskiew i zapewniając skuteczne działanie tam, gdzie tradycyjne metody nie docierają.",
    },
    {
      title: "Oprysk ciśnieniowy",
      desc: "Podstawowa metoda punktowego zwalczania pluskiew polegająca na precyzyjnym aplikowaniu preparatu w miejscach ich bytowania oraz ukrycia. Zabieg wykonywany jest z użyciem specjalistycznego sprzętu, który umożliwia dokładne dotarcie do szczelin, pęknięć, listew przypodłogowych, mebli oraz innych trudno dostępnych przestrzeni.",
    },
  ];

  return (
<section className="mt-8 pb-20 bg-white lg:mt-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Metody zwalczania pluskiew.
          </h2>

 <p className="mt-6 mb-10 text-lg leading-relaxed text-zinc-600">
  Dobór metody zależy od skali infestacji oraz rodzaju obiektu.
  Każde zlecenie wymaga indywidualnej diagnostyki i odpowiedniej technologii.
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
Profesjonalne zwalczanie pluskiew.          </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
               Profesjonalne zwalczanie pluskiew wymaga zastosowania sprawdzonych i skutecznych metod, które pozwalają na eliminację owadów na każdym etapie ich rozwoju – od jaj, przez nimfy, aż po osobniki dorosłe.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dlaczego pluskwy wracają?
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
               W budynkach wielorodzinnych pluskwy mogą łatwo przemieszczać się pomiędzy mieszkaniami, wykorzystując szczeliny w ścianach, instalacje elektryczne czy piony wentylacyjne. Z tego powodu niepełna lub nieprawidłowo przeprowadzona dezynsekcja często skutkuje szybkim nawrotem problemu.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Dobór technologii
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-600">
                Każda <strong>dezynsekcja pluskiew.</strong>{" "}
               poprzedzona jest dokładną analizą stopnia infestacji oraz warunków w obiekcie. Na tej podstawie dobierana jest odpowiednia technologia działania – oprysk ciśnieniowy, metoda ULV lub rozwiązania termiczne – aby zapewnić maksymalną skuteczność i trwały efekt zwalczania.
              </p>
            </div>

            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-6">
              <p className="text-sm font-medium leading-relaxed text-blue-700">
             Każdy przypadek wymaga indywidualnej oceny, ponieważ różne warunki w obiekcie mogą wpływać na efektywność działań.

Błędy i zastosowanie niewłaściwej technologii mogą skutkować jedynie częściowym usunięciem problemu, co w konsekwencji prowadzi do ponownego pojawienia się pluskiew. Dlatego kluczowe znaczenie ma precyzyjne działanie i kompleksowe podejście do całego procesu zwalczania.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}