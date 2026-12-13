import Image from "next/image";

export default function SeoSection() {
  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-24">

        {/* BLOK 1: TEKST + ZDJĘCIE */}
        <article className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Dlaczego pluskwy pojawiają się w domu?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed">
<p>
  Pojawienie się <strong>pluskiew domowych</strong> nie jest związane z higieną.
  Najczęściej trafiają do mieszkań przez walizki, ubrania, używane meble , a także w trakcie podróży lub przemieszczania się między lokalami w budynkach wielorodzinnych. Mogą również migrować przez szczeliny w ścianach, instalacjach elektrycznych czy wentylacyjnych, co sprawia, że łatwo rozprzestrzeniają się pomiędzy sąsiednimi mieszkaniami. Nawet bardzo czyste i zadbane wnętrza nie są w stanie całkowicie uchronić się przed ich obecnością.
</p>

              <p>
                Wykonujemy profesjonalne <strong>usuwanie pluskiew</strong> w Stalowej Woli, Rzeszowie oraz Lublinie.
                Stosujemy skuteczne metody eliminacji dorosłych osobników, larw i jaj.
              </p>

              <p>
                Jeśli zauważyłeś ślady aktywności, skontaktuj się z nami.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-xl">
              <Image
                src="/images/ddd.png"
                alt="Usuwanie pluskiew Stalowa Wola"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
          </div>

        </article>

        {/* BLOK 2: ZDJĘCIE + TEKST (ODWRÓCONY) */}
        <article className="grid items-center gap-12 lg:grid-cols-2">

          {/* ZDJĘCIE */}
          <div className="relative lg:order-first">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-xl">
              <Image
                src="/images/ddd2.png"
                alt="Profesjonalna dezynsekcja pluskiew"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -left-6 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
          </div>

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Jak działamy?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed">
<p>
  Każde zgłoszenie rozpoczynamy od dokładnej analizy sytuacji, obejmującej ocenę stopnia
  infestacji oraz identyfikację miejsc występowania pluskiew. Na tej podstawie dobieramy
  najskuteczniejszą metodę zwalczania, dostosowaną do konkretnego przypadku i warunków w lokalu.
</p>

<p>
  Działamy na terenie Stalowej Woli, Rzeszowa, Lublina oraz okolicznych miejscowości,
  zapewniając szybki dojazd i sprawną realizację usług.
</p>

<p>
  Po zakończonym zabiegu przekazujemy szczegółowe zalecenia, które pomagają ograniczyć
  ryzyko ponownego pojawienia się pluskiew oraz wspierają utrzymanie długotrwałego efektu.

              </p>
            </div>
          </div>

        </article>

      </div>
    </section>
  );
}