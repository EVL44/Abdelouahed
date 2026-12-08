"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects, projectCategories, profile } from "@/lib/data";

function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 0.6, duration: 0.4 } }}
      className="container mx-auto pt-10 xl:pt-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
        <SectionHeading
          label="projects"
          title={<>Built on <span className="text-gradient">real hardware</span></>}
          description="Embedded, IoT, ADAS and computer vision projects: from wiring and calibration to real-time software and dashboards."
        />
        <a
          href={profile.github}
          target="_blank"
          className="flex items-center gap-2 border border-surface/20 rounded-full px-5 py-2.5 font-bold hover:border-accent hover:text-accent transition-all whitespace-nowrap self-start lg:self-auto"
        >
          <FaGithub /> More on GitHub
        </a>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {projectCategories.map((c) => {
          const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-4 py-2 rounded-full text-sm border transition-all ${
                filter === c
                  ? "bg-accent text-stone-950 border-accent font-bold"
                  : "border-surface/15 text-surface/70 hover:border-accent hover:text-accent"
              }`}
            >
              {c} <span className="opacity-60">({count})</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={p} index={projects.indexOf(p)} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  );
}

export default Projects;
