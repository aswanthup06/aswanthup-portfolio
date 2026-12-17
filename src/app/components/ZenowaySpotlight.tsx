"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MdArrowForward, MdOutlineArrowOutward } from "react-icons/md";
import { X } from "lucide-react";
import { useModal } from "../context/ModalContext";
import { PREMIUM_EASE } from "../lib/animations";

/**
 * Delay before surfacing the spotlight card after landing on a page (12s),
 * and duration before it auto-dismisses if left untouched (15s).
 */
const SHOW_DELAY_MS = 12_000;
const AUTO_CLOSE_MS = 15_000;
const SEEN_STORAGE_KEY = "zenoway-spotlight-seen";

export default function ZenowaySpotlight() {
  const pathname = usePathname();
  const { activeModal, setSpotlightOpen } = useModal();
  const reduceMotion = useReducedMotion();

  const [ready, setReady] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [paused, setPaused] = useState(false);

  const isOnZenowayPage = pathname?.startsWith("/projects/zenoway");

  useEffect(() => {
    if (isOnZenowayPage) {
      if (SHOW_DELAY_MS > 0) {
        try {
          localStorage.setItem(SEEN_STORAGE_KEY, "1");
        } catch {
          // Ignore storage access errors in restricted contexts.
        }
      }
      return;
    }

    if (SHOW_DELAY_MS > 0) {
      try {
        if (localStorage.getItem(SEEN_STORAGE_KEY) === "1") return;
      } catch {
        // Ignore storage access errors in restricted contexts.
      }
    }

    const timer = window.setTimeout(() => {
      setReady(true);
      setSpotlightOpen(true);
    }, SHOW_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
      setSpotlightOpen(false);
    };
  }, [isOnZenowayPage, setSpotlightOpen]);

  const dismiss = useCallback(() => {
    setDismissed(true);
    setSpotlightOpen(false);
    if (SHOW_DELAY_MS > 0) {
      try {
        localStorage.setItem(SEEN_STORAGE_KEY, "1");
      } catch {
        // Ignore storage access errors.
      }
    }
  }, [setSpotlightOpen]);

  const visible = ready && !dismissed && !isOnZenowayPage && activeModal === null;

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, dismiss]);

  useEffect(() => {
    if (!visible || paused || AUTO_CLOSE_MS <= 0) return;
    const closeTimer = window.setTimeout(dismiss, AUTO_CLOSE_MS);
    return () => window.clearTimeout(closeTimer);
  }, [visible, paused, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="region"
          aria-label="Featured project spotlight: Zenoway"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              setPaused(false);
            }
          }}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.35, ease: PREMIUM_EASE }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-3 right-3 z-50 sm:bottom-6 sm:right-6 sm:left-auto sm:w-[348px]"
        >
          <div className="overflow-hidden rounded-card bg-surface-card/95 backdrop-blur-md shadow-[var(--shadow-card-hover)]">
            {/* Desktop / tablet banner preview */}
            <div className="relative hidden aspect-[16/7] w-full overflow-hidden bg-surface-muted sm:block">
              <Image
                src="/images/projects/zenoway/zenoway-mock.webp"
                alt="Zenoway live job portal preview"
                fill
                sizes="348px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/55"
              />

              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-white/95">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-circle bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-circle bg-emerald-400" />
                </span>
                Flagship Build · Live
              </div>

              <button
                type="button"
                onClick={dismiss}
                aria-label="Dismiss Zenoway spotlight"
                className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-circle text-white/85 transition-colors hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="absolute bottom-2.5 left-3 font-mono text-[11px] font-medium text-white/90">
                zenoway.online
              </p>
            </div>

            {/* Body */}
            <div className="p-3.5 sm:p-4">
              {/* Compact mobile header */}
              <div className="mb-2 flex items-start justify-between gap-3 sm:hidden">
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-circle bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-circle bg-emerald-400" />
                    </span>
                    zenoway.online
                  </div>
                  <h2 className="mt-0.5 truncate text-sm font-semibold tracking-tight text-text-primary">
                    Zenoway &mdash; Flagship Case Study
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={dismiss}
                  aria-label="Dismiss Zenoway spotlight"
                  className="-mr-1 -mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-circle text-text-muted transition-colors hover:text-text-primary cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <h2 className="hidden text-base font-semibold tracking-tight text-text-primary sm:block">
                Zenoway &mdash; Flagship Case Study
              </h2>

              <p className="text-xs leading-relaxed text-text-body sm:mt-1.5 line-clamp-2 sm:line-clamp-none">
                Built end-to-end in Next.js, TypeScript, and Supabase with a
                Tailwind v4 design system, dual-pane workbench, and Gemini AI
                tools.
              </p>

              <p className="mt-2.5 hidden text-[11px] font-medium text-text-muted sm:block">
                Next.js · TypeScript · Tailwind v4 · Supabase
              </p>

              <div className="mt-3 flex items-center gap-2 sm:mt-4 sm:gap-2.5">
                <Link
                  href="/projects/zenoway"
                  onClick={dismiss}
                  className="btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-pill px-3.5 py-2 text-xs font-semibold transition-all duration-200"
                >
                  Read Case Study
                  <MdArrowForward aria-hidden="true" className="text-sm" />
                </Link>

                <a
                  href="https://www.zenoway.online/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={dismiss}
                  className="inline-flex items-center justify-center gap-1.5 rounded-pill bg-surface-muted px-3.5 py-2 text-xs font-medium text-text-primary transition-colors hover:bg-surface-subtle"
                >
                  Live Site
                  <MdOutlineArrowOutward aria-hidden="true" className="text-sm" />
                </a>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
