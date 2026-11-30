"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import SiteNav from "./SiteNav";

const EASE = [0.2, 0.8, 0.2, 1] as const;
const START = 1.05; // after the intro curtain lifts

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <header id="top" ref={ref} className="hero">
      <motion.div className="hero-media" style={{ y: imgY, scale: imgScale }}>
        <motion.div
          className="hero-media-in"
          initial={{ scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE, delay: START - 0.4 }}
        >
          <Image
            src="/img/hero-aerea.jpg"
            alt="Due acrobate in spaccata nel cerchio aereo, davanti al pubblico all’aperto"
            fill
            priority
            sizes="100vw"
            style={{ objectFit: "cover", objectPosition: "center 30%" }}
          />
        </motion.div>
      </motion.div>
      <div className="hero-scrim" aria-hidden="true" />

      <SiteNav />

      <motion.div className="hero-mid" style={{ y: copyY, opacity: fade }}>
        <div className="hero-copy">
          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: START + 0.55 }}
          >
            Scuola di circo contemporaneo
            <br />a Cardano al Campo.
          </motion.p>
          <motion.span
            className="chip chip-glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: START + 0.75 }}
          >
            <span className="dot dot-live" /> Corsi per bambini, ragazzi e adulti · dal 2009
          </motion.span>
        </div>
        <motion.div
          className="hero-tags"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: START + 0.9 }}
        >
          <span className="tag-glass">Aerea · Acrobatica · Circo teatro</span>
          <span className="tag-glass">Sala con tribuna da 120 posti</span>
        </motion.div>
      </motion.div>

      <motion.h1 className="wordmark hero-word" style={{ y: wordY }} aria-label="SBOCC, scuola di circo">
        {"sbocc".split("").map((c, i) => (
          <span className="wm-mask" key={i} aria-hidden="true">
            <motion.span
              className="wm-char"
              initial={{ y: "105%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: START + 0.05 + i * 0.07 }}
            >
              {c}
            </motion.span>
          </span>
        ))}
      </motion.h1>
    </header>
  );
}
