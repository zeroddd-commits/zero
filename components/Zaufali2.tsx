export default function StatsSection() {
  return (
    <section className="relative bg-zinc-50 py-5 pt-14">

      {/* SUBTELNY SEPARATOR */}
      <div className="absolute left-1/2 top-6 h-[2px] w-14 -translate-x-1/2 rounded-full bg-zinc-300/60" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* LEWA STRONA */}
          <div>
            <h2 className="text-4xl font-extrabold text-zinc-900">
              Profesjonalne zwalczanie pluskiew domowych
            </h2>

            <p className="mt-5 text-lg leading-7 text-zinc-600">
              Wiemy, jak uciążliwa może być obecność pluskiew
              w mieszkaniu. Dlatego działamy szybko i precyzyjnie,
              koncentrując się na eliminacji źródła problemu,
              a nie tylko jego widocznych objawów.
            </p>

            <p className="mt-4 text-lg leading-7 text-zinc-600">
              Naszą specjalizacją jest wyłącznie{" "}
              <span className="font-semibold text-zinc-900">
                usuwanie i zwalczanie pluskiew domowych
              </span>.
              Wykorzystujemy profesjonalne preparaty oraz metody
              odpluskwiania dostosowane do warunków panujących
              w danym obiekcie i stopnia rozprzestrzenienia się
              insektów.
            </p>

            <p className="mt-6 text-lg text-zinc-900">
              Skontaktuj się z nami:{" "}
              <a
                href="tel:+48572512543"
                className="font-semibold text-blue-600 hover:underline"
              >
                +48 572 512 543
              </a>
            </p>
          </div>

          {/* PRAWA STRONA */}
          <div className="space-y-6">

            {/* SPECJALIZACJA */}
            <div className="flex items-start justify-between gap-6 border-b border-zinc-200 pb-5">
              <div className="shrink-0">
                <p className="text-4xl font-black text-blue-600">
                  100 %
                </p>

                <p className="mt-1 font-semibold text-zinc-900">
                  Specjalizacji
                </p>
              </div>

              <p className="max-w-sm text-right text-sm leading-6 text-zinc-600">
                Zajmujemy się wyłącznie zwalczaniem pluskiew
                domowych. Koncentrujemy naszą wiedzę, doświadczenie
                oraz metody działania na jednym rodzaju szkodnika,
                aby jak najlepiej odpowiadać na potrzeby klientów.
              </p>
            </div>

            {/* BEZPŁATNA WYCENA */}
            <div className="flex items-start justify-between gap-6 border-b border-zinc-200 pb-5">
              <div className="shrink-0">
                <p className="text-4xl font-black text-blue-600">
                  0 zł
                </p>

                <p className="mt-1 font-semibold text-zinc-900">
                  Wycena
                </p>
              </div>

              <p className="max-w-sm text-right text-sm leading-6 text-zinc-600">
                Oferujemy bezpłatną konsultację telefoniczną
                oraz indywidualną wycenę usuwania pluskiew.
                Poznaj koszt zabiegu, dowiedz się, jak przygotować
                mieszkanie i wybierz dogodny termin realizacji.
              </p>
            </div>

            {/* DOSTĘPNOŚĆ */}
            <div className="flex items-start justify-between gap-6">
              <div className="shrink-0">
                <p className="text-4xl font-black text-blue-600">
                  24/7
                </p>

                <p className="mt-1 font-semibold text-zinc-900">
                  Dostępność
                </p>
              </div>

              <p className="max-w-sm text-right text-sm leading-6 text-zinc-600">
                Jesteśmy dostępni telefonicznie przez całą dobę,
                również w weekendy. W wielu przypadkach możemy
                wykonać zabieg odpluskwiania jeszcze tego samego
                dnia od zgłoszenia.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}