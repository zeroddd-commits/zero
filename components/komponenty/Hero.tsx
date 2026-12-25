"use client";

import { useId, useRef, useState } from "react";
import { Camera, ChevronRight, Copy, Mail, MessageCircle, MessageSquare, Phone, X } from "lucide-react";
import Link from "next/link";

const email = "kontakt@zeropluskiew.pl";
const phone = "+48572512543";
// TODO: Przed publikacją podmień oba przykładowe linki.
const whatsappUrl = "https://example.com/whatsapp";
const messengerUrl = "https://example.com/messenger";
const displayPhone = "572 512 543";

const channels = [
  {
    label: "WhatsApp",
    href: whatsappUrl,
    icon: MessageCircle,
    color: "bg-green-50 text-green-700",
  },
  {
    label: "Messenger",
    href: messengerUrl,
    icon: MessageCircle,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    label: "MMS",
    href: `sms:${phone}`,
    icon: MessageSquare,
    color: "bg-sky-50 text-sky-700",
    detail: displayPhone,
  },
  {
    label: "E-mail",
    detail: email,
    href: `mailto:${email}?subject=${encodeURIComponent("Czy to pluskwa? Zdjęcie owada")}`,
    icon: Mail,
    color: "bg-blue-50 text-blue-700",
  },
];

function ContactButtons() {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [copyStatus, setCopyStatus] = useState("");

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(phone);
      setCopyStatus("Skopiowano numer");
    } catch {
      setCopyStatus("Zaznacz i skopiuj numer");
    }
  }

  return (
    <>
      <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap">
        <a
          href={`tel:${phone}`}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-4 text-lg font-bold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700 lg:flex-1 lg:text-base xl:px-6 xl:text-[17px]"
        >
          <Phone size={20} aria-hidden="true" />
          Zadzwoń: {displayPhone}
        </a>
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-4 font-semibold text-blue-700 transition hover:border-blue-500 hover:bg-blue-50 lg:flex-1 xl:px-6 xl:text-[17px]"
        >
          <Camera size={21} aria-hidden="true" />
          Wyślij zdjęcie owada
        </button>
      </div>
      <div className="mt-3 text-center text-sm text-slate-600 lg:text-left">
        <p>Nie wiesz, czy to pluskwa? Pomożemy Ci ją rozpoznać.</p>
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center py-2 text-slate-500 hover:text-blue-700 hover:underline"
        >
          <Mail size={15} className="shrink-0" aria-hidden="true" />
          <span style={{ marginInlineStart: 10 }}>{email}</span>
        </a>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={`${titleId}-description`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onClose={() => setCopyStatus("")}
        style={{
          position: "fixed",
          inset: "50% auto auto 50%",
          margin: 0,
          transform: "translate(-50%, -50%)",
          boxSizing: "border-box",
          width: "min(390px, calc(100% - 2rem))",
          height: "fit-content",
          maxHeight: "90dvh",
        }}
        className="overflow-y-auto overscroll-contain rounded-3xl border border-slate-100 bg-white p-0 text-left text-slate-900 shadow-xl backdrop:bg-slate-950/30 backdrop:backdrop-blur-sm"
      >
        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 id={titleId} className="text-xl font-bold">Wyślij zdjęcie owada</h2>
            <button
              type="button"
              aria-label="Zamknij"
              onClick={() => dialog.current?.close()}
              className="cursor-pointer rounded-full p-2 text-slate-500 hover:bg-slate-100"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <p id={`${titleId}-description`} className="mb-5 mt-2 text-sm leading-6 text-slate-600">
            Wyślij wyraźne zdjęcie owada z bliska. Pomożemy Ci ocenić, czy to pluskwa.
          </p>
          <div className="grid gap-2">
            {channels.map(({ label, href, icon: Icon, color, detail }) => (
              <div key={label} className="flex items-center rounded-xl border border-slate-200 transition-colors hover:border-blue-200 hover:bg-blue-50/50">
                <a
                  href={href}
                  onClick={() => dialog.current?.close()}
                  className={`min-w-0 flex-1 items-center gap-3 rounded-xl p-3 text-sm font-semibold ${label === "MMS" ? "flex lg:hidden" : "flex"}`}
                >
                  <span className={`shrink-0 rounded-xl p-2 ${color}`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    {label}
                    {detail && <span className="block break-words text-xs font-normal text-slate-600">{detail}</span>}
                  </span>
                  <ChevronRight className="ml-auto shrink-0 text-slate-400" size={17} aria-hidden="true" />
                </a>
                {label === "MMS" && (
                  <div className="hidden w-full items-center gap-3 p-3 lg:flex">
                    <span className={`rounded-xl p-2 ${color}`}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <div className="text-sm font-semibold">
                      MMS
                      <span className="block select-all text-sm font-normal text-slate-600">{displayPhone}</span>
                    </div>
                    <button
                      type="button"
                      onClick={copyNumber}
                      className="ml-auto flex cursor-pointer items-center gap-1 rounded-lg px-2 py-2 text-xs font-medium text-blue-700 hover:bg-blue-100"
                    >
                      <Copy size={15} aria-hidden="true" />
                      Kopiuj
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
          <p role="status" className="mt-2 text-center text-xs text-slate-600 empty:hidden">{copyStatus}</p>
          <div className="mt-4 border-t border-slate-200 pt-4 text-center text-sm leading-5 text-slate-600">
            <p className="font-semibold text-slate-900">Nie masz zdjęcia? Nie szkodzi.</p>
            <p className="mt-1">Możemy przyjechać i sprawdzić na miejscu, czy w mieszkaniu są pluskwy.</p>
            <a
              href={`tel:${phone}`}
              className="mt-1 inline-flex min-h-11 items-center gap-2 font-semibold text-blue-700 hover:underline"
            >
              <Phone size={16} aria-hidden="true" />
              Zadzwoń: {displayPhone}
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}

const cities = [
  { name: "Rzeszowie", slug: "rzeszow" },
  { name: "Stalowej Woli", slug: "stalowawola" },
  { name: "Sandomierzu", slug: "sandomierz" },
  { name: "Lublinie", slug: "lublin" },
  { name: "Kraśniku", slug: "krasnik" },
  {
    name: "Ostrowcu Świętokrzyskim",
    slug: "ostrowiecswietokrzyski",
  },
  { name: "Biłgoraju", slug: "bilgoraj" },
  { name: "Tarnobrzegu", slug: "tarnobrzeg" },
  { name: "Leżajsku", slug: "lezajsk" },
  { name: "Nisku", slug: "nisko" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white lg:flex lg:min-h-[calc(100svh-80px)] lg:items-center">

      {/* TŁO */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.08),transparent_40%)]" />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.08),transparent_40%)]" />

      <div className="relative mx-auto w-full max-w-7xl px-5 py-6 sm:px-6 lg:px-8 lg:py-10 xl:py-14">

        {/* GŁÓWNA SEKCJA */}
        <div className="grid items-center gap-y-5 lg:grid-cols-[1.15fr_1fr] lg:gap-x-14 lg:gap-y-0">

          {/* LEWA KOLUMNA */}
          <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:justify-center">

            {/* NAGŁÓWEK */}
            <div className="text-center lg:text-left">

              <h1 className="text-[30px] font-black leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-[46px] lg:leading-[1.13] xl:text-[54px]">

                {/* NAGŁÓWEK MOBILE */}
                <span className="block lg:hidden">

                  <span className="block whitespace-nowrap text-[clamp(20px,6.6vw,32px)] text-slate-900">
                    Dezynsekcja – skuteczne
                  </span>

                  <span className="block text-[clamp(23px,7vw,34px)] text-blue-600">
                    usuwanie pluskiew.
                  </span>

                </span>

                {/* NAGŁÓWEK DESKTOP */}
                <span className="hidden lg:block">
                  Skuteczne

                  <span className="block text-blue-600">
                    usuwanie pluskiew.
                  </span>

                  <span className="block whitespace-nowrap text-slate-900 lg:text-[36px] xl:text-[47px]">
                    Odzyskaj spokojny sen.
                  </span>

                </span>

              </h1>

            </div>

            {/* OPIS DESKTOP */}
            <p className="mt-6 hidden max-w-xl text-[19px] leading-relaxed text-slate-600 lg:block xl:text-[21px]">
              Specjalizujemy się wyłącznie w zwalczaniu pluskiew
              domowych. Odpluskwiamy mieszkania, domy, hotele oraz
              obiekty firmowe.
            </p>

            {/* ================================== */}
            {/* CENA DESKTOP */}
            {/* ================================== */}

            <div className="mt-6 hidden lg:block">

              <a
                href="#cennik"
                aria-label="Od 400 zł za zabieg, dwie wizyty od 800 zł. Zobacz pełny cennik"
                className="group inline-flex items-center gap-5 rounded-lg"
              >

                {/* CENA ZA ZABIEG */}
                <div className="flex items-baseline gap-2">

                  <span className="text-2xl font-extrabold tracking-tight text-blue-600 transition-colors group-hover:text-blue-700 xl:text-[28px]">
                    Od 400 zł
                  </span>

                  <span className="text-[15px] font-medium text-slate-500">
                    / zabieg
                  </span>

                </div>

                {/* SEPARATOR */}
                <div className="h-6 w-px bg-slate-300" />

                {/* CENA ZA DWIE WIZYTY */}
                <span className="text-[15px] font-medium text-slate-600 transition-colors group-hover:text-blue-600 xl:text-base">
                  Dwie wizyty od{" "}
                  <strong className="font-bold text-slate-800">
                    800 zł
                  </strong>
                </span>

              </a>

            </div>

            <div className="mt-6 hidden lg:block">
              <ContactButtons />
            </div>

            {/* KORZYŚCI DESKTOP */}
            <div className="mt-7 hidden grid-cols-2 gap-x-5 gap-y-4 text-sm font-medium text-slate-600 lg:grid xl:text-[15px]">

              <span>
                ✓ Darmowa wycena telefoniczna
              </span>

              <span>
                ✓ Dyskretny, nieoznakowany samochód
              </span>

              <span>
                ✓ Profesjonalne metody zwalczania
              </span>

              <span>
                ✓ Kontakt telefoniczny 24/7
              </span>

            </div>

          </div>

          {/* ================================== */}
          {/* ZDJĘCIE – MOBILE I DESKTOP */}
          {/* ================================== */}

          <div className="relative w-full lg:max-w-[515px] lg:justify-self-center">

            <div className="relative z-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg lg:rounded-[32px] lg:shadow-2xl">

              <img
                src="/images/hero.png"
                alt="Pluskwa domowa, ślady ugryzień oraz profesjonalny zabieg odpluskwiania"
                className="block h-auto w-full object-contain"
                width={1199}
                height={1312}
                fetchPriority="high"
              />

            </div>

            {/* EFEKTY TŁA */}
            <div className="pointer-events-none absolute -right-10 -top-10 hidden h-40 w-40 rounded-full bg-blue-500/10 blur-3xl lg:block" />

            <div className="pointer-events-none absolute -bottom-10 -left-10 hidden h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl lg:block" />

          </div>

          {/* ================================== */}
          {/* CENA I CTA – MOBILE */}
          {/* ================================== */}

          <div className="lg:hidden">

            {/* CENA MOBILE */}
            <a
              href="#cennik"
              aria-label="Od 400 zł za zabieg, dwie wizyty od 800 zł. Zobacz pełny cennik"
              className="mb-4 flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1"
            >

              <div className="flex items-baseline gap-1.5">

                <span className="whitespace-nowrap text-[clamp(19px,5.5vw,25px)] font-extrabold tracking-tight text-blue-600">
                  Od 400 zł
                </span>

                <span className="whitespace-nowrap text-xs font-medium text-slate-500 sm:text-sm">
                  / zabieg
                </span>

              </div>

              {/* SEPARATOR */}
              <div className="h-5 w-px bg-slate-300" />

              <span className="whitespace-nowrap text-xs font-medium text-slate-600 sm:text-sm">
                2 wizyty od{" "}
                <strong className="font-bold text-slate-800">
                  800 zł
                </strong>
              </span>

            </a>

            <ContactButtons />
            <p className="text-center text-xs font-medium text-slate-500">
              Bezpłatna wycena • Kontakt 24/7
            </p>

            {/* KORZYŚCI MOBILE */}
            <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-slate-200 pt-5 text-xs font-medium text-slate-600">

              {[
                "Dyskretna obsługa",
                "Szybkie terminy",
                "Profesjonalne metody",
                "Specjalizacja w pluskwach",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-start gap-2"
                >

                  <span className="font-bold text-blue-600">
                    ✓
                  </span>

                  <span>{item}</span>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* ================================== */}
        {/* OBSŁUGIWANY OBSZAR */}
        {/* ================================== */}

        <div className="relative mt-6 w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:mt-12 lg:px-8 lg:py-7">

          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Obsługiwany obszar
          </p>

          <p className="text-sm leading-7 text-slate-700 lg:text-base xl:text-[17px]">

            Świadczymy usługi usuwania pluskiew w{" "}

            {cities.map((city, index) => (

              <span key={city.slug}>

                <Link
                  href={`/pluskwy/${city.slug}`}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {city.name}
                </Link>

                {index < cities.length - 1 ? ", " : " "}

              </span>

            ))}

            oraz okolicznych miejscowościach. Zapewniamy szybki
            dojazd, dyskretną obsługę oraz profesjonalne
            odpluskwianie.

          </p>

        </div>

      </div>

    </section>
  );
}
