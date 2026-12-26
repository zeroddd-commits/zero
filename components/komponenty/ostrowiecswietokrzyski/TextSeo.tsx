"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  {
    "name": "Anna K.",
    "text": "Szybka reakcja i pełen profesjonalizm. Problem z pluskwami zniknął po dwóch wizytach. Wszystko dokładnie wytłumaczone i wykonane bardzo sprawnie."
  },
  {
    "name": "Marek P.",
    "text": "Bardzo skuteczna usługa, wszystko dokładnie wytłumaczone. Polecam! Kontakt szybki, realizacja jeszcze szybsza i bez żadnych problemów."
  },
  {
    "name": "Katarzyna W.",
    "text": "Fachowe podejście i szybkie terminy. Wreszcie spokój w domu. Technik bardzo miły i dokładny w działaniu."
  },
  {
    "name": "Tomasz G.",
    "text": "Znają się na rzeczy, wszystko przebiegło sprawnie i bez stresu. Widać doświadczenie i dobre podejście do klienta."
  },
  {
    "name": "Ewa R.",
    "text": "Bardzo dobra komunikacja i skuteczność działania. 5/5! Na pewno skorzystam ponownie jeśli będzie taka potrzeba."
  },
  {
    "name": "Piotr L.",
    "text": "Problem z pluskwami rozwiązany w 100%. Polecam firmę. Szybko, konkretnie i bez zbędnych kosztów."
  },
  {
    "name": "Monika S.",
    "text": "Profesjonalna obsługa od początku do końca. Widać doświadczenie i pełne zaangażowanie w wykonanie usługi."
  },
  {
    "name": "Jakub D.",
    "text": "Szybko, konkretnie i skutecznie. Dokładnie tego oczekiwałem. Wszystko zrobione w umówionym terminie."
  },
  {
    "name": "Natalia M.",
    "text": "Bardzo dobre podejście do klienta i realne efekty działania. Wszystko zostało rozwiązane w jeden dzień."
  },
  {
    "name": "Robert Z.",
    "text": "Najlepsza firma DDD z jaką miałem kontakt. Zero problemów po zabiegu, pełna skuteczność i świetny kontakt."
  }
];

const statsCSS = `
.zp-city-reviews {
  --ink:#102942; --blue:#1958c8; --body:#415870;
  color:var(--ink);
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
  background:linear-gradient(180deg,#f6f9fc,#fff 85%);
}
.zp-city-reviews,.zp-city-reviews * {box-sizing:border-box}
.zp-city-reviews {scroll-margin-top:96px;padding-top:40px}
.zp-city-reviews h2 {margin:0;line-height:1.1;letter-spacing:-.04em;font-weight:760;color:#102942}
.zp-city-reviews h2 span {color:#1958c8}
.zp-city-reviews .zps-local {color:#415870;margin:0 0 20px;line-height:1.55}
.zp-city-reviews .zps-heading {flex-wrap:wrap}
.zp-city-reviews .zps-reviews {max-width:1280px;margin:auto;padding:0 32px 48px}
.zp-city-reviews .zps-heading {display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:20px}
.zp-city-reviews .zps-heading h2 {font-size:clamp(25px,3vw,34px)}
.zp-city-reviews .zps-heading span {display:inline}
.zp-city-reviews .zps-controls {display:flex;gap:6px}
.zp-city-reviews .zps-controls button {
  display:grid;place-items:center;width:44px;height:44px;padding:0;
  background:#fff;border:1px solid #d5e0e8;color:var(--blue);border-radius:14px;cursor:pointer;
}
.zp-city-reviews .zps-controls button:hover {background:#e8f0fc}
.zp-city-reviews button:focus-visible {outline:3px solid #3676cb;outline-offset:2px}
.zp-city-reviews .swiper {padding-bottom:46px;--swiper-pagination-color:var(--blue)}
.zp-city-reviews .swiper-slide {height:auto;display:flex}
.zp-city-reviews figure {
  margin:0;width:100%;display:flex;flex-direction:column;gap:18px;
  padding:24px;border:1px solid #d5e0e8;background:#fff;border-radius:22px;
  box-shadow:0 14px 28px -24px #16395955;
}
.zp-city-reviews .zps-rating {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.zp-city-reviews .zps-stars {color:#eda519;letter-spacing:2px;font-size:19px}
.zp-city-reviews .zps-badge {background:#e5f4ef;color:#186856;font-size:12px;font-weight:650;padding:5px 10px;border-radius:20px}
.zp-city-reviews blockquote {margin:0;color:var(--body);font-size:16px;line-height:1.6}
.zp-city-reviews figcaption {margin-top:auto;display:flex;gap:12px;align-items:center;font-weight:650}
.zp-city-reviews figcaption span {display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#e8f0fc;color:var(--blue)}
.zp-city-reviews .swiper-pagination {bottom:0;display:flex;justify-content:center}
.zp-city-reviews .swiper-pagination .swiper-pagination-bullet {
  display:grid;place-items:center;width:24px;height:32px;background:transparent;margin:0;opacity:1;
}
.zp-city-reviews .swiper-pagination-bullet::after {content:"";width:7px;height:7px;background:#bccddd;border-radius:8px}
.zp-city-reviews .swiper-pagination-bullet-active::after {width:18px;background:var(--blue)}
@media(max-width:959px) {
  .zp-city-reviews .zps-reviews {max-width:670px;padding:0 24px 32px}
}
@media(max-width:600px) {
  .zp-city-reviews .zps-reviews {padding:0 18px 24px;display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
  .zp-city-reviews .zps-heading {display:contents}
  .zp-city-reviews .zps-controls {order:2;justify-content:center;gap:12px}
  .zp-city-reviews .swiper {width:100%;padding-bottom:40px}
  .zp-city-reviews figure {padding:18px;gap:14px;border-radius:19px}
  .zp-city-reviews blockquote {font-size:15px}
}
`;

export default function TextSeo() {
  const slider = useRef<SwiperInstance | null>(null);
  const [paused, setPaused] = useState(false);

  function toggleAutoplay() {
    const swiper = slider.current;
    if (!swiper || swiper.destroyed) return;
    if (swiper.autoplay.running) swiper.autoplay.stop();
    else swiper.autoplay.start();
  }

  return (
    <div id="opinie" className="zp-city-reviews">
      <style>{statsCSS}</style>
      <section className="zps-reviews" aria-labelledby="zp-reviews-title">
        <div className="zps-heading">
          <h2 id="zp-reviews-title">Opinie <span>klientów</span></h2>
          <div className="zps-controls">
            <button type="button" aria-label="Poprzednia opinia" onClick={() => slider.current?.slidePrev()}>
              <ChevronLeft size={21} aria-hidden="true" />
            </button>
            <button type="button" onClick={toggleAutoplay}
              aria-label={paused ? "Wznów przewijanie opinii" : "Wstrzymaj przewijanie opinii"}>
              {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
            </button>
            <button type="button" aria-label="Następna opinia" onClick={() => slider.current?.slideNext()}>
              <ChevronRight size={21} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="zps-local">Planujesz odpluskwianie w Ostrowcu Świętokrzyskim? Zobacz, jak klienci opisują kontakt z nami i przebieg wizyt.</p>
        <Swiper
          modules={[Autoplay, Pagination, A11y]}
          onSwiper={(swiper) => {
            slider.current = swiper;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              swiper.autoplay.stop();
            }
            setPaused(!swiper.autoplay.running);
          }}
          onAutoplayStop={() => setPaused(true)}
          onAutoplayStart={() => setPaused(false)}
          slidesPerView={1}
          spaceBetween={16}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 20 },
            1280: { slidesPerView: 3, spaceBetween: 24 },
          }}
          loop
          autoplay={{ delay: 6500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          a11y={{
            paginationBulletMessage: "Przejdź do opinii {{index}}",
            slideLabelMessage: "Opinia {{index}} z {{slidesLength}}",
          }}
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.name}>
              <figure>
                <div className="zps-rating">
                  <span className="zps-stars" role="img" aria-label="5 na 5 gwiazdek">★★★★★</span>

                </div>
                <blockquote>„{review.text}”</blockquote>
                <figcaption>
                  <span aria-hidden="true">{review.name[0]}</span>
                  {review.name}
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </div>
  );
}
