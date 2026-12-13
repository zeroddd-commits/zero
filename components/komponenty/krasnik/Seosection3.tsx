import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Dlaczego ZeroPluskiew.pl to skuteczna dezynsekcja w Kraśniku?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                ZeroPluskiew.pl oferuje profesjonalne zwalczanie pluskiew w Kraśniku, oparte na sprawdzonych metodach dezynsekcji dostosowanych do skali infestacji. Działamy szybko i dyskretnie, pomagając skutecznie usuwać problem często już po pierwszym zabiegu.
              </p>

              <p>
                Stosujemy nowoczesne technologie oraz wieloletnie doświadczenie w branży DDD, co pozwala nam skutecznie eliminować zarówno dorosłe osobniki, jak i nimf oraz jaja pluskiew. Każde zlecenie traktujemy indywidualnie, dobierając odpowiednią metodę działania.
              </p>

              <p>
                Jeśli zauważysz ugryzienia pojawiające się po nocy, drobne ślady krwi na pościeli lub inne oznaki obecności owadów, nie warto zwlekać. Szybka reakcja w Kraśniku znacząco zwiększa skuteczność zwalczania i ogranicza dalsze rozprzestrzenianie się szkodników.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/ddd.png"
                alt="Usuwanie pluskiew Kraśnik"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            <div className="absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
          </div>

        </div>

      </div>
    </section>
  );
}