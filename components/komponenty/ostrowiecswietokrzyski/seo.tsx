export default function Seo() {
  return (
    <section
      id="obszar-dzialania"
      className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Ostrowiec Świętokrzyski i okolice
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Pluskwy w budynku wielorodzinnym
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Jeśli w bloku w Ostrowcu Świętokrzyskim problem zgłosiło kilka osób,
            ustal, których mieszkań dotyczy zgłoszenie. Oddziel informacje o
            owadach zauważonych we własnym lokalu od relacji sąsiadów.
          </p>
        </div>
        <div className="mt-6 max-w-3xl">
          <h3 className="text-xl font-bold text-slate-900">
            Kto umawia oględziny?
          </h3>
          <p className="mt-3 leading-7 text-zinc-600">
            Przy zgłoszeniu kilku lokali ustalcie osobę do kontaktu i możliwość
            wejścia do każdego mieszkania. Przed wyceną omówimy, które lokale
            mają zostać objęte usługą.
          </p>
          <a
            className="mt-5 inline-block font-semibold text-blue-700 hover:underline"
            href="#cennik"
          >
            Sprawdź koszt dwóch wizyt →
          </a>
        </div>
      </div>
    </section>
  );
}
