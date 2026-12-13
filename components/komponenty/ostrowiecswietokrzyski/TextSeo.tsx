"use client";
import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Pagination, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
const reviews = [
  [
    "Anna K.",
    "Szybka reakcja i pełen profesjonalizm. Problem z pluskwami zniknął po dwóch wizytach. Wszystko dokładnie wytłumaczone i wykonane bardzo sprawnie.",
  ],
  [
    "Marek P.",
    "Bardzo skuteczna usługa, wszystko dokładnie wytłumaczone. Polecam! Kontakt szybki, realizacja jeszcze szybsza i bez żadnych problemów.",
  ],
  [
    "Katarzyna W.",
    "Fachowe podejście i szybkie terminy. Wreszcie spokój w domu. Technik bardzo miły i dokładny w działaniu.",
  ],
  [
    "Tomasz G.",
    "Znają się na rzeczy, wszystko przebiegło sprawnie i bez stresu. Widać doświadczenie i dobre podejście do klienta.",
  ],
  [
    "Ewa R.",
    "Bardzo dobra komunikacja i skuteczność działania. 5/5! Na pewno skorzystam ponownie jeśli będzie taka potrzeba.",
  ],
  [
    "Piotr L.",
    "Problem z pluskwami rozwiązany w 100%. Polecam firmę. Szybko, konkretnie i bez zbędnych kosztów.",
  ],
  [
    "Monika S.",
    "Profesjonalna obsługa od początku do końca. Widać doświadczenie i pełne zaangażowanie w wykonanie usługi.",
  ],
  [
    "Jakub D.",
    "Szybko, konkretnie i skutecznie. Dokładnie tego oczekiwałem. Wszystko zrobione w umówionym terminie.",
  ],
  [
    "Natalia M.",
    "Bardzo dobre podejście do klienta i realne efekty działania. Wszystko zostało rozwiązane w jeden dzień.",
  ],
  [
    "Robert Z.",
    "Najlepsza firma DDD z jaką miałem kontakt. Zero problemów po zabiegu, pełna skuteczność i świetny kontakt.",
  ],
];
export default function TextSeo() {
  const ref = useRef<SwiperType | null>(null);
  const [playing, setPlaying] = useState(true);
  return (
    <section id="opinie" className="scroll-mt-20 bg-zinc-50 py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">
            Opinie klientów
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            Jak klienci oceniają{" "}
            <span className="text-blue-600">ZeroPluskiew.pl?</span>
          </h2>
          <p className="mt-4 leading-7 text-zinc-600">
            Planujesz odpluskwianie w Ostrowcu Świętokrzyskim? Zobacz, jak
            klienci opisują kontakt z nami i przebieg wizyt.
          </p>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={() => {
              const swiper = ref.current;
              if (!swiper || swiper.destroyed) return;
              if (playing) swiper.autoplay.stop();
              else swiper.autoplay.start();
              setPlaying(!playing);
            }}
            className="rounded-lg px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-50"
          >
            {playing ? "Wstrzymaj przewijanie" : "Wznów przewijanie"}
          </button>
        </div>
        <Swiper
          modules={[Autoplay, Pagination, A11y]}
          onSwiper={(swiper) => {
            ref.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1}
          loop
          grabCursor
          pagination={{ clickable: true }}
          a11y={{ paginationBulletMessage: "Przejdź do opinii {{index}}" }}
          autoplay={{
            delay: 6500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
          style={{ paddingBottom: 48, paddingTop: 12 }}
        >
          {reviews.map(([name, text]) => (
            <SwiperSlide style={{ height: "auto" }} key={name}>
              <figure className="flex h-full min-h-[300px] flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-blue-600 lg:p-8">
                <span
                  role="img"
                  aria-label="5 na 5 gwiazdek"
                  className="mb-4 text-xl tracking-wider text-yellow-400"
                >
                  ★★★★★
                </span>
                <blockquote className="flex-1 leading-7 text-zinc-600">
                  „{text}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 font-semibold text-slate-900">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white"
                  >
                    {name[0]}
                  </span>
                  {name}
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
