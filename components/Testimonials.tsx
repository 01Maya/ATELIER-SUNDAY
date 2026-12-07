"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Split from "./Split";
gsap.registerPlugin(useGSAP);

const quotes = [
  { q: "The first jacket that has ever fitted me perfectly.", a: "Camille D. — Art director, Paris", img: "portrait", bg: "#DCEBFA" },
  { q: "I wore it to an important meeting and to lunch afterwards. It suited both.", a: "Imogen R. — Founder, London", img: "cream-seated", bg: "#E9BFD0" },
  { q: "Real luxury, calm and unhurried. Exactly what I was looking for.", a: "Sofia M. — Editor, Milan", img: "blue-seated", bg: "#C9BDF5" },
  { q: "Fifty hours of work, yet every stitch is quiet and perfect.", a: "Léa B. — Architect, Lyon", img: "seated-lav", bg: "#F7F3EB" },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);
  const startX = useRef<number | null>(null);
  const [i, setI] = useState(0);
  const go = (n: number) => setI((n + quotes.length) % quotes.length);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % quotes.length), 7000);
    return () => clearInterval(t);
  }, [i]);

  useGSAP(() => {
    gsap.to(ref.current, { backgroundColor: quotes[i].bg, duration: 0.9 });
    gsap.fromTo(`.q-${i} .q-av`, { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1, ease: "expo.out" });
    gsap.fromTo(`.q-${i} .q-w`, { yPercent: 115 }, { yPercent: 0, stagger: 0.03, duration: 0.8, ease: "power3.out", delay: 0.15 });
    gsap.fromTo(`.q-${i} figcaption`, { opacity: 0 }, { opacity: 1, duration: 0.7, delay: 0.6 });
  }, { scope: ref, dependencies: [i] });

  return (
    <section ref={ref} id="testimonials" style={{ backgroundColor: quotes[0].bg }}
      className="relative flex min-h-svh touch-pan-y flex-col overflow-hidden py-5 md:py-[8vh]"
      onPointerDown={(e) => (startX.current = e.clientX)}
      onPointerUp={(e) => { if (startX.current !== null && Math.abs(e.clientX - startX.current) > 50) go(i + (e.clientX < startX.current ? 1 : -1)); startX.current = null; }}>
      <div className="flex justify-between px-[8vw] text-[.7rem] uppercase tracking-[.28em]">
        <span>Kind words</span><span>0{i + 1} / 0{quotes.length}</span>
      </div>

      <div className="relative flex-1">
        {quotes.map((t, k) => (
          <figure key={t.a} aria-hidden={k !== i} className={`q-${k} absolute inset-0 grid content-center items-center gap-3 px-[7vw] transition-opacity duration-500 md:grid-cols-[.6fr_1.4fr] md:gap-[6vw] md:px-[8vw] ${k === i ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <div className="q-av relative h-[32svh] w-[64%] overflow-hidden rounded-t-[160px] md:h-[min(58vh,520px)] md:w-auto md:rounded-t-[300px]">
              <Image src={`/images/${t.img}.jpg`} alt={t.a} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover object-[50%_22%]" />
            </div>
<div className="relative flex h-[31svh] min-h-[190px] flex-col md:h-[min(70vh,620px)] md:min-h-0 md:pt-[8vh]">
  <blockquote className="text-[clamp(1.55rem,7vw,2.5rem)] leading-[1.04] md:text-[clamp(1.9rem,4.6vw,4.8rem)]">
    <Split text={t.q} cls="q-w" />
  </blockquote>

  <figcaption className="mt-2 text-[.65rem] uppercase tracking-[.2em] text-violet md:mt-5 md:text-[.7rem] md:tracking-[.28em]">
    {t.a}
  </figcaption>

<div className="mt-auto flex items-center gap-4 pt-6 md:absolute md:bottom-[8vh] md:left-0 md:mt-0 md:gap-5 md:pt-0">
    <button
      aria-label="Previous"
      onClick={() => go(i - 1)}
      className="h-10 w-10 border border-ink text-lg transition-colors hover:bg-ink hover:text-white md:h-12 md:w-12"
    >
      ←
    </button>

    <div className="flex items-center gap-2">
      {quotes.map((quote, slide) => (
        <button
          key={quote.a}
          aria-label={`Slide ${slide + 1}`}
          onClick={() => go(slide)}
          className={`h-2 rounded-full transition-all duration-500 ${
            slide === i ? "w-8 bg-violet" : "w-2 bg-ink/25"
          }`}
        />
      ))}
    </div>

    <button
      aria-label="Next"
      onClick={() => go(i + 1)}
      className="h-10 w-10 border border-ink text-lg transition-colors hover:bg-ink hover:text-white md:h-12 md:w-12"
    >
      →
    </button>
  </div>
</div>
          </figure>
        ))}
      </div>
    </section>
  );
}
