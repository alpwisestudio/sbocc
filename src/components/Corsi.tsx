"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { corsi } from "@/lib/content";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";
import { FadeUp, SplitReveal } from "./motion/Reveal";

export default function Corsi() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    const n = (i + corsi.length) % corsi.length;
    setActive(n);
    const el = track.current?.querySelectorAll<HTMLElement>(".corso")[n];
    if (el && window.matchMedia("(max-width: 760px)").matches) {
      track.current?.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
    }
  };

  const c = corsi[active];

  return (
    <section id="corsi" className="card card-white card-pad section-gap" aria-labelledby="corsi-h">
      <div className="head-row">
        <div className="stack-20">
          <div className="chips">
            <span className="chip chip-line chip-sm">3 fasce d’età</span>
            <span className="chip chip-line chip-sm">Corsi annuali</span>
          </div>
          <SplitReveal className="h2" as="h2">
            {"Un corso per ogni età,\ndal primo equilibrio al trapezio."}
          </SplitReveal>
          <span id="corsi-h" hidden>
            Corsi
          </span>
        </div>
        <FadeUp as="p" className="muted lead-sm" delay={0.3}>
          Scegli la fascia d’età, poi la disciplina. La prima lezione serve a capire da dove partire.
        </FadeUp>
      </div>

      <div className="corsi-grid">
        <FadeUp className="corsi-ctrl">
          <div className="corsi-count">
            <span className="big-num" aria-live="polite">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={active}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                  style={{ display: "inline-block" }}
                >
                  0{active + 1}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="muted-dark">/ 03</span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={c.id}
              className="corsi-text"
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
              transition={{ duration: 0.45 }}
            >
              <span className="chip chip-accent chip-sm">{c.label}</span>
              <p>{c.testo}</p>
            </motion.div>
          </AnimatePresence>
          <div className="corsi-btns">
            <button type="button" className="round round-line" aria-label="Corso precedente" onClick={() => go(active - 1)}>
              <ArrowLeft size={18} />
            </button>
            <button type="button" className="round round-accent" aria-label="Corso successivo" onClick={() => go(active + 1)}>
              <ArrowRight size={18} />
            </button>
            <div className="dots" aria-hidden="true">
              {corsi.map((_, i) => (
                <motion.span key={i} animate={{ width: i === active ? 28 : 8, opacity: i === active ? 1 : 0.4 }} />
              ))}
            </div>
          </div>
        </FadeUp>

        <div className="corsi-track" ref={track}>
          {corsi.map((k, i) => (
            <FadeUp key={k.id} className="corso-wrap" delay={0.12 * i}>
              <a
                href={k.href}
                className={`corso zoom ${i === active ? "is-active" : ""}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                data-cursor="Vedi"
              >
                <Image src={k.img} alt={k.alt} fill sizes="(max-width: 760px) 82vw, 25vw" style={{ objectFit: "cover" }} />
                <span className="corso-shade" />
                <span className="chip chip-white float-tl">{k.label}</span>
                <span className="corso-foot">
                  <span className="corso-title">
                    {k.titolo[0]}
                    <br />
                    {k.titolo[1]}
                  </span>
                  <span className="round round-white corso-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
