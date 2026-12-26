"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import { Autoplay, Pagination, A11y } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const reviews = [
  { name: "Anna K.", text: "Szybka reakcja i pełen profesjonalizm. Problem z pluskwami zniknął po dwóch wizytach. Wszystko dokładnie wytłumaczone i wykonane bardzo sprawnie." },
  { name: "Marek P.", text: "Bardzo skuteczna usługa, wszystko dokładnie wytłumaczone. Polecam! Kontakt szybki, realizacja jeszcze szybsza i bez żadnych problemów." },
  { name: "Katarzyna W.", text: "Fachowe podejście i szybkie terminy. Wreszcie spokój w domu. Technik bardzo miły i dokładny w działaniu." },
  { name: "Tomasz G.", text: "Znają się na rzeczy, wszystko przebiegło sprawnie i bez stresu. Widać doświadczenie i dobre podejście do klienta." },
  { name: "Ewa R.", text: "Bardzo dobra komunikacja i skuteczność działania. 5/5! Na pewno skorzystam ponownie jeśli będzie taka potrzeba." },
  { name: "Piotr L.", text: "Problem z pluskwami rozwiązany w 100%. Polecam firmę. Szybko, konkretnie i bez zbędnych kosztów." },
  { name: "Monika S.", text: "Profesjonalna obsługa od początku do końca. Widać doświadczenie i pełne zaangażowanie w wykonanie usługi." },
  { name: "Jakub D.", text: "Szybko, konkretnie i skutecznie. Dokładnie tego oczekiwałem. Wszystko zrobione w umówionym terminie." },
  { name: "Natalia M.", text: "Bardzo dobre podejście do klienta i realne efekty działania. Wszystko zostało rozwiązane w jeden dzień." },
  { name: "Robert Z.", text: "Najlepsza firma DDD z jaką miałem kontakt. Zero problemów po zabiegu, pełna skuteczność i świetny kontakt." },
];

const statsCSS = `
.zp-stats {
  --ink:#102942; --blue:#1958c8; --body:#415870;
  color:var(--ink);
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
  background:linear-gradient(180deg,#f6f9fc,#fff 85%);
}
.zp-stats,.zp-stats * {box-sizing:border-box}
.zp-stats .zps-wrap {
  max-width:1280px;margin:auto;padding:72px 32px 36px;
  display:grid;grid-template-columns:minmax(0,1.14fr) minmax(0,1fr);
  grid-template-areas:"intro panel";
  column-gap:64px;align-items:center;
}
.zp-stats header {grid-area:intro}
.zp-stats h2 {
  margin:0;font-size:clamp(36px,3.8vw,50px);font-weight:760;
  line-height:1.08;letter-spacing:-.048em;text-wrap:balance;color:var(--ink);
}
.zp-stats h2 span {display:block;color:var(--blue)}
.zp-stats p {margin:0;color:var(--body);text-wrap:pretty}
.zp-stats header p {margin-top:20px;max-width:510px;font-size:18px;line-height:1.6}
.zp-stats ul {
  grid-area:panel;align-self:center;list-style:none;margin:0;padding:4px 28px;
  background:#fff;border:1px solid #d5e0e8;border-radius:24px;
  box-shadow:0 18px 48px -28px #16395940;
}
.zp-stats li {
  display:grid;grid-template-columns:104px minmax(0,1fr);gap:18px;
  padding:24px 0;align-items:start;
}
.zp-stats li + li {border-top:1px solid #dce6ed}
.zp-stats strong {
  display:grid;place-items:center;min-height:60px;border-radius:16px;
  color:var(--blue);background:#e8f0fc;font-size:30px;font-weight:760;
  line-height:1.1;letter-spacing:-.045em;white-space:nowrap;
}
.zp-stats li:nth-child(2) strong {background:#e5f4ef;color:#186856}
.zp-stats h3 {margin:0 0 5px;color:var(--ink);font-size:18px;font-weight:700;line-height:1.3}
.zp-stats li p {font-size:15px;line-height:1.55}
@media(min-width:960px) {
  .zp-stats header p {max-width:550px;margin-top:22px;line-height:1.7}
  .zp-stats ul {padding:4px 26px}
  .zp-stats li {padding:20px 0}
}
@media(max-width:959px) {
  .zp-stats .zps-wrap {
    max-width:670px;padding:48px 24px 32px;grid-template-columns:minmax(0,1fr);
    grid-template-areas:"intro" "panel";gap:24px;
  }
}
@media(max-width:600px) {
  .zp-stats {background:linear-gradient(#f2faf8,#fff 48%)}
  .zp-stats .zps-wrap {padding:32px 18px 28px;gap:18px}
  .zp-stats h2 {font-size:clamp(26px,7.8vw,38px)}
  .zp-stats header p {margin-top:14px;font-size:16px;line-height:1.5}
  .zp-stats ul {padding:0 14px;border-radius:19px}
  .zp-stats li {grid-template-columns:clamp(64px,19vw,84px) minmax(0,1fr);gap:12px;padding:17px 0}
  .zp-stats strong {font-size:clamp(21px,5.8vw,26px);min-height:46px;border-radius:13px}
  .zp-stats h3 {font-size:16px;margin-bottom:4px}
  .zp-stats li p {font-size:14px;line-height:1.5}
}
@media(max-width:359px) {
  .zp-stats li {grid-template-columns:1fr;gap:8px}
  .zp-stats strong {justify-self:start;padding:6px 12px;min-height:36px}
}
.zp-stats .zps-reviews {max-width:1280px;margin:auto;padding:0 32px 48px}
.zp-stats .zps-heading {display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:20px}
.zp-stats .zps-heading h2 {font-size:clamp(25px,3vw,34px)}
.zp-stats .zps-heading span {display:inline}
.zp-stats .zps-controls {display:flex;gap:6px}
.zp-stats .zps-controls button {
  display:grid;place-items:center;width:44px;height:44px;padding:0;
  background:#fff;border:1px solid #d5e0e8;color:var(--blue);border-radius:14px;cursor:pointer;
}
.zp-stats .zps-controls button:hover {background:#e8f0fc}
.zp-stats button:focus-visible {outline:3px solid #3676cb;outline-offset:2px}
.zp-stats .swiper {padding-bottom:46px;--swiper-pagination-color:var(--blue)}
.zp-stats .swiper-slide {height:auto;display:flex}
.zp-stats figure {
  margin:0;width:100%;display:flex;flex-direction:column;gap:18px;
  padding:24px;border:1px solid #d5e0e8;background:#fff;border-radius:22px;
  box-shadow:0 14px 28px -24px #16395955;
}
.zp-stats .zps-rating {display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
.zp-stats .zps-stars {color:#eda519;letter-spacing:2px;font-size:19px}
.zp-stats .zps-badge {background:#e5f4ef;color:#186856;font-size:12px;font-weight:650;padding:5px 10px;border-radius:20px}
.zp-stats blockquote {margin:0;color:var(--body);font-size:16px;line-height:1.6}
.zp-stats figcaption {margin-top:auto;display:flex;gap:12px;align-items:center;font-weight:650}
.zp-stats figcaption span {display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#e8f0fc;color:var(--blue)}
.zp-stats .swiper-pagination {bottom:0;display:flex;justify-content:center}
.zp-stats .swiper-pagination .swiper-pagination-bullet {
  display:grid;place-items:center;width:24px;height:32px;background:transparent;margin:0;opacity:1;
}
.zp-stats .swiper-pagination-bullet::after {content:"";width:7px;height:7px;background:#bccddd;border-radius:8px}
.zp-stats .swiper-pagination-bullet-active::after {width:18px;background:var(--blue)}
@media(max-width:959px) {
  .zp-stats .zps-reviews {max-width:670px;padding:0 24px 32px}
}
@media(max-width:600px) {
  .zp-stats .zps-reviews {padding:0 18px 24px;display:grid;grid-template-columns:minmax(0,1fr);gap:14px}
  .zp-stats .zps-heading {display:contents}
  .zp-stats .zps-controls {order:2;justify-content:center;gap:12px}
  .zp-stats .swiper {width:100%;padding-bottom:40px}
  .zp-stats figure {padding:18px;gap:14px;border-radius:19px}
  .zp-stats blockquote {font-size:15px}
}
`;

export default function Zaufali2() {
  const slider = useRef<SwiperInstance | null>(null);
  const [paused, setPaused] = useState(false);

  function toggleAutoplay() {
    const swiper = slider.current;
    if (!swiper || swiper.destroyed) return;
    if (swiper.autoplay.running) swiper.autoplay.stop();
    else swiper.autoplay.start();
  }

  return (
    <section className="zp-stats" aria-labelledby="zp-stats-title">
      <style>{statsCSS}</style>
      <div className="zps-wrap">
        <header>
          <h2 id="zp-stats-title">
            Zwalczanie pluskiew <span>w Ostrowcu Świętokrzyskim</span>
          </h2>
          <p>
            Obsługujemy mieszkania, domy i obiekty noclegowe w Ostrowcu Świętokrzyskim oraz okolicznych miejscowościach.
            Każdy przypadek traktujemy indywidualnie, dobierając metody
            odpluskwiania do warunków panujących w mieszkaniu oraz skali
            problemu. Działamy szybko, dyskretnie i z dbałością o Twój komfort.
          </p>
        </header>

        <ul role="list">
          <li>
            <strong>100%</strong>
            <div>
              <h3>Jedna specjalizacja</h3>
              <p>Zajmujemy się wyłącznie pluskwami domowymi. Wiemy, gdzie szukać ich kryjówek.</p>
            </div>
          </li>
          <li>
            <strong>0 zł</strong>
            <div>
              <h3>Bezpłatna wycena</h3>
              <p>Telefonicznie omówimy sytuację i bezpłatnie wycenimy zabieg.</p>
            </div>
          </li>
          <li>
            <strong>24/7</strong>
            <div>
              <h3>Kontakt przez całą dobę</h3>
              <p>Możesz zadzwonić także w weekend. Często możemy przyjechać jeszcze tego samego dnia.</p>
            </div>
          </li>
        </ul>
      </div>

      <section id="opinie" style={{ scrollMarginTop: 96 }} className="zps-reviews" aria-labelledby="zp-reviews-title">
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
          autoplay={{ delay: 4500, disableOnInteraction: false }}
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
                  <span className="zps-badge">Zweryfikowana</span>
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
    </section>
  );
}
