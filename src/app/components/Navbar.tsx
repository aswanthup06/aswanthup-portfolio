"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdOutlineArrowOutward } from "react-icons/md";
import { useContactModal } from "../context/ContactModalContext";
import { useModal } from "../context/ModalContext";
import { BsGlobe } from "react-icons/bs";
import { TbMenu3, TbX } from "react-icons/tb";
import {
  motion,
  AnimatePresence,
  type Variants,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

import { PREMIUM_EASE } from "../lib/animations";
import ThemeSwitcher from "./ThemeSwitcher";

const navItems = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Projects",
    href: "/projects",
  },
];

const navContainerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -80,
    filter: "blur(4px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.35,
      ease: PREMIUM_EASE,
    },
  },
  navHidden: {
    opacity: 0,
    y: -80,
    filter: "blur(4px)",
    transition: {
      duration: 0.28,
      ease: PREMIUM_EASE,
    },
  },
};

const navItemsVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const navItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -10,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: PREMIUM_EASE,
    },
  },
};

const mobileMenuVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.25,
      ease: "easeOut",
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.98,
    transition: {
      duration: 0.2,
      ease: "easeIn",
    },
  },
};

const mobileItemsVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const { openModal } = useContactModal();
  const { isModalOpen, closeModal, toggleModal } = useModal();
  const menuOpen = isModalOpen("mobile-menu");
  const themeOpen = isModalOpen("theme");
  const [hidden, setHidden] = useState<boolean>(false);
  const navRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();

  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeModal("mobile-menu");
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal("mobile-menu");
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, closeModal]);

  useMotionValueEvent(scrollY, "change", (latest: number) => {
    const previous = scrollY.getPrevious() ?? 0;
    const diff = latest - previous;
    // Ignore micro jitter
    if (Math.abs(diff) < 6) return;

    if (latest > previous && latest > 100 && !menuOpen && !themeOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const navLinkClass = (path: string): string =>
    `font-medium text-sm transition-colors duration-200 ${
      pathname === path
        ? "text-primary font-semibold"
        : "text-text-secondary hover:text-primary"
    }`;

  const closeMenu = (): void => {
    closeModal("mobile-menu");
  };

  const handleContact = (): void => {
    openModal();
  };

  return (
    <motion.div
      variants={navContainerVariants}
      initial={false}
      animate={hidden ? "navHidden" : "show"}
      className="navbar-fixed-container fixed top-0 left-0 w-full z-50 px-4 md:px-6 flex justify-center pointer-events-none"
    >
      <motion.nav
        ref={navRef}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.5,
          delay: 0.1,
          ease: "easeOut",
        }}
        className="navbar-pill pointer-events-auto relative shadow-xl bg-surface-card/95 backdrop-blur-md rounded-pill h-14 flex items-center justify-between px-2 w-full md:w-fit mt-4 md:gap-24"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{
            duration: 0.45,
            delay: 0.2,
            type: "spring",
            stiffness: 250,
          }}
        >
          <Link
            href="/"
            aria-label="Home"
            onClick={closeMenu}
            className="
    navbar-logo
    btn-primary
    h-10 w-10 rounded-pill
    flex items-center justify-center
  "
          >
            <motion.div
              whileHover={{
                rotate: 8,
                scale: 1.08,
              }}
              transition={{
                type: "spring",
                stiffness: 300,
              }}
            >
              <BsGlobe aria-hidden="true" className="text-md" />
            </motion.div>
          </Link>
        </motion.div>

        <motion.ul
          variants={navItemsVariants}
          initial="hidden"
          animate="show"
          className="hidden md:flex gap-4"
        >
          {navItems.map((item) => (
            <motion.li key={item.href} variants={navItemVariants}>
              <Link href={item.href} className={navLinkClass(item.href)}>
                <motion.span
                  whileHover={{ y: -1 }}
                  transition={{
                    duration: 0.2,
                  }}
                >
                  {item.label}
                </motion.span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>

        <div className="flex items-center gap-2">
          <ThemeSwitcher compact />

          <motion.button
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.4,
              delay: 0.3,
              ease: "easeOut",
            }}
            whileHover={{
              scale: 1.03,
              y: -1,
            }}
            whileTap={{
              scale: 0.97,
            }}
            onClick={openModal}
            className="
              hidden md:flex
              btn-primary
              rounded-pill
              h-10 px-5
              font-semibold text-sm
              items-center gap-2 justify-center
              cursor-pointer
            "
          >
            Get in Touch
            <motion.span
              whileHover={{
                x: 3,
                y: -3,
              }}
            >
              <MdOutlineArrowOutward />
            </motion.span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.35,
              delay: 0.3,
              type: "spring",
              stiffness: 250,
            }}
            whileTap={{
              scale: 0.9,
            }}
            onClick={() => toggleModal("mobile-menu")}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="
              md:hidden
              btn-primary
              rounded-pill
              h-10 w-10
              flex items-center justify-center
              cursor-pointer
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.div
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <TbX className="text-xl" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                  transition={{ duration: 0.2 }}
                >
                  <TbMenu3 className="text-xl" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              variants={mobileMenuVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              data-lenis-prevent
              className="
                absolute top-16 left-0 w-full
                bg-surface-card/95 backdrop-blur-md shadow-2xl
                rounded-card shadow-xl p-4
                flex flex-col gap-4
                max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain chat-scrollbar touch-pan-y
                md:hidden
              "
            >
              <motion.div
                variants={mobileItemsVariants}
                initial="hidden"
                animate="show"
                className="flex flex-col gap-2"
              >
                {navItems.map((item) => (
                  <motion.div key={item.href} variants={navItemVariants}>
                    <Link
                      href={item.href}
                      className={`block py-2 px-1 ${navLinkClass(item.href)}`}
                      onClick={closeMenu}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.button
                  variants={navItemVariants}
                  whileHover={{
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  onClick={handleContact}
                  className="
                    mt-2
                    btn-primary
                    rounded-pill
                    h-11
                    font-semibold text-sm
                    flex items-center gap-2 justify-center
                    cursor-pointer
                  "
                >
                  Get in Touch
                  <motion.span
                    whileHover={{
                      x: 3,
                      y: -3,
                    }}
                  >
                    <MdOutlineArrowOutward />
                  </motion.span>
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </motion.div>
  );
}
