"use client";

import Link from "next/link";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { MdOutlineArrowOutward, MdArrowForward } from "react-icons/md";
import { IoLogoReact, IoLogoJavascript } from "react-icons/io5";
import {
  SiNextdotjs,
  SiFigma,
  SiTypescript,
  SiTailwindcss,
} from "react-icons/si";

import { useContactModal } from "../../context/ContactModalContext";
import { FEATURED, LIVE_SITES } from "../../data/projects";
import { PREMIUM_EASE } from "../../lib/animations";
import { Button } from "../ui";

/* -------------------------------------------------------------------------- */
/*  Variants                                                                  */
/* -------------------------------------------------------------------------- */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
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
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

export default function HeroSection() {
  const { openModal } = useContactModal();

  return (
    // Respects the user's reduced-motion setting for all transform animations
    <MotionConfig reducedMotion="user">
      <section className="relative w-full overflow-x-clip pt-28 pb-0 sm:pb-2 md:pt-36">
        <Backdrop />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* ------------------------------ Copy ------------------------------ */}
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
                <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-green-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              Aswanth UP · UI Developer · Open to work
            </motion.div>

            {/* h1 is the LCP element: no hidden initial state, no delay */}
            <h1 className="text-3xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-4xl lg:text-5xl xl:text-[56px]">
              UI Developer
              <span className="mt-1.5 block text-brand-gradient">
                shipping production UI.
              </span>
            </h1>

            <motion.p
              variants={item}
              className="mt-5 max-w-lg text-sm leading-relaxed text-text-body sm:text-base"
            >
              I build fast, accessible web apps and reusable component systems in
              React, Next.js, and TypeScript—turning Figma specs into
              pixel-accurate, production-ready code.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <Button
                onClick={openModal}
                size="md"
                icon={<MdOutlineArrowOutward className="text-base" />}
                className="px-6"
              >
                Get in Touch
              </Button>

              <Link
                href="/projects"
                className="group inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-default bg-surface-card/90 px-5 text-sm font-medium text-text-primary shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-border-accent hover:bg-surface-card hover:text-primary hover:shadow-sm active:scale-[0.98]"
              >
                <span>View projects</span>
                <MdArrowForward
                  aria-hidden="true"
                  className="text-base text-text-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </Link>
            </motion.div>

            <motion.p
              variants={item}
              className="mt-7 text-sm font-medium text-text-muted"
            >
              <span className="text-text-primary font-semibold">3+ years</span>{" "}
              experience building production UI
            </motion.p>

            {/* Tech */}
            <motion.ul
              variants={item}
              className="mt-7 flex flex-wrap justify-center gap-x-3.5 sm:gap-x-5 gap-y-2.5 sm:gap-y-3 lg:justify-start"
            >
              {TECH.map(({ name, Icon }) => (
                <li
                  key={name}
                  className="flex items-center gap-1.5 text-sm font-medium text-text-body transition-colors hover:text-text-primary"
                >
                  <Icon aria-hidden="true" className="text-base" />
                  {name}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* ----------------------------- Graphic ---------------------------- */}
          <DesignToCode />
        </div>
      </section>
    </MotionConfig>
  );
}

const TECH = [
  { name: "JavaScript", Icon: IoLogoJavascript },
  { name: "TypeScript", Icon: SiTypescript },
  { name: "React", Icon: IoLogoReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Tailwind", Icon: SiTailwindcss },
  { name: "Figma", Icon: SiFigma },
];

/* -------------------------------------------------------------------------- */
/*  Background                                                                */
/* -------------------------------------------------------------------------- */

function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-32 -top-32 overflow-x-clip"
      style={{
        maskImage: "linear-gradient(to bottom, black 72%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, black 72%, transparent 100%)",
      }}
    >
      {/* Unified square grid with smooth fade-out */}
      <div
        className="grid-bg absolute inset-0 bottom-20"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 80% at 50% 30%, black 40%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 80% at 50% 30%, black 40%, transparent 95%)",
        }}
      />
      {/* drifting colour blobs */}
      <motion.div
        className="absolute top-0 right-[8%] h-80 w-80 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--color-blob-1)" }}
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-24 left-[4%] h-64 w-64 rounded-full blur-3xl"
        style={{ backgroundColor: "var(--color-blob-2)" }}
        animate={{ x: [0, -24, 0], y: [0, -18, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero stat (SSR-safe & reduced-motion compliant)                           */
/* -------------------------------------------------------------------------- */

function Stat({
  to,
  suffix = "",
  label,
}: {
  to: number;
  suffix?: string;
  label: string;
}) {
  return (
    <div>
      <dt className="text-2xl font-bold tabular-nums text-text-primary md:text-3xl">
        {to}
        {suffix && <span className="text-primary">{suffix}</span>}
      </dt>
      <dd className="mt-0.5 text-xs text-text-body md:text-sm">{label}</dd>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Right-hand graphic: design frame -> code window                           */
/* -------------------------------------------------------------------------- */

type Tok = { t: string; c: string };

const CODE: Tok[][] = [
  [
    { t: "export function ", c: "text-pink-400" },
    { t: "Overview", c: "text-sky-300" },
    { t: "() {", c: "text-slate-300" },
  ],
  [
    { t: "  return ", c: "text-pink-400" },
    { t: "(", c: "text-slate-300" },
  ],
  [
    { t: "    <", c: "text-slate-400" },
    { t: "Card ", c: "text-emerald-300" },
    { t: "className", c: "text-amber-200" },
    { t: "=", c: "text-slate-400" },
    { t: '"p-4"', c: "text-orange-300" },
    { t: ">", c: "text-slate-400" },
  ],
  [
    { t: "      <", c: "text-slate-400" },
    { t: "KpiGrid ", c: "text-emerald-300" },
    { t: "items", c: "text-amber-200" },
    { t: "=", c: "text-slate-400" },
    { t: "{stats}", c: "text-sky-300" },
    { t: " />", c: "text-slate-400" },
  ],
  [
    { t: "      <", c: "text-slate-400" },
    { t: "BarChart ", c: "text-emerald-300" },
    { t: "data", c: "text-amber-200" },
    { t: "=", c: "text-slate-400" },
    { t: "{series}", c: "text-sky-300" },
    { t: " />", c: "text-slate-400" },
  ],
  [
    { t: "    </", c: "text-slate-400" },
    { t: "Card", c: "text-emerald-300" },
    { t: ">", c: "text-slate-400" },
  ],
  [{ t: "  );", c: "text-slate-300" }],
  [{ t: "}", c: "text-slate-300" }],
];

function DesignToCode() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: PREMIUM_EASE }}
      className="relative mx-auto h-[360px] w-full max-w-[520px] md:h-[440px]"
      aria-hidden="true"
    >
      {/* ---------------------------- Figma frame ---------------------------- */}
      <motion.div
        className="absolute left-0 top-4 w-[64%]"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium text-primary md:text-xs">
          <SiFigma className="text-red-500" />
          Hero / Desktop
          <span className="ml-auto text-primary/70">1440 × 900</span>
        </div>

        <div className="relative rounded-xl border-2 border-primary bg-surface-card p-3 shadow-xl shadow-primary/10 md:p-4">
          {/* selection handles */}
          {["-left-1 -top-1", "-right-1 -top-1", "-left-1 -bottom-1", "-right-1 -bottom-1"].map(
            (pos) => (
              <span
                key={pos}
                className={`absolute ${pos} h-2 w-2 rounded-[2px] border border-primary bg-surface-card`}
              />
            ),
          )}

          {/* tiny dashboard skeleton */}
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-md bg-brand-gradient" />
            <div className="h-2 w-16 rounded-full bg-surface-muted" />
            <div className="ml-auto h-2 w-8 rounded-full bg-surface-muted" />
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="rounded-lg bg-surface-subtle p-2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.12, duration: 0.4 }}
              >
                <div className="h-1.5 w-6 rounded-full bg-border-default" />
                <div className="mt-1.5 h-3 w-9 rounded bg-border-strong" />
              </motion.div>
            ))}
          </div>

          {/* bar chart */}
          <div className="mt-3 flex h-20 items-end gap-1.5 rounded-lg bg-surface-subtle p-2 md:h-24">
            {[45, 70, 52, 88, 63, 95, 74].map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 origin-bottom rounded-sm bg-gradient-to-t from-primary to-primary-secondary"
                style={{ height: `${h}%` }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{
                  delay: 0.9 + i * 0.08,
                  duration: 0.6,
                  ease: PREMIUM_EASE,
                }}
              />
            ))}
          </div>
        </div>

        {/* collaborator cursor */}
        <motion.div
          className="absolute left-[55%] top-[58%]"
          animate={{ x: [0, 28, -6, 0], y: [0, -18, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" className="text-primary drop-shadow">
            <path
              d="M4 3l16 7-7 2.5L10 20 4 3z"
              fill="currentColor"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
          <span className="ml-3 -mt-0.5 inline-block rounded-md rounded-tl-none bg-primary px-1.5 py-0.5 text-[10px] font-semibold text-[var(--color-btn-primary-text,#ffffff)]">
            Aswanth
          </span>
        </motion.div>
      </motion.div>

      {/* ------------------------- Connector (dashed) ------------------------ */}
      <svg
        className="absolute inset-0 h-full w-full text-primary"
        viewBox="0 0 520 440"
        preserveAspectRatio="none"
        fill="none"
      >
        <motion.path
          d="M300 200 C 380 220, 400 250, 360 290"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 1, delay: 1.3, ease: PREMIUM_EASE }}
        />
      </svg>

      {/* ---------------------------- Code window ---------------------------- */}
      <motion.div
        className="absolute bottom-0 right-0 w-[70%]"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      >
        <div className="overflow-hidden rounded-xl border border-slate-700 bg-slate-900 shadow-2xl shadow-slate-900/30">
          <div className="flex items-center gap-1.5 border-b border-slate-800 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            <span className="h-2 w-2 rounded-full bg-green-400" />
            <span className="ml-2 font-mono text-[10px] text-slate-400">
              Overview.tsx
            </span>
          </div>

          <pre className="px-3 py-3 font-mono text-[10px] leading-5 md:text-xs md:leading-6">
            {CODE.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 + i * 0.12, duration: 0.3 }}
                className="whitespace-pre"
              >
                {line.map((tok, j) => (
                  <span key={j} className={tok.c}>
                    {tok.t}
                  </span>
                ))}
                {i === CODE.length - 1 && (
                  <motion.span
                    className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-sky-300"
                    animate={shouldReduceMotion ? undefined : { opacity: [1, 0, 1] }}
                    transition={
                      shouldReduceMotion ? undefined : { duration: 1, repeat: Infinity }
                    }
                  />
                )}
              </motion.div>
            ))}
          </pre>
        </div>
      </motion.div>

      {/* --------------------------- Floating chips -------------------------- */}
      <Chip
        className="right-2 top-0 md:right-6"
        delay={1.0}
        float={{ y: [0, -10, 0] }}
        duration={5}
      >
        <IoLogoReact className="text-sky-500" /> React
      </Chip>

      <Chip
        className="left-1 sm:-left-1 bottom-24 md:left-2"
        delay={1.2}
        float={{ y: [0, 10, 0] }}
        duration={6}
      >
        <SiNextdotjs className="text-text-primary" /> Next.js
      </Chip>

      <Chip
        className="right-1 sm:right-0 top-[46%]"
        delay={1.4}
        float={{ y: [0, -8, 0] }}
        duration={5.5}
      >
        <SiTypescript className="text-blue-600" />
        TypeScript
      </Chip>
    </motion.div>
  );
}

function Chip({
  children,
  className,
  delay,
  float,
  duration,
}: {
  children: React.ReactNode;
  className: string;
  delay: number;
  float: { y: number[] };
  duration: number;
}) {
  return (
    <motion.div
      className={`absolute ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4, ease: PREMIUM_EASE }}
    >
      <motion.div
        animate={float}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-1.5 rounded-full border border-border-default bg-surface-card px-3 py-1.5 text-[11px] font-semibold text-text-primary shadow-lg shadow-black/5 md:text-xs"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
