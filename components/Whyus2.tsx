import Image from "next/image";
import {
  ShieldCheck,
  Search,
  Check,
  ScanSearch,
  Bug,
  BedDouble,
} from "lucide-react";

export default function Whyus() {
  const methods = [
    {
      icon: ScanSearch,
      title: "Dokładna inspekcja",
      text: "Sprawdzamy miejsca, w których mogą ukrywać się pluskwy, oceniamy skalę problemu i ustalamy zakres niezbędnych działań.",
    },
    {
      icon: ShieldCheck,
      title: "Indywidualny dobór metody",
      text: "W zależności od sytuacji wykorzystujemy oprysk szczegółowy, zamgławianie ULV, gorącą parę lub połączenie kilku metod.",
    },
    {
      icon: Check,
      title: "Kontrola efektów",
      text: "Podczas drugiej wizyty sprawdzamy efekty pierwszego zabiegu, wykonujemy kolejny i przekazujemy zalecenia dotyczące dalszego postępowania.",
    },
  ];

  const symptoms = [
    {
      icon: Search,
      title: "Ślady na skórze",
      text: "Swędzące, czerwone ślady zauważone po przebudzeniu mogą sugerować obecność pluskiew. Same ugryzienia nie wystarczają jednak do potwierdzenia problemu.",
    },
    {
      icon: BedDouble,
      title: "Ślady na materacu i pościeli",
      text: "Drobne czarne kropki, niewielkie plamki krwi na pościeli oraz pozostawione wylinki mogą świadczyć o obecności pluskiew domowych.",
    },
    {
      icon: Bug,
      title: "Widoczne owady",
      text: "Pluskwy można zauważyć w szwach materaców, ramach łóżek, zagłówkach, tapicerowanych meblach oraz szczelinach przy listwach przypodłogowych.",
    },
  ];

  const images = [
    {
      src: "/images/odpluskwianie-mieszkania.png",
      alt: "Pluskwy na materacu oraz technik podczas odpluskwiania mieszkania",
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
    <section className="relative overflow-hidden bg-white py-12 lg:py-16">

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* DWIE RÓWNE KOLUMNY */}
        <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">

          {/* ================================== */}
          {/* LEWA KOLUMNA */}
          {/* ================================== */}

          <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-8 lg:p-9">

            {/* ETYKIETA */}
            <div className="mb-5">

              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">

                <ShieldCheck size={15} />

                Profesjonalna dezynsekcja

              </span>

            </div>

            {/* NAGŁÓWEK */}
            <h2 className="text-[27px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl xl:text-[34px]">

              Czym jest{" "}

              <span className="text-blue-600">
                usuwanie pluskiew?
              </span>

            </h2>

            {/* OPIS */}
            <p className="mt-5 text-base leading-7 text-slate-600 lg:min-h-[112px]">

              <strong className="font-semibold text-slate-800">
                Odpluskwianie
              </strong>{" "}

              to specjalistyczny zabieg dezynsekcji, którego
              celem jest wyeliminowanie pluskiew domowych
              oraz przerwanie ich cyklu rozwojowego.
              Każde zlecenie rozpoczynamy od oceny sytuacji
              w mieszkaniu.

            </p>

            {/* SEPARATOR */}
            <div className="my-7 h-px bg-slate-200" />

            {/* LISTA */}
            <div className="grid flex-1 gap-7 lg:grid-rows-3">

              {methods.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4"
                  >

                    {/* IKONA */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">

                      <Icon
                        size={22}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>

                    {/* TREŚĆ */}
                    <div>

                      <h3 className="text-base font-bold text-slate-900 sm:text-[17px]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
                        {item.text}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

          {/* ================================== */}
          {/* PRAWA KOLUMNA */}
          {/* ================================== */}

          <div className="flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-lg sm:p-8 lg:p-9">

            {/* ETYKIETA */}
            <div className="mb-5">

              <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">

                <Search size={15} />

                Rozpoznanie problemu

              </span>

            </div>

            {/* NAGŁÓWEK */}
            <h2 className="text-[27px] font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl xl:text-[34px]">

              Objawy obecności{" "}

              <span className="text-blue-600">
                pluskiew
              </span>

            </h2>

            {/* OPIS */}
            <p className="mt-5 text-base leading-7 text-slate-600 lg:min-h-[112px]">

              <strong className="font-semibold text-slate-800">
                Pluskwy domowe
              </strong>{" "}

              często pozostają niezauważone przez dłuższy
              czas. Ukrywają się w trudno dostępnych
              miejscach, szczególnie w pobliżu łóżek oraz
              miejsc odpoczynku. Warto zwrócić uwagę na
              kilka charakterystycznych oznak ich obecności.

            </p>

            {/* SEPARATOR */}
            <div className="my-7 h-px bg-slate-200" />

            {/* LISTA */}
            <div className="grid flex-1 gap-7 lg:grid-rows-3">

              {symptoms.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group flex items-start gap-4"
                  >

                    {/* IKONA */}
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">

                      <Icon
                        size={22}
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />

                    </div>

                    {/* TREŚĆ */}
                    <div>

                      <h3 className="text-base font-bold text-slate-900 sm:text-[17px]">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-sm leading-6 text-slate-600 sm:text-[15px]">
                        {item.text}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

        {/* ================================== */}
        {/* ZDJĘCIA POD KOLUMNAMI */}
        {/* ================================== */}

        <div className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-6">

          {images.map((image) => (

            <div
              key={image.src}
              className="group relative h-60 w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm transition-all duration-500 hover:shadow-xl sm:h-64 lg:h-[270px]"
            >

              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 390px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}