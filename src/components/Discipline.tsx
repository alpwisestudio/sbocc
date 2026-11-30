"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { discipline } from "@/lib/content";
import Magnetic from "./motion/Magnetic";
import { FadeUp, SplitReveal } from "./motion/Reveal";
import { ArrowUpRight } from "./icons";

export default function Discipline() {
  const [active, setActive] = useState(0);
  const d = discipline[active];

  return (
    <section id="discipline" className="row" aria-labelledby="disc-h">
      <FadeUp className="card disc-photo">
        <AnimatePresence initial={false}>
          <motion.div
            key={d.img}
            className="fill"
            initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.15 }}
            animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image src={d.img} alt={d.alt} fill sizes="(max-width: 760px) 100vw, 50vw" style={{ objectFit: "cover" }} />
          </motion.div>
        </AnimatePresence>
        <motion.div className="disc-float" layout>
          <div className="disc-float-top">
            <span className="strong-sm">Discipline</span>
            <span className="chip chip-lime chip-xs">
              {active + 1} / {discipline.length}
            </span>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={d.nome}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="stack-10"
            >
              <span className="disc-name">{d.nome}</span>
              <p className="small muted">{d.testo}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </FadeUp>

      <FadeUp className="card card-soft card-pad disc-list" delay={0.12}>
        <p className="eyebrow">Le discipline</p>
        <SplitReveal className="h2" as="h2">
          {"Sei modi di staccare i piedi da terra."}
        </SplitReveal>
        <span id="disc-h" hidden>
          Le discipline
        </span>
        <ol className="dl">
          {discipline.map((x, i) => (
            <motion.li
              key={x.nome}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.05 * i, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <button
                type="button"
                className={`dl-row ${i === active ? "is-active" : ""}`}
                aria-pressed={i === active}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="dl-name">
                  <span className="dl-bar" aria-hidden="true" />
                  {x.nome}
                </span>
                <span className="dl-note">{x.nota}</span>
              </button>
            </motion.li>
          ))}
        </ol>
        <div className="disc-cta">
          <Magnetic>
            <a href="#corsi" className="round round-xl round-accent spin-hover" aria-label="Vedi tutti i corsi e gli orari">
              <ArrowUpRight size={26} />
            </a>
          </Magnetic>
          <span className="caps">
            Tutti i corsi
            <br />e gli orari
          </span>
        </div>
      </FadeUp>
    </section>
  );
}
