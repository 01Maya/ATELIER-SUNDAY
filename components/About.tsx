
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Split from "./Split";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const text =
  "Good clothes take time. Every piece starts with a friendly talk, is cut by hand in our Paris studio, and is made to be loved for many years.";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const st = {
        trigger: ref.current,
        start: "top top",
        end: "+=170%",
        scrub: 0.5,
      };

      gsap.to(".a-w", {
        opacity: 1,
        stagger: 0.5,
        ease: "none",
        scrollTrigger: { ...st, pin: true },
      });

      gsap.to(".a-s1", {
        yPercent: -30,
        rotate: -4,
        ease: "none",
        scrollTrigger: st,
      });

      gsap.to(".a-s2", {
        yPercent: -60,
        rotate: 6,
        ease: "none",
        scrollTrigger: st,
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="about"
      className="relative grid min-h-svh place-items-center overflow-hidden bg-powder px-[8vw] py-[12vh]"
    >
      {/* Portrait image */}
      <div
        className="
          a-s1 absolute
          left-[2vw] top-[16vh]
          z-[3]
          aspect-[3/4]
          w-[29vw] min-w-[105px] max-w-[260px]
          overflow-hidden rounded-t-full
          opacity-90
          md:left-[5vw] md:top-[14vh]
          md:w-[min(20vw,260px)]
        "
      >
        <Image
          src="/images/portrait.jpg"
          alt="Portrait of a smiling woman in a cream blazer"
          fill
          sizes="(max-width: 768px) 29vw, 20vw"
          className="object-cover"
        />
      </div>

      {/* Lavender suit image */}
      <div
        className="
          a-s2 absolute
          bottom-[16vh] right-[2vw]
          z-[3]
          aspect-square
          w-[28vw] min-w-[100px] max-w-[240px]
          overflow-hidden rounded-full
          opacity-90
          md:right-[6vw] md:bottom-[10vh]
          md:w-[min(18vw,240px)]
        "
      >
        <Image
          src="/images/lavender.jpg"
          alt="Lavender tailored suit"
          fill
          sizes="(max-width: 768px) 28vw, 18vw"
          className="object-cover object-[55%_25%]"
        />
      </div>

      {/* Overlapping story typography */}
      <p
        className="
          relative z-[2]
          mx-auto
          max-w-[19ch]
          text-center
          font-serif
          text-[clamp(2rem,5vw,4.6rem)]
          font-light
          leading-[1.12]
          md:max-w-[22ch]
        "
      >
        <Split text={text} cls="a-w opacity-[.14]" />
      </p>

      {/* Section label */}
      <span className="absolute bottom-[6vh] left-[8vw] z-[4] text-[.65rem] uppercase tracking-[.28em]">
        01 — Brand story
      </span>
    </section>
  );
}
