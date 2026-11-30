"use client";

import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { eventi } from "@/lib/content";
import { ArrowUpRight } from "./icons";
import { ScrollHighlight } from "./motion/Reveal";

export default function Eventi() {
  const [active, setActive] = useState<number | null>(null);
  const [pointer, setPointer] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 180, damping: 22 });
  const y = useSpring(my, { stiffness: 180, damping: 22 });
  const { scrollYProgress } = useScroll({ target: section, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [10, -4]);
  const lift = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const shown = active ?? 3;

  return (
    <section id="eventi" ref={section} className="card card-dark card-pad section-gap eventi" aria-labelledby="eventi-h">
      <div className="head-row">
        <p className="eyebrow eyebrow-light">Workshop &amp; eventi</p>
        <ScrollHighlight
          as="h2"
          className="h2 h2-light eventi-h"
          text="Maestri ospiti, workshop intensivi e una rassegna di circo teatro in tribuna."
        />
        <span id="eventi-h" hidden>
          Workshop ed eventi
        </span>
      </div>

      <div className="eventi-body">
        <div
          className="ev-list"
          ref={list}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || !list.current) return;
            if (!pointer) setPointer(true);
            const r = list.current.getBoundingClientRect();
            mx.set(e.clientX - r.left);
            my.set(e.clientY - r.top);
          }}
          onMouseLeave={() => {
            setActive(null);
            setPointer(false);
          }}
        >
          {eventi.map((ev, i) => (
            <motion.a
              key={ev.titolo}
              href="#contatti"
              className={`ev ${active === i ? "is-active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <span className="ev-title">{ev.titolo}</span>
              <span className="ev-tags">
                {ev.tags.map((t) => (
                  <span className="chip chip-sm chip-ghost" key={t}>
                    {t}
                  </span>
                ))}
              </span>
              <span className="ev-meta">
                {ev.meta}
                <span className="round round-sm ev-arrow">
                  <ArrowUpRight size={14} />
                </span>
              </span>
            </motion.a>
          ))}

          {/* Preview that follows the mouse over the list */}
          <motion.div className="ev-preview" style={{ x, y }} aria-hidden="true">
            <AnimatePresence>
              {active !== null && pointer && (
                <motion.div
                  key={active}
                  className="ev-preview-in"
                  initial={{ scale: 0.4, opacity: 0, rotate: -8 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 22 }}
                >
                  <Image src={eventi[active].img} alt="" fill sizes="220px" style={{ objectFit: "cover" }} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div className="ev-side" style={{ rotate, y: lift }}>
          <AnimatePresence initial={false}>
            <motion.div
              key={shown}
              className="fill"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Image src={eventi[shown].img} alt="Acrobata in verticale di notte davanti al pubblico" fill sizes="320px" style={{ objectFit: "cover" }} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
