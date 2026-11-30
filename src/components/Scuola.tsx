"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { contatti } from "@/lib/content";
import { ArrowRight, ArrowUpRight, Plus } from "./icons";
import Counter from "./motion/Counter";
import { FadeUp, ImageReveal, SplitReveal } from "./motion/Reveal";

const voci = [
  {
    titolo: "Da Juggling Lab a SBOCC",
    testo:
      "Nata come laboratorio itinerante nel 2009, dal 2016 la scuola ha una casa: una sala grande e attrezzata dove si allenano bambini, ragazzi e adulti.",
  },
  {
    titolo: "Chi insegna",
    testo:
      "I fondatori lavorano nel circo dal 2001 e portano in sala corsi, spettacoli e una rassegna di circo teatro. La scuola è gestita dall’associazione Impronte Creative.",
    link: { href: contatti.staff, label: "Conosci lo staff" },
  },
];

export default function Scuola() {
  const [open, setOpen] = useState(0);

  return (
    <section id="scuola" className="row" aria-labelledby="scuola-h">
      <FadeUp className="card card-soft card-pad scuola-main">
        <p className="eyebrow">La scuola</p>
        <SplitReveal className="h2" as="h2">
          {"La prima scuola di circo"}
          <span className="inline-pic">
            <Image src="/img/scuola-cerchio.jpg" alt="" width={160} height={90} />
          </span>
          {"contemporaneo della provincia di Varese."}
        </SplitReveal>
        <span id="scuola-h" hidden>
          La scuola
        </span>
        <div className="chips">
          {["Dal 2009, prima itinerante", "Sede fissa dal 2016", "Impronte Creative ASDC"].map((c, i) => (
            <FadeUp as="span" className="chip chip-line" key={c} delay={0.3 + i * 0.08} y={16}>
              {c}
            </FadeUp>
          ))}
        </div>

        <div className="acc">
          {voci.map((v, i) => {
            const isOpen = open === i;
            return (
              <div className={`acc-item ${isOpen ? "is-open" : ""}`} key={v.titolo}>
                <h3>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    {v.titolo}
                    <Plus open={isOpen} />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                      className="acc-body"
                    >
                      <p>{v.testo}</p>
                      {v.link && (
                        <a className="link-draw" href={v.link.href}>
                          {v.link.label} <ArrowUpRight size={14} />
                        </a>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          <div className="acc-item">
            <a className="acc-link" href={contatti.brochure}>
              Scarica la brochure (PDF) <ArrowUpRight />
            </a>
          </div>
        </div>
      </FadeUp>

      <FadeUp className="card card-white scuola-side" delay={0.15}>
        <div className="scuola-side-copy">
          <div className="stack-14">
            <span className="est">
              <span className="dot dot-accent" /> EST — 2009
            </span>
            <p className="muted">I fondatori lavorano nel circo dal 2001. Oggi insegnano a bambini, ragazzi e adulti.</p>
          </div>
          <div className="stack-16">
            <p className="h3">
              Allenati con chi
              <br />
              fa circo dal 2001
            </p>
            <a href="#corsi" className="btn btn-dark">
              Scopri i corsi <ArrowRight />
            </a>
          </div>
        </div>
        <div className="scuola-photo zoom">
          <ImageReveal className="fill" parallax={6}>
            <Image src="/img/bambini.jpg" alt="Bambina appesa a testa in giù al cerchio aereo con l’insegnante" fill sizes="(max-width: 760px) 100vw, 30vw" style={{ objectFit: "cover" }} />
          </ImageReveal>
          <span className="chip chip-white float-tr">Circomotricità</span>
          <motion.div
            className="stat-glass"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.5 }}
          >
            <div>
              <span className="tiny muted">Tribuna</span>
              <span className="stat-num">
                <Counter to={120} /> posti
              </span>
            </div>
            <span className="chip chip-dark">Sala certificata</span>
          </motion.div>
        </div>
      </FadeUp>
    </section>
  );
}
