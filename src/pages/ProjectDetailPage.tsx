import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, PlayCircle, UserCheck, Wrench, AlertTriangle, Lightbulb } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectIllustration } from '../components/ProjectIllustration';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Project Not Found</h1>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-5 py-3 font-mono text-xs text-cyan-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <motion.main
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 lg:px-8"
    >
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-950/40 px-4 py-2 font-mono text-xs text-purple-200 transition hover:border-cyan-400 hover:text-cyan-300"
      >
        <ArrowLeft className="h-4 w-4" />
        BACK TO ENGINEERING IN ACTION
      </Link>

      {/* Header Banner */}
      <div className="glass-panel mt-6 rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-[0.25em] text-cyan-400">
            {project.code} // {project.category.toUpperCase()}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/40 bg-purple-950/60 px-3.5 py-1 font-mono text-xs text-purple-200">
            <UserCheck className="h-3.5 w-3.5 text-cyan-400" />
            My Role: {project.role}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-5xl">
          <span className="text-gradient-neon">{project.title}</span>
        </h1>
        <p className="mt-2 font-mono text-sm text-purple-300 sm:text-base">{project.subtitle}</p>

        <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
          {project.overview}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Problem Statement & Proposed Solution */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-pink-400">
            <AlertTriangle className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-white">Problem Statement</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.problemStatement}
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-cyan-400">
            <Lightbulb className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-white">Proposed Solution</h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.proposedSolution}
          </p>
        </div>
      </div>

      {/* My Contribution & Key Features */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-purple-400">
            <UserCheck className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-white">My Contribution</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {project.myContribution.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <div className="flex items-center gap-2.5 text-cyan-400">
            <Wrench className="h-5 w-5" />
            <h2 className="font-display text-lg font-bold text-white">Core Features</h2>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
            {project.features.map((feat, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Hardware Architecture */}
      <div className="glass-panel mt-8 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center gap-2.5 text-cyan-400">
          <Cpu className="h-5 w-5" />
          <h2 className="font-display text-xl font-bold text-white">Hardware Architecture</h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {project.architectureBlocks.map((block) => (
            <div
              key={block.stage}
              className="rounded-2xl border border-purple-500/25 bg-[#060412] p-4"
            >
              <span className="font-mono text-xs font-semibold text-cyan-300">{block.stage}</span>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{block.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Project Visuals & Working Demonstration Video Placeholder */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass-panel rounded-2xl p-6">
          <h2 className="mb-4 font-display text-lg font-bold text-white">
            System Schematic &amp; Project Visual
          </h2>
          <ProjectIllustration slug={project.slug} accentColor={project.accentColor} />
          <p className="mt-3 font-mono text-[11px] text-slate-500">
            Replaceable photo slot: add hardware photos to{' '}
            <code className="text-cyan-300">public/projects/{project.slug}/</code>.
          </p>
        </div>

        <div className="glass-panel rounded-2xl p-6">
          <h2 className="mb-4 font-display text-lg font-bold text-white">
            Working Demonstration Video
          </h2>
          <div className="flex h-44 flex-col items-center justify-center rounded-xl border-2 border-dashed border-purple-500/35 bg-[#060411] p-5 text-center">
            <PlayCircle className="mb-2.5 h-10 w-10 text-cyan-400" />
            <p className="font-mono text-xs text-slate-300">
              Demonstration Video Placeholder
            </p>
            <p className="mt-1.5 font-mono text-[11px] text-slate-500">
              Embed your YouTube demo or place <code className="text-purple-300">{project.slug}-demo.mp4</code> in{' '}
              <code className="text-cyan-300">public/videos/</code>.
            </p>
          </div>
        </div>
      </div>
    </motion.main>
  );
}
