"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Split from "./Split";
gsap.registerPlugin(useGSAP, ScrollTrigger);

const field = "booking-field w-full border-0 border-b border-ink bg-transparent py-3 outline-none transition-colors placeholder:text-ink/60 focus:border-violet";

export default function Booking() {
  const ref = useRef<HTMLElement>(null);
  const [sent, setSent] = useState(false);

  useGSAP(() => {
    gsap.from(".b-w", { yPercent: 125, rotate: 6, skewY: 6, opacity: 0, stagger: 0.1, duration: 1.5, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 60%" } });
    gsap.from(".b-in > *", { y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: ref.current, start: "top 55%" } });
  }, { scope: ref });

  return (
    <section ref={ref} id="booking" className="grid min-h-svh items-center gap-12 bg-cream bg-cover bg-center px-[6vw] pb-[10vh] pt-[14vh] md:grid-cols-2 md:gap-[6vw]" style={{ backgroundImage: "url(/images/paper.jpg)" }}>
      <div className="b-in">
        <span className="text-[.7rem] uppercase tracking-[.28em]">Start with the right questions</span>
        <h2 className="mt-5 text-[clamp(3rem,8vw,8rem)]"><Split text="Book a fitting" cls="b-w" /></h2>
        <p className="mt-6 max-w-[38ch] leading-7">Bring a favourite garment, a half-formed idea or simply the occasion. We will meet you where you are and build the next step together.</p>
        <div className="mt-10 grid max-w-[34rem] grid-cols-3 gap-3 border-t border-ink/20 pt-4 text-[.65rem] uppercase tracking-[.16em] text-ink/65">
          <span>01 · Talk</span><span>02 · Measure</span><span>03 · Make</span>
        </div>
      </div>

      <form className="b-in grid gap-6" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
        <input className={field} placeholder="Full name" required autoComplete="name" />
        <input className={field} type="email" placeholder="Email" required autoComplete="email" />
        <select className={`${field} booking-select`} defaultValue="Made-to-measure jacket" aria-label="Service">
          <option>Made-to-measure jacket</option><option>Trousers &amp; skirts</option><option>Coat</option><option>Occasion &amp; bridal</option><option>Something bespoke</option>
        </select>
        <textarea className={field} rows={3} placeholder="Tell us about the occasion" />
        <button className="group relative w-fit overflow-hidden rounded-full bg-ink px-10 py-5 text-[.72rem] font-medium uppercase tracking-[.24em] text-white">
          <span className="absolute inset-0 translate-y-full bg-violet transition-transform duration-500 group-hover:translate-y-0" />
          <span className="relative">{sent ? "Merci — we will be in touch" : "Request appointment"}</span>
        </button>
      </form>
    </section>
  );
}
