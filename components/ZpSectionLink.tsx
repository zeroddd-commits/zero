"use client";

import type { ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const cityPages = new Set<string>([
  "/pluskwy/stalowawola",
  "/pluskwy/nisko",
  "/pluskwy/lublin",
  "/pluskwy/rzeszow",
  "/pluskwy/krasnik",
  "/pluskwy/ostrowiecswietokrzyski",
  "/pluskwy/tarnobrzeg",
  "/pluskwy/sandomierz",
  "/pluskwy/lezajsk",
  "/pluskwy/bilgoraj"
]);

export default function ZpSectionLink({ href, ...props }: ComponentProps<typeof Link>) {
  const pathname = usePathname();
  const local = cityPages.has((pathname ?? "").replace(/\/$/, ""));
  const section = href === "/#faq" || href === "/#cennik";
  return <Link {...props} href={local && section ? href.slice(1) : href} />;
}
