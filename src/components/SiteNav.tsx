"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { contatti, navLinks } from "@/lib/content";
import { lockScroll } from "./motion/SmoothScroll";
import { ArrowUpRight } from "./icons";

const EASE = [0.76, 0, 0.24, 1] as const;

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="SBOCC, torna all’inizio"
    >
      <span className="logo-badge">
        <Image
          src="/img/logo-icon.png"
          alt=""
          width={32}
          height={32}
          priority
        />
      </span>
      <span className="logo-word">sbocc</span>
    </a>
  );
}

function NavPill({ onDark = true }: { onDark?: boolean }) {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <ul
      className={`nav-pill ${onDark ? "" : "nav-pill-light"}`}
      onMouseLeave={() => setHover(null)}
    >
      {navLinks.map((l, i) => (
        <li key={l.href}>
          <a
            href={l.href}
            onMouseEnter={() => setHover(i)}
            onFocus={() => setHover(i)}
          >
            {hover === i && (
              <motion.span
                layoutId={onDark ? "pill-dark" : "pill-light"}
                className="nav-pill-bg"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            )}
            <span className="nav-pill-label">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function Burger({
  open,
  onClick,
  dark = false,
}: {
  open: boolean;
  onClick: () => void;
  dark?: boolean;
}) {
  return (
    <button
      type="button"
      className={`burger ${dark ? "burger-dark" : ""}`}
      aria-expanded={open}
      aria-controls="menu"
      aria-label={open ? "Chiudi il menu" : "Apri il menu"}
      onClick={onClick}
    >
      <span />
      <span />
    </button>
  );
}

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const { scrollY } = useScroll();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useMotionValueEvent(scrollY, "change", (v) =>
    setStuck(v > window.innerHeight * 0.8),
  );

  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* Nav inside the hero */}
      <motion.nav
        className="nav"
        aria-label="Principale"
        initial={{ opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1], delay: 1.25 }}
      >
        <Logo light />
        <NavPill />
        <a href="#contatti" className="btn btn-accent nav-cta">
          Prova una lezione <ArrowUpRight />
        </a>
        <Burger open={open} onClick={() => setOpen(true)} />
      </motion.nav>

      {mounted &&
        createPortal(
          <>
            {/* Compact bar once the hero is gone */}
            <AnimatePresence>
              {stuck && !open && (
                <motion.div
                  className="mini"
                  initial={{ y: -90, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -90, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                >
                  <Logo />
                  <NavPill onDark={false} />
                  <a href="#contatti" className="btn btn-accent btn-sm nav-cta">
                    Prova una lezione <ArrowUpRight />
                  </a>
                  <Burger open={open} onClick={() => setOpen(true)} dark />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Full-screen menu (phones and tablets) */}
            <AnimatePresence>
              {open && (
                <motion.div
                  id="menu"
                  className="menu"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu"
                  initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
                  animate={{
                    clipPath: "circle(150% at calc(100% - 44px) 44px)",
                  }}
                  exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <div className="menu-top">
                    <Logo light />
                    <Burger open onClick={() => setOpen(false)} />
                  </div>
                  <ul className="menu-links">
                    {[
                      ...navLinks,
                      { href: "#contatti", label: "Contatti" },
                    ].map((l, i) => (
                      <li key={l.href} className="menu-li">
                        <motion.a
                          href={l.href}
                          onClick={() => setOpen(false)}
                          initial={{ y: "110%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "110%" }}
                          transition={{
                            duration: 0.7,
                            ease: EASE,
                            delay: 0.25 + i * 0.06,
                          }}
                        >
                          <span className="menu-num">0{i + 1}</span>
                          {l.label}
                        </motion.a>
                      </li>
                    ))}
                  </ul>
                  <motion.div
                    className="menu-foot"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <a href={contatti.telefonoHref}>{contatti.telefono}</a>
                    <a href={`mailto:${contatti.email}`}>{contatti.email}</a>
                    <a
                      href="#contatti"
                      className="btn btn-accent"
                      onClick={() => setOpen(false)}
                    >
                      Prova una lezione <ArrowUpRight />
                    </a>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body,
        )}
    </>
  );
}
