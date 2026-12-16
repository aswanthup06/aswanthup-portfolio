"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FaLocationDot, FaBriefcase, FaDownload } from "react-icons/fa6";
import { useContactModal } from "../../context/ContactModalContext";
import { PREMIUM_EASE } from "../../lib/animations";
import { SITE_CONFIG } from "../../data/site";

/* -------------------------------------------------------------------------- */
/*  Animation variants                                                         */
/* -------------------------------------------------------------------------- */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: PREMIUM_EASE },
  },
};

/* -------------------------------------------------------------------------- */
/*  Portrait: Figma frame with Design / Code toggle                            */
/* -------------------------------------------------------------------------- */

type Mode = "design" | "code";

const MODES: { id: Mode; label: string }[] = [
  { id: "design", label: "Design" },
  { id: "code", label: "Code" },
];

/** Tiny syntax helpers so the snippet reads like real JSX. */
const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="text-primary">{children}</span>
);
const Str = ({ children }: { children: React.ReactNode }) => (
  <span className="text-pink-500">{children}</span>
);

function Portrait() {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>("design");
  const interacted = useRef(false);
  const isCode = mode === "code";

  // One-time hint: flip to Code briefly so people notice the toggle.
  // Stops as soon as the user touches it. Skipped for reduced motion.
  useEffect(() => {
    if (reduce) return;
    const toCode = window.setTimeout(() => {
      if (!interacted.current) setMode("code");
    }, 2400);
    const toDesign = window.setTimeout(() => {
      if (!interacted.current) setMode("design");
    }, 5200);
    return () => {
      window.clearTimeout(toCode);
      window.clearTimeout(toDesign);
    };
  }, [reduce]);

  const choose = (m: Mode) => {
    interacted.current = true;
    setMode(m);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      choose(isCode ? "design" : "code");
    }
  };

  return (
    // No opacity fade on the wrapper: the portrait is the LCP element,
    // so it only moves in and paints immediately.
    <motion.div
      initial={reduce ? false : { y: 18 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, delay: 0.1, ease: PREMIUM_EASE }}
      className="relative mx-auto w-full max-w-[240px] pb-6 sm:max-w-[270px] lg:max-w-[300px]"
    >
      {/* Ambient glow: radial gradient, much cheaper than blur-3xl */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-10 -z-10 opacity-50"
        style={{
          background:
            "radial-gradient(closest-side, var(--color-blob-1), transparent 70%)",
        }}
      />

      {/* Layer header + toggle */}
      <div className="mb-2 flex items-center justify-between gap-2 px-0.5">
        <span className="flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-primary">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="h-3 w-3 shrink-0 fill-current"
          >
            <path d="M8 1 11 4 8 7 5 4 8 1Zm0 8 3 3-3 3-3-3 3-3ZM1 8l3-3 3 3-3 3-3-3Zm8 0 3-3 3 3-3 3-3-3Z" />
          </svg>
          <span className="truncate">Portrait / Aswanth</span>
        </span>

        <div
          role="tablist"
          aria-label="Portrait view"
          onKeyDown={onKeyDown}
          className="inline-flex shrink-0 items-center gap-3 text-[11px] font-medium"
        >
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              tabIndex={mode === m.id ? 0 : -1}
              onClick={() => choose(m.id)}
              className={`transition-colors ${mode === m.id
                  ? m.id === "code"
                    ? "font-semibold text-pink-500"
                    : "font-semibold text-primary"
                  : "text-text-muted hover:text-text-primary"
                }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Frame */}
      <div
        className={`relative rounded-xl border-[1.5px] bg-surface-card p-2 shadow-[var(--shadow-card)] transition-colors duration-300 ${isCode ? "border-pink-500/70" : "border-primary/65"
          }`}
      >
        {/* Selection handles (design mode) */}
        {[
          "-left-1 -top-1",
          "-right-1 -top-1",
          "-left-1 -bottom-1",
          "-right-1 -bottom-1",
        ].map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`absolute ${pos} h-2 w-2 rounded-[2px] border-[1.5px] border-primary bg-surface-card transition-opacity duration-200 ${isCode ? "opacity-0" : "opacity-100"
              }`}
          />
        ))}

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-surface-muted">
          <Image
            src="/images/about/me.webp"
            alt={SITE_CONFIG.name}
            fill
            priority
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 270px, 240px"
            className="object-cover object-top"
          />

          {/* Dev-mode overlay */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${isCode ? "opacity-100" : "opacity-0"
              }`}
          >
            <div className="absolute inset-0 rounded-lg border-2 border-dashed border-pink-500/70" />
            <span className="absolute left-1/2 top-2 -translate-x-1/2 rounded bg-pink-500 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white">
              4:5
            </span>
            <span className="absolute right-2 top-2 rounded bg-pink-500 px-1.5 py-0.5 font-mono text-[10px] font-medium text-white">
              r 8
            </span>
          </div>

          {/* Multiplayer-style cursor (design mode) */}
          <motion.div
            aria-hidden="true"
            animate={
              reduce
                ? undefined
                : { x: [0, 8, 0], y: [0, -5, 0], opacity: isCode ? 0 : 1 }
            }
            transition={{
              x: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.2 },
            }}
            style={reduce ? { opacity: isCode ? 0 : 1 } : undefined}
            className="absolute bottom-5 left-4 flex items-start"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4 fill-primary">
              <path d="M2 1.5 13 7l-4.6 1.4L6.6 13 2 1.5Z" />
            </svg>
            <span className="-ml-0.5 mt-3 rounded-full rounded-tl-none bg-primary px-2.5 py-1 text-[11px] font-medium text-white shadow-md">
              Aswanth
            </span>
          </motion.div>
        </div>
      </div>

      {/* Inspect panel: the portrait as a React component */}
      <AnimatePresence>
        {isCode && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.25, ease: PREMIUM_EASE }}
            className="absolute -bottom-1 -right-2 z-10 w-[205px] rounded-lg border border-border-default bg-surface-card p-3 shadow-[var(--shadow-card)] sm:-right-6 sm:w-[225px]"
          >
            <p className="mb-1.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-wider text-text-muted">
              <span>Inspect</span>
              <span className="normal-case tracking-normal">React</span>
            </p>
            <pre className="overflow-hidden whitespace-pre font-mono text-[11px] leading-relaxed text-text-secondary">
              <code>
                <Tag>{"<Developer"}</Tag>
                {"\n  name="}
                <Str>{'"Aswanth"'}</Str>
                {"\n  role="}
                <Str>{'"UI Developer"'}</Str>
                {"\n  stack={["}
                <Str>{'"React"'}</Str>
                {", "}
                <Str>{'"Next.js"'}</Str>
                {"]}"}
                {"\n  openToWork\n"}
                <Tag>{"/>"}</Tag>
              </code>
            </pre>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom meta */}
      <div className="mt-2.5 flex items-center justify-between px-0.5 text-[11px] text-text-muted">
        <span className="inline-flex items-center gap-1.5 font-medium text-text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          UI Developer · React &amp; Next.js
        </span>
        <span className="font-mono text-[10px]">720 × 900</span>
      </div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                       */
/* -------------------------------------------------------------------------- */

export default function AboutHero() {
  const { openModal } = useContactModal();

  return (
    <section
      aria-label="Introduction"
      className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center text-center lg:items-start lg:text-left"
      >
        <motion.div
          variants={item}
          className="mb-5 inline-flex items-center gap-2 text-xs font-medium text-text-body md:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          Open to work · Remote or on-site across India
        </motion.div>

        {/* h1 stays static so it never delays LCP */}
        <h1 className="text-3xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-4xl lg:text-5xl xl:text-[56px]">
          UI engineering,
          <span className="mt-1.5 block text-brand-gradient">
            built to hold up.
          </span>
        </h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-lg text-sm leading-relaxed text-text-body sm:text-base"
        >
          I’m Aswanth, a UI Developer from Kozhikode, Kerala with a BSc in
          Computer Science. Over 3+ years, I’ve shipped enterprise dashboards
          and SaaS interfaces in React, Next.js, and TypeScript—caring just as
          much about component structure and accessibility as spacing and layout.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
        >
          <button
            type="button"
            onClick={openModal}
            className="btn-primary inline-flex items-center gap-2 rounded-md px-6 py-2.5 text-sm font-semibold transition-all duration-300"
          >
            Get in Touch
            <MdOutlineArrowOutward className="text-base" />
          </button>

          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Aswanth_UP_Resume.pdf"
            className="group inline-flex items-center gap-2 rounded-md border border-border-default bg-surface-card px-5 py-2.5 text-sm font-medium text-text-primary transition-all duration-300 hover:border-border-strong hover:bg-surface-muted"
          >
            <FaDownload className="text-xs text-text-muted transition-transform group-hover:-translate-y-0.5" />
            <span>Download Resume</span>
          </a>
        </motion.div>

        <motion.ul
          variants={item}
          className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text-muted lg:justify-start"
        >
          <li className="flex items-center gap-2">
            <FaLocationDot aria-hidden="true" className="text-primary" />
            {SITE_CONFIG.location}
          </li>
          <li className="flex items-center gap-2">
            <FaBriefcase aria-hidden="true" className="text-primary" />
            {SITE_CONFIG.experienceYears} years in UI
          </li>
        </motion.ul>
      </motion.div>

      <Portrait />
    </section>
  );
}