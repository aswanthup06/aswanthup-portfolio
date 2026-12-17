"use client";

import Image from "next/image";
import TestimonialCard from "./TestimonialCard";
import { useContactModal } from "../../context/ContactModalContext";
import { motion } from "framer-motion";
import { MdOutlineArrowOutward } from "react-icons/md";
import { fadeUp, stagger } from "../../lib/animations";
import { TESTIMONIALS } from "../../data/testimonials";

export default function TestimonialSection() {
  const { openModal } = useContactModal();

  return (
    <section
      id="testimonials"
      aria-label="Client Testimonials"
      className="w-full"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: "some" }}
          className="max-w-2xl mb-10 md:mb-12"
        >
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-text-muted">
          Testimonials
        </p>

        <h2 className="text-3xl md:text-4xl text-text-primary font-semibold tracking-tight leading-tight mt-2">
          Real Feedback{" "}
          <span className="text-text-muted font-medium">
            From Teams I Shipped With
          </span>
        </h2>
      </motion.div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: "some" }}
        className="
          w-full
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >
        <motion.article
          variants={fadeUp}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.25 }}
          className="
            lg:row-span-2
            flex
            flex-col
            justify-between
            rounded-card
            bg-surface-card
            shadow-xs
            p-6
            md:p-8
            text-text-primary
          "
        >
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="
                inline-flex
                items-center
                gap-3
                mb-6
                flex-wrap
              "
            >
              <div className="flex -space-x-2">
                {[
                  ["/images/testimonials/gokul.webp", "Gokul Hari"],
                  ["/images/testimonials/musthafa.webp", "Mohamad Musthafa"],
                  ["/images/testimonials/bav.webp", "Bhavana Raj"],
                ].map(([src, alt], index) => (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                    }}
                  >
                    <div className="w-8 h-8 rounded-circle border-2 border-slate-900 overflow-hidden bg-slate-800">
                      <Image
                        src={src}
                        alt={alt}
                        width={32}
                        height={32}
                        loading="eager"
                        className="w-full h-full object-cover scale-110"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              <span className="text-xs text-text-body">
                Colleague &amp; client feedback
              </span>
            </motion.div>

            <h3 className="text-2xl font-semibold leading-snug tracking-tight lg:w-[88%]">
              Trusted by teams I&apos;ve built with
            </h3>

            <p className="text-text-body text-sm leading-relaxed mt-4 max-w-sm">
              Trusted by founders, directors, and full-stack engineers across
              healthcare, logistics, and SaaS builds.
            </p>
          </div>

          <div className="pt-8">
            <div className="mb-6 pt-2">
              <p className="text-base font-semibold text-text-primary">
                {TESTIMONIALS.length} recommendations
              </p>

              <p className="text-xs text-text-muted mt-1">
                Verified project &amp; LinkedIn recommendations
              </p>
            </div>

            <motion.button
              onClick={openModal}
              aria-label="Let's Work Together"
              whileHover={{
                y: -2,
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="
                btn-primary
                w-full
                h-10
                text-sm
                font-semibold
                px-6
                rounded-pill
                inline-flex
                items-center
                justify-center
              "
            >
              Let’s Work Together
            </motion.button>

            <a
              href="https://www.linkedin.com/in/aswanthup/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-xs text-text-muted hover:text-text-primary transition-colors"
            >
              View work history on LinkedIn
              <MdOutlineArrowOutward aria-hidden="true" />
            </a>
          </div>
        </motion.article>

        <motion.div
          variants={fadeUp}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.25 }}
          className="lg:col-span-2"
        >
          <TestimonialCard testimonial={TESTIMONIALS[0]} />
        </motion.div>

        <motion.div
          variants={fadeUp}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.25 }}
          className="h-full"
        >
          <TestimonialCard testimonial={TESTIMONIALS[1]} />
        </motion.div>

        <motion.div
          variants={fadeUp}
          whileHover={{ y: -5 }}
          transition={{ duration: 0.25 }}
          className="h-full"
        >
          <TestimonialCard testimonial={TESTIMONIALS[2]} />
        </motion.div>
      </motion.div>
      </div>
    </section>
  );
}
