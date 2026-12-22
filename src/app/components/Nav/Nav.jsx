"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import styles from "./nav.module.scss";
import Menu from "./Menu/Menu";
import { AnimatePresence, motion } from "framer-motion";
import { menuSlide } from "./Menu/anim";
import TextHover from "../TextHover/TextHover";

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const hamburgerButtonRef = useRef(null);

  const focusMenuTrigger = useCallback(() => {
    const trigger = window.matchMedia("(max-width: 600px)").matches
      ? hamburgerButtonRef.current
      : menuButtonRef.current;
    trigger?.focus();
  }, []);

  useEffect(() => {
    document.body.style.overflowX = "hidden";
    document.body.style.overflowY = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        focusMenuTrigger();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [focusMenuTrigger, isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    focusMenuTrigger();
  };

  const scrollToFooter = () => {
    const footer = document.getElementById("footer");
    if (footer) {
      footer.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className={`${styles.islandNav} ${isMenuOpen ? styles.open : ""}`}>
        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuOpener}
          aria-expanded={isMenuOpen}
          aria-controls="services-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <TextHover text="( Our Services )" />
        </button>

        <button
          ref={hamburgerButtonRef}
          type="button"
          className={styles.hamburger}
          aria-label={isMenuOpen ? "Close services menu" : "Open services menu"}
          aria-expanded={isMenuOpen}
          aria-controls="services-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span></span>
          <span></span>
        </button>

        <Link href="/" className={styles.logo}>
          <img src="/assets/images/logo.png" alt="KochiPlaza Logo" className={styles.logoImage} />
        </Link>

        <button type="button" className={styles.contactLink} onClick={scrollToFooter}>
          <TextHover text="( Contact )" />
        </button>
      </div>

      <noscript>
        <nav className={styles.fallbackNavigation} aria-label="Service pages">
          <a href="/house-construction">House construction</a>
          <a href="/building-construction">Building construction</a>
          <a href="/remodeling-renovation">Remodeling and renovation</a>
          <a href="/pool-construction">Swimming pool construction</a>
        </nav>
      </noscript>

      <AnimatePresence mode="wait">
        {isMenuOpen && (
          <motion.button
            type="button"
            aria-label="Close services menu"
            className={styles.close}
            variants={menuSlide}
            animate="enter"
            exit="exit"
            initial="initial"
            onClick={closeMenu}
          >
            <img src="/assets/icons/close.svg" alt="" />
          </motion.button>
        )}
      </AnimatePresence>
      <AnimatePresence mode="wait">{isMenuOpen && <Menu id="services-menu" />}</AnimatePresence>
    </>
  );
}
