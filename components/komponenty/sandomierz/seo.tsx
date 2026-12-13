export default function Seo() {
  return (
    <section
      id="obszar-dzialania"
      className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Sandomierz i okolice
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Odpluskwianie pokoi gościnnych w Sandomierzu
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Przy zgłoszeniu z pensjonatu lub apartamentu na wynajem podaj liczbę
            pokoi, łóżek i rozkładanych sof. Jeśli gość zgłosił problem po
            wyjeździe, przyda się numer pokoju i data pobytu.
          </p>
        </div>
        <div className="mt-6 max-w-3xl">
          <h3 className="text-xl font-bold text-slate-900">
            Jak zaplanować przerwę w rezerwacjach?
          </h3>
          <p className="mt-3 leading-7 text-zinc-600">
            Podaj godziny wymeldowania i najbliższego przyjazdu gości. Ustalimy
            dostępność technika, a przed zabiegiem omówimy, kiedy będzie można
            ponownie udostępnić pokój.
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
