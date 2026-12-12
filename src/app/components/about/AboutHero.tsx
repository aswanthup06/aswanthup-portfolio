"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { MdOutlineArrowOutward } from "react-icons/md";
import { FaLocationDot, FaBriefcase, FaDownload } from "react-icons/fa6";
import { useContactModal } from "../../context/ContactModalContext";
import { PREMIUM_EASE } from "../../lib/animations";
import { SITE_CONFIG } from "../../data/site";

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

function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: PREMIUM_EASE }}
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]"
    >
      {/* Subtle ambient glow aligned with active theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl opacity-55 blur-3xl"
        style={{ backgroundColor: "var(--color-blob-1)" }}
      />

      {/* Figma layer header */}
      <div className="mb-2 flex items-center gap-1.5 px-0.5 text-[11px] font-medium text-primary">
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="h-3 w-3 shrink-0 fill-current"
        >
          <path d="M8 1 11 4 8 7 5 4 8 1Zm0 8 3 3-3 3-3-3 3-3ZM1 8l3-3 3 3-3 3-3-3Zm8 0 3-3 3 3-3 3-3-3Z" />
        </svg>
        <span>Portrait / Aswanth</span>
        <span className="ml-auto font-mono text-[10px] text-primary/70">
          720 × 701
        </span>
      </div>

      {/* Selected Figma frame */}
      <div className="relative rounded-xl border-[1.5px] border-primary/65 bg-surface-card p-2 shadow-[var(--shadow-card)]">
        {/* Corner selection handles */}
        {[
          "-left-1 -top-1",
          "-right-1 -top-1",
          "-left-1 -bottom-1",
          "-right-1 -bottom-1",
        ].map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`absolute ${pos} h-2 w-2 rounded-[2px] border-[1.5px] border-primary bg-surface-card`}
          />
        ))}

        <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-surface-muted">
          <Image
            src="/images/about/me.webp"
            alt={SITE_CONFIG.name}
            fill
            priority
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 340px, 300px"
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* Bottom inspect metadata */}
      <div className="mt-2.5 flex items-center justify-between px-0.5 text-[11px] text-text-muted">
        <span className="inline-flex items-center gap-1.5 font-medium text-text-secondary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Design → Code
        </span>
        <span className="font-mono text-[10px]">Figma · React · Next.js</span>
      </div>
    </motion.div>
  );
}

export default function AboutHero() {
  const { openModal } = useContactModal();

  return (
    <section
      aria-label="Introduction"
      className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10"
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
            <span className="absolute inline-flex h-full w-full animate-ping motion-reduce:animate-none rounded-full bg-green-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          Open to work · Remote or on-site across India
        </motion.div>

        {/* h1 stays static so it never delays LCP */}
        <h1 className="text-3xl font-semibold leading-[1.08] tracking-tight text-text-primary sm:text-4xl lg:text-5xl xl:text-[56px]">
          Design thinking,
          <span className="mt-1.5 block text-brand-gradient">
            built for production.
          </span>
        </h1>

        <motion.p
          variants={item}
          className="mt-5 max-w-lg text-sm leading-relaxed text-text-body sm:text-base"
        >
          I’m Aswanth, a UI Developer and Designer from Kozhikode, Kerala,
          with a BSc in Computer Science. I turn Figma design systems into
          fast, accessible React and Next.js applications—sweating spacing,
          states, and visual consistency.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
        >
          <button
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
