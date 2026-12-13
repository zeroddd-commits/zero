import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import treatment from "../public/images/ddd.png";
import bedbugs from "../public/images/ddd2.png";

function Photo({ src, alt }: { src: typeof treatment; alt: string }) {
  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-lg lg:rounded-3xl">
      <Image
        src={src}
        alt={alt}
        unoptimized
        loading="eager"
        style={{ display: "block", width: "100%", height: "auto" }}
      />
    </div>
  );
}

export default function SeoSection() {
  return (
    <section className="bg-zinc-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl space-y-14 px-5 sm:px-6 lg:space-y-20 lg:px-8">
        <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
              Przyczyny występowania pluskiew
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Dlaczego pluskwy{" "}
              <span className="text-blue-600">pojawiają się w domu?</span>
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-zinc-600">
              <p>
                Pojawienie się <strong>pluskiew domowych</strong> nie świadczy o
                braku czystości. Problem może wystąpić zarówno w zadbanym
                mieszkaniu, domu jednorodzinnym, jak i nowoczesnym apartamencie
                czy hotelu.
              </p>
              <p>
                Pluskwy mogą trafić do mieszkania wraz z bagażem po podróży,
                odzieżą, używanymi meblami oraz innymi przedmiotami. W budynkach
                wielorodzinnych mogą również przemieszczać się pomiędzy
                sąsiednimi lokalami przez szczeliny i przestrzenie wokół
                instalacji.
              </p>
              <p>
                Niewielkie rozmiary owadów oraz ich liczne kryjówki utrudniają
                szybkie wykrycie problemu. Dlatego warto reagować już po
                zauważeniu pierwszych oznak ich obecności.
              </p>
            </div>
            <Link
              href="/poradnik/pluskwy-objawy-obecnosci"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base"
            >
              Jak rozpoznać obecność pluskiew?{" "}
              <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
            </Link>
          </div>
          <Photo
            src={bedbugs}
            alt="Pluskwy domowe, jaja i ciemne ślady na szwie materaca"
          />
        </article>
        <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0 lg:order-2">
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
              Przebieg usługi
            </span>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              Jak przebiega{" "}
              <span className="text-blue-600">odpluskwianie?</span>
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-zinc-600">
              <p>
                Każde zgłoszenie rozpoczynamy od rozmowy telefonicznej i
                bezpłatnej wyceny. Podczas pierwszej wizyty przeprowadzamy
                oględziny mieszkania, ustalamy miejsca występowania pluskiew
                oraz dobieramy odpowiednią metodę dezynsekcji.
              </p>
              <p>
                Pełna usługa usuwania pluskiew obejmuje{" "}
                <strong>dwie wizyty</strong> wykonywane w ustalonym odstępie
                czasu. Podczas drugiej wizyty sprawdzamy efekty wcześniejszych
                działań i przeprowadzamy kolejny zabieg.
              </p>
              <p>
                Realizujemy profesjonalne odpluskwianie między innymi w{" "}
                <Link
                  href="/pluskwy/stalowawola"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Stalowej Woli
                </Link>
                ,{" "}
                <Link
                  href="/pluskwy/rzeszow"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Rzeszowie
                </Link>{" "}
                oraz{" "}
                <Link
                  href="/pluskwy/lublin"
                  className="font-medium text-blue-600 hover:underline"
                >
                  Lublinie
                </Link>
                . Dojeżdżamy również do okolicznych miejscowości, zapewniając
                dyskretną obsługę.
              </p>
            </div>
            <Link
              href="#cennik"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 sm:text-base"
            >
              Sprawdź cennik usuwania pluskiew{" "}
              <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
            </Link>
          </div>
          <Photo
            src={treatment}
            alt="Technik wykonuje oprysk w pokoju przy oknie"
          />
        </article>
      </div>
    </section>
  );
}
