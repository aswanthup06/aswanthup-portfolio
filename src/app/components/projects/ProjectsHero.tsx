"use client";

import React, { ReactNode } from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { MdOutlineArrowOutward, MdArrowForward } from "react-icons/md";
import { SiFigma, SiNextdotjs } from "react-icons/si";
import { PREMIUM_EASE } from "../../lib/animations";
import { FEATURED, LIVE_SITES, DESIGN_WORK } from "../../data/projects";
import { useContactModal } from "../../context/ContactModalContext";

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
        <span className="text-primary">{suffix}</span>
      </dt>
      <dd className="mt-0.5 text-xs text-text-body md:text-sm">{label}</dd>
    </div>
  );
}

function Sticker({
  children,
  className,
  float,
  duration,
  delay,
}: {
  children: ReactNode;
  className: string;
  float: number[];
  duration: number;
  delay: number;
}) {
  return (
    <motion.div
      className={`absolute z-30 ${className}`}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.4, ease: PREMIUM_EASE }}
    >
      <motion.div
        animate={{ y: float }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-1.5 whitespace-nowrap rounded-tag bg-surface-card/95 backdrop-blur-xs px-2.5 py-1 text-[10px] font-semibold text-text-primary shadow-md shadow-black/5 sm:px-3 sm:py-1.5 sm:text-xs"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

const SHOT_STYLE = [
  {
    // Foreground card (Zenoway)
    pos: "bottom-1 right-[4%] sm:bottom-0 sm:right-[6%] z-20",
    rotate: 2,
    float: [0, -6, 0],
    d: 6,
    delay: 0.35,
  },
  {
    // Middle card (Happy ERP)
    pos: "left-1 top-[24%] sm:left-2 sm:top-[26%] z-10",
    rotate: -4,
    float: [0, 5, 0],
    d: 7,
    delay: 0.2,
  },
  {
    // Back card (NVOCC)
    pos: "right-1 top-1 sm:right-2 sm:top-0 z-0",
    rotate: 4,
    float: [0, -5, 0],
    d: 8,
    delay: 0.05,
  },
];

function ShotStack() {
  const shots = FEATURED.slice(0, 3);

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[330px] w-full max-w-[340px] sm:h-[390px] sm:max-w-[390px] lg:h-[430px] lg:max-w-[420px]"
    >
      {shots.map((p, i) => {
        const s = SHOT_STYLE[i];
        return (
          <motion.div
            key={p.slug}
            className={`absolute ${s.pos} w-[60%] sm:w-[58%]`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: s.delay, ease: PREMIUM_EASE }}
          >
            <motion.div
              style={{ rotate: s.rotate }}
              animate={{ y: s.float }}
              transition={{
                duration: s.d,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative aspect-[4/3] w-full overflow-hidden rounded-card bg-surface-muted shadow-xl shadow-black/10"
            >
              <Image
                src={p.image}
                alt=""
                fill
                priority={i < 2}
                sizes="(min-width: 1280px) 260px, (min-width: 1024px) 240px, (min-width: 640px) 240px, 60vw"
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>
        );
      })}

      {/* slow spinning dashed ring */}
      <motion.div
        className="absolute right-2 -top-3 sm:-right-2 sm:-top-5 h-16 w-16 sm:h-20 sm:w-20 rounded-circle border-2 border-dashed border-primary/30 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <Sticker
        className="left-1 sm:-left-2 md:-left-4 bottom-5 sm:bottom-9"
        float={[0, -7, 0]}
        duration={5}
        delay={0.9}
      >
        <SiFigma className="text-red-500" /> Designed in Figma
      </Sticker>

      <Sticker
        className="right-1 sm:-right-1 md:-right-3 top-[46%] sm:top-[48%]"
        float={[0, 7, 0]}
        duration={6}
        delay={1.1}
      >
        <SiNextdotjs className="text-text-primary" /> Next.js &amp; React
      </Sticker>

      <Sticker
        className="left-2 top-1 sm:left-3 sm:top-2"
        float={[0, -5, 0]}
        duration={5.5}
        delay={1.3}
      >
        <span className="h-1.5 w-1.5 rounded-circle bg-emerald-500" />
        {FEATURED.length + LIVE_SITES.length + DESIGN_WORK.length} shipped projects
      </Sticker>
    </div>
  );
}

export default function ProjectsHero() {
  const { openModal } = useContactModal();

  return (
    <section
      aria-label="Introduction"
      className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 overflow-x-clip"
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
            <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-circle bg-primary opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-circle bg-primary" />
          </span>
          Selected Work · UX/UI to Production
        </motion.div>

        {/* h1 stays static so it never delays LCP */}
        <h1 className="text-3xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-4xl lg:text-5xl xl:text-[56px]">
          Products I designed
          <span className="mt-1.5 block text-brand-gradient">
            and built.
          </span>
        </h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-lg text-sm leading-relaxed text-text-body sm:text-base"
        >
          Case studies, live client sites, and visual systems—covering product
          UX flows, Figma component architecture, and shipped React &amp; Next.js
          code.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
        >
          <a
            href="#case-studies"
            className="btn-primary inline-flex h-10 items-center justify-center gap-2 rounded-pill px-6 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            View case studies
            <MdArrowForward aria-hidden="true" className="rotate-90 text-base" />
          </a>

          <button
            type="button"
            onClick={openModal}
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-pill bg-surface-card/90 px-5 text-sm font-medium text-text-primary shadow-xs backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-card hover:text-primary hover:shadow-sm active:scale-[0.98] cursor-pointer"
          >
            Get in Touch
            <MdOutlineArrowOutward aria-hidden="true" className="text-base" />
          </button>
        </motion.div>

        <motion.ul
          variants={item}
          className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text-muted lg:justify-start"
        >
          <li>UX &amp; Design Systems</li>
          <li>Figma to React</li>
          <li>Full-Stack Builds</li>
        </motion.ul>
      </motion.div>

      <ShotStack />
    </section>
  );
}
