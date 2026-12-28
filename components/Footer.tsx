import ZpSectionLink from "./ZpSectionLink";
import Link from "next/link";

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

export default function Footer() {
  return (
    <footer className="bg-zinc-950 pb-10 pt-16 text-zinc-400">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="text-xl font-bold text-white transition hover:text-blue-400"
            >
              ZeroPluskiew.pl
            </Link>
            <p className="mt-4 text-sm leading-6">
              Specjalizujemy się w usuwaniu pluskiew domowych. Dyskretnie
              przeprowadzamy zabiegi w mieszkaniach, domach, hotelach
              i lokalach firmowych.
            </p>
            <p className="mt-6 text-sm font-medium text-zinc-300">
              Odbieramy telefony 24/7, również w weekendy.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-white">Kontakt</h2>
            <address className="space-y-4 text-sm not-italic">
              <div>
                <p>Telefon</p>
                <a
                  href="tel:+48531774225"
                  className="mt-1 inline-block font-semibold text-blue-400 transition hover:text-blue-300"
                >
                  +48 531 774 225
                </a>
              </div>
              <div>
                <p>E-mail</p>
                <a
                  href="mailto:kontakt@zeropluskiew.pl"
                  className="mt-1 inline-block break-all text-blue-400 transition hover:text-blue-300"
                >
                  kontakt@zeropluskiew.pl
                </a>
              </div>
              <Link
                href="/kontakt"
                className="inline-block text-zinc-300 underline underline-offset-4 hover:text-white"
              >
                Przejdź do strony kontaktowej
              </Link>
            </address>
          </div>

          <nav aria-labelledby="footer-cities">
            <h2 id="footer-cities" className="mb-4 text-lg font-semibold text-white">
              Gdzie usuwamy pluskwy?
            </h2>
            <p className="mb-4 text-sm leading-6">
              Dojeżdżamy do klientów w wybranych miejscowościach województw
              podkarpackiego, lubelskiego i świętokrzyskiego.
            </p>
            <ul className="flex flex-wrap gap-2 text-sm">
              {cities.map((city) => (
                <li key={city.slug}>
                  <Link
                    href={`/pluskwy/${city.slug}`}
                    className="inline-block rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 transition hover:border-blue-500 hover:bg-zinc-800 hover:text-white"
                  >
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6">
              Mieszkasz w okolicy? Zadzwoń i zapytaj o dojazd.
            </p>
          </nav>

          <div>
            <h2 className="mb-4 text-lg font-semibold text-white">
              Ile kosztuje odpluskwianie?
            </h2>
            <p className="text-sm leading-6">
              Podaj miejscowość, metraż i liczbę pokoi, w których widać ślady
              pluskiew. Sprawdzimy najbliższy termin i podamy cenę zabiegu
              z dojazdem.
            </p>
            <a
              href="tel:+48531774225"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-blue-700"
            >
              Zadzwoń: 531 774 225
            </a>
            <p className="mt-4 text-xs leading-5">
              Wycena telefoniczna jest bezpłatna i do niczego nie zobowiązuje.
            </p>
          </div>
        </div>

        <div className="my-10 h-px bg-zinc-800" />
        <div className="flex flex-col justify-between gap-4 text-xs md:flex-row">
          <p>
            © {new Date().getFullYear()} ZeroPluskiew.pl. Wszelkie prawa zastrzeżone.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            <ZpSectionLink className="hover:text-white" href="/#cennik">Cennik</ZpSectionLink>
            <ZpSectionLink className="hover:text-white" href="/#faq">Pytania i odpowiedzi</ZpSectionLink>
            <Link className="hover:text-white" href="/uslugi/dlafirm">Dla firm</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
