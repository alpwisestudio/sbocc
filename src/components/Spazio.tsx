"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { ArrowRight } from "./icons";
import Counter from "./motion/Counter";
import { FadeUp, ImageReveal, SplitReveal } from "./motion/Reveal";

export default function Spazio() {
  return (
    <section id="spazio" className="row" aria-labelledby="spazio-h">
      <FadeUp className="card card-white card-pad spazio-copy">
        <div className="stack-20">
          <p className="eyebrow">Lo spazio</p>
          <SplitReveal className="h2" as="h2">
            {"Una sala da circo,\nanche per te."}
          </SplitReveal>
          <span id="spazio-h" hidden>
            Lo spazio
          </span>
          <FadeUp as="p" className="muted lead" delay={0.25}>
            Attrezzatura certificata e tribuna fino a 120 spettatori. Puoi affittarla per corsi, workshop, feste e prove.
          </FadeUp>
        </div>
        <a href="#contatti" className="btn btn-dark">
          Chiedi disponibilità <ArrowRight />
        </a>
      </FadeUp>

      <div className="card spazio-photo">
        <ImageReveal className="fill" parallax={10}>
          <Image src="/img/piramide.jpg" alt="Piramide umana di allievi sul palco" fill sizes="(max-width: 760px) 100vw, 60vw" style={{ objectFit: "cover", objectPosition: "center 35%" }} />
        </ImageReveal>
        <span className="chip chip-white float-tl">In scena</span>
        <motion.div
          className="spazio-stats"
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1], delay: 0.6 }}
        >
          <div>
            <Counter to={120} className="stat-big" />
            <span className="tiny muted">posti in tribuna</span>
          </div>
          <span className="vr" aria-hidden="true" />
          <div>
            <Counter to={2016} from={2001} duration={2.2} className="stat-big" />
            <span className="tiny muted">sede fissa</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
