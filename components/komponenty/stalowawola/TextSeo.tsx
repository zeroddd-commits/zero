"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { MessageSquareQuote } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

export default function TextSeo() {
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
      text: "Problem z pluskwami rozwiązany w 100%. Polecam firmę. Szybko, konkretnie i bez zbędnych kosztów.",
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
    <section
      id="opinie"
      className="relative overflow-hidden bg-zinc-50 py-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* ================================== */}
        {/* NAGŁÓWEK */}
        {/* ================================== */}

        <div className="mb-8 max-w-3xl lg:mb-10">

          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-200">

            <MessageSquareQuote size={15} />

            Opinie klientów

          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">

            Co mówią o nas{" "}

            <span className="text-blue-600">
              nasi klienci?
            </span>

          </h2>

          <p className="mt-4 text-base leading-7 text-slate-600 lg:text-[17px]">

            Szukasz sprawdzonej firmy zajmującej się{" "}

            <strong className="font-semibold text-slate-800">
              usuwaniem pluskiew w Stalowej Woli?
            </strong>{" "}

            Poznaj doświadczenia klientów, którzy
            skorzystali z naszych usług odpluskwiania.

          </p>

        </div>

        {/* ================================== */}
        {/* KARUZELA OPINII */}
        {/* ================================== */}

        <div className="relative w-full">

          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            speed={700}
            loop
            grabCursor
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 6500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1280: {
                slidesPerView: 3,
              },
            }}
            className="!pb-14 [&_.swiper-wrapper]:items-stretch"
          >

            {reviews.map((review) => (

              <SwiperSlide
                key={review.name}
                className="!h-auto"
              >

                {/* KARTA OPINII */}
                <div className="flex h-full min-h-[300px] w-full flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-blue-400 hover:shadow-lg sm:p-8 lg:min-h-[320px]">

                  {/* GWIAZDKI */}
                  <div className="mb-5 flex items-center justify-between">

                    <span
                      className="text-xl tracking-wider text-yellow-400"
                      role="img"
                      aria-label="5 na 5 gwiazdek"
                    >
                      ★★★★★
                    </span>

                    <MessageSquareQuote
                      size={25}
                      strokeWidth={1.5}
                      className="text-blue-200"
                      aria-hidden="true"
                    />

                  </div>

                  {/* TREŚĆ OPINII */}
                  <blockquote className="flex-1 text-[15px] leading-7 text-slate-600 sm:text-base">

                    „{review.text}”

                  </blockquote>

                  {/* AUTOR OPINII */}
                  <div className="mt-7 flex items-center gap-4 border-t border-slate-100 pt-5">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">

                      {review.name[0]}

                    </div>

                    <div>

                      <p className="font-semibold text-slate-900">
                        {review.name}
                      </p>

                      <p className="mt-0.5 text-sm text-slate-500">
                        Klient ZeroPluskiew.pl
                      </p>

                    </div>

                  </div>

                </div>

              </SwiperSlide>

            ))}

          </Swiper>

        </div>

      </div>
    </section>
  );
}