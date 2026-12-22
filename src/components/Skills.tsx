"use client";

import { motion } from "framer-motion";
import styles from "@/styles/Skills.module.css";

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const groups = [
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript"],
  },
  {
    title: "Frontend",
    items: ["React.js", "Next.js"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    title: "Backend & tooling",
    items: ["Node.js", "Express", "Bun", "Fastify", "Sequelize"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "Supabase"],
  },
];

export default function Skills() {
  return (
    <section className={`section ${styles.skills}`} id="skills">
      <div className="container">
        <div className="sectionHead">
          <span className="sectionTag">Toolkit</span>
          <h2 className="sectionTitle">
            Skills &amp; <span className="gradientText">stack</span>.
          </h2>
          <p className="sectionLead">
            The tools I reach for daily across web, mobile and backend work.
          </p>
        </div>

        <div className={styles.groups}>
          {groups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease }}
              className={styles.group}
            >
              <h3 className={styles.groupTitle}>{g.title}</h3>
              <ul className={styles.chips}>
                {g.items.map((item) => (
                  <li key={item} className={styles.chip}>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
