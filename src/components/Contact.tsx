"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import styles from "@/styles/Contact.module.css";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const channels = [
  {
    label: "GitHub",
    value: "github.com/sorlaw",
    href: "https://github.com/sorlaw",
    icon: Github,
  },
  {
    label: "LinkedIn",
    value: "putra-jangjaya-73837725a",
    href: "https://www.linkedin.com/in/putra-jangjaya-73837725a/",
    icon: Linkedin,
  },
  {
    label: "Email",
    value: "putrajangjayakoncoro@gmail.com",
    href: "mailto:putrajangjayakoncoro@gmail.com",
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <section className={`section ${styles.contact}`} id="contact">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease }}
          className={styles.card}
        >
          <div className={`${styles.glow} ${styles.glowA}`} aria-hidden />
          <div className={`${styles.glow} ${styles.glowB}`} aria-hidden />

          <div className={styles.inner}>
            <span className="sectionTag">Contact</span>
            <h2 className={styles.title}>
              Let&apos;s build something <span className="gradientText">together</span>.
            </h2>
            <p className={styles.lead}>
              Open to frontend &amp; mobile projects — React, React Native and everything around
              fintech. Jarang terlihat, tapi sering terlibat: drop a message and I&apos;ll get back
              to you.
            </p>

            <div className={styles.channels}>
              {channels.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className={styles.channel}
                  >
                    <span className={styles.channelIcon}>
                      <Icon size={18} />
                    </span>
                    <span className={styles.channelText}>
                      <span className={styles.channelLabel}>{c.label}</span>
                      <span className={styles.channelValue}>{c.value}</span>
                    </span>
                  </a>
                );
              })}
            </div>

            <a href="mailto:putrajangjayakoncoro@gmail.com" className={styles.cta}>
              <Send size={17} /> Say hello
            </a>
          </div>
        </motion.div>

        <footer className={styles.footer}>
          <span>© {new Date().getFullYear()} Putra Jangjaya</span>
          <span>Frontend Developer — React · TypeScript · React Native</span>
        </footer>
      </div>
    </section>
  );
}
