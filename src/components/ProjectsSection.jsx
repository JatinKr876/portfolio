import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Code2, Layers } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import AnimatedHeading from "./AnimatedHeading";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative pt-32 pb-24 sm:pb-32 px-4 sm:px-6 max-w-6xl mx-auto"
    >
      <AnimatedHeading
        eyebrow="03 // COSMIC FORGE"
        title="IDEAS THAT BECAME REALITY."
        accentColor="#8B5CF6"
        secondaryColor="#38BDF8"
        as="h1"
        className="mb-14"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map((project, idx) => (
          <motion.article
            key={project.id}
            data-project-card
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative rounded-2xl glass-panel border border-white/10 hover:border-[#8B5CF6]/50 transition-all duration-300 overflow-hidden flex flex-col"
          >
            {/* Project Icon / Preview Image */}
            <div className="relative h-52 sm:h-56 bg-[#080808] border-b border-white/10 overflow-hidden">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6">
                  <Layers
                    size={36}
                    style={{ color: project.accent }}
                    className="mb-2 opacity-80"
                  />
                  <span className="text-[11px] tracking-[0.25em] uppercase text-[#A1A1AA]">
                    PROJECT {project.number} PREVIEW
                  </span>
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 50%, ${project.accent}44, transparent 70%)`,
                }}
              />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="text-xs font-mono font-bold tracking-widest"
                    style={{ color: project.accent }}
                  >
                    PROJECT {project.number}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 group-hover:text-[#FF8A24] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.04] border border-white/10 text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-white/10 border border-white/15 text-white transition-colors"
                  >
                    <Code2 size={14} />
                    GitHub
                  </a>
                ) : (
                  <span
                    title="Repository link will be added soon"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.02] border border-white/10 text-[#A1A1AA]/70"
                  >
                    <Code2 size={14} />
                    GitHub (Soon)
                  </span>
                )}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#8B5CF6]/20 hover:bg-[#8B5CF6]/30 border border-[#8B5CF6]/40 text-white transition-colors"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                ) : (
                  <span
                    title="Live demo link will be added soon"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/[0.02] border border-white/10 text-[#A1A1AA]/70"
                  >
                    <ExternalLink size={14} />
                    Live Demo (Soon)
                  </span>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
