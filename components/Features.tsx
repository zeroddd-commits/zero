import Link from "next/link";
import {
  House,
  Hotel,
  Building2,
  ArrowRight,
} from "lucide-react";

export default function Services() {
  const services = [
{
  title: "Odpluskwianie mieszkań i domów",
  description:
    "Profesjonalne usuwanie pluskiew z mieszkań, domów jednorodzinnych oraz apartamentów. Dobieramy metody zwalczania do indywidualnych warunków i skali problemu.",
  icon: House,
  href: "/#cennik",
},
    {
      title: "Odpluskwianie hoteli",
      description:
        "Dyskretne zwalczanie pluskiew w hotelach, hostelach, pensjonatach i obiektach noclegowych, z uwzględnieniem specyfiki ich funkcjonowania.",
      icon: Hotel,
      href: "/uslugi/dlafirm",
    },
    {
      title: "Usuwanie pluskiew dla firm",
      description:
        "Profesjonalne odpluskwianie obiektów firmowych, lokali użytkowych i budynków instytucji. Indywidualne podejście do każdego zlecenia.",
      icon: Building2,
      href: "/uslugi/dlafirm",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl font-bold text-zinc-900">
            Komu pomagamy w zwalczaniu pluskiew?
          </h2>

          <p className="mt-3 text-base leading-7 text-zinc-600">
            Specjalizujemy się w zwalczaniu pluskiew domowych.
            Realizujemy zabiegi odpluskwiania dla klientów
            indywidualnych, firm oraz obiektów noclegowych.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <Link
                key={service.title}
                href={service.href}
                className="group flex h-full flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-600 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <Icon size={22} />
                </div>

                <h3 className="text-lg font-semibold text-zinc-900 transition-colors group-hover:text-blue-600">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-600">
                  {service.description}
                </p>

                <div className="mt-auto flex items-center gap-2 pt-5 text-sm font-medium text-blue-600">
                  Zobacz szczegóły

                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}