"use client";
import { useEffect, useState } from "react";
import { lockScroll, scrollTo } from "./SmoothScroll";

const links = [["Story", "about"], ["Collections", "collections"], ["Services", "services"], ["Process", "process"], ["Lookbook", "lookbook"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    lockScroll(open);
    return () => lockScroll(false);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => scrollTo("#" + id), 60);
  };

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-ink/10 bg-cream/90 px-[4vw] py-2 backdrop-blur md:border-0 md:bg-transparent md:py-5 md:text-white md:mix-blend-difference md:backdrop-blur-none">
        <a href="#top" onClick={go("top")} className="font-serif text-xl tracking-[.14em] md:text-2xl">ATELIER SUNDAY</a>
        <ul className="hidden gap-9 text-[.7rem] uppercase tracking-[.22em] md:flex">
          {links.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} onClick={go(id)} className="hover:opacity-60 transition-opacity">{l}</a></li>
          ))}
        </ul>
        <a href="#booking" onClick={go("booking")} className="hidden border border-current px-5 py-3 text-[.7rem] uppercase tracking-[.22em] md:inline-block">Book a fitting</a>
        <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="relative h-11 w-11 md:hidden">
          <span className={`absolute left-3 right-3 h-[1.5px] bg-ink transition-all duration-500 ${open ? "top-[21px] rotate-45" : "top-[17px]"}`} />
          <span className={`absolute left-3 right-3 h-[1.5px] bg-ink transition-all duration-500 ${open ? "top-[21px] -rotate-45" : "top-[26px]"}`} />
        </button>
      </nav>

      <div
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-cream px-[8vw] pb-[8vh] pt-[14vh] transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] md:hidden ${open ? "visible" : "invisible delay-700"}`}
        style={{ clipPath: open ? "inset(0 0 0 0)" : "inset(0 0 100% 0)" }}
      >
        {[...links, ["Book a fitting", "booking"]].map(([l, id], i) => (
          <a key={id} href={`#${id}`} onClick={go(id)} style={{ transitionDelay: open ? `${150 + i * 60}ms` : "0ms" }}
            className={`flex items-baseline justify-between border-b border-grey py-2 font-serif text-[clamp(2.2rem,10vw,3.4rem)] transition-all duration-700 ${open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}>
            {l}<small className="font-sans text-[.65rem] tracking-[.2em] text-corn">0{i + 1}</small>
          </a>
        ))}
        <p className="mt-8 text-sm leading-7 opacity-70">12 Rue Cambon, Paris<br />hello@ateliersunday.fr</p>
      </div>
    </>
  );
}
