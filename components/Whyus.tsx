import { ShieldCheck, Search, Check, ScanSearch, Bug, BedDouble } from "lucide-react";

const panels = [
  {
    label: "Profesjonalna dezynsekcja",
    icon: ShieldCheck,
    title: "Czym jest",
    accent: "usuwanie pluskiew?",
    lead: "Odpluskwianie",
    description: "to specjalistyczny zabieg dezynsekcji, którego celem jest wyeliminowanie pluskiew domowych oraz przerwanie ich cyklu rozwojowego. Każde zlecenie rozpoczynamy od oceny sytuacji w mieszkaniu.",
    items: [
      {
        icon: ScanSearch,
        title: "Dokładna inspekcja",
        text: "Sprawdzamy miejsca, w których mogą ukrywać się pluskwy, oceniamy skalę problemu i ustalamy zakres niezbędnych działań.",
      },
      {
        icon: ShieldCheck,
        title: "Indywidualny dobór metody",
        text: "W zależności od sytuacji wykorzystujemy oprysk szczegółowy, zamgławianie ULV, gorącą parę lub połączenie kilku metod.",
      },
      {
        icon: Check,
        title: "Kontrola efektów",
        text: "Podczas drugiej wizyty sprawdzamy efekty pierwszego zabiegu, wykonujemy kolejny i przekazujemy zalecenia dotyczące dalszego postępowania.",
      },
    ],
  },
  {
    label: "Rozpoznanie problemu",
    icon: Search,
    title: "Objawy obecności",
    accent: "pluskiew",
    lead: "Pluskwy domowe",
    description: "często pozostają niezauważone przez dłuższy czas. Ukrywają się w trudno dostępnych miejscach, szczególnie w pobliżu łóżek oraz miejsc odpoczynku. Warto zwrócić uwagę na kilka charakterystycznych oznak ich obecności.",
    items: [
      {
        icon: Search,
        title: "Ślady na skórze",
        text: "Swędzące, czerwone ślady zauważone po przebudzeniu mogą sugerować obecność pluskiew. Same ugryzienia nie wystarczają jednak do potwierdzenia problemu.",
      },
      {
        icon: BedDouble,
        title: "Ślady na materacu i pościeli",
        text: "Drobne czarne kropki, niewielkie plamki krwi na pościeli oraz pozostawione wylinki mogą świadczyć o obecności pluskiew domowych.",
      },
      {
        icon: Bug,
        title: "Widoczne owady",
        text: "Pluskwy można zauważyć w szwach materaców, ramach łóżek, zagłówkach, tapicerowanych meblach oraz szczelinach przy listwach przypodłogowych.",
      },
    ],
  },
];

const whyCSS = `
.zp-why {
  font:16px/1.5 var(--font-geist-sans,Arial),Arial,sans-serif;
  color:#102942;background:linear-gradient(180deg,#f6f9fc,#fff 50%,#f2faf8);
}
.zp-why,.zp-why * {box-sizing:border-box}
.zp-why .zpw-wrap {max-width:1280px;margin:0 auto;padding:68px 32px}
.zp-why .zpw-block {
  --tint:#e8f0fc;--accent:#2156a6;
  display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);
  grid-template-areas:"copy list";align-items:center;gap:clamp(36px,5vw,68px);
}
.zp-why .zpw-block + .zpw-block {
  --tint:#e5f4ef;--accent:#186856;
  grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);
  grid-template-areas:"list copy";
  border-top:1px solid #d5e0e8;margin-top:54px;padding-top:54px;
}
.zp-why .zpw-copy {grid-area:copy}
.zp-why h2,.zp-why h3,.zp-why p,.zp-why ul {margin:0;padding:0}
.zp-why .zpw-label {
  display:inline-flex;align-items:center;gap:8px;
  color:var(--accent);background:var(--tint);
  border-radius:24px;padding:6px 13px;font-size:14px;font-weight:650;
}
.zp-why h2 {
  margin-top:18px;font-size:clamp(36px,3.8vw,50px);font-weight:760;
  letter-spacing:-.048em;line-height:1.08;color:#102942;
}
.zp-why h2 span {display:block;color:#1958c8}
.zp-why p {color:#415870;text-wrap:pretty}
.zp-why .zpw-copy p {max-width:520px;margin-top:20px;font-size:18px;line-height:1.6}
.zp-why strong {font-weight:650;color:#102942}
.zp-why ul {
  grid-area:list;list-style:none;padding:4px 26px;background:#fff;
  border:1px solid #d5e0e8;border-radius:24px;box-shadow:0 18px 48px -28px #16395940;
}
.zp-why li {display:flex;align-items:flex-start;gap:15px;padding:21px 0}
.zp-why li + li {border-top:1px solid #dce6ed}
.zp-why li > svg {
  flex:none;box-sizing:content-box;padding:11px;border-radius:14px;
  color:var(--accent);background:var(--tint);
}
.zp-why h3 {font-size:18px;font-weight:700;line-height:1.3;color:#102942;letter-spacing:-.015em}
.zp-why li p {font-size:15px;line-height:1.55;margin-top:5px}
@media (max-width:959px) {
  .zp-why .zpw-wrap {max-width:670px;padding:46px 24px}
  .zp-why .zpw-block,.zp-why .zpw-block + .zpw-block {
    grid-template-columns:minmax(0,1fr);grid-template-areas:"copy" "list";gap:22px;
  }
  .zp-why .zpw-block + .zpw-block {margin-top:36px;padding-top:36px}
  .zp-why .zpw-copy p {max-width:none}
}
@media (max-width:600px) {
  .zp-why .zpw-wrap {padding:32px 18px}
  .zp-why .zpw-block,.zp-why .zpw-block + .zpw-block {gap:18px}
  .zp-why .zpw-block + .zpw-block {margin-top:28px;padding-top:28px}
  .zp-why .zpw-label {font-size:13px;padding:5px 11px}
  .zp-why h2 {margin-top:14px;font-size:clamp(26px,7.8vw,38px)}
  .zp-why .zpw-copy p {margin-top:14px;font-size:16px;line-height:1.5}
  .zp-why ul {padding:0 16px;border-radius:19px}
  .zp-why li {display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px 10px;align-items:center;padding:16px 0}
  .zp-why li > svg {padding:8px;border-radius:12px}
  .zp-why li > div {display:contents}
  .zp-why h3 {font-size:16px}
  .zp-why li p {grid-column:1/-1;font-size:14px;line-height:1.5;margin:0}
}
`;

export default function Whyus() {
  return (
    <div className="zp-why">
      <style>{whyCSS}</style>
      <div className="zpw-wrap">
        {panels.map(({ icon: Badge, label, title, accent, lead, description, items }) => (
          <section className="zpw-block" key={title}>
            <div className="zpw-copy">
              <span className="zpw-label">
                <Badge size={16} aria-hidden="true" />
                {label}
              </span>
              <h2>{title} <span>{accent}</span></h2>
              <p><strong>{lead}</strong> {description}</p>
            </div>
            <ul role="list">
              {items.map(({ icon: Icon, title: itemTitle, text }) => (
                <li key={itemTitle}>
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <h3>{itemTitle}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
