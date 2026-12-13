export default function Seo() {
  return (
    <section
      id="obszar-dzialania"
      className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Lublin i okolice
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Wynajmujesz mieszkanie w Lublinie?
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Jeśli w lokalu mieszka kilka osób, przed rozmową ustal, w których
            pokojach ktoś zauważył owady lub ślady na pościeli. Podaj liczbę
            pokoi i miejsc do spania, także rozkładanych kanap w salonie.
          </p>
        </div>
        <div className="mt-6 max-w-3xl">
          <h3 className="text-xl font-bold text-slate-900">
            Jak uzgodnić dostęp do pokoi?
          </h3>
          <p className="mt-3 leading-7 text-zinc-600">
            Ustal ze współlokatorami, kto otworzy mieszkanie podczas obu wizyt.
            Jeśli jeden z pokoi będzie zamknięty, powiedz nam o tym przy
            ustalaniu terminu. Omówimy, jaki dostęp jest potrzebny do oględzin.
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
