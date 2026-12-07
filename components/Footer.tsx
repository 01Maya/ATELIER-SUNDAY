"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const cols = [
  ["Atelier", "12 Rue Cambon", "75001 Paris"],
  ["Hours", "Tue – Sat", "10:00 – 18:30"],
  ["Follow", "Instagram", "Pinterest", "Journal"],
  ["Write", "hello@ateliersunday.fr"],
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".f-col", { y: 30, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: ref.current, start: "top 80%" } });
    gsap.fromTo(".f-word", { xPercent: 15 }, { xPercent: -12, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: true } });
  }, { scope: ref });

  return (
    <footer ref={ref} className="overflow-hidden bg-ink px-[5vw] pb-[4vh] pt-[10vh] text-cream">
      <div className="flex flex-wrap justify-between gap-8 text-sm leading-8 text-grey">
        {cols.map(([h, ...rest]) => (
          <div key={h} className="f-col">
            <b className="mb-2 block text-[.68rem] font-medium uppercase tracking-[.26em] text-blush">{h}</b>
            {rest.map((r) => <div key={r}>{r}</div>)}
          </div>
        ))}
      </div>
      <div className="f-word my-[8vh] whitespace-nowrap font-serif text-[21vw] font-light leading-[.8] tracking-[-.03em] text-lav">
        Atelier <em className="text-blush">Sunday</em>
      </div>
      <div className="flex flex-wrap justify-between gap-4 text-[.68rem] uppercase tracking-[.2em] text-corn">
        <span>© 2026 Atelier Sunday</span><span>Made with care, in Paris</span>
      </div>
    </footer>
  );
}
