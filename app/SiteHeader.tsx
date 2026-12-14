"use client";
import { useEffect, useRef, useState } from "react";
import { Mark } from "./Icons";
import { mountInteractionMode } from "./interaction-mode.mjs";
import styles from "./SiteHeader.module.css";

const links = [
  ["Websites", "/#work"],
  ["Software", "/#software"],
  ["About", "/#about"],
  ["Résumé", "/resume"],
] as const;
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const unmountInteractionMode = mountInteractionMode(document);
    let previous: boolean | undefined;
    const scroll = () => {
      const next = scrollY > 55;
      if (next !== previous) { previous = next; setScrolled(next); }
    };
    const desktop = matchMedia("(min-width: 761px)");
    const dismiss = () => {
      if (desktop.matches) nav.current?.close();
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    desktop.addEventListener("change", dismiss);
    return () => {
      unmountInteractionMode();
      window.removeEventListener("scroll", scroll);
      desktop.removeEventListener("change", dismiss);
    };
  }, []);
  const close = () => nav.current?.close();
  const open = () => {
    if (!nav.current || nav.current.open) return;
    nav.current.showModal();
    setMenuOpen(true);
    closeButton.current?.focus({ preventScroll: true });
  };
  return (
    <>
      <header className={styles.header} data-compact={scrolled}>
        <a className={styles.logo} href="/#top" aria-label="Stefan Saladino, home">
          <Mark />
        </a>
        <nav aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a className={styles.contact} href="/#contact">
          Let’s talk 
        </a>
        <button
          type="button"
          className={styles.toggle}
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          onClick={open}
        >
          <span />
          <span />
        </button>
      </header>
      <dialog
        className={styles.mobileMenu}
        id="mobile-navigation"
        aria-label="Site navigation"
        ref={nav}
        onClose={() => setMenuOpen(false)}
      >
        <div className={styles.top}>
          <a aria-label="Stefan Saladino, home" href="/#top" onClick={close}>
            <Mark />
          </a>
          <button ref={closeButton} className={styles.toggle} type="button" aria-label="Close navigation" onClick={close}>
            <span />
            <span />
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {[...links, ["Let’s talk", "/#contact"]].map(([label, href]) => (
            <a key={label} href={href} onClick={close}>
              {label} 
            </a>
          ))}
        </nav>
      </dialog>
    </>
  );
}
