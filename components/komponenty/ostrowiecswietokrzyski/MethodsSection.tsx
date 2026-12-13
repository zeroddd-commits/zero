const methods = [
  [
    "Oprysk szczegółowy",
    "Precyzyjna aplikacja",
    "Preparat nanosimy w wybranych miejscach po sprawdzeniu konstrukcji łóżka, mebli i listew przypodłogowych. Zakres oprysku zależy od znalezionych śladów oraz przeznaczenia preparatu.",
  ],
  [
    "Zamgławianie ULV",
    "Metoda chemiczna",
    "Preparat rozprowadzamy w postaci bardzo drobnych kropelek. Przed wyborem tej metody oceniamy układ pomieszczeń, wyposażenie i rozmieszczenie kryjówek.",
  ],
  [
    "Parowanie",
    "Metoda termiczna",
    "Gorącą parę stosujemy w wybranych miejscach, na przykład przy szwach tapicerki i łączeniach ramy łóżka. Może działać również na jaja tam, gdzie dociera odpowiednia temperatura.",
  ],
  [
    "Metoda łączona",
    "Połączenie kilku technik",
    "W jednym mieszkaniu możemy zastosować różne metody, zależnie od rodzaju mebli i dostępności kryjówek. Po oględzinach wyjaśnimy, które techniki proponujemy i dlaczego.",
  ],
];
export default function MethodsSection() {
  return (
    <section id="metody" className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Metody odpluskwiania
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Jak zwalczamy pluskwy{" "}
            <span className="text-blue-600">w Ostrowcu Świętokrzyskim?</span>
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Podczas oględzin sprawdzamy, gdzie pojawiły się owady i do których
            miejsc mamy dostęp. Na tej podstawie wybieramy sposób działania.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {methods.map(([title, type, desc]) => (
            <div
              key={title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-blue-600 hover:shadow-lg lg:p-8"
            >
              <h3 className="text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm font-semibold text-blue-600">{type}</p>
              <p className="mt-4 leading-7 text-zinc-600">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50 p-6">
          <h3 className="text-xl font-bold">Którą metodę wybrać?</h3>
          <p className="my-3 leading-7 text-zinc-600">
            Przy pierwszym kontakcie wystarczy opis problemu. Omówimy dostępne
            możliwości, a po oględzinach dobierzemy metodę do warunków w lokalu.
          </p>
          <a
            className="font-semibold text-blue-700 hover:underline"
            href="#cennik"
          >
            Porównaj ceny zabiegów →
          </a>
        </div>
      </div>
    </section>
  );
}
