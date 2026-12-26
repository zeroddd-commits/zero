import Image from "next/image";
const blocks = [
  [
    "Jak rozpoznać obecność pluskiew?",
    "Sprawdź, czy w szwach materaca, przy zagłówku i w szczelinach łóżka widać drobne ciemne kropki, wylinki lub owady. Zwróć też uwagę na niewielkie plamki krwi na pościeli.",
    "Same ślady na skórze nie potwierdzają obecności pluskiew. Powiedz nam, co udało się zauważyć w pobliżu miejsca snu.",
  ],
  [
    "Jak przebiegają obie wizyty?",
    "Podczas pierwszej wizyty sprawdzamy zgłoszone miejsca i okoliczne kryjówki. Po potwierdzeniu obecności pluskiew dobieramy metodę, wykonujemy zabieg i przekazujemy zalecenia.",
    "Na drugiej wizycie sprawdzamy efekty i wykonujemy kolejny zabieg. Jeśli między wizytami zauważysz nowe ślady, zanotuj ich lokalizację.",
  ],
 ] as const;
const images = [
  [
    "/images/odpluskwianie-mieszkania.png",
    "Technik podczas odpluskwiania mieszkania",
  ],
  [
    "/images/zamglawianie-lozka-na-pluskwy.png",
    "Zamgławianie wnętrza łóżka podczas zwalczania pluskiew domowych",
  ],
  [
    "/images/metody-zwalczania-pluskiew.png",
    "Oprysk pod łóżkiem, ślady pluskiew na materacu oraz zamgławianie łóżka",
  ],
 ] as const;

const infoCSS = `
.zpc-info {background:#fff;font:16px/1.6 var(--font-geist-sans,Arial),Arial,sans-serif;color:#102942}
.zpc-info,.zpc-info * {box-sizing:border-box}
.zpc-info .zpc-width {max-width:1280px;margin:auto;padding:56px 32px}
.zpc-info h2,.zpc-info h3,.zpc-info p {margin:0}
.zpc-info h2 {font-size:clamp(36px,3.8vw,50px);font-weight:760;letter-spacing:-.048em;line-height:1.1;text-wrap:balance}
.zpc-info h2 span {color:#1958c8}
.zpc-info p {color:#415870;margin-top:12px;text-wrap:pretty}
.zpc-info .zpc-intro {max-width:740px;font-size:18px}
.zpc-info .zpc-blocks,.zpc-info .zpc-pics {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:26px}
.zpc-info article {padding:26px;border:1px solid #d5e0e8;border-radius:22px;box-shadow:0 12px 30px -24px #16395940}
.zpc-info h3 {font-size:21px;font-weight:700;letter-spacing:-.02em;line-height:1.3}
.zpc-info .zpc-pics {grid-template-columns:repeat(3,minmax(0,1fr))}
.zpc-info .zpc-pics div {overflow:hidden;position:relative;aspect-ratio:1.65;border-radius:20px;background:#e8f0fc}
.zpc-info img {object-fit:cover}
@media(max-width:959px){
 .zpc-info .zpc-width {max-width:670px;padding:38px 24px}
 .zpc-info .zpc-blocks {grid-template-columns:minmax(0,1fr);gap:14px}
 .zpc-info .zpc-pics {gap:12px}
}
@media(max-width:767px){
 .zpc-info .zpc-width {padding:32px 18px}
 .zpc-info h2 {font-size:clamp(27px,7.8vw,38px)}
 .zpc-info .zpc-intro {font-size:16px}
 .zpc-info article {padding:18px;border-radius:19px}
 .zpc-info h3 {font-size:18px}
 .zpc-info p {font-size:15px;margin-top:9px}
 .zpc-info .zpc-pics {display:block;margin-top:16px}
 .zpc-info .zpc-pics div:not(:last-child) {display:none}
}
`;

export default function Whyus2() {
  return (
    <section className="zpc-info">
      <style>{infoCSS}</style>
      <div className="zpc-width">
        <h2>Odpluskwianie mieszkań <span>w Ostrowcu Świętokrzyskim</span></h2>
        <p className="zpc-intro">Przed rozmową warto zanotować, kiedy i w którym pokoju pojawiły się pierwsze ślady. Te informacje pomogą nam zaplanować oględziny.</p>
        <div className="zpc-blocks">
          {blocks.map(([title, first, second]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{first}</p>
              <p>{second}</p>
            </article>
          ))}
        </div>
        <div className="zpc-pics">
          {images.map(([src,alt]) => (
            <div key={src}>
              <Image src={src} alt={alt} fill sizes="(max-width:767px) 95vw, (max-width:1280px) 32vw, 390px" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
