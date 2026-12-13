import Image from "next/image";
import {
  Phone,
  MapPin,
  Check,
  ArrowRight,
} from "lucide-react";

export default function CityHero() {
  const benefits = [
    "Bezpłatna wycena telefoniczna",
    "Dyskretny, nieoznakowany samochód",
    "Dojazd w cenie zabiegu",
    "Kontakt telefoniczny 24/7",
  ];

  return (
    <section className="relative overflow-hidden bg-white lg:flex lg:min-h-[calc(100svh-65px)] lg:items-center">

      {/* TŁO */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_40%)]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_40%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-6 sm:px-6 lg:px-8 lg:py-10 xl:py-12">

        {/* GŁÓWNA SEKCJA */}
        <div className="grid items-center gap-y-5 lg:grid-cols-[1.15fr_1fr] lg:gap-x-14 lg:gap-y-0">

          {/* ================================== */}
          {/* LEWA KOLUMNA */}
          {/* ================================== */}

          <div className="contents lg:flex lg:flex-col lg:justify-center">

            {/* NAGŁÓWEK */}
            <div className="text-center lg:text-left">

              {/* LOKALIZACJA */}
              <div className="mb-4 flex justify-center lg:mb-5 lg:justify-start">

                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 ring-1 ring-inset ring-blue-200 sm:text-sm">

                  <MapPin
                    size={16}
                    className="shrink-0"
                  />

                  Rzeszów i okolice

                </span>

              </div>

              <h1 className="text-[30px] font-black leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[46px] lg:leading-[1.13] xl:text-[54px]">

                {/* NAGŁÓWEK MOBILE */}
                <span className="block lg:hidden">

                  <span className="block text-[clamp(26px,7vw,36px)]">
                    Usuwanie pluskiew
                  </span>

                  <span className="block text-[clamp(26px,7vw,36px)] text-blue-600">
                    w Rzeszowie.
                  </span>

                </span>

                {/* NAGŁÓWEK DESKTOP */}
                <span className="hidden lg:block">

                  Skuteczne

                  <span className="block text-blue-600">
                    usuwanie pluskiew
                  </span>

                  <span className="block">
                    w Rzeszowie.
                  </span>

                </span>

              </h1>

            </div>

            {/* OPIS DESKTOP */}
            <p className="mt-6 hidden max-w-xl text-[19px] leading-relaxed text-slate-600 lg:block xl:text-[21px]">

              Zwalczamy pluskwy domowe w Rzeszowie
              i okolicach. Pomagamy mieszkańcom bloków,
              domów jednorodzinnych oraz właścicielom
              hoteli i apartamentów na wynajem.
              Zapewniamy szybkie terminy i pełną dyskrecję.

            </p>

            {/* CENA DESKTOP */}
            <div className="mt-6 hidden items-center gap-3 lg:flex">

              <span className="text-2xl font-extrabold text-blue-600">
                Od 400 zł
              </span>

              <span className="text-base font-medium text-slate-600">
                za zabieg
              </span>

              <span className="h-5 w-px bg-slate-300" />

              <span className="text-sm font-medium text-slate-500">
                Dwie wizyty od 800 zł
              </span>

            </div>

            {/* PRZYCISKI DESKTOP */}
            <div className="mt-7 hidden lg:flex lg:flex-row lg:flex-wrap lg:gap-4">

              <a
                href="tel:+48572512543"
                className="inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-center text-base font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-300 hover:bg-blue-500 xl:text-[17px]"
              >

                <Phone
                  size={20}
                  className="shrink-0"
                />

                Zadzwoń: 572 512 543

              </a>

              <a
                href="#cennik"
                className="inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-7 py-4 text-center font-semibold text-slate-700 transition-all duration-300 hover:border-blue-500 hover:text-blue-600 xl:text-[17px]"
              >

                Zobacz cennik

                <ArrowRight size={19} />

              </a>

            </div>

            {/* KORZYŚCI DESKTOP */}
            <div className="mt-7 hidden grid-cols-2 gap-x-5 gap-y-4 lg:grid">

              {benefits.map((item) => (

                <div
                  key={item}
                  className="flex items-start gap-2"
                >

                  <Check
                    size={17}
                    strokeWidth={2.5}
                    className="mt-0.5 shrink-0 text-blue-600"
                  />

                  <span className="text-sm font-medium text-slate-600 xl:text-[15px]">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

          {/* ================================== */}
          {/* ZDJĘCIE MOBILE I DESKTOP */}
          {/* ================================== */}

          <div className="relative w-full lg:max-w-[515px] lg:justify-self-center">

            <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg lg:rounded-[32px] lg:shadow-2xl">

              <Image
                src="/images/hero.png"
                alt="Pluskwa domowa, ślady ugryzień oraz technik podczas zabiegu odpluskwiania mieszkania"
                width={1199}
                height={1312}
                priority
                sizes="(max-width: 1023px) 100vw, 515px"
                className="block h-auto w-full object-contain"
              />

            </div>

            {/* EFEKTY TŁA */}
            <div className="pointer-events-none absolute -right-10 -top-10 hidden h-40 w-40 rounded-full bg-blue-500/10 blur-3xl lg:block" />

            <div className="pointer-events-none absolute -bottom-10 -left-10 hidden h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl lg:block" />

          </div>

          {/* ================================== */}
          {/* MOBILE */}
          {/* ================================== */}

          <div className="lg:hidden">

            {/* CENA MOBILE */}
            <div className="mb-4 flex flex-wrap items-center justify-center gap-2">

              <span className="text-xl font-extrabold text-blue-600">
                Od 400 zł
              </span>

              <span className="text-sm font-medium text-slate-600">
                za zabieg
              </span>

              <span className="h-4 w-px bg-slate-300" />

              <span className="text-xs font-medium text-slate-500">
                2 wizyty od 800 zł
              </span>

            </div>

            {/* TELEFON */}
            <a
              href="tel:+48572512543"
              className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-center text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
            >

              <Phone
                size={21}
                className="shrink-0"
              />

              Zadzwoń: 572 512 543

            </a>

            {/* INFORMACJA POD TELEFONEM */}
            <p className="mt-3 text-center text-xs font-medium text-slate-500">
              Bezpłatna wycena telefoniczna • Kontakt 24/7
            </p>

            {/* CENNIK MOBILE */}
            <a
              href="#cennik"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
            >

              Zobacz cennik odpluskwiania

              <ArrowRight size={17} />

            </a>

            {/* KORZYŚCI MOBILE */}
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-slate-200 pt-5 text-xs font-medium text-slate-600">

              {[
                "Dyskretna obsługa",
                "Szybkie terminy",
                "Dojazd w cenie zabiegu",
                "Specjalizacja w pluskwach",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-start gap-2"
                >

                  <Check
                    size={15}
                    strokeWidth={2.5}
                    className="shrink-0 text-blue-600"
                  />

                  <span>{item}</span>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* ================================== */}
        {/* OBSZAR DZIAŁANIA */}
        {/* ================================== */}

        <div
          id="obszar-dzialania"
          className="relative mt-6 w-full scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:mt-10 lg:px-8 lg:py-6"
        >

          <div className="mb-3 flex items-center gap-2">

            <MapPin
              size={17}
              className="shrink-0 text-blue-600"
            />

            <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Rzeszów i okolice
            </h2>

          </div>

          <p className="text-sm leading-7 text-slate-700 lg:text-base xl:text-[17px]">

            Wykonujemy zabiegi{" "}

            <strong className="font-semibold text-slate-900">
              usuwania pluskiew w Rzeszowie
            </strong>{" "}

            na terenie całego miasta, w tym na Nowym Mieście,
            Baranówce, Drabiniance, Pobitnie, Słocinie,
            Staromieściu, Zalesiu oraz osiedlach Projektant
            i Tysiąclecia. Dojeżdżamy również do Łańcuta,
            Głogowa Małopolskiego, Boguchwały, Tyczyna,
            Trzebowniska oraz pobliskich miejscowości.

          </p>

        </div>

      </div>

    </section>
  );
}