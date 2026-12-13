"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  BookOpen,
  Menu,
  X,
} from "lucide-react";

const pluskwyCities = [
  {
    name: "Stalowa Wola",
    href: "/pluskwy/stalowawola",
  },
  {
    name: "Nisko",
    href: "/pluskwy/nisko",
  },
  {
    name: "Lublin",
    href: "/pluskwy/lublin",
  },
  {
    name: "Rzeszów",
    href: "/pluskwy/rzeszow",
  },
  {
    name: "Kraśnik",
    href: "/pluskwy/krasnik",
  },
  {
    name: "Ostrowiec Świętokrzyski",
    href: "/pluskwy/ostrowiecswietokrzyski",
  },
  {
    name: "Tarnobrzeg",
    href: "/pluskwy/tarnobrzeg",
  },
  {
    name: "Sandomierz",
    href: "/pluskwy/sandomierz",
  },
  {
    name: "Leżajsk",
    href: "/pluskwy/lezajsk",
  },
  {
    name: "Biłgoraj",
    href: "/pluskwy/bilgoraj",
  },
];

const poradnik = [
  {
    name: "Jak szybko pozbyć się pluskiew domowych?",
    href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
  },
  {
    name: "Pluskwy w domu – co robić?",
    href: "/poradnik/pluskwy-w-domu-co-robic",
  },
  {
    name: "Jak sprawdzić, czy są pluskwy w łóżku?",
    href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
  },
  {
    name: "Ugryzienia pluskwy – jak wyglądają?",
    href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
  },
  {
    name: "Pluskwy – objawy obecności",
    href: "/poradnik/pluskwy-objawy-obecnosci",
  },
];

const links = [
  {
    name: "Dla firm",
    href: "/uslugi/dlafirm",
  },
  {
    name: "FAQ",
    href: "/#faq",
  },
  {
    name: "Kontakt",
    href: "/kontakt",
  },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [openMobileSection, setOpenMobileSection] =
    useState<string | null>(null);

  const [desktopMenu, setDesktopMenu] =
    useState<string | null>(null);

  const toggleMobileSection = (section: string) => {
    setOpenMobileSection((prev) =>
      prev === section ? null : section
    );
  };

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setOpenMobileSection(null);
    setDesktopMenu(null);
  };

  const container =
    "mx-auto w-full max-w-7xl px-6 lg:px-10";

  const desktopLink =
    "relative shrink-0 whitespace-nowrap text-[15px] font-medium text-slate-700 transition-colors hover:text-blue-600 after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-blue-500 after:transition-all hover:after:w-full";

  const mobileLink =
    "rounded-lg px-3 py-3 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-600";

  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-200 bg-white"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMenus();
        }
      }}
    >
      <div className={container}>

        <div className="flex h-16 items-center justify-between gap-4 xl:grid xl:grid-cols-[1fr_auto_1fr]">

          {/* ================================== */}
          {/* LOGO */}
          {/* ================================== */}

          <Link
            href="/"
            onClick={closeMenus}
            className="flex shrink-0 items-center gap-2 whitespace-nowrap xl:-ml-4 xl:justify-self-start"
          >

            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white">

              <img
                src="/images/logopluskwyrzeszow.png"
                alt="ZeroPluskiew.pl"
                className="h-full w-full object-contain"
              />

            </div>

            <div>

              <div className="text-base font-semibold text-slate-900">
                ZeroPluskiew.pl
              </div>

              <div className="text-xs text-slate-500">
                Skuteczne usuwanie pluskiew.
              </div>

            </div>

          </Link>


          {/* ================================== */}
          {/* MENU DESKTOPOWE */}
          {/* ================================== */}

          <nav
            aria-label="Menu główne"
            className="relative z-10 hidden items-center justify-center gap-4 whitespace-nowrap xl:flex 2xl:gap-6"
          >

            <Link
              href="/"
              onClick={closeMenus}
              className={desktopLink}
            >
              Strona główna
            </Link>


            {/* ================================== */}
            {/* OBSZAR DZIAŁANIA */}
            {/* ================================== */}

            <div
              className="relative shrink-0"
              onMouseEnter={() =>
                setDesktopMenu("cities")
              }
              onMouseLeave={() =>
                setDesktopMenu(null)
              }
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget
                  )
                ) {
                  setDesktopMenu(null);
                }
              }}
            >

              <button
                type="button"
                aria-expanded={desktopMenu === "cities"}
                aria-controls="desktop-cities"
                onClick={() =>
                  setDesktopMenu((prev) =>
                    prev === "cities" ? null : "cities"
                  )
                }
                className={`flex items-center gap-2 text-[15px] font-medium transition-colors ${
                  desktopMenu === "cities"
                    ? "text-blue-600"
                    : "text-slate-700 hover:text-blue-600"
                }`}
              >

                Obszar działania

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    desktopMenu === "cities"
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>


              {/* DROPDOWN MIAST */}

              <div
                id="desktop-cities"
                className={`absolute left-0 top-full w-80 pt-3 transition-all duration-200 ${
                  desktopMenu === "cities"
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-1 opacity-0"
                }`}
              >

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

                  {/* NAGŁÓWEK MENU */}

                  <div className="border-b border-slate-100 bg-slate-50 px-4 py-4">

                    <div className="flex items-center gap-2">

                      <MapPin
                        size={17}
                        className="shrink-0 text-blue-600"
                      />

                      <p className="text-sm font-bold text-slate-900">
                        Obszar działania
                      </p>

                    </div>

                    <p className="mt-1 whitespace-normal text-xs leading-5 text-slate-500">
                      Usuwanie pluskiew w Twoim mieście
                    </p>

                  </div>


                  {/* LISTA MIAST */}

                  <div className="max-h-[65vh] overflow-y-auto p-2">

                    {pluskwyCities.map((city) => (
                      <Link
                        key={city.href}
                        href={city.href}
                        onClick={closeMenus}
                        className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                      >

                        <span className="flex items-center gap-3">

                          <MapPin
                            size={15}
                            className="shrink-0 text-blue-600"
                          />

                          <span className="whitespace-normal">
                            {city.name}
                          </span>

                        </span>

                        <ChevronRight
                          size={15}
                          className="shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600"
                        />

                      </Link>
                    ))}

                  </div>


                  {/* STOPKA MENU */}

                  <div className="border-t border-slate-100 bg-slate-50 px-4 py-3">

                    <p className="whitespace-normal text-xs leading-5 text-slate-500">
                      Obsługujemy również okoliczne
                      miejscowości.
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* ================================== */}
            {/* PORADNIK */}
            {/* ================================== */}

            <div
              className="relative shrink-0"
              onMouseEnter={() =>
                setDesktopMenu("poradnik")
              }
              onMouseLeave={() =>
                setDesktopMenu(null)
              }
              onBlur={(event) => {
                if (
                  !event.currentTarget.contains(
                    event.relatedTarget
                  )
                ) {
                  setDesktopMenu(null);
                }
              }}
            >

              <button
                type="button"
                aria-expanded={
                  desktopMenu === "poradnik"
                }
                aria-controls="desktop-poradnik"
                onClick={() =>
                  setDesktopMenu((prev) =>
                    prev === "poradnik"
                      ? null
                      : "poradnik"
                  )
                }
                className={`flex items-center gap-2 text-[15px] font-medium transition-colors ${
                  desktopMenu === "poradnik"
                    ? "text-blue-600"
                    : "text-slate-700 hover:text-blue-600"
                }`}
              >

                Poradnik

                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${
                    desktopMenu === "poradnik"
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>


              {/* DROPDOWN PORADNIKA */}

              <div
                id="desktop-poradnik"
                className={`absolute left-0 top-full w-96 pt-3 transition-all duration-200 ${
                  desktopMenu === "poradnik"
                    ? "visible translate-y-0 opacity-100"
                    : "invisible -translate-y-1 opacity-0"
                }`}
              >

                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">

                  {/* NAGŁÓWEK */}

                  <div className="border-b border-slate-100 bg-slate-50 px-4 py-4">

                    <div className="flex items-center gap-2">

                      <BookOpen
                        size={18}
                        className="text-blue-600"
                      />

                      <p className="text-sm font-bold text-slate-900">
                        Poradnik o pluskwach
                      </p>

                    </div>

                    <p className="mt-1 whitespace-normal text-xs leading-5 text-slate-500">
                      Rozpoznawanie, zwalczanie i profilaktyka
                    </p>

                  </div>


                  {/* ARTYKUŁY */}

                  <div className="max-h-[65vh] overflow-y-auto p-2">

                    {poradnik.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeMenus}
                        className="group flex items-center justify-between gap-3 rounded-lg px-3 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                      >

                        <span className="flex items-center gap-3">

                          <BookOpen
                            size={16}
                            className="shrink-0 text-blue-600"
                          />

                          <span className="whitespace-normal leading-5">
                            {item.name}
                          </span>

                        </span>

                        <ChevronRight
                          size={15}
                          className="shrink-0 text-slate-300 transition-all group-hover:translate-x-1 group-hover:text-blue-600"
                        />

                      </Link>
                    ))}

                  </div>

                </div>

              </div>

            </div>


            {/* ================================== */}
            {/* DLA FIRM + FAQ */}
            {/* ================================== */}

            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenus}
                className={desktopLink}
              >
                {link.name}
              </Link>
            ))}

          </nav>


          {/* ================================== */}
          {/* CTA DESKTOP */}
          {/* ================================== */}

          <Link
            href="/#cennik"
            onClick={closeMenus}
            className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 xl:inline-flex xl:justify-self-end"
          >
            ZOBACZ CENY
          </Link>


          {/* ================================== */}
          {/* HAMBURGER */}
          {/* ================================== */}

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
              setOpenMobileSection(null);
            }}
            aria-label={
              mobileMenuOpen
                ? "Zamknij menu"
                : "Otwórz menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 xl:hidden"
          >

            {mobileMenuOpen ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}

          </button>

        </div>

      </div>


      {/* ================================== */}
      {/* MENU MOBILNE */}
      {/* ================================== */}

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-white transition-all duration-300 xl:hidden ${
          mobileMenuOpen
            ? "visible max-h-[85dvh] overflow-y-auto border-t border-slate-200 opacity-100"
            : "invisible max-h-0 opacity-0"
        }`}
      >

        <nav
          aria-label="Menu mobilne"
          className="flex flex-col gap-1 px-4 py-4"
        >

          {/* STRONA GŁÓWNA */}

          <Link
            href="/"
            onClick={closeMenus}
            className={mobileLink}
          >
            Strona główna
          </Link>


          {/* ================================== */}
          {/* OBSZAR DZIAŁANIA – MOBILE */}
          {/* ================================== */}

          <div className="border-b border-slate-100">

            <button
              type="button"
              onClick={() =>
                toggleMobileSection("cities")
              }
              aria-expanded={
                openMobileSection === "cities"
              }
              aria-controls="mobile-cities"
              className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                openMobileSection === "cities"
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              }`}
            >

              Obszar działania

              <ChevronDown
                size={17}
                className={`transition-transform duration-200 ${
                  openMobileSection === "cities"
                    ? "rotate-180"
                    : ""
                }`}
              />

            </button>


            {/* MIASTA */}

            <div
              id="mobile-cities"
              className={`overflow-hidden transition-all duration-300 ${
                openMobileSection === "cities"
                  ? "visible max-h-[700px] pb-3 opacity-100"
                  : "invisible max-h-0 opacity-0"
              }`}
            >

              <p className="px-4 pb-2 pt-4 text-xs font-medium text-slate-400">
                Usuwanie pluskiew w Twoim mieście
              </p>

              <div className="grid gap-1 sm:grid-cols-2">

                {pluskwyCities.map((city) => (
                  <Link
                    key={city.href}
                    href={city.href}
                    onClick={closeMenus}
                    className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                  >

                    <MapPin
                      size={16}
                      className="shrink-0 text-blue-600"
                    />

                    {city.name}

                  </Link>
                ))}

              </div>

            </div>

          </div>


          {/* ================================== */}
          {/* PORADNIK – MOBILE */}
          {/* ================================== */}

          <div className="border-b border-slate-100">

            <button
              type="button"
              onClick={() =>
                toggleMobileSection("poradnik")
              }
              aria-expanded={
                openMobileSection === "poradnik"
              }
              aria-controls="mobile-poradnik"
              className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-[15px] font-medium transition-colors ${
                openMobileSection === "poradnik"
                  ? "bg-blue-50 text-blue-600"
                  : "text-slate-700 hover:bg-slate-50 hover:text-blue-600"
              }`}
            >

              Poradnik

              <ChevronDown
                size={17}
                className={`transition-transform duration-200 ${
                  openMobileSection === "poradnik"
                    ? "rotate-180"
                    : ""
                }`}
              />

            </button>


            {/* ARTYKUŁY */}

            <div
              id="mobile-poradnik"
              className={`flex flex-col overflow-hidden transition-all duration-300 ${
                openMobileSection === "poradnik"
                  ? "visible max-h-[600px] pb-3 opacity-100"
                  : "invisible max-h-0 opacity-0"
              }`}
            >

              {poradnik.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium leading-6 text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-600"
                >

                  <BookOpen
                    size={17}
                    className="shrink-0 text-blue-600"
                  />

                  {item.name}

                </Link>
              ))}

            </div>

          </div>


          {/* ================================== */}
          {/* DLA FIRM + FAQ – MOBILE */}
          {/* ================================== */}

          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenus}
              className={mobileLink}
            >
              {link.name}
            </Link>
          ))}


          {/* ================================== */}
          {/* CTA MOBILE */}
          {/* ================================== */}

          <Link
            href="/#cennik"
            onClick={closeMenus}
            className="mt-3 rounded-xl bg-blue-600 px-5 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            ZOBACZ CENY
          </Link>

        </nav>

      </div>

    </header>
  );
}