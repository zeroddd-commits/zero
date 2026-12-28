import { CalendarDays, Car, Info, Phone } from "lucide-react";

const details = [
  {
    icon: CalendarDays,
    title: "Dwie wizyty",
    text: "Zabiegi wykonujemy w ustalonym odstępie czasu. Za każdą wizytę płacisz osobno, zgodnie z wyceną.",
  },
  {
    icon: Car,
    title: "Dojazd w cenie zabiegu",
    text: "Jeśli wykonamy zabieg, nie płacisz dodatkowo za dojazd. Dotyczy to obu wizyt.",
  },
  {
    icon: Info,
    title: "Kiedy dojazd kosztuje 100 zł?",
    text: "Opłatę pobieramy, jeśli podczas oględzin nie znajdziemy śladów pluskiew lub nie możemy wykonać zabiegu, bo mieszkanie nie zostało przygotowane zgodnie z zaleceniami.",
  },
];

const pricingCSS = `
.zp-price {
  scroll-margin-top:96px;
  background:linear-gradient(180deg,#fff,#f8fafc);
  color:#102942;
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
}
.zp-price,.zp-price * {box-sizing:border-box}
.zp-price .zpp-wrap {width:100%;max-width:1280px;margin:0 auto;padding:60px 32px}
.zp-price .zpp-main {
  display:grid;grid-template-columns:minmax(0,1.14fr) minmax(0,1fr);
  align-items:center;gap:64px;
}
.zp-price h2,.zp-price h3,.zp-price p,.zp-price ul,.zp-price dl,
.zp-price dt,.zp-price dd {margin:0;padding:0}
.zp-price h2 {
  color:#102942;font-size:clamp(36px,3.8vw,50px);font-weight:760;
  line-height:1.08;letter-spacing:-.048em;text-wrap:balance;
}
.zp-price h2 span {display:block;color:#1958c8}
.zp-price p {color:#415870;text-wrap:pretty}
.zp-price .zpp-intro {max-width:520px;margin-top:20px;font-size:18px;line-height:1.6}
.zp-price .zpp-card {
  min-width:0;background:#fff;border:1px solid #d5e0e8;
  border-radius:24px;padding:28px;box-shadow:0 18px 48px -28px #16395940;
}
.zp-price dl {
  display:flex;flex-wrap:wrap;align-items:center;gap:14px;
  border-bottom:1px solid #dce6ed;padding-bottom:18px;
}
.zp-price dl > div {flex:1 1 auto}
.zp-price dt {font-size:14px;font-weight:600;line-height:1.4;color:#415870}
.zp-price dd {
  margin-top:5px;font-weight:780;font-size:clamp(32px,3.3vw,44px);
  letter-spacing:-.045em;line-height:1.1;color:#1958c8;
}
.zp-price dd span {font-size:18px;letter-spacing:normal;font-weight:600}
.zp-price .zpp-total {background:#e5f4ef;border-radius:15px;padding:12px 16px}
.zp-price .zpp-total dt,.zp-price .zpp-total dd {color:#186856}
.zp-price .zpp-total dd {font-size:25px;letter-spacing:-.025em}
.zp-price .zpp-note {font-size:15px;line-height:1.55;margin:16px 0 20px}
.zp-price .zpp-phone {
  display:flex;align-items:center;justify-content:center;text-align:center;gap:10px;
  width:100%;min-height:56px;padding:12px;border-radius:15px;
  background:#1958c8;color:#fff;text-decoration:none;
  font-size:17px;font-weight:650;line-height:1.3;box-shadow:0 7px 15px #1e57b721;
}
.zp-price .zpp-phone:hover {background:#1046a5}
.zp-price .zpp-phone:focus-visible {outline:3px solid #3676cb;outline-offset:4px}
.zp-price svg {flex:none}
.zp-price ul {
  display:grid;grid-template-columns:1fr 1fr 1.3fr;gap:32px;list-style:none;
  margin-top:40px;padding-top:30px;border-top:1px solid #d5e0e8;
}
.zp-price li {display:flex;align-items:flex-start;gap:12px}
.zp-price li > svg {
  box-sizing:content-box;padding:10px;background:#e8f0fc;color:#2156a6;border-radius:13px;
}
.zp-price h3 {color:#102942;font-size:17px;font-weight:700;line-height:1.35}
.zp-price li p {font-size:15px;line-height:1.55;margin-top:5px}
/* Desktop: wysokość paska nawigacji widocznego nad sekcją. */
@media (min-width:960px) {
  .zp-price {
    --zpp-nav:80px;
    scroll-margin-top:var(--zpp-nav);
    background:linear-gradient(150deg,#fff 8%,#f2f7fd 65%,#f3faf8);
  }
  .zp-price .zpp-wrap {
    min-height:calc(100vh - var(--zpp-nav));
    min-height:calc(100svh - var(--zpp-nav));
    display:flex;
    flex-direction:column;
    justify-content:center;
    padding-block:clamp(36px,6vh,84px);
    gap:clamp(36px,6vh,80px);
  }
  .zp-price .zpp-main {gap:clamp(36px,5vw,68px)}
  .zp-price h2 {font-size:clamp(38px,4.25vw,58px);letter-spacing:-.052em}
  .zp-price .zpp-intro {
    max-width:540px;margin-top:24px;
    font-size:clamp(18px,1.4vw,20px);line-height:1.6;
  }
  .zp-price .zpp-card {
    padding:clamp(24px,2.6vw,36px);
    border-radius:28px;
    box-shadow:0 24px 56px -28px #16395940;
  }
  .zp-price dl {padding-bottom:22px}
  .zp-price dt {font-size:16px}
  .zp-price dd {font-size:clamp(40px,4vw,56px)}
  .zp-price dd span {font-size:21px}
  .zp-price .zpp-total {padding:15px 18px}
  .zp-price .zpp-total dd {font-size:clamp(26px,2.3vw,32px)}
  .zp-price .zpp-note {font-size:16px;margin:20px 0 24px}
  .zp-price .zpp-phone {min-height:58px}
  .zp-price ul {
    grid-template-columns:1fr 1fr 1.24fr;
    gap:clamp(16px,1.8vw,24px);
    margin:0;padding:0;border:0;
  }
  .zp-price li {
    flex-direction:column;gap:16px;
    background:#fff;border:1px solid #d5e0e8;border-radius:22px;
    padding:clamp(20px,2vw,28px);
    box-shadow:0 12px 30px -24px #16395938;
  }
  .zp-price li > svg {padding:12px;border-radius:14px}
  .zp-price li:nth-child(2) > svg {background:#e5f4ef;color:#186856}
  .zp-price h3 {font-size:clamp(18px,1.4vw,20px);letter-spacing:-.02em}
  .zp-price li p {margin-top:8px;font-size:clamp(15px,1.15vw,16px)}
}
@media (min-width:960px) and (max-height:820px) {
  .zp-price .zpp-wrap {padding-block:28px;gap:28px}
  .zp-price .zpp-card {padding:22px 26px}
  .zp-price dl {padding-bottom:14px}
  .zp-price .zpp-note {margin:14px 0 16px}
  .zp-price li {padding:18px;gap:10px}
  .zp-price li > svg {padding:9px}
  .zp-price li p {font-size:15px;line-height:1.45}
}
@media (max-width:959px) {
  .zp-price .zpp-wrap {max-width:670px;padding:44px 24px}
  .zp-price .zpp-main,.zp-price ul {grid-template-columns:minmax(0,1fr);gap:22px}
  .zp-price ul {margin-top:28px;padding-top:24px}
}
@media (max-width:600px) {
  .zp-price .zpp-wrap {padding:32px 18px}
  .zp-price h2 {font-size:clamp(26px,7.8vw,38px)}
  .zp-price .zpp-intro {margin-top:14px;font-size:16px;line-height:1.5}
  .zp-price .zpp-card {padding:18px;border-radius:20px}
  .zp-price dl {gap:10px;padding-bottom:15px}
  .zp-price dd {font-size:clamp(27px,7.6vw,34px)}
  .zp-price .zpp-total {padding:10px}
  .zp-price .zpp-total dd {font-size:21px}
  .zp-price .zpp-note {margin:14px 0 16px}
  .zp-price .zpp-phone,.zp-price h3 {font-size:16px}
  .zp-price li p {font-size:14px}
}
@media (max-width:359px) {
  .zp-price dl > div {flex-basis:100%}
  .zp-price .zpp-total {display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
  .zp-price .zpp-total dd {margin:0}
}
`;

export default function PricingPreview() {
  return (
    <section id="cennik" className="zp-price" aria-labelledby="cennik-title">
      <style>{pricingCSS}</style>
      <div className="zpp-wrap">
        <div className="zpp-main">
          <div>
            <h2 id="cennik-title">
              Cennik usuwania <span>pluskiew domowych</span>
            </h2>
            <p className="zpp-intro">
              Nie musisz wybierać metody odpluskwiania. Na miejscu sprawdzimy,
              gdzie występują pluskwy, i dobierzemy sposób działania.
              Bezpłatną wycenę otrzymasz telefonicznie przed ustaleniem terminu.
            </p>
          </div>
          <div className="zpp-card">
            <dl>
              <div>
                <dt>Jeden zabieg</dt>
                <dd><span>od</span> 650&nbsp;zł</dd>
              </div>
              <div className="zpp-total">
                <dt>Dwie wizyty</dt>
                <dd>od 1300&nbsp;zł</dd>
              </div>
            </dl>
            <p className="zpp-note">
              Pełna usługa obejmuje dwie wizyty. Przy większej liczbie
              pomieszczeń cena może być wyższa.
            </p>
            <a className="zpp-phone" href="tel:+48531774225">
              <Phone size={20} aria-hidden="true" />
              <span>Zadzwoń 531&nbsp;774&nbsp;225</span>
            </a>
          </div>
        </div>
        <ul role="list">
          {details.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon size={21} aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
