import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, UserCheck } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { ProjectIllustration } from './ProjectIllustration';

function ProjectCard3D({ project, index }: { project: ProjectItem; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
      className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-3xl p-6"
    >
      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="font-mono text-xs tracking-[0.2em] text-cyan-400">
            {project.code}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/35 bg-purple-950/50 px-3 py-1 font-mono text-[11px] text-purple-200">
            <UserCheck className="h-3 w-3 text-cyan-400" />
            {project.role}
          </span>
        </div>

        <ProjectIllustration slug={project.slug} accentColor={project.accentColor} />

        <h3 className="mt-5 font-display text-xl font-bold text-white transition group-hover:text-cyan-300">
          {project.title}
        </h3>
        <p className="mt-1 font-mono text-xs text-purple-300">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{project.shortDescription}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-purple-500/15 pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex w-full items-center justify-between rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/20"
        >
          <span>INSPECT ARCHITECTURE &amp; DETAILS</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="mb-12">
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-cyan-400">
          03 // HARDWARE &amp; INTELLIGENT SYSTEMS
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          ENGINEERING IN <span className="text-gradient-neon">ACTION</span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
          Select any project to open its dedicated engineering dossier with problem statement,
          proposed solution, hardware architecture, and demonstration slot.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, idx) => (
          <ProjectCard3D key={project.slug} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}
