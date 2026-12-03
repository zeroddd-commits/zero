"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function TextSeo() {
  const swiperRef = useRef<SwiperType | null>(null);

  const reviews = [
    {
      name: "Anna K.",
      text: "Szybka reakcja i pełen profesjonalizm. Problem z pluskwami zniknął po dwóch wizytach. Wszystko dokładnie wytłumaczone i wykonane bardzo sprawnie.",
    },
    {
      name: "Marek P.",
      text: "Bardzo skuteczna usługa, wszystko dokładnie wytłumaczone. Polecam! Kontakt szybki, realizacja jeszcze szybsza i bez żadnych problemów.",
    },
    {
      name: "Katarzyna W.",
      text: "Fachowe podejście i szybkie terminy. Wreszcie spokój w domu. Technik bardzo miły i dokładny w działaniu.",
    },
    {
      name: "Tomasz G.",
      text: "Znają się na rzeczy, wszystko przebiegło sprawnie i bez stresu. Widać doświadczenie i dobre podejście do klienta.",
    },
    {
      name: "Ewa R.",
      text: "Bardzo dobra komunikacja i skuteczność działania. 5/5! Na pewno skorzystam ponownie jeśli będzie taka potrzeba.",
    },
    {
      name: "Piotr L.",
      text: "Problem z pluskwami  rozwiązany w 100%. Polecam firmę. Szybko, konkretnie i bez zbędnych kosztów.",
    },
    {
      name: "Monika S.",
      text: "Profesjonalna obsługa od początku do końca. Widać doświadczenie i pełne zaangażowanie w wykonanie usługi.",
    },
    {
      name: "Jakub D.",
      text: "Szybko, konkretnie i skutecznie. Dokładnie tego oczekiwałem. Wszystko zrobione w umówionym terminie.",
    },
    {
      name: "Natalia M.",
      text: "Bardzo dobre podejście do klienta i realne efekty działania. Wszystko zostało rozwiązane w jeden dzień.",
    },
    {
      name: "Robert Z.",
      text: "Najlepsza firma DDD z jaką miałem kontakt. Zero problemów po zabiegu, pełna skuteczność i świetny kontakt.",
    },
  ];

  return (
<section className="bg-zinc-50 pt-1 pb-6 overflow-hidden">      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* HEADER */}
       

        {/* SLIDER */}
        <div className="relative w-full">

          {/* LEFT ARROW */}
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="absolute -left-14 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full 
                       bg-white/80 backdrop-blur-md shadow-lg 
                       hover:bg-blue-600 hover:text-white 
                       transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"
              className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* SWIPER */}
          <div className="w-full px-2 lg:px-0 py-8 overflow-visible">
            <Swiper
              modules={[Autoplay, Pagination]}
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              spaceBetween={24}
              slidesPerView={1}
              loop
              pagination={{ clickable: true }}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                768: { slidesPerView: 2 },
                1280: { slidesPerView: 3 },
              }}
            >
              {reviews.map((review, index) => (
                <SwiperSlide key={index}>
                  <div className="w-full h-[320px] rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-600 hover:shadow-2xl">

                    <div className="mb-5 flex items-center justify-between">
                      <span className="text-xl text-yellow-400">★★★★★</span>
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        Zweryfikowana
                      </span>
                    </div>

                    <p className="flex-1 leading-7 text-zinc-600 overflow-hidden">
                      "{review.text}"
                    </p>

                    <div className="mt-6 flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
                        {review.name[0]}
                      </div>

                      <div>
                        <p className="font-semibold text-zinc-900">
                          {review.name}
                        </p>
                        <p className="text-sm text-zinc-500">
                          Zweryfikowany klient
                        </p>
                      </div>
                    </div>

                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* RIGHT ARROW */}
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="absolute -right-14 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center rounded-full 
                       bg-white/80 backdrop-blur-md shadow-lg 
                       hover:bg-blue-600 hover:text-white 
                       transition-all duration-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"
              className="h-5 w-5">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>

        </div>
      </div>
    </section>
  );
}