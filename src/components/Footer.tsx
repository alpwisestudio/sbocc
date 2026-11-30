"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { contatti } from "@/lib/content";
import { ArrowUpRight } from "./icons";
import Magnetic from "./motion/Magnetic";
import { FadeUp, SplitReveal } from "./motion/Reveal";

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wy = useTransform(scrollYProgress, [0.3, 1], ["45%", "0%"]);

  return (
    <footer id="contatti" ref={ref} className="card card-white footer" aria-labelledby="contatti-h">
      <div className="footer-top">
        <div className="footer-cta">
          <FadeUp className="footer-pic zoom">
            <Image src="/img/spalle.jpg" alt="Bambina in equilibrio sulle mani di un acrobata" fill sizes="200px" style={{ objectFit: "cover" }} />
          </FadeUp>
          <div className="stack-16">
            <SplitReveal className="h2" as="h2">
              {"Vieni a provare.\nLa prima lezione è per conoscerci."}
            </SplitReveal>
            <span id="contatti-h" hidden>
              Contatti
            </span>
            <div className="chips">
              <a className="chip chip-line chip-link" href={contatti.telefonoHref}>
                {contatti.telefono}
              </a>
              <a className="chip chip-line chip-link" href={`mailto:${contatti.email}`}>
                {contatti.email}
              </a>
              <a className="chip chip-line chip-link" href={contatti.instagram}>
                Instagram @sboccirco
              </a>
              <a className="chip chip-line chip-link" href={contatti.facebook}>
                Facebook
              </a>
            </div>
          </div>
        </div>
        <div className="footer-side">
          <address>
            <strong>Sede</strong>
            <span>{contatti.indirizzo}</span>
            <span>{contatti.citta}</span>
          </address>
          <Magnetic strength={0.45}>
            <a href={`mailto:${contatti.email}`} className="round round-xl round-accent spin-hover" aria-label="Scrivici una mail" data-cursor="Scrivi">
              <ArrowUpRight size={26} />
            </a>
          </Magnetic>
        </div>
      </div>
      <div className="footer-legal">
        <span>Impronte Creative ASDC · C.F./P.I. 03223300124</span>
        <span>EST — 2009</span>
        <span>
          <a href="#">Privacy</a> · <a href="#">Cookie</a>
        </span>
      </div>
      <motion.p className="wordmark footer-word" style={{ y: wy }} aria-hidden="true">
        {"sbocc".split("").map((c, i) => (
          <motion.span key={i} className="fw-char" whileHover={{ y: "-14%", color: "var(--accent)" }} transition={{ type: "spring", stiffness: 400, damping: 12 }}>
            {c}
          </motion.span>
        ))}
      </motion.p>
    </footer>
  );
}
