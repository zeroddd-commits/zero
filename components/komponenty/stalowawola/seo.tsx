import Image from "next/image";
import {
  MapPin,
  Phone,
  Check,
  Building2,
  ShieldCheck,
} from "lucide-react";

export default function Seo() {
  const locations = [
    "Rozwadów",
    "Charzewice",
    "Pławo",
    "Poręby",
    "Nisko",
    "Pysznica",
    "Zaleszany",
    "Radomyśl nad Sanem",
    "Rudnik nad Sanem",
    "Jastkowice",
    "Agatówka",
    "Turbia",
  ];

  return (
    <section
      id="odpluskwianie-stalowa-wola"
      className="relative overflow-hidden bg-white py-12 lg:py-16"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* ================================== */}
        {/* SEKCJA 1 – TEKST + ZDJĘCIE */}
        {/* ================================== */}

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">

          {/* LEWA KOLUMNA */}
          <div>

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">

              <MapPin size={15} />

              Stalowa Wola i okolice

            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">

              Zwalczanie pluskiew{" "}

              <span className="text-blue-600">
                w Stalowej Woli
              </span>

            </h2>

            <div className="mt-6 space-y-5 text-base leading-7 text-slate-600">

              <p>

                Obecność pluskiew w mieszkaniu potrafi
                skutecznie odebrać spokój domownikom.
                Nieprzespane noce, ślady na pościeli
                i obawa przed przeniesieniem owadów do
                kolejnych pomieszczeń sprawiają, że wiele
                osób szuka szybkiej pomocy.

              </p>

              <p>

                Oferujemy{" "}

                <strong className="font-semibold text-slate-900">
                  usuwanie pluskiew w Stalowej Woli
                </strong>{" "}

                zarówno w mieszkaniach w blokach,
                jak i domach jednorodzinnych, lokalach
                na wynajem oraz obiektach noclegowych.
                Przed rozpoczęciem prac sprawdzamy miejsca,
                w których mogą ukrywać się owady,
                i ustalamy zakres odpluskwiania.

              </p>

              <p>

                Rozumiemy, że dla wielu klientów jest to
                krępująca sytuacja. Dlatego przyjeżdżamy
                nieoznakowanym samochodem, a szczegóły
                wizyty ustalamy bezpośrednio z klientem,
                z zachowaniem pełnej dyskrecji.

              </p>

            </div>

            {/* TELEFON */}
            <a
              href="tel:+48572512543"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-blue-600 transition-colors hover:text-blue-700"
            >

              <Phone
                size={19}
                aria-hidden="true"
              />

              Zadzwoń: 572 512 543

            </a>

          </div>

          {/* PRAWA KOLUMNA – ZDJĘCIE */}
          <div className="group relative h-[280px] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg sm:h-[380px] lg:h-[460px]">

            <Image
              src="/images/odpluskwianie-mieszkania.png"
              alt="Pluskwy na materacu oraz technik podczas odpluskwiania mieszkania"
              fill
              sizes="(max-width: 1023px) 100vw, 580px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

          </div>

        </div>

        {/* ================================== */}
        {/* SEPARATOR */}
        {/* ================================== */}

        <div className="my-12 h-px bg-slate-100 lg:my-16" />

        {/* ================================== */}
        {/* SEKCJA 2 – ZDJĘCIE + TEKST */}
        {/* ================================== */}

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">

          {/* LEWA KOLUMNA – ZDJĘCIE */}
          <div className="group relative order-2 h-[280px] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-lg sm:h-[380px] lg:order-1 lg:h-[460px]">

            <Image
              src="/images/zamglawianie-lozka-na-pluskwy.png"
              alt="Zabieg zamgławiania wnętrza łóżka podczas zwalczania pluskiew domowych"
              fill
              sizes="(max-width: 1023px) 100vw, 580px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

          </div>

          {/* PRAWA KOLUMNA */}
          <div className="order-1 lg:order-2">

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">

              <Building2 size={15} />

              Mieszkania i domy

            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">

              Pluskwy w bloku –{" "}

              <span className="text-blue-600">
                co zrobić?
              </span>

            </h2>

            <div className="mt-6 space-y-5 text-base leading-7 text-slate-600">

              <p>

                Mieszkasz na osiedlu Poręby, w Rozwadowie
                lub w innej części Stalowej Woli
                i podejrzewasz obecność pluskiew?
                Problem może pojawić się również
                w zadbanym i regularnie sprzątanym
                mieszkaniu.

              </p>

              <p>

                W budynkach wielorodzinnych ważne jest
                ustalenie, czy problem dotyczy jednego
                lokalu, czy również mieszkań sąsiadujących.
                W razie potrzeby omawiamy z klientem
                możliwość współpracy z administracją
                budynku lub wspólnotą mieszkaniową.

              </p>

              <p>

                W ramach{" "}

                <strong className="font-semibold text-slate-900">
                  odpluskwiania mieszkań w Stalowej Woli
                </strong>{" "}

                przeprowadzamy dwie wizyty. Podczas
                pierwszej oceniamy sytuację i wykonujemy
                ustalony zabieg, a podczas drugiej
                sprawdzamy efekty oraz kontynuujemy
                zwalczanie pluskiew.

              </p>

            </div>

            {/* DODATKOWA INFORMACJA */}
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 p-4">

              <ShieldCheck
                size={22}
                className="mt-0.5 shrink-0 text-blue-600"
                aria-hidden="true"
              />

              <p className="text-sm leading-6 text-slate-600">

                Nie masz pewności, czy to pluskwy?
                Skontaktuj się z nami. Podczas bezpłatnej
                rozmowy omówimy zauważone objawy
                i podpowiemy, czy warto umówić oględziny.

              </p>

            </div>

          </div>

        </div>

        {/* ================================== */}
        {/* SEKCJA 3 – OBSZAR DZIAŁANIA */}
        {/* ================================== */}

        <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:mt-16 lg:p-10">

          {/* NAGŁÓWEK */}
          <div className="max-w-3xl">

            <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">

              <MapPin size={15} />

              Lokalny obszar działania

            </span>

            <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-3xl">

              Dezynsekcja pluskiew –{" "}

              <span className="text-blue-600">
                Stalowa Wola i okolice
              </span>

            </h2>

            <p className="mt-4 text-base leading-7 text-slate-600">

              Dojeżdżamy na terenie całej Stalowej Woli
              oraz do pobliskich miejscowości.
              Obsługujemy klientów indywidualnych,
              właścicieli nieruchomości, firmy,
              hotele i wspólnoty mieszkaniowe.

            </p>

          </div>

          {/* LISTA LOKALIZACJI */}
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">

            {locations.map((location) => (

              <div
                key={location}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-blue-300 hover:text-blue-600 hover:shadow-sm sm:px-4"
              >

                <Check
                  size={17}
                  strokeWidth={2.5}
                  className="shrink-0 text-blue-600"
                  aria-hidden="true"
                />

                <span>
                  {location}
                </span>

              </div>

            ))}

          </div>

          {/* SEPARATOR */}
          <div className="my-7 h-px bg-slate-200" />

          {/* CTA */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <h3 className="text-lg font-bold text-slate-900">
                Nie widzisz swojej miejscowości?
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">

                Zadzwoń, aby sprawdzić możliwość dojazdu,
                poznać koszt usługi i najbliższy dostępny termin.

              </p>

            </div>

            <a
              href="tel:+48572512543"
              className="inline-flex w-full shrink-0 items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:bg-blue-700 lg:w-auto"
            >

              <Phone
                size={19}
                aria-hidden="true"
              />

              Zadzwoń: 572 512 543

            </a>

          </div>

        </div>

      </div>
    </section>
  );
}