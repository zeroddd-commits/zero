import Image from "next/image";
const blocks = [
  [
    "Jak rozpoznać obecność pluskiew?",
    "Sprawdź, czy w szwach materaca, przy zagłówku i w szczelinach łóżka widać drobne ciemne kropki, wylinki lub owady. Zwróć też uwagę na niewielkie plamki krwi na pościeli.",
    "Same ślady na skórze nie potwierdzają obecności pluskiew. Powiedz nam, co udało się zauważyć w pobliżu miejsca snu.",
  ],
  [
    "Jak przebiegają obie wizyty?",
    "Podczas pierwszej wizyty sprawdzamy zgłoszone miejsca i okoliczne kryjówki. Po potwierdzeniu obecności pluskiew dobieramy metodę, wykonujemy zabieg i przekazujemy zalecenia.",
    "Na drugiej wizycie sprawdzamy efekty i wykonujemy kolejny zabieg. Jeśli między wizytami zauważysz nowe ślady, zanotuj ich lokalizację.",
  ],
];
const images = [
  [
    "/images/odpluskwianie-mieszkania.png",
    "Technik podczas odpluskwiania mieszkania",
  ],
  [
    "/images/zamglawianie-lozka-na-pluskwy.png",
    "Zamgławianie wnętrza łóżka podczas zwalczania pluskiew domowych",
  ],
  [
    "/images/metody-zwalczania-pluskiew.png",
    "Oprysk pod łóżkiem, ślady pluskiew na materacu oraz zamgławianie łóżka",
  ],
];
export default function Whyus2() {
  return (
    <section className="scroll-mt-20 bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Pluskwy domowe
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Odpluskwianie mieszkań{" "}
            <span className="text-blue-600">w Ostrowcu Świętokrzyskim</span>
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Przed rozmową warto zanotować, kiedy i w którym pokoju pojawiły się
            pierwsze ślady. Te informacje pomogą nam zaplanować oględziny.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {blocks.map(([title, first, second]) => (
            <div
              key={title}
              className="space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 leading-7 text-zinc-600 lg:p-8"
            >
              <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
              <p>{first}</p>
              <p>{second}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {images.map(([src, alt]) => (
            <div
              key={src}
              className="relative h-64 overflow-hidden rounded-2xl shadow-sm lg:h-72"
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes="(max-width: 767px) 100vw, (max-width: 1280px) 33vw, 390px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
