import Image from "next/image";

export default function Whyus2() {
  const images = [
    {
      src: "/images/odpluskwianie-mieszkania.png",
      alt: "Technik podczas odpluskwiania mieszkania",
    },
    {
      src: "/images/zamglawianie-lozka-na-pluskwy.png",
      alt: "Zamgławianie wnętrza łóżka podczas zwalczania pluskiew domowych",
    },
    {
      src: "/images/metody-zwalczania-pluskiew.png",
      alt: "Oprysk pod łóżkiem, ślady pluskiew na materacu oraz zamgławianie łóżka",
    },
  ];

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* NAGŁÓWEK */}
        <div className="mb-10 max-w-3xl">

          <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Pluskwy domowe
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Odpluskwianie mieszkań{" "}
            <span className="text-blue-600">
              w Stalowej Woli
            </span>
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-600">
            Podejrzewasz obecność pluskiew w swoim mieszkaniu?
            Dowiedz się, jak rozpoznać pierwsze oznaki ich
            występowania oraz jak przebiega profesjonalne
            zwalczanie pluskiew domowych.
          </p>

        </div>

        {/* KOLUMNY */}
        <div className="grid items-stretch gap-6 lg:grid-cols-2">

          {/* LEWA KOLUMNA */}
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition-all duration-300 hover:border-blue-600 hover:bg-white hover:shadow-lg lg:p-8">

            <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-900">
              Jak przebiega usuwanie pluskiew?
            </h3>

            <div className="mt-5 space-y-4 text-base leading-7 text-zinc-600">

              <p>
                Profesjonalne{" "}
                <strong>
                  zwalczanie pluskiew w Stalowej Woli
                </strong>{" "}
                rozpoczynamy od dokładnych oględzin mieszkania.
                Sprawdzamy miejsca, w których mogą ukrywać się
                owady, oraz oceniamy skalę problemu.
              </p>

              <p>
                Szczególną uwagę poświęcamy łóżkom, materacom,
                meblom tapicerowanym, listwom przypodłogowym
                oraz trudno dostępnym szczelinom.
                Na podstawie oględzin dobieramy odpowiednią
                metodę dezynsekcji.
              </p>

              <p>
                Pełna usługa odpluskwiania obejmuje{" "}
                <strong>dwie wizyty</strong> wykonywane
                w ustalonym odstępie czasu. Podczas drugiej
                wizyty ponownie sprawdzamy miejsca występowania
                pluskiew i przeprowadzamy kolejny zabieg.
              </p>

              <p>
                Po zakończeniu prac przekazujemy indywidualne
                zalecenia dotyczące dalszego użytkowania
                mieszkania oraz ograniczenia ryzyka ponownego
                pojawienia się pluskiew.
              </p>

            </div>

          </div>

          {/* PRAWA KOLUMNA */}
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 transition-all duration-300 hover:border-blue-600 hover:bg-white hover:shadow-lg lg:p-8">

            <h3 className="text-2xl font-bold leading-tight tracking-tight text-slate-900">
              Jak rozpoznać obecność pluskiew?
            </h3>

            <div className="mt-5 space-y-4 text-base leading-7 text-zinc-600">

              <p>
                Jednym z pierwszych sygnałów obecności{" "}
                <strong>pluskiew domowych</strong> mogą być
                swędzące ślady na skórze zauważone po
                przebudzeniu. Zmiany mogą występować pojedynczo,
                w skupiskach lub układać się w linię.
              </p>

              <p>
                Warto zwrócić uwagę również na drobne ciemne
                kropki na materacu, niewielkie plamki krwi
                na pościeli, wylinki oraz obecność żywych
                owadów w pobliżu miejsca snu.
              </p>

              <p>
                Pluskwy mogą ukrywać się w szwach materaców,
                zagłówkach, konstrukcjach łóżek, kanapach
                oraz szczelinach mebli. Ich niewielkie rozmiary
                utrudniają samodzielne wykrycie problemu.
              </p>

              <p>
                Same ślady na skórze nie potwierdzają obecności
                pluskiew. Jeżeli masz wątpliwości, skontaktuj
                się z nami. Pomożemy ocenić sytuację i ustalić,
                czy potrzebne są oględziny mieszkania.
              </p>

            </div>

          </div>

        </div>

        {/* GALERIA ZDJĘĆ */}
        <div className="mt-8 grid gap-6 md:grid-cols-3">

          {images.map((image) => (

            <div
              key={image.src}
              className="group relative h-64 w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-sm lg:h-72"
            >

              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 390px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}