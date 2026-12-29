"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Languages, Navigation, Server, Sparkles } from "lucide-react";
import type { ComponentType } from "react";
import styles from "@/styles/Projects.module.css";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

type Project = {
  title: string;
  description: string;
  repo: string;
  tags: string[];
  image?: string;
  icon: ComponentType<{ size?: number }>;
};

const projects: Project[] = [
  {
    title: "navigasi-jawa",
    description:
      "Android navigation app with Indonesian turn-by-turn guidance — self-hosted Valhalla routing over OSM Java data, MapLibre maps, spoken instructions, alternative route picks and dark mode.",
    repo: "https://github.com/sorlaw/navigasi-jawa",
    tags: ["React Native", "Expo", "Valhalla", "MapLibre"],
    icon: Navigation,
  },
  {
    title: "myFinance",
    description:
      "Mobile app for money management: monthly reports, income & expense tracking, daily spending charts and category insights — built with Expo.",
    repo: "https://github.com/sorlaw/myFinance",
    tags: ["React Native", "Expo", "TypeScript"],
    image: "/my-portfolio/project-2.jpg",
    icon: Sparkles,
  },
  {
    title: "hrm-app",
    description:
      "Human Resource Management Mobile Application — employee attendance, clock-in/clock-out, work hours and leave balance in one clean mobile experience.",
    repo: "https://github.com/sorlaw/hrm-app",
    tags: ["React Native", "Mobile", "HR"],
    image: "/my-portfolio/project-3.jpg",
    icon: Server,
  },
  {
    title: "crypto-trade-trace",
    description:
      "Crypto Trading Journal — track total trades, PnL, win rate and profit factor, with performance summaries so every trade tells a story.",
    repo: "https://github.com/sorlaw/crypto-trade-trace",
    tags: ["React", "TypeScript", "Dashboard"],
    image: "/my-portfolio/project-1.png",
    icon: Sparkles,
  },
  {
    title: "anti-zonk-extension",
    description:
      "Chrome extension that uses AI to summarize the terms & conditions of a page, so you know what you are agreeing to before you sign.",
    repo: "https://github.com/sorlaw/anti-zonk-extension",
    tags: ["Chrome Extension", "AI", "JavaScript"],
    icon: Sparkles,
  },
  {
    title: "tetanggapinjam_backend",
    description:
      "Backend service for the tetanggaPinjam app — REST API, authentication and data layer powering the lending experience.",
    repo: "https://github.com/sorlaw/tetanggapinjam_backend",
    tags: ["Node.js", "Backend", "API"],
    icon: Server,
  },
  {
    title: "learn-japan",
    description:
      "learn-japan — a Japanese language learning project: vocabulary, practice and progress tracking for self-study.",
    repo: "https://github.com/sorlaw/learn-japan",
    tags: ["Web", "JavaScript", "Learning"],
    icon: Languages,
  },
];

export default function Projects() {
  return (
    <section className={`section ${styles.projects}`} id="projects">
      <div className="container">
        <div className="sectionHead">
          <span className="sectionTag">Selected work</span>
          <h2 className="sectionTitle">
            Projects I&apos;ve <span className="gradientText">shipped</span>.
          </h2>
          <p className="sectionLead">
            Real repositories, real code — from fintech mobile apps to AI-powered browser tooling.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.a
                key={p.title}
                href={p.repo}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: (i % 3) * 0.08, ease }}
                className={styles.card}
              >
                <div className={styles.cover}>
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
                  ) : (
                    <div className={styles.coverFallback}>
                      <Icon size={44} />
                    </div>
                  )}
                  <span className={styles.repoBadge}>
                    <Github size={13} /> GitHub
                  </span>
                </div>

                <div className={styles.body}>
                  <div className={styles.titleRow}>
                    <h3 className={styles.title}>{p.title}</h3>
                    <ArrowUpRight size={18} className={styles.arrow} />
                  </div>
                  <p className={styles.description}>{p.description}</p>
                  <ul className={styles.tags}>
                    {p.tags.map((t) => (
                      <li key={t} className={styles.tag}>
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
