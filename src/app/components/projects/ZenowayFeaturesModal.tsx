"use client";

import React, { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  Globe,
  Layers,
  LayoutGrid,
  Lock,
  QrCode,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
  Zap,
} from "lucide-react";
import { PREMIUM_EASE } from "../../lib/animations";

type FeatureGroupId = "candidates" | "employers" | "engineering";

interface FeatureItem {
  title: string;
  desc: string;
  Icon: React.ComponentType<{ className?: string; size?: number }>;
}

const FEATURE_GROUPS: Record<
  FeatureGroupId,
  { label: string; subtitle: string; items: FeatureItem[] }
> = {
  candidates: {
    label: "Job Seekers",
    subtitle: "Find real jobs faster without forced signups or messy forms.",
    items: [
      {
        title: "Browse Without Forced Signups",
        desc: "Explore open roles and read full job details side-by-side right away—no account wall blocking you.",
        Icon: LayoutGrid,
      },
      {
        title: "1-Click HR Email Copy",
        desc: "Copy the recruiter’s email in one tap and apply straight from Gmail or your inbox without broken mail popups.",
        Icon: ClipboardCopy,
      },
      {
        title: "Get Discovered Safely",
        desc: "Create a public profile in the talent directory and approve or decline recruiter contact requests before sharing details.",
        Icon: UserCheck,
      },
      {
        title: "Saved Jobs & Communities",
        desc: "Bookmark roles, set preferred cities and work modes, sign in quickly with Google, and join career communities.",
        Icon: Users,
      },
    ],
  },
  employers: {
    label: "Employers & Recruiters",
    subtitle: "Discover talent, post jobs in seconds, and share everywhere.",
    items: [
      {
        title: "Search & Shortlist Talent",
        desc: "Filter candidates by role, city, experience, and remote or on-site preference, preview profiles, and request contact.",
        Icon: Users,
      },
      {
        title: "Paste-to-Post With AI",
        desc: "Paste any rough job draft and let AI organize the title, skills, salary, and description into a clean listing.",
        Icon: Sparkles,
      },
      {
        title: "Instant Social Job Posters",
        desc: "Turn any job post into a ready-to-share branded poster with a scannable QR code for LinkedIn and WhatsApp.",
        Icon: QrCode,
      },
      {
        title: "Verified Emails & Easy Dashboard",
        desc: "Checks company email domains automatically so applications don’t bounce, with one dashboard to manage posts.",
        Icon: ShieldCheck,
      },
    ],
  },
  engineering: {
    label: "Speed & Trust",
    subtitle: "Designed to feel fast, reliable, and safe on every device.",
    items: [
      {
        title: "Fast on Every Screen",
        desc: "Loads smoothly with a split desktop view that adapts cleanly to phones, tablets, and laptops without layout jumps.",
        Icon: Zap,
      },
      {
        title: "Privacy-First Contacts",
        desc: "Candidate emails and phone numbers stay protected until the candidate explicitly approves a recruiter’s request.",
        Icon: Lock,
      },
      {
        title: "Google Search Ready",
        desc: "Every job page is cleanly structured so roles show up properly on Google search and share cleanly on social links.",
        Icon: Globe,
      },
      {
        title: "Tested Before Every Release",
        desc: "Core flows—signing in, posting jobs, and saving roles—are checked automatically so users don’t hit broken screens.",
        Icon: CheckCircle2,
      },
    ],
  },
};

const GROUP_IDS: FeatureGroupId[] = ["candidates", "employers", "engineering"];
const emptySubscribe = () => () => {};

export default function ZenowayFeaturesModal() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<FeatureGroupId>("candidates");
  const reduceMotion = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.documentElement.style.setProperty("--scrollbar-width", `${scrollbarWidth}px`);
    }
    document.documentElement.classList.add("modal-open");

    const lenis = (window as unknown as { lenis?: { stop: () => void; start: () => void } }).lenis;
    lenis?.stop();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.documentElement.classList.remove("modal-open");
      document.documentElement.style.removeProperty("--scrollbar-width");
      lenis?.start();
    };
  }, [open, close]);

  const activeGroup = FEATURE_GROUPS[activeTab];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group inline-flex h-10 items-center justify-center gap-2 px-5 text-sm font-medium text-text-primary bg-surface-card/90 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-card hover:text-primary hover:shadow-sm active:scale-[0.98] rounded-pill focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-xs cursor-pointer"
      >
        <Layers size={16} aria-hidden="true" />
        Key Features
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <div className="fixed inset-0 z-70 flex items-end justify-center p-0 sm:items-center sm:p-4">
                {/* Backdrop */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={close}
                  className="fixed inset-0 bg-black/55 backdrop-blur-xs"
                  aria-hidden="true"
                />

                {/* Dialog */}
                <motion.section
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="zenoway-features-title"
                  data-lenis-prevent
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: PREMIUM_EASE }}
                  className="relative z-10 flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-banner sm:rounded-banner bg-surface-card shadow-2xl"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-3 sm:px-6 sm:pt-6 sm:pb-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                        zenoway.online · Product Overview
                      </p>
                      <h2
                        id="zenoway-features-title"
                        className="mt-1 text-lg sm:text-xl font-semibold tracking-tight text-text-primary"
                      >
                        Key App Features
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={close}
                      aria-label="Close features modal"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-circle bg-surface-muted text-text-muted transition-colors hover:text-text-primary cursor-pointer"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  </div>

                  {/* Category Tabs */}
                  <div className="px-5 pb-3 sm:px-6">
                    <div
                      role="tablist"
                      aria-label="Feature categories"
                      className="flex flex-wrap gap-2"
                    >
                      {GROUP_IDS.map((id) => {
                        const selected = activeTab === id;
                        return (
                          <button
                            key={id}
                            type="button"
                            role="tab"
                            aria-selected={selected}
                            onClick={() => setActiveTab(id)}
                            className={`rounded-pill px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                              selected
                                ? "btn-primary"
                                : "bg-surface-muted text-text-body hover:text-text-primary"
                            }`}
                          >
                            {FEATURE_GROUPS[id].label}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-xs text-text-muted">
                      {activeGroup.subtitle}
                    </p>
                  </div>

                  {/* Features Grid */}
                  <div
                    data-lenis-prevent
                    className="flex-1 overflow-y-auto overscroll-contain px-5 py-3 sm:px-6 sm:py-4"
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      {activeGroup.items.map(({ title, desc, Icon }) => (
                        <div
                          key={title}
                          className="rounded-control bg-surface-subtle p-4"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-icon bg-primary-subtle text-primary">
                              <Icon size={16} />
                            </span>
                            <h3 className="text-sm font-semibold text-text-primary">
                              {title}
                            </h3>
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-text-body">
                            {desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-subtle/60 px-5 py-3.5 sm:px-6">
                    <button
                      type="button"
                      onClick={close}
                      className="text-xs font-medium text-text-muted transition-colors hover:text-text-primary cursor-pointer"
                    >
                      Continue reading case study ↓
                    </button>

                    <a
                      href="https://www.zenoway.online"
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary inline-flex items-center gap-1.5 rounded-pill px-4 py-2 text-xs font-semibold transition-all"
                    >
                      Launch Live App
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </div>
                </motion.section>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
