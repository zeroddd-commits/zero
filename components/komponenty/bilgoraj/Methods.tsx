import React from "react";
import { ShieldCheck } from "lucide-react";

export default function Methods() {
  const methods = [
    {
      title: "Metoda łączona – Biłgoraj",
      desc: "Połączenie kilku technik, takich jak oprysk, ULV oraz działania termiczne. Stosowana przy bardziej zaawansowanych infestacjach.",
    },
    {
      title: "Metoda termiczna – Biłgoraj",
      desc: "Rozwiązanie niewymagające chemii. Wysoka temperatura skutecznie usuwa pluskwy, nimfy oraz jaja.",
    },
    {
      title: "Zamgławianie ULV – Biłgoraj",
      desc: "Drobna mgła robocza dociera do zakamarków, szczelin oraz miejsc trudno dostępnych dla standardowych metod.",
    },
    {
      title: "Oprysk specjalistyczny – Biłgoraj",
      desc: "Skuteczna metoda miejscowego zwalczania pluskiew w obszarach ich największej aktywności.",
    },
  ];

  return (
    <section className="mt-24 pb-24 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="max-w-3xl">
          <h2 className="text-3xl font-extrabold text-zinc-900">
            Metody usuwania pluskiew w Biłgoraju
          </h2>

          <p className="mt-4 text-zinc-600 leading-relaxed">
            Wybór odpowiedniej technologii zależy od stopnia infestacji oraz charakterystyki obiektu.
            Każdy przypadek w Biłgoraju analizujemy indywidualnie.
          </p>
        </div>

        {/* CONTENT */}
        <div className="mt-14 grid gap-12 lg:grid-cols-2">

          {/* LEWA - KARTY */}
          <div className="grid gap-5">
            {methods.map((method, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex gap-4">
                  <div className="mt-1">
                    <ShieldCheck className="text-blue-600 w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-zinc-900 group-hover:text-blue-600 transition">
                      {method.title}
                    </h3>

                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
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
                Skuteczne usuwanie pluskiew w Biłgoraju
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Profesjonalne <strong>usuwanie pluskiew w Biłgoraju</strong> wymaga zastosowania
                sprawdzonych rozwiązań, które pozwalają zwalczać owady kompleksowo.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Skąd biorą się nawroty infestacji?
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                W blokach i budynkach wielorodzinnych pluskwy mogą łatwo przemieszczać się
                pomiędzy lokalami, dlatego częściowe działania często nie rozwiązują problemu na stałe.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-zinc-900">
                Jak dobieramy metodę?
              </h3>

              <p className="mt-3 text-zinc-600 leading-relaxed">
                Każda <strong>dezynsekcja pluskiew w Biłgoraju</strong> rozpoczyna się od oceny sytuacji
                i wyboru najskuteczniejszej technologii — oprysku, ULV lub metody termicznej.
              </p>
            </div>

            <div className="rounded-2xl bg-blue-50 border border-blue-100 p-6">
              <p className="text-sm text-blue-700 font-medium leading-relaxed">
                Efektywność zabiegu zależy od właściwej diagnostyki i doświadczenia specjalistów.
                Źle dobrana metoda może spowodować szybki powrót problemu.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}