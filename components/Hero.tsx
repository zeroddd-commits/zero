export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* TŁO */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_40%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl px-6 py-12 lg:px-8">

        {/* GŁÓWNA SEKCJA */}
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEWA STRONA */}
          <div>

            <h1 className="mb-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">
              Skuteczne
              <span className="block text-blue-600">
                usuwanie pluskiew.
              </span>
              Profesjonalne odpluskwianie.
            </h1>

            <p className="mb-8 max-w-xl text-lg leading-relaxed text-slate-600">
              Specjalizujemy się wyłącznie w zwalczaniu pluskiew
              domowych. Odpluskwiamy mieszkania, domy, hotele oraz
              obiekty firmowe.
            </p>

            {/* CTA */}
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+48572512543"
                className="rounded-xl bg-blue-600 px-7 py-4 text-center font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
              >
                Zadzwoń: 572 512 543
              </a>

              <a
                href="mailto:kontakt@zeropluskiew.pl"
                className="rounded-xl border border-slate-300 bg-white px-7 py-4 text-center font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
              >
                kontakt@zeropluskiew.pl
              </a>
            </div>

            {/* KORZYŚCI */}
            <div className="mt-8 grid gap-x-6 gap-y-4 text-sm font-medium text-slate-600 sm:grid-cols-2">
              <span>
                ✓ Darmowa wycena telefoniczna
              </span>

              <span>
                ✓ Dyskretny, nieoznakowany samochód
              </span>

              <span>
                ✓ Bezpieczne preparaty
              </span>

              <span>
                ✓ Kontakt telefoniczny 24/7
              </span>
            </div>
          </div>

          {/* PRAWA STRONA – ZDJĘCIE */}
          <div className="relative hidden w-full lg:block">

            <div className="relative z-10 overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-2xl">
              <img
                src="/images/hero.png"
                alt="Pluskwa domowa, ślady ugryzień oraz profesjonalny zabieg odpluskwiania"
                className="block h-auto w-full object-contain"
                width={1648}
                height={928}
                fetchPriority="high"
              />
            </div>

            {/* EFEKTY */}
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl" />

          </div>
        </div>

        {/* OBSŁUGIWANY OBSZAR – PEŁNA SZEROKOŚĆ */}
        <div className="relative mt-10 w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:px-8 lg:py-6">

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Obsługiwany obszar
          </p>

          <p className="text-sm leading-7 text-slate-700 lg:text-base">
            Świadczymy profesjonalne usługi usuwania pluskiew w{" "}

            <a
              href="/pluskwy/rzeszow"
              className="font-medium text-blue-600 hover:underline"
            >
              Rzeszowie
            </a>
            ,{" "}

            <a
              href="/pluskwy/stalowawola"
              className="font-medium text-blue-600 hover:underline"
            >
              Stalowej Woli
            </a>
            ,{" "}

            <a
              href="/pluskwy/sandomierz"
              className="font-medium text-blue-600 hover:underline"
            >
              Sandomierzu
            </a>
            ,{" "}

            <a
              href="/pluskwy/lublin"
              className="font-medium text-blue-600 hover:underline"
            >
              Lublinie
            </a>
            ,{" "}

            <a
              href="/pluskwy/krasnik"
              className="font-medium text-blue-600 hover:underline"
            >
              Kraśniku
            </a>
            ,{" "}

            <a
              href="/pluskwy/ostrowiecswietokrzyski"
              className="font-medium text-blue-600 hover:underline"
            >
              Ostrowcu Świętokrzyskim
            </a>
            ,{" "}

            <a
              href="/pluskwy/bilgoraj"
              className="font-medium text-blue-600 hover:underline"
            >
              Biłgoraju
            </a>
            ,{" "}

            <a
              href="/pluskwy/tarnobrzeg"
              className="font-medium text-blue-600 hover:underline"
            >
              Tarnobrzegu
            </a>
            ,{" "}

            <a
              href="/pluskwy/lezajsk"
              className="font-medium text-blue-600 hover:underline"
            >
              Leżajsku
            </a>
            ,{" "}

            <a
              href="/pluskwy/nisko"
              className="font-medium text-blue-600 hover:underline"
            >
              Nisku
            </a>{" "}

            oraz okolicznych miejscowościach. Zapewniamy szybki
            dojazd, dyskretną obsługę oraz profesjonalne odpluskwianie.
          </p>
        </div>

      </div>
    </section>
  );
}