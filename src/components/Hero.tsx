"use client";

import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import styles from "@/styles/Hero.module.css";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.75, ease },
});

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={`${styles.glow} ${styles.glowA}`} aria-hidden />
      <div className={`${styles.glow} ${styles.glowB}`} aria-hidden />
      <div className={styles.grid} aria-hidden />

      <div className={styles.content}>
        <motion.span {...fadeUp(0.1)} className={styles.badge}>
          <span className={styles.dot} />
          Available for frontend &amp; mobile work
        </motion.span>

        <motion.h1 {...fadeUp(0.2)} className={styles.title}>
          Putra <span className={styles.gradient}>Jangjaya</span>
        </motion.h1>

        <motion.p {...fadeUp(0.32)} className={styles.role}>
          Frontend Developer <span className={styles.roleTags}>(React, TypeScript, React Native)</span>
        </motion.p>

        <motion.p {...fadeUp(0.42)} className={styles.tagline}>
          Building Banking &amp; Fintech Applications at{" "}
          <strong className={styles.company}>PT Savvyware Teknologi Indonesia</strong>
        </motion.p>

        <motion.div {...fadeUp(0.54)} className={styles.ctaGroup}>
          <a href="#projects" className={styles.primaryBtn}>
            View my work
          </a>
          <a href="#contact" className={styles.secondaryBtn}>
            Get in touch
          </a>
        </motion.div>

        <motion.div {...fadeUp(0.66)} className={styles.socialRow}>
          <a
            href="https://github.com/sorlaw"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <Github size={17} /> github.com/sorlaw
          </a>
          <a
            href="https://www.linkedin.com/in/putra-jangjaya-73837725a/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <Linkedin size={17} /> LinkedIn
          </a>
          <a href="mailto:putrajangjayakoncoro@gmail.com" className={styles.socialLink}>
            <Mail size={17} /> Email
          </a>
        </motion.div>
      </div>

      <a href="#about" className={styles.scrollHint} aria-label="Scroll to about section">
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
