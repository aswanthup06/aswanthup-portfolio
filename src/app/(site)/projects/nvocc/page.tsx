import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  LuShip,
  LuCompass,
  LuContainer,
  LuWrench,
  LuCode,
  LuCircleCheck,
  LuLayers,
  LuClock,
  LuUserCheck,
  LuFileSpreadsheet,
} from "react-icons/lu";
import { MdArrowForward } from "react-icons/md";
import { createPageMetadata } from "../../../lib/siteMetadata";
import NextProject from "../../../components/projects/NextProject";
import ProjectHeroMeta from "../../../components/projects/ProjectHeroMeta";
import ContactModalButton from "../../../components/ui/ContactModalButton";

export const metadata: Metadata = createPageMetadata({
  title: "NVOCC — Logistics & Vessel Management",
  description:
    "A modern logistics and shipping management platform engineered for intuitive tracking and container operations.",
  path: "/projects/nvocc",
  image: "https://www.aswanthup.online/images/projects/nvocc/nvocc-showcase.webp",
});

export default function NvoccPage() {
  const projectMeta = [
    { label: "Duration", value: "4 Months", icon: LuClock },
    { label: "Role", value: "UI Development", icon: LuUserCheck },
    { label: "Tech Stack", value: "Next.js · Tailwind · React", icon: LuCode },
    { label: "Deliverables", value: "3 Modules · 6+ Key Workflows", icon: LuLayers },
  ];

  const stats = [
    { value: "3", label: "Core Modules", detail: "Export, Import, and Maintenance & Repair (M&R)" },
    { value: "6+", label: "Key UI Screens", detail: "CRO lists, multi-step wizards & task tables" },
    { value: "SVG", label: "Icon Components", detail: "Modular React vector shipping & status icons" },
    { value: "6solve", label: "Client Contract", detail: "Frontend delivery via Chaavie Solutions" },
  ];

  const modules = [
    {
      id: "01",
      badge: "Module 01",
      icon: LuContainer,
      badgeColor: "bg-primary-subtle text-primary",
      accentColor: "bg-primary",
      title: "Export Module",
      subtitle: "CRO Tracking, Allotment & Export Flow",
      description:
        "Manages export-bound containers from CRO listing to a 6-step task wizard covering booking, allotment, stuffing, Port IN, Bill of Lading, and invoicing.",
      bulletPoints: [
        "Filterable CRO List table with quotation lookups and pagination",
        "6-step horizontal stepper UI for booking through export invoicing",
        "Excel import/export actions and inline container allotment toggles",
      ],
      screens: [
        {
          src: "/images/projects/nvocc/exp1.webp",
          alt: "NVOCC Export CRO List table interface",
          caption: "Export CRO List & Search Table",
        },
        {
          src: "/images/projects/nvocc/exp2.webp",
          alt: "NVOCC Export 6-step Booking and Container Allotment workflow",
          caption: "6-Step Booking & Container Allotment",
        },
      ],
    },
    {
      id: "02",
      badge: "Module 02",
      icon: LuShip,
      badgeColor: "bg-primary-subtle text-primary",
      accentColor: "bg-primary",
      title: "Import Module",
      subtitle: "Inbound Vessel Tasks & Delivery Orders",
      description:
        "Controls imported shipments with vessel/voyage filter bars, BL uploads, mail approval states, and a 7-step invoice and Delivery Order generation wizard.",
      bulletPoints: [
        "Vessel & Voyage filters with Import Task vs. Transhipment toggles",
        "Row-level action menus for View, BL Upload & Approve Mail states",
        "7-step Invoice & DO wizard with Proforma and Final Invoice tabs",
      ],
      screens: [
        {
          src: "/images/projects/nvocc/imp1.webp",
          alt: "NVOCC Import Task Management table with vessel filters",
          caption: "Import Tasks, Filters & BL Actions",
        },
        {
          src: "/images/projects/nvocc/imp2.webp",
          alt: "NVOCC Import 7-step Invoice Generation and DO workflow",
          caption: "7-Step Invoice & Delivery Order Flow",
        },
      ],
    },
    {
      id: "03",
      badge: "Module 03",
      icon: LuWrench,
      badgeColor: "bg-primary-subtle text-primary",
      accentColor: "bg-primary",
      title: "Maintenance & Repair (M&R)",
      subtitle: "Depot Inspections, Condition Tracking & Billing",
      description:
        "Tracks shipping container condition across depot yards with evaluation task queues, damage/sound condition color states, and structured invoice submission forms.",
      bulletPoints: [
        "Color-coded evaluation status pills (Damaged vs. Sound Condition)",
        "Yard invoice submission UI with calendar date & yard selectors",
        "Consistent sidebar module switching and clean evaluation tables",
      ],
      screens: [
        {
          src: "/images/projects/nvocc/mr1.webp",
          alt: "NVOCC Maintenance and Repair Invoice Submission form",
          caption: "M&R Yard Invoice Submission Form",
        },
        {
          src: "/images/projects/nvocc/mr2.webp",
          alt: "NVOCC Evaluation Task List showing Damaged and Sound Condition statuses",
          caption: "Container Evaluation & Condition List",
        },
      ],
    },
  ];

  const roles = [
    {
      icon: LuFileSpreadsheet,
      title: "Figma to Next.js Architecture",
      desc: "Translated complex maritime workflow specs into clean, modular Next.js and Tailwind CSS components across three core modules.",
    },
    {
      icon: LuCode,
      title: "SVG & Asset Optimization",
      desc: "Converted complex shipping and status vector icons into lightweight React components, dramatically decreasing bundle size.",
    },
    {
      icon: LuCompass,
      title: "Cross-Device Responsiveness",
      desc: "Engineered responsive layouts adapting heavy data tables and filter bars seamlessly from wide monitors down to mobile viewports.",
    },
  ];

  const techStack = [
    "Next.js",
    "React",
    "Tailwind CSS",
    "CSS Grid & Flexbox",
    "Figma Dev Mode",
    "Modular SVG Icons",
    "Multi-Step UI Flows",
    "REST API Integration",
  ];

  return (
    <div className="relative min-h-screen bg-background text-text-primary pt-28 md:pt-36">
      {/* Background Texture */}
      <div
        className="grid-bg absolute inset-x-0 top-0 h-[650px] -z-10 pointer-events-none"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 80% at 50% 25%, black 40%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 80% at 50% 25%, black 40%, transparent 95%)",
        }}
      />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ---------------- BREADCRUMB ---------------- */}
        {/* ---------------- SECTION 1: SPLIT HERO ---------------- */}
        <section className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Summary */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Live Indicator Badge */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-circle bg-primary-light opacity-75" />
                <span className="relative inline-flex rounded-circle h-2 w-2 bg-primary" />
              </span>
              Logistics &amp; Maritime · UI Development
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight leading-[1.12]">
              NVOCC Platform
              <span className="text-primary">.</span>
            </h1>

            <p className="text-lg sm:text-xl text-primary font-medium mt-2">
              Non-Vessel Operating Common Carrier Web Application
            </p>

            <p className="mt-5 text-sm sm:text-base text-text-body leading-relaxed max-w-xl">
              Contracted via Chaavie Solutions for 6solve IT Services to build the shipping logistics user interface. Developed three data-rich dashboard modules—Export, Import, and Maintenance &amp; Repair—using Next.js, Tailwind CSS, CSS Grid, and reusable components.
            </p>

            {/* Quick Spec Tags */}
            <ProjectHeroMeta items={projectMeta} className="mt-6" />

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#modules"
                className="btn-primary inline-flex h-10 items-center justify-center gap-2 rounded-pill px-6 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Explore Core Modules
                <MdArrowForward aria-hidden="true" className="rotate-90 text-base" />
              </a>

              <ContactModalButton
                variant="secondary"
                showIcon={false}
              >
                Discuss Similar Project
              </ContactModalButton>
            </div>
          </div>

          {/* Right Column: Hero Preview Mockup */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full rounded-banner bg-surface-card shadow-2xl overflow-hidden group">
              {/* Browser Header Bar */}
              <div className="flex items-center gap-2 px-4 py-3 bg-surface-subtle">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-circle bg-red-400/80" />
                  <span className="w-2.5 h-2.5 rounded-circle bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-circle bg-emerald-400/80" />
                </div>
                <div className="mx-auto text-[11px] font-medium text-text-muted bg-surface-card/85 px-3 py-0.5 rounded-tag">
                  NVOCC · Maritime Platform
                </div>
              </div>

              {/* Main Preview Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                <Image
                  src="/images/projects/nvocc/nvocc-showcase.webp"
                  alt="NVOCC Import Task Management interface presented on laptop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 2: STATS & OVERVIEW ---------------- */}
        <section className="mt-16 md:mt-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Project Overview
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
                Modernizing global ocean freight operations with unified digital workflows.
              </h2>
              <p className="text-text-body leading-relaxed text-sm sm:text-base">
                International logistics demands real-time synchronization between freight forwarders, container depots, port terminals, and customs authorities. The NVOCC platform was designed to bridge disparate shipping workflows into one coherent, cloud-enabled web platform.
              </p>
              <p className="text-text-body leading-relaxed text-sm sm:text-base">
                With centralized data access, historical audits, and container health records, the system increases operational turnaround, curtails detention charges, and ensures compliance with international maritime standards.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-card bg-surface-card shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <p className="text-2xl sm:text-3xl font-bold text-primary tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-text-primary mt-1">
                    {stat.label}
                  </p>
                  <p className="text-xs text-text-muted mt-1 leading-snug">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 3: MY ROLE ---------------- */}
        <section className="mt-16 md:mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              UI Development Ownership
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight mt-1">
              My Role &amp; Technical Scope
            </h2>
            <p className="text-text-muted text-sm mt-2">
              End-to-end user interface development for enterprise maritime software.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {roles.map((role, idx) => {
              const Icon = role.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-card bg-surface-card shadow-xs hover:shadow-md transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-icon bg-surface-muted flex items-center justify-center text-primary mb-5">
                    <Icon className="text-xl" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary">
                    {role.title}
                  </h3>
                  <p className="text-sm text-text-body mt-2 leading-relaxed">
                    {role.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------------- SECTION 4: CORE MODULES WALKTHROUGH ---------------- */}
        <section id="modules" className="mt-16 md:mt-24 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              System Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight mt-1">
              Three Core Shipping Modules
            </h2>
            <p className="text-text-muted text-sm mt-2">
              A comprehensive breakdown of the platform workflows engineered for ocean carriers.
            </p>
          </div>

          <div className="space-y-20">
            {modules.map((mod, index) => {
              const isEven = index % 2 === 1;
              const ModIcon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="grid lg:grid-cols-12 gap-10 items-center"
                >
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-tag mb-4 ${mod.badgeColor}`}
                    >
                      <ModIcon className="text-xs" />
                      {mod.badge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">
                      {mod.title}
                    </h3>
                    <p className="text-sm font-medium text-text-muted mt-1">
                      {mod.subtitle}
                    </p>
                    <p className="text-text-body text-sm leading-relaxed mt-4">
                      {mod.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {mod.bulletPoints.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-text-secondary"
                        >
                          <LuCircleCheck className="text-primary text-base mt-0.5 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Screenshots Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      {mod.screens.map((scr, sIdx) => (
                        <div
                          key={sIdx}
                          className="group rounded-card overflow-hidden bg-surface-card shadow-xs hover:shadow-lg transition-all duration-300"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
                            <Image
                              src={scr.src}
                              alt={scr.alt}
                              fill
                              loading="eager"
                              sizes="(max-width: 640px) 100vw, 350px"
                              className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                            />
                          </div>
                          <p className="px-3.5 py-2.5 bg-surface-subtle text-xs font-semibold text-text-primary truncate">
                            {scr.caption}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------------- SECTION 5: TECHNICAL IMPLEMENTATION ---------------- */}
        <section className="mt-16 md:mt-24">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 p-8 rounded-card bg-surface-card shadow-xs">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Technical Highlights
              </span>
              <h2 className="text-2xl font-bold text-text-primary mt-1">
                Precision Implementation &amp; Reusable Systems
              </h2>

              <div className="space-y-4 text-sm text-text-body leading-relaxed mt-4">
                <p>
                  Working across the Export, Import, and Maintenance &amp; Repair modules, I translated Figma wireframes and design tokens into clean Next.js code using Tailwind CSS, CSS Grid, and Flexbox without compromising page performance.
                </p>
                <p>
                  To optimize application load times, all maritime SVG iconography and custom status tags were refactored into modular React components, minimizing render delays and ensuring consistency across shipping views.
                </p>
                <p>
                  Complex tabular interfaces containing container identifiers, detention dates, and multi-tier fee structures were built with strict accessibility standards and tested on viewports ranging from rugged depot tablets to ultra-wide operations room screens.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative w-full rounded-card overflow-hidden shadow-xl group">
                <div className="relative aspect-[4/3] w-full bg-surface-muted">
                  <Image
                    src="/images/projects/nvocc/ship.webp"
                    alt="Ocean freight logistics carrier"
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 450px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-semibold text-blue-300 uppercase tracking-wider">
                      Global Freight Operations
                    </p>
                    <p className="text-sm font-medium mt-0.5">
                      Streamlined maritime workflows from ocean booking to empty depot turn-in.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 6: RESULTS & METRICS ---------------- */}
        <section className="mt-16 md:mt-24">
          <div className="rounded-banner bg-brand-banner p-8 sm:p-12 shadow-xs">
            <div className="max-w-2xl mx-auto text-center mb-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                Delivery Summary
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary mt-1">
                What Was Built &amp; Shipped
              </h2>
              <p className="text-text-body text-sm mt-2">
                Frontend architecture delivered for 6solve IT Services under a contract via Chaavie Solutions.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 text-center">
              <div className="p-6 rounded-control bg-surface-card shadow-xs">
                <p className="text-xl font-bold text-primary">3 Modules</p>
                <p className="text-text-primary font-semibold text-sm mt-2">End-to-End Logistics UI</p>
                <p className="text-xs text-text-muted mt-1">Export, Import &amp; Maintenance dashboards</p>
              </div>

              <div className="p-6 rounded-control bg-surface-card shadow-xs">
                <p className="text-xl font-bold text-primary">Figma → Next.js</p>
                <p className="text-text-primary font-semibold text-sm mt-2">Design-Consistent Code</p>
                <p className="text-xs text-text-muted mt-1">Built from Figma specs with Tailwind CSS</p>
              </div>

              <div className="p-6 rounded-control bg-surface-card shadow-xs">
                <p className="text-xl font-bold text-primary">Grid &amp; Flex</p>
                <p className="text-text-primary font-semibold text-sm mt-2">Data-Dense Layouts</p>
                <p className="text-xs text-text-muted mt-1">Structured tables across desktop and tablet screens</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 7: TECH STACK & CTA ---------------- */}
        <section className="mt-16 md:mt-24 mb-4 sm:mb-6">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Core Technologies
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight mt-1">
              Technology Stack
            </h2>
            <p className="text-text-muted text-sm mt-2">
              Frontend architecture and UI technologies powering NVOCC maritime operations.
            </p>

            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-tag text-xs sm:text-sm font-semibold bg-surface-card shadow-2xs text-text-secondary hover:text-primary transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
      <NextProject currentSlug="nvocc" />
    </div>
  );
}
