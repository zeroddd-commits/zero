export default function Seo() {
  return (
    <section
      id="obszar-dzialania"
      className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Kraśnik i okolice
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Ślady na kanapie w salonie – co zgłosić?
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Jeśli w mieszkaniu w Kraśniku ktoś regularnie śpi na rozkładanej
            kanapie, uwzględnij ją w zgłoszeniu. Powiedz, czy ślady pojawiły się
            na obiciu, w pojemniku na pościel czy na pobliskiej ścianie.
          </p>
        </div>
        <div className="mt-6 max-w-3xl">
          <h3 className="text-xl font-bold text-slate-900">
            Czy trzeba rozkładać meble przed wizytą?
          </h3>
          <p className="mt-3 leading-7 text-zinc-600">
            Opisz, jak otwiera się kanapa i czy można dostać się do jej wnętrza.
            Przy ustalaniu wizyty powiemy, jaki dostęp będzie potrzebny. Z
            demontażem poczekaj do rozmowy.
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
