import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, ChevronRight, Phone, Plus, Info, MapPin } from "lucide-react";
import { cities, guides, photos } from "./_dane";
import "./poradnik.css";

export type Chapter = {
  id: string;
  title: string;
  items: [string, string][];
  note: string;
  photo: string;
};

const sources = [
  ["CDC – pluskwy i ukąszenia", "https://www.cdc.gov/bed-bugs/about/index.html"],
  ["EPA – jak znaleźć pluskwy", "https://www.epa.gov/bedbugs/how-find-bed-bugs"],
  ["EPA – zwalczanie pluskiew", "https://www.epa.gov/bedbugs/do-it-yourself-bed-bug-control"],
  ["EPA – przygotowanie mieszkania", "https://www.epa.gov/bedbugs/preparing-treatment-against-bed-bugs"],
  ["NHS – objawy i pielęgnacja skóry", "https://www.nhs.uk/conditions/bedbugs/"],
  ["NHS – reakcje na ukąszenia", "https://www.nhs.uk/conditions/insect-bites-and-stings/"],
];

function Photo({ name, hero = false, small = false }: { name: string; hero?: boolean; small?: boolean }) {
  return <Image src={`/images/poradnik/${name}.webp`} alt={small ? "" : photos[name]}
    width={760} height={504} priority={hero}
    sizes={small ? "(max-width: 640px) 112px, 300px" : "(max-width: 900px) 100vw, 600px"} />;
}

export default function Guide({ guide, chapters, faq }: {
  guide: typeof guides[number]; chapters: Chapter[]; faq: [string, string][];
}) {
  const links = [...chapters, { id: "pytania", title: "Najczęstsze pytania" }];
  const index = <ol>{links.map(x => <li key={x.id}><a href={`#${x.id}`}>{x.title}</a></li>)}</ol>;
  const words = guide.title.split(" ");
  const cut = guide.photo === "kontrola" ? 3 : 2;
  const title = words.slice(0, -cut).join(" ");
  const accent = words.slice(-cut).join(" ");
  return (
    <main className="zp-guide">
      <article>
        <header className="pg-hero">
          <div className="pg-wrap">
            <nav aria-label="Ścieżka nawigacji" className="pg-path">
              <Link href="/">Strona główna</Link><ChevronRight size={14} aria-hidden />
              <a href="#poradniki">Poradnik</a><ChevronRight size={14} aria-hidden />
              <span aria-current="page">{guide.short}</span>
            </nav>
            <div className="pg-cover">
              <div>
                <p className="pg-label"><BookOpen size={18} aria-hidden />Poradnik ZeroPluskiew.pl</p>
                <h1>{title} <span>{accent}</span></h1>
                <p className="pg-lead">{guide.lead}</p>
                <a className="pg-jump" href={`#${chapters[0].id}`}>Przejdź do porad <ArrowRight size={18} aria-hidden /></a>
              </div>
              <figure>
                <Photo name={guide.photo} hero />
                {guide.photo === "skora" && <figcaption>Ilustracja poglądowa. Wygląd zmian nie przesądza o przyczynie.</figcaption>}
              </figure>
            </div>
          </div>
        </header>
        <div className="pg-wrap pg-read">
          <nav className="pg-toc" aria-label="Spis treści">
            <div><strong>W tym poradniku</strong>{index}</div>
            <details><summary>Spis treści <Plus size={18} aria-hidden /></summary>{index}</details>
          </nav>
          <div className="pg-body">
            {chapters.map((c,i) => (
              <section key={c.id} id={c.id}>
                <h2><span className="pg-n" aria-hidden>{String(i+1).padStart(2,"0")}</span>{c.title}</h2>
                {c.photo && <figure className="pg-inline"><Photo name={c.photo} /><figcaption>{photos[c.photo]}</figcaption></figure>}
                {c.items.map(([label, text]) => <div className="pg-item" key={label}>
                  <h3>{label}</h3><p>{text}</p>
                </div>)}
                {c.note && <aside><Info size={20} aria-hidden />{c.note}</aside>}
              </section>
            ))}
            <div className="pg-sources">
              <strong>Źródła i dalsza lektura</strong>
              {sources.slice(0, guide.photo === "skora" ? 6 : 4).map(([name,url]) =>
                <a key={url} href={url}>{name}</a>)}
            </div>
          </div>
        </div>
        <section className="pg-faq" id="pytania">
          <div className="pg-wrap">
            <h2>Najczęstsze <span>pytania</span></h2>
            <div className="pg-box">
              {faq.map(([q,a]) => <details key={q}><summary>{q}<Plus size={19} aria-hidden /></summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>
      </article>
      <div className="pg-wrap pg-last">
        <section className="pg-contact">
          <div><h2>Podejrzewasz pluskwy?</h2>
            <p>Możesz zadzwonić także bez zdjęcia. Powiedz, gdzie zauważasz ślady i od kiedy. Podpowiemy, co zrobić dalej.</p>
          </div>
          <div className="pg-actions">
            <a href="tel:+48572512543"><Phone size={20} aria-hidden />572 512 543</a>
            <strong><Phone size={20} aria-hidden />572 512 543</strong>
            <Link href="/#cennik">Zobacz cennik <ArrowRight size={17} aria-hidden /></Link>
          </div>
        </section>
        <section id="poradniki">
          <h2>Przeczytaj <span>również</span></h2>
          <div className="pg-more">
            {guides.filter(g=>g.slug!==guide.slug).map(g=>
              <Link key={g.slug} href={`/poradnik/${g.slug}`}>
                <Photo name={g.photo} small />
                <span>{g.title}<ArrowRight size={18} aria-hidden /></span>
              </Link>)}
          </div>
        </section>
        <details className="pg-region">
          <summary><span><MapPin size={20} aria-hidden />Gdzie usuwamy pluskwy?</span><Plus size={19} aria-hidden /></summary>
          <nav aria-label="Obszar działania">{cities.map(c=>
            <Link key={c.slug} href={`/pluskwy/${c.slug}`}>{c.name}</Link>)}
            <Link href="/uslugi/pluskwy">Zakres usług</Link>
          </nav>
        </details>
      </div>
    </main>
  );
}
