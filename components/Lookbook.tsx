
"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface Spread {
  img: string;
  pos: string;
  plate: string;
  eyebrow: string;
  title: [string, string];
  rev?: boolean;
  lede?: string;
  body?: string;
  pull?: string;
  stats?: [string, string][];
  credits?: [string, string][];
}

const spreads: Spread[] = [
  {
    img: "rooftop",
    pos: "60% 30%",
    plate: "Plate 01 — Cream wool blazer, Paris rooftops.",
    eyebrow: "Cover story",
    title: ["The Quiet ", "Hour"],
    lede:
      "A good jacket is more than clothing. It is the first thing you choose each morning, the quiet confidence you carry into every room, and the piece that makes even the simplest outfit feel considered. For this season, we travelled through the soft morning light of Paris, capturing the effortless rhythm of everyday dressing. From the gentle structure of tailored shoulders to the fluid movement of fine wool, every detail tells a story of thoughtful design. We asked each model to simply walk home, letting the city, the light and the clothes speak for themselves. Nothing hurried, nothing overstated — just beautiful pieces made to be worn, lived in and loved for years.",
    body:
      "Clean shoulders, a gentle waist and fabric that moves with you. This chapter is about wearing less, but wearing it well.",
  },
  {
    img: "fitting",
    pos: "62% 40%",
    plate: "Plate 02 — The shoulder fitting, rue Cambon studio.",
    eyebrow: "Behind the seams",
    title: ["Made by ", "hand"],
    rev: true,
    lede:
      "Every Atelier Sunday piece is cut, pinned and sewn by one tailor, from the first line to the last stitch. No shortcuts and no factory lines. Just patient hands and good cloth.",
    stats: [
      ["20", "Hours per piece"],
      ["3", "Fittings"],
      ["2", "Tailor"],
    ],
  },
  {
    img: "walk",
    pos: "50% 20%",
    plate: "Plate 03 — Navy pinstripe, walking home through Paris.",
    eyebrow: "The evening edit",
    title: ["Dusk, ", "Seine"],
    pull: "“Dress as if the evening is already yours.”",
    credits: [
      ["Pinstripe blazer", "€1,480"],
      ["Wide-leg trousers", "€740"],
      ["Silk shirt", "€390"],
      ["Leather handbag", "€620"],
    ],
  },
];

export default function Lookbook() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const getDistance = () =>
        Math.max(
          0,
          (track.current?.scrollWidth ?? 0) - window.innerWidth
        );

      const horizontalTween = gsap.to(track.current, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: () => `+=${getDistance() * 1.1}`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            gsap.set(".l-bar", { scaleX: self.progress });
          },
        },
      });

      gsap.utils.toArray<HTMLElement>(".l-spread").forEach((spread) => {
        gsap.from(spread.querySelectorAll(".l-r > *"), {
          y: 30,
          opacity: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: spread,
            containerAnimation: horizontalTween,
            start: "left 80%",
            toggleActions: "play none none reverse",
          },
        });

        gsap.fromTo(
          spread.querySelector(".l-img"),
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: spread,
              containerAnimation: horizontalTween,
              start: "left right",
              end: "right left",
              scrub: true,
            },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id="lookbook"
      className="relative h-svh overflow-hidden bg-cream"
    >
      {/* Header */}
      <div className="absolute inset-x-5 top-[4vh] z-20 flex justify-between text-[.6rem] uppercase tracking-[.2em] text-corn md:inset-x-[3vw] md:top-24 md:text-[.65rem] md:tracking-[.25em]">
        <span>The Lookbook</span>
        <span>Issue Nº 07 · Autumn 26</span>
      </div>

      {/* Horizontal track */}
      <div ref={track} className="flex h-full w-max">
        {spreads.map((s) => (
          <article
            key={s.plate}
            className="l-spread grid h-full w-screen grid-rows-[auto_1fr] gap-4 px-5 pb-[8vh] pt-[11vh] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:grid-rows-none md:gap-0 md:px-[3vw] md:pb-[7vh] md:pt-[17vh]"
          >
            {/* Image */}
            <div
              className={`flex min-h-0 w-full flex-col ${
                s.rev
                  ? "md:order-2 md:pl-[2vw]"
                  : "md:pr-[2vw]"
              }`}
            >
              <div className="relative h-[26svh] min-h-[180px] w-full flex-none overflow-hidden rounded-[3px] md:h-auto md:min-h-0 md:flex-1">
                <div className="l-img absolute inset-y-0 -left-[5%] w-[110%]">
                  <Image
                    src={`/images/${s.img}.jpg`}
                    alt={s.plate}
                    fill
                    sizes="(max-width: 768px) 90vw, 48vw"
                    className="object-cover"
                    style={{ objectPosition: s.pos }}
                  />
                </div>
              </div>

              <p className="mt-2 text-[.65rem] text-corn md:mt-3 md:text-xs">
                {s.plate}
              </p>
            </div>

            {/* Text content */}
            <div
              className={`l-r flex min-h-0 w-full flex-col justify-start pt-1 md:pt-1 ${
                s.rev
                  ? "md:order-1 md:border-r md:border-ink/20 md:pr-[3.5vw] md:pl-[1vw]"
                  : "md:border-l md:border-ink/20 md:pl-[3.5vw] md:pr-[1vw]"
              }`}
            >
              {/* Eyebrow */}
              <span className="text-[.65rem] uppercase tracking-[.25em] text-ink/75 md:text-[.7rem]">
                {s.eyebrow}
              </span>

              {/* Heading */}
              <h2 className="mt-2 mb-3 font-serif text-[clamp(2.8rem,5.4vw,6.2rem)] leading-[1.02] tracking-[-0.035em] md:mt-4 md:mb-5">
                {s.title[0]}
                <em className="font-normal text-corn">
                  {s.title[1]}
                </em>
              </h2>

              {/* Quote */}
              {s.pull && (
                <p className="mb-5 w-full font-serif text-[clamp(1.8rem,3vw,3.1rem)] italic leading-[1.13]">
                  {s.pull}
                </p>
              )}

              {/* Main paragraph */}
              {s.lede && (
                <p className="w-full text-justify text-[.78rem] leading-[1.7] first-letter:float-left first-letter:pr-2 first-letter:font-serif first-letter:text-5xl first-letter:leading-[.8] first-letter:text-violet md:text-[.9rem] md:leading-[1.85]">
                  {s.lede}
                </p>
              )}

              {/* Supporting paragraph */}
              {s.body && (
                <p className="mt-3 w-full border-t border-ink/10 pt-3 text-justify text-[.78rem] leading-[1.7] text-ink/70 md:mt-5 md:pt-4 md:text-[.88rem] md:leading-[1.85]">
                  {s.body}
                </p>
              )}

              {/* Statistics */}
              {s.stats && (
                <div className="mt-9 grid grid-cols-3 gap-3 border-t border-ink/15 pt-6 md:mt-12 md:gap-5">
                  {s.stats.map(([number, label]) => (
                    <div key={label}>
                      <b className="block font-serif text-[clamp(2.8rem,4vw,4.5rem)] font-light leading-none text-corn">
                        {number}
                      </b>
                      <span className="mt-2 block text-[.58rem] uppercase tracking-[.13em] text-ink/75 md:text-[.68rem]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Product credits */}
              {s.credits && (
                <ul className="mt-3 w-full max-w-[650px] border-t border-ink/15 md:max-w-[640px]">
                  {s.credits.map(([name, price]) => (
                    <li
                      key={name}
                      className="flex items-center justify-between gap-3 border-b border-ink/10 px-2 py-3 text-[.78rem] sm:px-0 md:py-4 md:text-[.86rem]"
                    >
                      <span>{name}</span>
                      <b className="shrink-0 font-medium">{price}</b>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Scroll progress */}
      <div className="absolute inset-x-5 bottom-[3vh] z-20 flex items-center gap-3 md:inset-x-[3vw] md:gap-5">
        <span className="whitespace-nowrap text-[.65rem] uppercase tracking-[.23em]">
          Scroll to turn the page
        </span>

        <div className="h-px flex-1 bg-grey">
          <div className="l-bar h-0.5 origin-left scale-x-0 bg-violet" />
        </div>
      </div>
    </section>
  );
}
