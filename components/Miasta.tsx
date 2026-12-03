import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";

const linkedCities = [
  { name: "Rzeszów", slug: "rzeszow" },
  { name: "Stalowa Wola", slug: "stalowawola" },
  { name: "Sandomierz", slug: "sandomierz" },
  { name: "Lublin", slug: "lublin" },
  { name: "Kraśnik", slug: "krasnik" },
  { name: "Ostrowiec Świętokrzyski", slug: "ostrowiecswietokrzyski" },
  { name: "Biłgoraj", slug: "bilgoraj" },
  { name: "Tarnobrzeg", slug: "tarnobrzeg" },
  { name: "Leżajsk", slug: "lezajsk" },
  { name: "Nisko", slug: "nisko" },
];

const otherCities = [
  "Łańcut",
  "Przeworsk",
  "Kolbuszowa",
  "Nowa Dęba",
  "Rudnik nad Sanem",
  "Janów Lubelski",
  "Staszów",
  "Opatów",
  "Mielec",
  "Dębica",
  "Lubartów",
  "Świdnik",
  "Puławy",
  "Zamość",
  "Lubaczów",
  "Jarosław",
  "Ustrzyki Dolne",
  "Sanok",
  "Brzozów",
  "Strzyżów",
];

export default function Pluskwy() {
  return (
    <section className="relative overflow-hidden bg-white py-8">

      {/* TŁO */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.05),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="rounded-3xl bg-zinc-950 px-6 py-12 shadow-2xl lg:px-14">

          {/* HEADER */}
          <div className="text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-xs font-medium text-blue-400">
              <MapPin size={14} />
              Obszar działania
            </span>

            <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Gdzie oferujemy usuwanie pluskiew?
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-zinc-400">
              Realizujemy profesjonalne zabiegi odpluskwiania
              na terenie województwa podkarpackiego, lubelskiego
              i świętokrzyskiego. Dojeżdżamy do mieszkań, domów,
              hoteli oraz firm, zapewniając szybką i dyskretną obsługę.
            </p>

          </div>

          {/* GŁÓWNE MIASTA */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">

            {linkedCities.map((city) => (
              <Link
                key={city.slug}
                href={`/pluskwy/${city.slug}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 px-4 py-4 text-sm font-medium text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-500 hover:bg-blue-500/10 hover:text-white"
              >

                <span>{city.name}</span>

                <ArrowRight
                  size={16}
                  className="shrink-0 text-blue-400 transition-transform group-hover:translate-x-1"
                />

              </Link>
            ))}

          </div>

          {/* INNE MIASTA */}
          <div className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">

            <h3 className="text-center text-xs font-semibold uppercase tracking-widest text-blue-400">
              Usuwamy pluskwy również w innych miejscowościach
            </h3>

            <div className="mt-5 flex flex-wrap justify-center gap-2">

              {otherCities.map((city) => (
                <span
                  key={city}
                  className="rounded-full border border-zinc-700 bg-zinc-950 px-4 py-1.5 text-xs text-zinc-300"
                >
                  {city}
                </span>
              ))}

            </div>

            <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-zinc-400">
              Nie widzisz swojej miejscowości na liście?
              Obsługujemy również mniejsze miasta, wsie
              i okoliczne miejscowości. Skontaktuj się z nami,
              aby sprawdzić możliwość dojazdu.
            </p>

          </div>

          {/* CTA */}
          <div className="mt-8 flex flex-col items-center gap-3">

            <a
              href="tel:+48572512543"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
            >
              <Phone size={18} />
              Zadzwoń: 572 512 543
            </a>

            <p className="text-xs text-zinc-400">
              Bezpłatna wycena telefoniczna • Kontakt 24/7
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}