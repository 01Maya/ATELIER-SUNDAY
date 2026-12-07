"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const services = [
  { n: "01", t: "The wardrobe edit", d: "Bring the pieces you never reach for. We diagnose fit, proportion and the missing link in your rotation.", p: "90 min · €180" },
  { n: "02", t: "A pattern of your own", d: "We archive your measurements, posture and preferences in a living pattern that gets sharper every visit.", p: "from €1,200" },
  { n: "03", t: "Cloth, sourced personally", d: "A private textile pull from mills in Yorkshire, Biella and Japan, chosen around your life—not a swatch wall.", p: "by appointment" },
  { n: "04", t: "The second life service", d: "Re-cut, re-line or re-imagine a treasured garment before it leaves your wardrobe for good.", p: "from €90" },
];

export default function Services() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".s-row", { y: 60, opacity: 0, stagger: 0.12, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 65%" } });
    gsap.from(".s-line", { scaleX: 0, transformOrigin: "left", stagger: 0.12, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 65%" } });
  }, { scope: ref });

  return (
    <section ref={ref} id="services" className="bg-ink px-[5vw] py-[14vh] text-cream">
      <div className="mb-[6vh] flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-[clamp(2.8rem,7vw,7rem)]">Our <em className="text-lav">services</em></h2>
        <span className="text-[.7rem] uppercase tracking-[.28em] text-corn">What we do</span>
      </div>
      <ul>
        {services.map((s) => (
          <li key={s.n} className="s-row group relative">
            <span className="s-line absolute inset-x-0 top-0 h-px bg-cream/25" />
            <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-2 py-7 transition-all duration-500 group-hover:pl-4 md:grid-cols-[6rem_1.2fr_1.5fr_auto] md:py-9">
              <span className="text-[.7rem] tracking-[.28em] text-corn">{s.n}</span>
              <h3 className="font-serif text-[clamp(1.8rem,3.4vw,3.4rem)] transition-colors group-hover:text-blush">{s.t}</h3>
              <p className="col-span-2 max-w-[44ch] text-sm leading-7 text-grey md:col-span-1">{s.d}</p>
              <span className="col-span-2 text-[.75rem] uppercase tracking-[.2em] text-lav md:col-span-1">{s.p}</span>
            </div>
          </li>
        ))}
        <li className="relative"><span className="s-line absolute inset-x-0 top-0 h-px bg-cream/25" /></li>
      </ul>
    </section>
  );
}
