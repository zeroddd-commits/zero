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
    <section className="relative overflow-hidden bg-white lg:flex lg:min-h-[calc(100svh-80px)] lg:items-center">

      {/* TŁO */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_40%)]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_40%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-6 sm:px-6 lg:px-8 lg:py-10 xl:py-14">

        {/* GŁÓWNA SEKCJA */}
        <div className="grid items-center gap-y-5 lg:grid-cols-[1.15fr_1fr] lg:gap-x-14 lg:gap-y-0">

          {/* LEWA KOLUMNA */}
          <div className="contents lg:flex lg:flex-col lg:justify-center">

            {/* NAGŁÓWEK */}
            <div className="text-center lg:text-left">

              <h1 className="text-[30px] font-black leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[46px] lg:leading-[1.13] xl:text-[54px]">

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
  Skuteczne

  <span className="block text-blue-600">
    usuwanie pluskiew.
  </span>

  <span className="block whitespace-nowrap lg:text-[36px] xl:text-[47px]">
    Odzyskaj{" "}
    <span className="text-600">
      spokojny sen.
    </span>
  </span>
</span>

              </h1>

            </div>

            {/* OPIS DESKTOP */}
            <p className="mt-7 hidden max-w-xl text-[19px] leading-relaxed text-slate-600 lg:block xl:text-[21px]">
              Specjalizujemy się wyłącznie w zwalczaniu pluskiew
              domowych. Odpluskwiamy mieszkania, domy, hotele oraz
              obiekty firmowe.
            </p>

            {/* PRZYCISKI DESKTOP */}
            <div className="mt-8 hidden lg:flex lg:flex-row lg:flex-wrap lg:gap-4">

              <a
                href="tel:+48572512543"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-center text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500 xl:text-[17px]"
              >
                Zadzwoń: 572 512 543
              </a>

              <a
                href="mailto:kontakt@zeropluskiew.pl"
                className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-7 py-4 text-center font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600 xl:text-[17px]"
              >
                kontakt@zeropluskiew.pl
              </a>

            </div>

            {/* KORZYŚCI DESKTOP */}
            <div className="mt-8 hidden grid-cols-2 gap-x-5 gap-y-4 text-sm font-medium text-slate-600 lg:grid xl:text-[15px]">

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

          {/* ZDJĘCIE – MOBILE I DESKTOP */}
          <div className="relative w-full lg:max-w-[515px] lg:justify-self-center">

            <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg lg:rounded-[32px] lg:shadow-2xl">

              <img
                src="/images/hero.png"
                alt="Pluskwa domowa, ślady ugryzień oraz profesjonalny zabieg odpluskwiania"
                className="block h-auto w-full object-contain"
                width={1199}
                height={1312}
                fetchPriority="high"
              />

            </div>

            {/* EFEKTY TŁA */}
            <div className="pointer-events-none absolute -right-10 -top-10 hidden h-40 w-40 rounded-full bg-blue-500/10 blur-3xl lg:block" />

            <div className="pointer-events-none absolute -bottom-10 -left-10 hidden h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl lg:block" />

          </div>

          {/* CTA I KORZYŚCI – MOBILE */}
          <div className="lg:hidden">

            {/* PRZYCISK TELEFONU */}
            <div className="flex flex-col gap-3">

              <a
                href="tel:+48572512543"
                className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-center text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
              >

                <Phone
                  size={21}
                  className="shrink-0"
                />

                Zadzwoń: 572 512 543

              </a>

            </div>

            {/* INFORMACJA POD TELEFONEM */}
            <p className="mt-3 text-center text-xs font-medium text-slate-500">
              Bezpłatna wycena • Kontakt 24/7
            </p>

            {/* KORZYŚCI MOBILE */}
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-slate-200 pt-5 text-xs font-medium text-slate-600">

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

          </div>

        </div>

        {/* OBSŁUGIWANY OBSZAR */}
        <div className="relative mt-6 w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:mt-12 lg:px-8 lg:py-7">

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Obsługiwany obszar
          </p>

          <p className="text-sm leading-7 text-slate-700 lg:text-base xl:text-[17px]">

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