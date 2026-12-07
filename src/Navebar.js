import { motion } from "framer-motion";
import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";

const links = [
  ["/", "Hello"],
  ["/about", "About & Time Line"],
  ["/skills", "Skills & Experience"],
  ["/project", "Projects & Say Hai"],
];

// One smooth curve for every part of the menu.
const ease = [0.65, 0, 0.35, 1];

// The three slanted panels. Opening: they sweep in one after another.
// Closing: they wait for the links to fade first, then sweep out.
const slice = {
  opened: (i) => ({
    height: "100vw",
    x: "0%",
    rotate: -55,
    transition: { duration: 0.55, ease, delay: i * 0.08 },
  }),
  closed: (i) => ({
    height: 0,
    x: "10%",
    rotate: -55,
    transition: { duration: 0.45, ease, delay: 0.2 + (2 - i) * 0.06 },
  }),
};

const list = {
  opened: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } },
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const item = {
  opened: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
  closed: { opacity: 0, y: -12, transition: { duration: 0.2, ease } },
};

// Hamburger lines turn into an X when the menu is open.
const lineTop = { opened: { rotate: 45, y: 9 }, closed: { rotate: 0, y: 0 } };
const lineMid = { opened: { opacity: 0, scaleX: 0 }, closed: { opacity: 1, scaleX: 1 } };
const lineBottom = { opened: { rotate: -45, y: -9 }, closed: { rotate: 0, y: 0 } };

export function Navebar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const state = isOpen ? "opened" : "closed";

  // While the menu is open: stop the page scrolling behind it, and let Escape close it.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  const go = () => {
    close();
    window.scrollTo({ top: 0 });
  };

  return (
    <nav>
      <button
        type="button"
        className={isOpen ? "hamburger open" : "hamburger"}
        onClick={() => setIsOpen((s) => !s)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        <motion.span className="line" variants={lineTop} initial={false} animate={state} transition={{ duration: 0.35, ease }} />
        <motion.span className="line" variants={lineMid} initial={false} animate={state} transition={{ duration: 0.25, ease }} />
        <motion.span className="line" variants={lineBottom} initial={false} animate={state} transition={{ duration: 0.35, ease }} />
      </button>

      {["topSlice", "middleSlice", "bottomSlice"].map((name, i) => (
        <motion.gan
          key={name}
          custom={i}
          initial={false}
          variants={slice}
          animate={state}
          className={name}
        />
      ))}

      <motion.ul
        className={isOpen ? "menu-list open" : "menu-list"}
        variants={list}
        initial={false}
        animate={state}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {links.map(([to, label]) => (
          <motion.li key={to} variants={item} className="menu__item">
            <Link to={to} className="linknav" onClick={go} tabIndex={isOpen ? 0 : -1}>
              {label}
            </Link>
          </motion.li>
        ))}
        <motion.li variants={item} className="menu__item menu__resume">
          <a href="/Jerry_Josh_Resume.pdf" download className="resume-link" onClick={close} tabIndex={isOpen ? 0 : -1}>
            <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" />
            </svg>
            Download Resume
          </a>
        </motion.li>
      </motion.ul>
    </nav>
  );
}
