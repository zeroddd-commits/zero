import Image from "next/image";

export default function Seo() {
  return (
    <section className="bg-slate-50 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* TEKST */}
          <div>
            <h2 className="text-3xl font-extrabold text-zinc-900 leading-tight">
Dlaczego ZeroPluskiew.pl to skuteczny wybór w walce z pluskwami?            </h2>

            <div className="mt-6 space-y-4 text-zinc-600 leading-relaxed text-base">
              <p>
                ZeroPluskiew.pl oferuje profesjonalne usługi zwalczania pluskiew na terenie Lublina. Stosujemy sprawdzone metody dezynsekcji, które pozwalają skutecznie eliminować owady na wszystkich etapach ich rozwoju. Działamy sprawnie i dyskretnie, pomagając szybko przywrócić komfort w mieszkaniach i innych obiektach.

              </p>

              <p>
               Korzystamy z nowoczesnych technologii oraz wieloletniego doświadczenia, co pozwala nam osiągać skuteczne i bezpieczne rezultaty dla domowników. Realizujemy kompleksowe zwalczanie pluskiew, obejmujące eliminację dorosłych osobników, nimf oraz jaj.
              </p>

              <p>
               Jeśli zauważysz swędzące ugryzienia po nocy, drobne ślady krwi na pościeli lub inne oznaki obecności pluskiew, nie warto zwlekać z działaniem. Szybka reakcja znacząco zwiększa skuteczność dezynsekcji i ogranicza ryzyko dalszego rozprzestrzeniania się szkodników.
              </p>
            </div>
          </div>

          {/* ZDJĘCIE */}
          <div className="relative">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-zinc-200 shadow-2xl">
              <Image
                src="/images/ddd.png"
                alt="Usuwanie pluskiew Lublin"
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