import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import {
  LuStethoscope,
  LuFlaskConical,
  LuBuilding2,
  LuPill,
  LuShieldCheck,
  LuActivity,
  LuCircleCheck,
  LuCode,
  LuClock,
  LuUserCheck,
  LuLayers,
} from "react-icons/lu";
import { MdArrowForward } from "react-icons/md";
import { createPageMetadata } from "../../../lib/siteMetadata";
import NextProject from "../../../components/projects/NextProject";
import ProjectHeroMeta from "../../../components/projects/ProjectHeroMeta";
import ContactModalButton from "../../../components/ui/ContactModalButton";

export const metadata: Metadata = createPageMetadata({
  title: "Doctor One — Healthcare Platform & Dashboard",
  description:
    "A healthcare-focused digital platform simplifying patient interactions, appointments, and medical record accessibility.",
  path: "/projects/doctor-one",
  image: "https://www.aswanthup.online/images/projects/doctor-one/dr1.webp",
});

export default function DoctorOneCaseStudy() {
  const projectMeta = [
    { label: "Role", value: "UI Development & Design", icon: LuUserCheck },
    { label: "Timeline", value: "3 Months", icon: LuClock },
    { label: "Core Stack", value: "React · Tailwind CSS · Figma", icon: LuCode },
    { label: "Deliverables", value: "Web Portal & 30+ Mobile Screens", icon: LuLayers },
  ];

  const stats = [
    { value: "30+", label: "Mobile Screens", detail: "Responsive patient & consultation flows" },
    { value: "4", label: "Core Care Flows", detail: "Telehealth, labs, pharmacy & hospitals" },
    { value: "24px", label: "Custom Icon System", detail: "Clinical SVG iconography built on 24px grid" },
    { value: "2", label: "Platform Surfaces", detail: "Patient web portal & mobile booking UI" },
  ];

  const pillars = [
    {
      icon: LuStethoscope,
      title: "Telehealth Consultations",
      badge: "Virtual Care",
      desc: "Instant discovery, appointment scheduling, and encrypted video consultations with accredited specialists.",
    },
    {
      icon: LuFlaskConical,
      title: "Diagnostic Labs",
      badge: "Home Testing",
      desc: "Certified pathology lab directory with home sample collection tracking and digital health report vault.",
    },
    {
      icon: LuBuilding2,
      title: "Hospital Network",
      badge: "Emergency Care",
      desc: "Geospatial location-aware discovery of multi-speciality medical centers, trauma units, and ICU facilities.",
    },
    {
      icon: LuPill,
      title: "Digital Pharmacy",
      badge: "E-Prescriptions",
      desc: "Instant prescription uploads, smart drug interaction checks, automated refills, and door-to-door tracking.",
    },
  ];

  const problems = [
    {
      number: "01",
      title: "Fragmented Patient Journey",
      desc: "Patients routinely juggle 3 to 4 disconnected portals for doctor appointments, blood reports, and medicine orders, causing severe cognitive friction during urgent healthcare needs.",
    },
    {
      number: "02",
      title: "Cluttered Clinical Dashboards",
      desc: "Traditional healthcare software burdens medical professionals with outdated, dense table layouts that delay record lookups and slow down patient consultations.",
    },
    {
      number: "03",
      title: "Poor Cross-Device Accessibility",
      desc: "Most regional healthcare systems fail on mobile viewports, leaving elderly patients and caregivers unable to book consultations or review emergency care details on the move.",
    },
  ];

  const principles = [
    {
      title: "Low-Cognitive Load Interfaces",
      desc: "Calm visual hierarchy with large typography, generous touch targets (min 48px), and high-contrast color coding for critical vital metrics.",
    },
    {
      title: "Strict 8pt & 24px Optical Grid",
      desc: "Every component, slot picker, and modal dialog is built upon an 8pt mathematical rhythm ensuring balanced spacing and zero visual discord.",
    },
    {
      title: "Sub-Second Data Transitions",
      desc: "Instant frontend state updates for time-slot booking, lab test filtering, and cart checkout utilizing optimistic UI patterns.",
    },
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
          {/* Left Column: Case Study Editorial Summary */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Live Indicator Badge */}
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-circle bg-primary-light opacity-75" />
                <span className="relative inline-flex rounded-circle h-2 w-2 bg-primary" />
              </span>
              Clinical Ecosystem · UI Development
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary tracking-tight leading-[1.12]">
              Doctor One
              <span className="text-primary">.</span>
            </h1>

            <p className="text-lg sm:text-xl text-primary font-medium mt-2">
              Unifying Telehealth, Diagnostics, Hospitals &amp; Pharmacy
            </p>

            <p className="mt-5 text-sm sm:text-base text-text-body leading-relaxed max-w-xl">
              An end-to-end digital health platform designed and engineered to replace disjointed medical workflows with one fluid experience—from symptom search and video appointments to encrypted pathology reports and prescription fulfillment.
            </p>

            {/* Quick Spec Tags */}
            <ProjectHeroMeta items={projectMeta} className="mt-6" />

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#challenge"
                className="btn-primary inline-flex h-10 items-center justify-center gap-2 rounded-pill px-6 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
              >
                Read Case Study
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

          {/* Right Column: Floating Device Mockup with Video */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Subtle ambient lighting */}
              <div className="absolute -inset-3 bg-primary/10 rounded-banner blur-xl -z-10 pointer-events-none" />

              <div className="rounded-banner bg-surface-card shadow-2xl overflow-hidden">
                {/* Modern Browser Chrome Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-surface-subtle">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-circle bg-red-400/80" />
                    <span className="w-2.5 h-2.5 rounded-circle bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-circle bg-emerald-400/80" />
                  </div>
                  <div className="mx-auto text-[11px] font-medium text-text-muted bg-surface-card/85 px-3 py-0.5 rounded-tag">
                    Doctor One · Platform Demo
                  </div>
                </div>

                {/* Autoplaying Live Platform Video */}
                <div className="relative aspect-[16/10] w-full bg-slate-950 overflow-hidden">
                  <video
                    className="w-full h-full object-cover block motion-reduce:hidden"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/images/projects/doctor-one/dr1.webp"
                    aria-label="Doctor One interactive clinical platform demonstration"
                  >
                    <source src="/videos/doctor-one/dr1.mp4" type="video/mp4" />
                  </video>

                  {/* Fallback Image for Reduced Motion */}
                  <div className="hidden motion-reduce:block relative w-full h-full">
                    <Image
                      src="/images/projects/doctor-one/dr1.webp"
                      alt="Doctor One Clinical Platform Interface"
                      fill
                      unoptimized
                      priority
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-3 px-1 flex items-center justify-between text-xs text-text-muted">
                <span>Interactive clinical platform walkthrough</span>
                <span className="text-primary font-medium">React · Tailwind CSS</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 2: IMPACT STATS ---------------- */}
        <section className="mt-16 md:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-control bg-surface-card p-5 sm:p-6 shadow-xs text-center transition-colors"
            >
              <p className="text-3xl sm:text-4xl font-bold text-primary tracking-tight">
                {stat.value}
              </p>
              <p className="font-semibold text-text-primary text-sm mt-1.5">
                {stat.label}
              </p>
              <p className="text-xs text-text-muted mt-1">
                {stat.detail}
              </p>
            </div>
          ))}
        </section>

        {/* ---------------- SECTION 3: THE CHALLENGE ---------------- */}
        <section id="challenge" className="mt-16 md:mt-24 scroll-mt-28">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
              THE CHALLENGE
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
              Healthcare navigation shouldn&apos;t feel fragmented.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-body leading-relaxed">
              When patients or caregivers require clinical assistance, navigation delays and disjointed portals compound stress. Doctor ONE was engineered to streamline these friction points into a single seamless journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((p) => (
              <div
                key={p.number}
                className="rounded-card bg-surface-card p-6 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-icon bg-primary-subtle font-mono text-xs font-bold text-primary">
                    {p.number}
                  </span>
                  <h3 className="text-base font-semibold text-text-primary">
                    {p.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-text-muted mt-3 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- SECTION 4: 4-PILLAR ARCHITECTURE ---------------- */}
        <section className="mt-16 md:mt-24">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
              PLATFORM ARCHITECTURE
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
              Four Core Pillars, One Cohesive Hub.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-body leading-relaxed">
              Every medical touchpoint was broken down into specialized modules sharing a unified design token system.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="rounded-card bg-surface-card p-6 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-icon bg-primary-subtle text-primary flex items-center justify-center text-xl mb-4">
                      <Icon />
                    </div>
                    <span className="text-[11px] font-semibold text-primary uppercase tracking-wider">
                      {pillar.badge}
                    </span>
                    <h3 className="text-base font-bold text-text-primary mt-1 mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------------- SECTION 5: PRODUCT WALKTHROUGHS ---------------- */}
        <section id="walkthrough" className="mt-16 md:mt-24 scroll-mt-28">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
              PRODUCT WALKTHROUGH
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
              High-Fidelity Interface Engineering.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-body leading-relaxed">
              Core screens built for Doctor One—from the web discovery portal to mobile pharmacy flows and custom clinical icons.
            </p>
          </div>

          {/* Walkthrough 1: Unified Clinical Platform Overview */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-card overflow-hidden bg-surface-muted shadow-md">
              <Image
                src="/images/projects/doctor-one/dr1.webp"
                alt="Doctor One Wellness Wise discovery portal showing Find Doctor, Hospital, Labs, and Pharmacy actions"
                fill
                loading="eager"
                unoptimized
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Module 01 · Patient Discovery &amp; Care Portal
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary mt-1">
                Direct Entry to Doctors, Hospitals, Labs &amp; Pharmacy
              </h3>
              <p className="text-xs sm:text-sm text-text-body mt-3 leading-relaxed max-w-xl">
                The web landing interface organizes patient actions cleanly at the top—instant physician search, hospital finder, diagnostic lab booking, medicine at home, and medical specialties without multi-step friction.
              </p>

              <div className="space-y-2.5 mt-6">
                {[
                  "Quick-action pills for Find Doctor, Hospital, Labs & Pharmacy",
                  "Service cards for Home Care, Second Opinion & Medicine Delivery",
                  "Structured Specialties browse layout built in React & Tailwind CSS",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-text-secondary">
                    <LuCircleCheck className="text-primary shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Walkthrough 2: Mobile Pharmacy UI & Custom Icon System */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1 flex flex-col justify-center">
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Module 02 · Mobile Pharmacy &amp; Icon System
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary mt-1">
                E-Prescription Uploads &amp; Custom Clinical Icons
              </h3>
              <p className="text-xs sm:text-sm text-text-body mt-3 leading-relaxed max-w-xl">
                Responsive pharmacy shopping and prescription upload flows paired with a custom healthcare SVG icon system designed on a unified token palette.
              </p>

              <div className="space-y-2.5 mt-6">
                {[
                  "1-tap Upload Prescription banner & Pharmacy Cart quick access",
                  "Category grid for Personal Hygiene, Skin Care & Baby Care",
                  "Custom 24px clinical icon language across mobile navigation",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-text-secondary">
                    <LuCircleCheck className="text-primary shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative aspect-square w-full max-w-[380px] rounded-card overflow-hidden bg-surface-muted shadow-md">
                <Image
                  src="/images/projects/icon/Pharmacy.webp"
                  alt="Doctor One Mobile Pharmacy UI and custom healthcare icon system"
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SECTION 6: UI/UX PRINCIPLES ---------------- */}
        <section className="mt-16 md:mt-24">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
              DESIGN PHILOSOPHY
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
              Clinical Empathy Through Clean Code.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-text-body leading-relaxed">
              Healthcare interfaces demand heightened precision. How design systems and UI development aligned to serve both physicians and patients:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((pr, idx) => (
              <div
                key={idx}
                className="rounded-card bg-surface-card p-6 shadow-xs"
              >
                <div className="w-10 h-10 rounded-icon bg-primary-subtle text-primary flex items-center justify-center mb-4">
                  {idx === 0 && <LuShieldCheck className="text-lg" />}
                  {idx === 1 && <LuActivity className="text-lg" />}
                  {idx === 2 && <LuCode className="text-lg" />}
                </div>
                <h3 className="text-base font-bold text-text-primary">
                  {pr.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-muted mt-2 leading-relaxed">
                  {pr.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------------- SECTION 7: TECH STACK BADGES ---------------- */}
        <section className="mt-16 md:mt-24 rounded-card bg-surface-card p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                ENGINEERING SPECIFICATION
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-text-primary mt-1">
                Technologies &amp; UI Stack
              </h3>
            </div>
            <span className="text-xs text-text-muted">
              Built with React, Tailwind CSS &amp; Figma
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-5">
            {[
              "React",
              "Tailwind CSS",
              "Figma Dev Mode",
              "Custom SVG Icon System",
              "Reusable UI Components",
              "Optimistic UI State",
              "Responsive Grid Layouts",
              "Accessible Semantics",
            ].map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-tag bg-surface-subtle text-xs font-medium text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
      <NextProject currentSlug="doctor-one" />
    </div>
  );
}
