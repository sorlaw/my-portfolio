"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import styles from "@/styles/About.module.css";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const stats = [
  { value: "2+", label: "Years with JavaScript & TypeScript" },
  { value: "6+", label: "Projects shipped on GitHub" },
  { value: "3", label: "Platforms: Web, Android, iOS" },
  { value: "24/7", label: "Quietly online — jarang terlihat" },
];

export default function About() {
  return (
    <section className={`section ${styles.about}`} id="about">
      <div className="container">
        <div className="sectionHead">
          <span className="sectionTag">About me</span>
          <h2 className="sectionTitle">
            Building products that <span className="gradientText">quietly work</span>.
          </h2>
        </div>

        <div className={styles.grid}>
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
            className={styles.copy}
          >
            <div className={styles.quoteCard}>
              <Quote size={22} className={styles.quoteIcon} />
              <p className={styles.quote}>Jarang terlihat, tapi sering terlibat.</p>
              <span className={styles.quoteSource}>— GitHub bio</span>
            </div>

            <p>
              I&apos;m <strong>Putra Jangjaya</strong>, a frontend developer with more than 2 years
              building with JavaScript and TypeScript — mostly with <strong>React</strong>,{" "}
              <strong>React Native</strong> and <strong>Next.js</strong>.
            </p>
            <p>
              Day to day I build <strong>Banking &amp; Fintech applications</strong> at{" "}
              <strong>PT Savvyware Teknologi Indonesia</strong>, turning complex financial flows
              into interfaces that feel simple, fast and trustworthy on any screen size.
            </p>
            <p>
              Outside of work you&apos;ll find me shipping side projects — a money manager, an HR
              mobile app, a crypto trading journal, an AI-powered Chrome extension — and learning
              something new in the JavaScript ecosystem.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.12, ease }}
            className={styles.stats}
          >
            {stats.map((s) => (
              <div key={s.label} className={styles.statCard}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
