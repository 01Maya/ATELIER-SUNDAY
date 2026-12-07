"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const items = [
  { t: "Blazers", d: "Refined layers for every occasion.", img: "lavender", pos: "55% 20%", c: "lg:col-start-1 lg:col-end-3 lg:row-start-1 lg:row-end-3 col-span-2 row-span-2" },
  { t: "Fabrics", d: "Soft cloth, chosen by hand.", img: "pattern", pos: "60% 45%", c: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2" },
  { t: "Trousers", d: "Tailored comfort, all day.", img: "walk", pos: "50% 78%", c: "lg:col-start-4 lg:col-end-6 lg:row-start-1 lg:row-end-2" },
  { t: "Jackets", d: "Soft shoulders, easy to wear.", img: "cream-seated", pos: "50% 35%", c: "lg:col-start-3 lg:col-end-5 lg:row-start-2 lg:row-end-3 col-span-2" },
  { t: "Suits", d: "Power dressing, made simple.", img: "blue-seated", pos: "50% 30%", c: "lg:col-start-5 lg:col-end-6 lg:row-start-2 lg:row-end-3" },
  { t: "Everyday", d: "Easy pieces for every day.", img: "hero", pos: "66% 20%", c: "lg:col-start-6 lg:col-end-7 lg:row-start-1 lg:row-end-3" },
];

export default function Collections() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.utils.toArray<HTMLElement>(".bt").forEach((b, i) => {
      gsap.fromTo(b, { clipPath: "inset(100% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.3, ease: "expo.out", delay: (i % 3) * 0.08, scrollTrigger: { trigger: b, start: "top 90%" } });
      gsap.fromTo(b.querySelector(".bt-img"), { yPercent: -8, scale: 1.18 }, { yPercent: 8, scale: 1.18, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "bottom top", scrub: true } });
    });
    gsap.from(".c-head > *", { y: 50, opacity: 0, stagger: 0.12, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 70%" } });
  }, { scope: ref });

  return (
    <section ref={ref} id="collections" className="relative bg-cream px-[5vw] pb-[12vh] pt-[16vh]">
      <header className="c-head mb-[5vh] flex flex-wrap items-end justify-between gap-8">
        <h2 className="text-[clamp(3rem,8vw,8rem)]"><em className="text-corn">The</em> Collection</h2>
        <p className="max-w-[30ch] text-sm leading-7">Autumn / Winter 26. Made-to-measure pieces in colours you will love.</p>
      </header>

      <div className="grid auto-rows-[clamp(170px,26vh,240px)] grid-flow-dense grid-cols-2 gap-3.5 lg:auto-rows-[clamp(200px,32vh,320px)] lg:grid-cols-6">
        {items.map((it) => (
          <a key={it.t} href="#booking" className={`bt group relative overflow-hidden rounded-[22px] bg-grey text-white ${it.c} ${it.t === "Blazers" ? "lg:col-span-2" : ""}`}>
            <div className="bt-img absolute inset-0">
              <Image src={`/images/${it.img}.jpg`} alt={it.t} fill sizes="(max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-[1200ms] group-hover:scale-105" style={{ objectPosition: it.pos }} />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
            <div className="absolute bottom-4 left-4 right-14 z-10 lg:bottom-5 lg:left-6 lg:right-[4.6rem]">
              <h3 className="text-[clamp(1.6rem,2.4vw,2.6rem)]">{it.t}</h3>
              <p className="mt-1 hidden text-[.8rem] leading-snug opacity-90 sm:block">{it.d}</p>
            </div>
            <b className="absolute bottom-3 right-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/80 font-normal transition-all duration-500 group-hover:-rotate-45 group-hover:bg-white group-hover:text-ink lg:bottom-4 lg:right-4 lg:h-10 lg:w-10">→</b>
          </a>
        ))}
      </div>
    </section>
  );
}
