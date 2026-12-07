"use client";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const lines = ["Timeless", "Tailoring"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const small = window.innerWidth < 700;
    gsap.set(".h-mask", { clipPath: small ? "inset(20% 14% 20% 14% round 300px 300px 0 0)" : "inset(14% 35% 14% 35% round 400px 400px 0 0)" });
    gsap.set(".h-img", { scale: 1.35 });

    gsap.timeline({ defaults: { ease: "expo.out" } })
      .fromTo(".h-mask", { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 1.6 })
      .fromTo(".h-ch", { yPercent: 125, rotate: 7, opacity: 0 }, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.5, stagger: 0.045 }, 0.35)
      .fromTo(".h-sub > *", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.1, stagger: 0.15 }, 1.1);

    gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top top", end: "+=170%", pin: true, scrub: 0.5 } })
      .to(".h-mask", { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)", ease: "none" }, 0)
      .to(".h-img", { scale: 1, ease: "none" }, 0)
      .to(".h-title", { scale: 0.86, ease: "none" }, 0.2)
      .to(".h-sub", { opacity: 0, y: -40, ease: "none" }, 0);
  }, { scope: ref });

  return (
    <section ref={ref} id="top" className="relative isolate grid h-svh place-items-center overflow-hidden bg-cream">
      <div className="h-mask absolute inset-0 opacity-0">
        <div className="h-img absolute inset-0">
          <Image src="/images/hero.jpg" alt="Woman in a cream tailored suit" fill priority loading="eager" sizes="100vw" className="object-cover object-[62%_25%]" />
        </div>
      </div>

      <h1 className="h-title pointer-events-none relative z-10 text-center text-[clamp(3rem,11vw,11rem)] leading-[.9] tracking-[.01em] text-white mix-blend-difference">
        {lines.map((l, i) => (
          <div key={l} className={`overflow-hidden px-[.05em] pb-[.14em] ${i ? "italic" : ""}`}>
            {l.split("").map((c, k) => <span key={k} className="h-ch inline-block opacity-0">{c}</span>)}
          </div>
        ))}
      </h1>

      <div className="h-sub absolute inset-x-[4vw] bottom-[7vh] z-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
        <p className="max-w-[26ch] text-sm leading-relaxed">Made by hand in Paris. Calm, well-cut clothes for women who value quality.</p>
        <div className="hidden items-center gap-3 text-[.7rem] uppercase tracking-[.28em] md:flex"><span className="block h-px w-14 bg-ink" />Scroll</div>
      </div>
    </section>
  );
}
