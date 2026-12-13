import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
              Dlaczego ZeroPluskiew.pl to skuteczny wybór w walce z pluskwami?
            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                ZeroPluskiew.pl to profesjonalna dezynsekcja pluskiew w Ostrowcu Świętokrzyskim, oparta na skutecznych i sprawdzonych metodach eliminacji insektów na każdym etapie ich rozwoju. Działamy szybko, dyskretnie oraz z wysoką skutecznością, pomagając mieszkańcom Ostrowca Świętokrzyskiego pozbyć się problemu często już po pierwszym zabiegu.
              </p>

              <p>
                Wykorzystujemy nowoczesne technologie oraz doświadczenie, dzięki czemu zapewniamy realne efekty i bezpieczeństwo dla domowników. Oferujemy kompleksowe usuwanie pluskiew, obejmujące zarówno dorosłe osobniki, jak i nimfy oraz jaja.
              </p>

              <p>
                Jeżeli zauważyłeś ugryzienia pojawiające się po nocy, ślady krwi na pościeli lub inne oznaki obecności pluskiew w Ostrowcu Świętokrzyskim, warto działać bez zwłoki. Szybka reakcja znacząco zwiększa skuteczność zabiegu i ogranicza ryzyko dalszego rozprzestrzeniania się szkodników.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/pluskwy_sandomierz.png"
                alt="Usuwanie pluskiew Ostrowiec Świętokrzyski"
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