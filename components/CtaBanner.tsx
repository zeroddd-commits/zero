export default function CtaBanner() {
  return (
    <section className="w-full bg-zinc-50">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-10 py-2">

        <p className="text-xs md:text-sm font-medium text-slate-600 text-center">
          Problem z pluskwami, coś Cię gryzie? Rzeszów, Stalowa Wola, Lublin, Kraśnik, Tarnobrzeg, Leżajsk, Nisko.
          <span className="ml-1 text-blue-500 font-semibold">
            Zadzwoń po darmową wycenę.
          </span>
        </p>

        <span className="text-slate-200 hidden md:inline">•</span>

        <a
          href="tel:+48531774225"
          className="inline-flex items-center gap-1 rounded-full bg-blue-500 px-3 py-1 text-xs md:text-sm font-semibold text-white shadow-sm transition hover:bg-blue-600"
        >
          📞 531 774 225
        </a>
      </div>
    </section>
  );
}