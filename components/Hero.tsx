import { Phone } from "lucide-react";
import Link from "next/link";

const cities = [
  { name: "Rzeszowie", slug: "rzeszow" },
  { name: "Stalowej Woli", slug: "stalowawola" },
  { name: "Sandomierzu", slug: "sandomierz" },
  { name: "Lublinie", slug: "lublin" },
  { name: "Kraśniku", slug: "krasnik" },
  {
    name: "Ostrowcu Świętokrzyskim",
    slug: "ostrowiecswietokrzyski",
  },
  { name: "Biłgoraju", slug: "bilgoraj" },
  { name: "Tarnobrzegu", slug: "tarnobrzeg" },
  { name: "Leżajsku", slug: "lezajsk" },
  { name: "Nisku", slug: "nisko" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">

      {/* TŁO */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_40%)]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-6 sm:px-6 lg:px-8 lg:py-12">

        {/* GŁÓWNA SEKCJA */}
        <div className="grid items-center gap-y-5 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-0">

          {/* NAGŁÓWEK */}
          <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">

          <h1 className="text-[30px] font-black leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:mb-6 lg:text-5xl lg:leading-tight">

{/* NAGŁÓWEK MOBILE */}
<span className="block lg:hidden">
  <span className="block whitespace-nowrap text-[clamp(20px,6.6vw,32px)] text-slate-900">
    Dezynsekcja – skuteczne
  </span>

  <span className="block text-[clamp(23px,7vw,34px)] text-blue-600">
    usuwanie pluskiew.
  </span>
</span>

  {/* NAGŁÓWEK DESKTOP */}
  <span className="hidden lg:block">
    Skuteczne usuwanie pluskiew.

    <span className="block text-blue-600">
      usuwanie pluskiew.
    </span>

    Profesjonalne odpluskwianie.
  </span>

</h1>

            {/* OPIS TYLKO NA KOMPUTERZE */}
            <p className="mb-8 hidden max-w-xl text-lg leading-relaxed text-slate-600 lg:block">
              Specjalizujemy się wyłącznie w zwalczaniu pluskiew
              domowych. Odpluskwiamy mieszkania, domy, hotele oraz
              obiekty firmowe.
            </p>

          </div>


          {/* ZDJĘCIE – MOBILE I DESKTOP */}
{/* ZDJĘCIE – MOBILE I DESKTOP */}
{/* ZDJĘCIE – MOBILE I DESKTOP */}
<div className="relative w-full lg:col-start-2 lg:row-span-2 lg:row-start-1">            <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg lg:rounded-[32px] lg:shadow-2xl">

              <img
                src="/images/hero.png"
                alt="Pluskwa domowa, ślady ugryzień oraz profesjonalny zabieg odpluskwiania"
                className="block h-auto w-full object-contain"
                width={1648}
                height={928}
                fetchPriority="high"
              />

            </div>

            {/* EFEKTY TŁA */}
            <div className="pointer-events-none absolute -right-10 -top-10 hidden h-40 w-40 rounded-full bg-blue-500/10 blur-3xl lg:block" />

            <div className="pointer-events-none absolute -bottom-10 -left-10 hidden h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl lg:block" />

          </div>


          {/* CTA I KORZYŚCI */}
          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">

            {/* PRZYCISKI */}
            <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:gap-4">

              <a
                href="tel:+48572512543"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-center text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500 lg:w-auto lg:px-7 lg:text-base lg:font-semibold"
              >
                <Phone
                  size={21}
                  className="shrink-0 lg:hidden"
                />

                Zadzwoń: 572 512 543
              </a>

              {/* EMAIL TYLKO NA KOMPUTERZE */}
              <a
                href="mailto:kontakt@zeropluskiew.pl"
                className="hidden rounded-xl border border-slate-300 bg-white px-7 py-4 text-center font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 lg:inline-flex lg:items-center"
              >
                kontakt@zeropluskiew.pl
              </a>

            </div>

            {/* INFORMACJA POD TELEFONEM – MOBILE */}
            <p className="mt-3 text-center text-xs font-medium text-slate-500 lg:hidden">
              Bezpłatna wycena • Kontakt 24/7
            </p>


            {/* KORZYŚCI – MOBILE */}
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-slate-200 pt-5 text-xs font-medium text-slate-600 lg:hidden">

              {[
                "Dyskretna obsługa",
                "Szybkie terminy",
                "Profesjonalne metody",
                "Specjalizacja w pluskwach",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2"
                >
                  <span className="font-bold text-blue-600">
                    ✓
                  </span>

                  <span>{item}</span>
                </div>
              ))}

            </div>


            {/* KORZYŚCI – DESKTOP */}
            <div className="mt-8 hidden grid-cols-2 gap-x-6 gap-y-4 text-sm font-medium text-slate-600 lg:grid">

              <span>
                ✓ Darmowa wycena telefoniczna
              </span>

              <span>
                ✓ Dyskretny, nieoznakowany samochód
              </span>

              <span>
                ✓ Profesjonalne metody zwalczania
              </span>

              <span>
                ✓ Kontakt telefoniczny 24/7
              </span>

            </div>

          </div>

        </div>


        {/* OBSŁUGIWANY OBSZAR */}
        <div className="relative mt-6 w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:mt-10 lg:px-8 lg:py-6">

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Obsługiwany obszar
          </p>

          <p className="text-sm leading-7 text-slate-700 lg:text-base">

            Świadczymy profesjonalne usługi usuwania pluskiew w{" "}

            {cities.map((city, index) => (
              <span key={city.slug}>

                <Link
                  href={`/pluskwy/${city.slug}`}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {city.name}
                </Link>

                {index < cities.length - 1 ? ", " : " "}

              </span>
            ))}

            oraz okolicznych miejscowościach. Zapewniamy szybki
            dojazd, dyskretną obsługę oraz profesjonalne
            odpluskwianie.

          </p>

        </div>

      </div>
    </section>
  );
}