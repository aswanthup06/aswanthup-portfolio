"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaCheck, FaDownload } from "react-icons/fa6";
import { SITE_CONFIG } from "../../data/site";

type DownloadPhase = "idle" | "downloading" | "done";

export interface ResumeDownloadButtonProps {
  variant?: "button" | "pill";
  label?: string;
  className?: string;
}

/**
 * Animated resume download trigger with an in-button progress sweep and saved confirmation state.
 */
export function ResumeDownloadButton({
  variant = "button",
  label,
  className = "",
}: ResumeDownloadButtonProps) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<DownloadPhase>("idle");
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleClick = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    if (reduceMotion) {
      setPhase("done");
      timersRef.current.push(window.setTimeout(() => setPhase("idle"), 2000));
      return;
    }

    setPhase("downloading");
    timersRef.current.push(
      window.setTimeout(() => setPhase("done"), 850),
      window.setTimeout(() => setPhase("idle"), 2850),
    );
  };

  const resolvedLabel =
    label ?? (variant === "pill" ? "Resume" : "Download Resume");
  const iconSize = variant === "pill" ? 11 : 12;

  const baseClasses =
    variant === "pill"
      ? "group relative inline-flex h-8 items-center gap-1.5 overflow-hidden rounded-pill px-3.5 text-xs font-semibold transition-colors"
      : "group relative inline-flex h-10 items-center justify-center gap-2 overflow-hidden rounded-pill px-5 text-sm font-medium backdrop-blur-sm transition-colors duration-200 hover:shadow-sm";

  const stateClasses =
    variant === "pill"
      ? phase === "done"
        ? "bg-primary text-[var(--color-btn-primary-text,#ffffff)]"
        : phase === "downloading"
          ? "bg-surface-muted text-primary"
          : "bg-surface-muted text-text-body hover:bg-primary hover:text-[var(--color-btn-primary-text,#ffffff)]"
      : phase === "done"
        ? "bg-primary text-[var(--color-btn-primary-text,#ffffff)] shadow-xs"
        : phase === "downloading"
          ? "bg-surface-card text-primary shadow-xs"
          : "bg-surface-card/90 text-text-primary shadow-xs hover:bg-surface-card hover:text-primary";

  const hoverMotion = reduceMotion
    ? undefined
    : variant === "pill"
      ? { scale: 1.06, y: -2 }
      : { y: -2 };

  const tapMotion = reduceMotion
    ? undefined
    : variant === "pill"
      ? { scale: 0.94 }
      : { scale: 0.98 };

  return (
    <motion.a
      href={SITE_CONFIG.resumeUrl}
      target="_blank"
      rel="noopener noreferrer"
      download="Aswanth_UP_Resume.pdf"
      onClick={handleClick}
      whileHover={hoverMotion}
      whileTap={tapMotion}
      className={`${baseClasses} ${stateClasses} ${className}`.trim()}
    >
      {phase === "downloading" && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 origin-left bg-primary/20"
        />
      )}

      <AnimatePresence mode="wait" initial={false}>
        {phase === "done" ? (
          <motion.span
            key="done"
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 inline-flex items-center gap-1.5"
          >
            <FaCheck size={iconSize} aria-hidden="true" />
            <span>Saved</span>
          </motion.span>
        ) : phase === "downloading" ? (
          <motion.span
            key="downloading"
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 inline-flex items-center gap-1.5"
          >
            <motion.span
              animate={{ y: [0, 2, 0] }}
              transition={{ duration: 0.45, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <FaDownload size={iconSize} aria-hidden="true" />
            </motion.span>
            <span>Saving...</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={reduceMotion ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 inline-flex items-center gap-2"
          >
            <FaDownload
              size={iconSize}
              aria-hidden="true"
              className={`transition-all duration-200 ${
                variant === "pill"
                  ? "group-hover:translate-y-0.5"
                  : "text-text-muted group-hover:translate-y-0.5 group-hover:text-primary"
              }`}
            />
            <span>{resolvedLabel}</span>
          </motion.span>
        )}
      </AnimatePresence>
    </motion.a>
  );
}
