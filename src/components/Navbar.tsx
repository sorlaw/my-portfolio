"use client";

import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import styles from "@/styles/Navbar.module.css";

const links = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className={styles.navbar}
    >
      <div className={styles.inner}>
        <a href="#top" className={styles.logo}>
          <span className={styles.logoMark}>PJ</span>
          <span className={styles.logoText}>Putra Jangjaya</span>
        </a>

        <nav className={styles.links}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.link}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.socials}>
          <a
            href="https://github.com/sorlaw"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialIcon}
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/putra-jangjaya-73837725a/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialIcon}
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a href="#contact" className={styles.cta}>
            Hire me
          </a>
        </div>
      </div>
    </motion.header>
  );
}
