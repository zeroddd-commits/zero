export default function Seo() {
  return (
    <section
      id="obszar-dzialania"
      className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Biłgoraj i okolice
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Odpluskwianie domu z kilkoma sypialniami
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Przy wycenie domu w Biłgoraju przyda się krótki opis układu pięter.
            Powiedz, gdzie znajdują się sypialnie, czy ktoś śpi na parterze i w
            których pokojach pojawiły się ślady.
          </p>
        </div>
        <div className="mt-6 max-w-3xl">
          <h3 className="text-xl font-bold text-slate-900">
            Jak opisać zakres oględzin?
          </h3>
          <p className="mt-3 leading-7 text-zinc-600">
            Jeżeli dom ma osobne wejścia lub wydzieloną część mieszkalną,
            wspomnij o tym podczas rozmowy. Ustalimy, które pomieszczenia trzeba
            udostępnić na obu wizytach.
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
