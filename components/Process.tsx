"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const steps = [
  { n: "i", t: "conversation", d: "We start with a friendly talk. We learn how you live, what you love to wear and what you need.", img: "cream-seated", bg: "bg-powder", pos: "50% 25%" },
  { n: "ii", t: "pattern", d: "We take your measurements and draw a paper pattern by hand. It is made only for you.", img: "pattern", bg: "bg-lav", pos: "50% 50%" },
  { n: "iii", t: "fitting", d: "You try the garment twice. We adjust it until it fits perfectly and feels comfortable.", img: "fitting", bg: "bg-blush", pos: "62% 40%" },
  { n: "iv", t: "delivery", d: "Your piece is pressed, wrapped with care and delivered. About fifty hours of work, made to look easy.", img: "walk", bg: "bg-cream", pos: "50% 25%" },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>(".p-card");
    const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: `+=${cards.length * 80}%`, pin: true, scrub: 0.5 } });
    cards.forEach((c, i) => {
      if (i) {
        tl.fromTo(c, { yPercent: 100 }, { yPercent: 0, ease: "power2.inOut", duration: 1 })
          .to(cards[i - 1], { scale: 0.92, opacity: 0.55, ease: "none", duration: 1 }, "<");
      }
      tl.fromTo(c.querySelectorAll(".p-t"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.7, ease: "power3.out" }, i ? "<.35" : 0)
        .fromTo(c.querySelector(".p-img"), { scale: 1.35 }, { scale: 1, ease: "none", duration: 1.2 }, i ? "<" : 0)
        .to({}, { duration: 0.5 });
    });
  }, { scope: ref });

  return (
    <section ref={ref} id="process" className="relative h-svh overflow-hidden bg-ink">
      {steps.map((s, i) => (
        <div key={s.n} className={`p-card absolute inset-0 grid grid-rows-[auto_1fr] items-center gap-4 px-[6vw] pb-[8vh] pt-[11vh] will-change-transform md:grid-cols-[1.1fr_1fr] md:grid-rows-none md:gap-[5vw] md:pt-[14vh] ${s.bg} ${i ? "rounded-t-[44px]" : ""}`}>
          <div>
            <div className="p-t font-serif text-[clamp(4.5rem,15vw,14rem)] italic leading-[.8] text-corn">{s.n}</div>
            <h3 className="p-t my-2 text-[clamp(2.2rem,5vw,5rem)] md:my-4">The <em className="text-corn">{s.t}</em></h3>
            <p className="p-t max-w-[42ch] text-sm leading-7">{s.d}</p>
          </div>
          <div className="relative h-full max-h-[34vh] overflow-hidden rounded-t-[140px] md:max-h-[68vh] md:rounded-t-[260px]">
            <div className="p-img absolute inset-0">
              <Image src={`/images/${s.img}.jpg`} alt={`Step ${s.n}: ${s.t}`} fill sizes="(max-width:768px) 90vw, 45vw" className="object-cover" style={{ objectPosition: s.pos }} />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
