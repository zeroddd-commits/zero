import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Dlaczego warto skorzystać z ZeroPluskiew.pl
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                ZeroPluskiew.pl to skuteczna i profesjonalna dezynsekcja
                pluskiew w Stalowej Woli, oparta na sprawdzonych metodach
                eliminacji insektów na każdym etapie rozwoju. Działamy szybko,
                dyskretnie i z gwarancją skuteczności, pomagając mieszkańcom
                Stalowej Woli pozbyć się problemu już po pierwszym zabiegu.
              </p>

              <p>
                Dzięki nowoczesnym technologiom oraz doświadczeniu zapewniamy
                realne efekty i bezpieczeństwo dla domowników. Wykonujemy
                profesjonalne <strong>usuwanie pluskiew</strong>, eliminując
                dorosłe osobniki, nimfy oraz jaja.
              </p>

              <p>
                Jeśli zauważyłeś ugryzienia po nocy, plamki krwi na pościeli lub
                inne oznaki obecności pluskiew, nie zwlekaj z działaniem.
                Szybka reakcja zwiększa skuteczność zabiegu i ogranicza
                rozprzestrzenianie się problemu.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/ddd.png"
                alt="Usuwanie pluskiew Stalowa Wola"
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