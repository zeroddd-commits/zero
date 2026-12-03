import Link from "next/link";

export default function Footer() {
  const cities = [
    { name: "Rzeszów", slug: "rzeszow" },
    { name: "Stalowa Wola", slug: "stalowawola" },
    { name: "Sandomierz", slug: "sandomierz" },
    { name: "Lublin", slug: "lublin" },
    { name: "Kraśnik", slug: "krasnik" },
    { name: "Ostrowiec Świętokrzyski", slug: "ostrowiecswietokrzyski" },
    { name: "Biłgoraj", slug: "bilgoraj" },
    { name: "Tarnobrzeg", slug: "tarnobrzeg" },
    { name: "Leżajsk", slug: "lezajsk" },
    { name: "Nisko", slug: "nisko" },
  ];

  return (
    <footer className="bg-zinc-950 pb-10 pt-16 text-zinc-400">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* GRID 4 SEKCJE */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* 1. FIRMA */}
          <div>
            <Link
              href="/"
              className="text-xl font-bold text-white transition hover:text-blue-400"
            >
              ZeroPluskiew.pl
            </Link>

            <p className="mt-4 text-sm leading-6 text-zinc-400">
              Specjalizujemy się wyłącznie w profesjonalnym
              usuwaniu pluskiew domowych. Odpluskwiamy mieszkania,
              domy, hotele oraz obiekty firmowe. Działamy szybko,
              skutecznie i z zachowaniem pełnej dyskrecji.
            </p>

            <div className="mt-6 text-sm">
              <p className="text-zinc-500">
                Dostępność telefoniczna
              </p>

              <p className="mt-1 font-medium text-zinc-300">
                24/7 – również w weekendy
              </p>
            </div>
          </div>

          {/* 2. DANE KONTAKTOWE */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">
              Dane kontaktowe
            </h4>

            <div className="space-y-4 text-sm">

              <div>
                <p className="text-zinc-500">Adres</p>

                <p className="mt-1 leading-6 text-zinc-300">
                  ul. Techniczna 12
                  <br />
                  37-450 Stalowa Wola
                </p>
              </div>

              <div>
                <p className="text-zinc-500">Telefon</p>

                <a
                  href="tel:+48572512543"
                  className="mt-1 inline-block font-semibold text-blue-400 transition hover:text-blue-300"
                >
                  +48 572 512 543
                </a>
              </div>

              <div>
                <p className="text-zinc-500">E-mail</p>

                <a
                  href="mailto:kontakt@zeropluskiew.pl"
                  className="mt-1 inline-block text-blue-400 transition hover:text-blue-300"
                >
                  kontakt@zeropluskiew.pl
                </a>
              </div>

            </div>
          </div>

          {/* 3. MIASTA – LINKOWANIE LOKALNE SEO */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">
              Gdzie usuwamy pluskwy?
            </h4>

            <div className="flex flex-wrap gap-2 text-sm">
              {cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/pluskwy/${city.slug}`}
                  title={`Usuwanie pluskiew – ${city.name}`}
                  className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 transition hover:border-blue-500 hover:bg-zinc-800 hover:text-white"
                >
                  {city.name}
                </Link>
              ))}
            </div>

            <p className="mt-5 text-xs leading-5 text-zinc-500">
              oraz w okolicznych miejscowościach na terenie
              województwa podkarpackiego, lubelskiego
              i świętokrzyskiego.
            </p>
          </div>

          {/* 4. CTA */}
          <div>
            <h4 className="mb-4 text-lg font-semibold text-white">
              Masz problem z pluskwami?
            </h4>

            <p className="text-sm leading-6">
              Nie czekaj, aż problem się rozprzestrzeni.
              Skontaktuj się z nami, poznaj koszt odpluskwiania
              i ustal najbliższy dostępny termin zabiegu.
            </p>

            <a
              href="tel:+48572512543"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-500"
            >
              Zadzwoń: 572 512 543
            </a>

            <p className="mt-4 text-xs text-zinc-500">
              Bezpłatna wycena telefoniczna bez zobowiązań.
            </p>
          </div>

        </div>

        {/* SEPARATOR */}
        <div className="my-10 h-px bg-zinc-800" />

        {/* DOLNA CZĘŚĆ STOPKI */}
        <div className="flex flex-col justify-between gap-4 text-xs text-zinc-500 md:flex-row">

          <p>
            © {new Date().getFullYear()} ZeroPluskiew.pl.
            Wszelkie prawa zastrzeżone.
          </p>

          <p>
            Usuwanie pluskiew • Odpluskwianie • Zwalczanie pluskiew domowych
          </p>

        </div>

      </div>
    </footer>
  );
}