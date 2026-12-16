"use client";

import React from "react";
import Link from "next/link";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { BsGlobe } from "react-icons/bs";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { SITE_CONFIG } from "../data/site";
import { FEATURED } from "../data/projects";
import { Container } from "./ui/Container";

const containerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const contentVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function Footer() {
  return (
    <MotionConfig reducedMotion="user">
      <footer className="relative w-full pt-8 md:pt-12 pb-8 md:pb-12">
        <Container>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="w-full relative overflow-hidden rounded-2xl border border-border-default bg-surface-card shadow-[0_10px_60px_rgba(0,0,0,0.06)]"
          >
            {/* Subtle top border highlight */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent pointer-events-none" />
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.35, 0.5, 0.35],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-0 right-0 w-72 h-72 bg-primary-subtle rounded-full blur-3xl opacity-50"
            />

            <motion.div
              variants={contentVariants}
              className="relative z-10 px-5 sm:px-8 md:px-10 py-8 sm:py-10"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 lg:gap-12">
                <motion.div variants={itemVariants} className="max-w-md">
                  <motion.div
                    variants={itemVariants}
                    className="flex items-center gap-4"
                  >
                    <Link
                      href="/"
                      aria-label="Home"
                      className="cursor-pointer"
                    >
                      <motion.div
                        whileHover={{
                          scale: 1.08,
                          rotate: 5,
                        }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                        }}
                        className="
                          btn-primary
                          h-12 w-12 rounded-xl
                          flex items-center justify-center
                          cursor-pointer
                        "
                      >
                        <BsGlobe aria-hidden="true" className="text-md" />
                      </motion.div>
                    </Link>

                    <div>
                      <h4 className="text-lg font-semibold text-text-primary">
                        Aswanth UP
                      </h4>

                      <p className="text-sm text-text-muted">
                        UI Developer &middot; React &amp; Next.js
                      </p>
                    </div>
                  </motion.div>

                  <motion.p
                    variants={itemVariants}
                    className="text-sm leading-relaxed text-text-body mt-6"
                  >
                    Building fast, accessible interfaces, component systems, and
                    production web apps in React, Next.js, TypeScript, and
                    Tailwind CSS.
                  </motion.p>
                </motion.div>
                <motion.div
                  variants={contentVariants}
                  className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-8 sm:gap-10"
                >
                  <motion.div variants={itemVariants}>
                    <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider">
                      Navigation
                    </h3>
                    <ul className="space-y-4 mt-5 text-sm">
                      <li>
                        <Link
                          href="/"
                          className="text-text-muted hover:text-primary transition"
                        >
                          Home
                        </Link>
                      </li>

                      <li>
                        <Link
                          href="/about"
                          className="text-text-muted hover:text-primary transition"
                        >
                          About
                        </Link>
                      </li>

                      <li>
                        <Link
                          href="/projects"
                          className="text-text-muted hover:text-primary transition"
                        >
                          Projects
                        </Link>
                      </li>

                      <li>
                        <a
                          href={SITE_CONFIG.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          download="Aswanth_UP_Resume.pdf"
                          className="text-text-muted hover:text-primary transition"
                        >
                          Resume (PDF)
                        </a>
                      </li>
                    </ul>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider">
                      Featured Work
                    </h3>

                    <ul className="space-y-4 mt-5 text-sm">
                      {FEATURED.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={p.slug}
                            className="text-text-muted hover:text-primary transition"
                          >
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div variants={itemVariants}>
                    <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider">
                      Connect
                    </h3>

                    <div className="flex items-center gap-3 mt-5">
                      <motion.a
                        whileHover={{
                          scale: 1.15,
                          y: -3,
                        }}
                        whileTap={{
                          scale: 0.9,
                        }}
                        href={SITE_CONFIG.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub Profile"
                        className="
                          h-8
                          w-8
                          rounded-full
                          bg-surface-muted
                          flex
                          items-center
                          justify-center
                          text-text-body
                          hover:bg-primary
                          hover:text-white
                          transition
                        "
                      >
                        <FaGithub size={14} />
                      </motion.a>

                      <motion.a
                        whileHover={{
                          scale: 1.15,
                          y: -3,
                        }}
                        whileTap={{
                          scale: 0.9,
                        }}
                        href={SITE_CONFIG.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn Profile"
                        className="
                          h-8
                          w-8
                          rounded-full
                          bg-surface-muted
                          flex
                          items-center
                          justify-center
                          text-text-body
                          hover:bg-primary
                          hover:text-white
                          transition
                        "
                      >
                        <FaLinkedinIn size={14} />
                      </motion.a>

                      <motion.a
                        whileHover={{
                          scale: 1.15,
                          y: -3,
                        }}
                        whileTap={{
                          scale: 0.9,
                        }}
                        href={SITE_CONFIG.socials.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp Contact"
                        className="
                          h-8
                          w-8
                          rounded-full
                          bg-surface-muted
                          flex
                          items-center
                          justify-center
                          text-text-body
                          hover:bg-green-500
                          hover:text-white
                          transition
                        "
                      >
                        <IoLogoWhatsapp size={14} />
                      </motion.a>
                    </div>
                  </motion.div>
                </motion.div>
              </div>

              <motion.div
                variants={itemVariants}
                className="mt-10 pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4"
              >
                <p className="text-sm text-text-muted text-center sm:text-left">
                  © {new Date().getFullYear()} Aswanth UP. All rights reserved.
                </p>

                <div className="flex items-center gap-5 text-sm text-text-muted">
                  <span className="text-xs text-text-caption hidden sm:inline">
                    Built with Next.js, TypeScript &amp; Tailwind CSS
                  </span>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="hover:text-primary transition-colors text-xs font-medium cursor-pointer"
                  >
                    Back to top ↑
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </Container>
      </footer>
    </MotionConfig>
  );
}
