"use client";

import { useEffect, useId, useRef, useState } from "react";
import ZpSectionLink from "./ZpSectionLink";
import Link from "next/link";
import {
  ChevronDown,
  ChevronRight,
  MapPin,
  BookOpen,
  Menu,
  X,
} from "lucide-react";

const pluskwyCities = [
  {
    name: "Stalowa Wola",
    href: "/pluskwy/stalowawola",
  },
  {
    name: "Nisko",
    href: "/pluskwy/nisko",
  },
  {
    name: "Lublin",
    href: "/pluskwy/lublin",
  },
  {
    name: "Rzeszów",
    href: "/pluskwy/rzeszow",
  },
  {
    name: "Kraśnik",
    href: "/pluskwy/krasnik",
  },
  {
    name: "Ostrowiec Świętokrzyski",
    href: "/pluskwy/ostrowiecswietokrzyski",
  },
  {
    name: "Tarnobrzeg",
    href: "/pluskwy/tarnobrzeg",
  },
  {
    name: "Sandomierz",
    href: "/pluskwy/sandomierz",
  },
  {
    name: "Leżajsk",
    href: "/pluskwy/lezajsk",
  },
  {
    name: "Biłgoraj",
    href: "/pluskwy/bilgoraj",
  },
];

const poradnik = [
  {
    name: "Jak szybko pozbyć się pluskiew domowych?",
    href: "/poradnik/jak-pozbyc-sie-pluskiew-domowych-szybko",
  },
  {
    name: "Pluskwy w domu – co robić?",
    href: "/poradnik/pluskwy-w-domu-co-robic",
  },
  {
    name: "Jak sprawdzić, czy są pluskwy w łóżku?",
    href: "/poradnik/jak-sprawdzic-czy-sa-pluskwy-w-lozku",
  },
  {
    name: "Ugryzienia pluskwy – jak wyglądają?",
    href: "/poradnik/ugryzienia-pluskwy-jak-wygladaja",
  },
  {
    name: "Pluskwy – objawy obecności",
    href: "/poradnik/pluskwy-objawy-obecnosci",
  },
];

const links = [
  {
    name: "Dla firm",
    href: "/uslugi/dlafirm",
  },
  {
    name: "FAQ",
    href: "/#faq",
  },
  {
    name: "Kontakt",
    href: "/kontakt",
  },
];

const groups = [
  { id: "cities", name: "Obszar działania", title: "Usuwanie pluskiew w Twoim mieście", Icon: MapPin, items: pluskwyCities },
  { id: "guide", name: "Poradnik", title: "Poradnik o pluskwach", Icon: BookOpen, items: poradnik },
];

const css = `
.zpn {
  --ink:#102942; --blue:#1958c8; --height:80px;
  position:sticky;top:0;z-index:50;background:#fff;color:var(--ink);
  font:500 15px/1.4 var(--font-geist-sans,Arial),Arial,sans-serif;
  border-bottom:1px solid #dfe9ef;box-shadow:0 4px 20px #16395906;
}
.zpn,.zpn * {box-sizing:border-box}
.zpn a,.zpn button {color:inherit;text-decoration:none}
.zpn button {border:0;background:none;cursor:pointer;padding:0;font:inherit}
.zpn svg {flex:none}
.zpn :focus-visible {outline:3px solid #3872c9;outline-offset:2px}
.zpn .zn-wrap {height:var(--height);max-width:1280px;padding:0 32px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
.zpn .zn-logo {display:flex;align-items:center;gap:4px;margin-left:-11px;white-space:nowrap;line-height:1.2}
.zpn .zn-logo img {width:58px;height:58px;object-fit:contain}
.zpn .zn-logo b {font-weight:760;font-size:19px;letter-spacing:-.045em}
.zpn .zn-logo b span {color:var(--blue)}
.zpn .zn-logo small {display:block;margin-top:3px;font-size:12px;color:#51677b;font-weight:450}
.zpn nav {display:flex;align-items:center;gap:clamp(14px,1.65vw,26px);color:#28425a}
.zpn .zn-top {display:flex;position:relative;align-items:center;gap:6px;min-height:44px;white-space:nowrap}
.zpn .zn-top::after {content:"";position:absolute;bottom:2px;height:3px;left:1px;right:1px;border-radius:4px;background:#6fb6aa;transform:scaleX(0);transform-origin:left}
.zpn .zn-top:hover,.zpn .zn-top[aria-expanded=true],.zpn .zn-top:focus-visible {color:var(--blue)}
.zpn .zn-top:is(:hover,:focus-visible,[aria-expanded=true])::after {transform:scaleX(1)}
.zpn [aria-expanded=true].zn-top svg {transform:rotate(180deg)}
.zpn .zn-group {position:relative}
.zpn .zn-drop {position:absolute;left:50%;transform:translateX(-50%);top:100%;padding-top:12px;width:404px}
.zpn .zn-cities {width:506px}
.zpn .zn-panel {padding:10px;background:white;border:1px solid #dbe6ed;border-radius:20px;box-shadow:0 18px 48px #1029421c;max-height:calc(100dvh - 100px);overflow:auto;overscroll-behavior:contain}
.zpn .zn-heading {display:flex;align-items:center;gap:10px;padding:13px;border-radius:13px;background:#edf6f6;font-weight:650;color:#214e50;margin-bottom:6px}
.zpn .zn-list {display:grid}
.zpn .zn-cities .zn-list {grid-template-columns:repeat(2,minmax(0,1fr))}
.zpn .zn-list a {display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:44px;padding:10px;border-radius:10px;font-size:14px;overflow-wrap:anywhere}
.zpn .zn-list svg {color:#7792aa}
.zpn .zn-list a:is(:hover,:focus-visible) {background:#edf4ff;color:var(--blue)}
.zpn .zn-panel p {margin:6px 10px 4px;border-top:1px solid #e3eaef;padding-top:12px;color:#52677b;font-size:13px}
.zpn .zn-price {display:inline-flex;align-items:center;justify-content:center;gap:6px;background:var(--blue);color:#fff;font-size:15px;font-weight:650;min-height:46px;padding:10px 16px 10px 19px;border-radius:13px;white-space:nowrap;box-shadow:0 5px 12px #1958c81a}
.zpn .zn-price:hover {background:#1046a5}
.zpn .zn-toggle,.zpn .zn-drop[hidden] {display:none}
@media(max-width:1119px) {
  .zpn {--height:70px}
  .zpn .zn-wrap {padding:0 24px;gap:12px}
  .zpn .zn-price {margin-left:auto}
  .zpn .zn-toggle {order:3;display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:13px;background:#eff5fa;color:#173c60}
  .zpn nav {display:none;position:absolute;top:100%;left:0;right:0;padding:12px 20px 24px;background:white;max-height:calc(100vh - 72px);max-height:calc(100dvh - 72px);overflow:auto;overscroll-behavior:contain;border-block:1px solid #dfe9ef;box-shadow:0 18px 24px #10294212}
  .zpn nav[data-open=true] {display:block}
  .zpn .zn-top {width:100%;justify-content:space-between;min-height:50px;padding:0 10px;border-bottom:1px solid #eef2f6;font-size:16px}
  .zpn .zn-top::after {display:none}
  .zpn .zn-drop {position:static;transform:none;width:auto;padding:0}
  .zpn .zn-panel {border:0;padding:6px 0;box-shadow:none;max-height:none;overflow:visible}
}
@media(max-width:600px) {
  .zpn .zn-wrap {padding:0 16px 0 18px;gap:8px}
  .zpn .zn-logo {gap:0;margin-left:0}
  .zpn .zn-logo img {width:46px;height:46px}
  .zpn .zn-logo b {font-size:17px}
  .zpn .zn-logo small,.zpn .zn-price svg {display:none}
  .zpn .zn-price {font-size:13px;padding:8px 12px;min-height:44px}
  .zpn .zn-cities .zn-list {grid-template-columns:minmax(0,1fr)}
}
@media(max-width:369px) {
  .zpn .zn-wrap {padding:0 10px 0 18px;gap:5px}
  .zpn .zn-price span {display:none}
  .zpn .zn-price {text-transform:capitalize}
  .zpn .zn-logo b {font-size:15px}
}
@media(prefers-reduced-motion:no-preference) {
  .zpn .zn-top::after,.zpn .zn-top svg,.zpn .zn-price,.zpn .zn-price svg {transition:transform .18s,background-color .18s}
  .zpn .zn-price:hover svg {transform:translateX(2px)}
  .zpn .zn-panel {animation:zn-show .16s ease-out}
}
@keyframes zn-show {from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
`;

export default function Navbar() {
  const uid = useId();
  const root = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const hover = useRef<string | null>(null);

  function close() {
    hover.current = null;
    setActive(null);
    setMobile(false);
  }

  useEffect(() => {
    const media = window.matchMedia("(min-width:1120px)");
    const outside = (ev: Event) => {
      if (ev.target instanceof Node && !root.current?.contains(ev.target)) close();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    media.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      media.removeEventListener("change", close);
    };
  }, []);

  return (
    <header className="zpn" ref={root} onKeyDown={(e) => {
      if (e.key !== "Escape") return;
      if (active) {
        document.getElementById(uid + active + "-trigger")?.focus();
        setActive(null);
        hover.current = null;
      } else if (mobile) {
        close();
        toggle.current?.focus();
      }
    }}>
      <style>{css}</style>
      <div className="zn-wrap">
        <Link href="/" className="zn-logo" onClick={close}>
          <img src="/images/logopluskwyrzeszow.webp" alt="" width={58} height={58} />
          <span><b>ZeroPluskiew<span>.pl</span></b><small>Skuteczne usuwanie pluskiew.</small></span>
        </Link>
        <button type="button" className="zn-toggle" ref={toggle} aria-controls={uid}
          aria-expanded={mobile} aria-label={mobile ? "Zamknij menu" : "Otwórz menu"}
          onClick={() => {setMobile(!mobile); setActive(null);}}>
          {mobile ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
        </button>
        <nav id={uid} aria-label="Menu główne" data-open={mobile}>
          <Link className="zn-top" href="/" onClick={close}>Strona główna</Link>
          {groups.map(({id, name, title, Icon, items}) => (
            <div key={id} className="zn-group"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse" && window.matchMedia("(min-width:1120px)").matches && active !== id) {
                  hover.current = id;
                  setActive(id);
                }
              }}
              onPointerLeave={(e) => {
                if (hover.current === id && !e.currentTarget.contains(document.activeElement)) {
                  hover.current = null;
                  setActive(null);
                }
              }}
              onBlur={(e) => {
                if (active === id && !e.currentTarget.contains(e.relatedTarget)) {
                  hover.current = null;
                  setActive(null);
                }
              }}>
              <button type="button" className="zn-top" id={uid + id + "-trigger"}
                aria-controls={uid + id} aria-expanded={active === id}
                onClick={() => {
                  setActive(active === id && hover.current !== id ? null : id);
                  hover.current = null;
                }}>
                {name}<ChevronDown size={16} aria-hidden="true" />
              </button>
              <div id={uid + id} hidden={active !== id} className={`zn-drop zn-${id}`}>
                <div className="zn-panel">
                  <div className="zn-heading"><Icon size={19} aria-hidden="true" />{title}</div>
                  <div className="zn-list">
                    {items.map(item => (
                      <Link key={item.href} href={item.href} onClick={close}>
                        {item.name}<ChevronRight size={15} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                  {id === "cities" && <p>Obsługujemy również okoliczne miejscowości.</p>}
                </div>
              </div>
            </div>
          ))}
          {links.map(link => <ZpSectionLink key={link.href} className="zn-top" href={link.href} onClick={close}>{link.name}</ZpSectionLink>)}
        </nav>
        <ZpSectionLink className="zn-price" href="/#cennik" onClick={close} aria-label="Zobacz ceny">
          <span>Zobacz</span>Cennik<ChevronRight size={17} aria-hidden="true" />
        </ZpSectionLink>
      </div>
    </header>
  );
}
