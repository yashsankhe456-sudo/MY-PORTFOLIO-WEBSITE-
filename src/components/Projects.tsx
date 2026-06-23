import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, CheckCircle2, TrendingUp, X } from 'lucide-react';
import { portfolioConfig } from '../config';
import { Project } from '../types';
import ThreeDCard from './ThreeDCard';

export default function Projects() {
  const { projects } = portfolioConfig;
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [inspectedIds, setInspectedIds] = useState<string[]>([]);

  const categories = ['All', 'Full-Stack', 'Frontend', 'AI & Data'];

  const filteredProjects = projects.filter((project) => {
    return activeCategory === 'All' || project.category === activeCategory;
  });

  const handleCardClick = (project: Project) => {
    setSelectedProject(project);

    // Track unique projects inspected to trigger achievements
    if (!inspectedIds.includes(project.id)) {
      const updated = [...inspectedIds, project.id];
      setInspectedIds(updated);
      
      // If they view 1 project
      if (updated.length === 1) {
        window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'project-seeker' }));
      }
      // If they view 3 projects, unlock Tech Enthusiast badge!
      if (updated.length === 3) {
        window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'tech-enthusiast' }));
      }
    }
  };

  return (
    <section id="projects" className="py-24 bg-[#0F0F0F] px-6 relative overflow-hidden">
      {/* Background ambient circular spotlights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-[#CCFF00]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] left-[-10%] w-[450px] h-[450px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-8 bg-[#CCFF00]" />
              <span className="text-xs font-mono font-bold tracking-widest text-[#CCFF00] uppercase">03 // Showcase</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-display">
              Crafted Project Gallery
            </h2>
            <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
              A curated selection of core projects designed with low-latency APIs, responsive grids, and physical mouse magnetism. Hover to feel the 3D depth, click to expand full specs.
            </p>
          </div>

          {/* Categories Horizontal Tabs */}
          <div className="flex flex-wrap gap-2 self-start md:self-end bg-neutral-900 p-1 rounded border border-neutral-850">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded text-xs font-mono font-bold tracking-wide transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#0F0F0F] text-[#CCFF00] border border-neutral-800 shadow-sm'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Filtered Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                {/* 3D Card Container */}
                <ThreeDCard
                  maxRotation={8}
                  className="rounded border border-neutral-800 bg-[#121212]/50 p-1 flex flex-col h-full group select-none"
                >
                  <div 
                    onClick={() => handleCardClick(project)}
                    data-cursor="view"
                    className="flex flex-col h-full p-4 justify-between"
                  >
                    {/* Project Header Thumbnail */}
                    <div className="relative aspect-video rounded overflow-hidden mb-5 border border-neutral-950">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                      
                      {/* Category Pill Tag Overlay */}
                      <span className="absolute top-3.5 left-3.5 text-[9px] font-mono font-bold uppercase tracking-wider text-[#CCFF00] bg-[#0F0F0F]/90 border border-[#CCFF00]/20 px-2 py-0.8 rounded backdrop-blur-sm shadow">
                        {project.category}
                      </span>

                      {/* Performance Metric Badge overlay */}
                      {project.metrics && (
                        <span className="absolute bottom-3.5 right-3.5 text-[10px] font-mono font-bold text-white bg-[#0F0F0F]/90 border border-neutral-800 px-2.5 py-1 rounded backdrop-blur-sm shadow flex items-center gap-1">
                          <TrendingUp className="w-3 h-3 text-[#CCFF00]" />
                          {project.metrics.value}
                        </span>
                      )}
                    </div>

                    {/* Meta Section */}
                    <div className="grow">
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-white group-hover:text-[#CCFF00] transition-colors duration-300 font-display">
                          {project.title}
                        </h3>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          #{project.id}
                        </span>
                      </div>
                      <p className="text-neutral-400 text-xs mt-2.5 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech stack line */}
                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {project.tags.slice(0, 4).map((tag) => (
                        <span 
                          key={tag} 
                          className="text-[9px] font-mono text-neutral-500 bg-neutral-950/60 border border-neutral-800 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 4 && (
                        <span className="text-[9px] font-mono text-neutral-500 bg-neutral-950/60 border border-neutral-800 px-2 py-0.5 rounded">
                          +{project.tags.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </ThreeDCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Expand Modal Popup */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#121212] border border-neutral-800 rounded shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Cover Banner */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-neutral-950 shrink-0">
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-2 rounded bg-black/80 border border-neutral-800 text-neutral-400 hover:text-white hover:border-[#CCFF00]/40 backdrop-blur-sm transition-all shadow cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="absolute bottom-4 left-4 text-xs font-mono font-bold uppercase tracking-wider text-[#CCFF00] bg-black/80 border border-[#CCFF00]/20 px-3 py-1 rounded backdrop-blur-sm shadow">
                  {selectedProject.category}
                </span>
              </div>

              {/* Scrollable Content Body */}
              <div className="grow p-6 md:p-8 overflow-y-auto space-y-6">
                
                {/* Header title */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white font-display">
                      {selectedProject.title}
                    </h3>
                    <p className="text-xs text-[#CCFF00] font-mono mt-0.5">
                      Spec Matrix Index: {selectedProject.id}
                    </p>
                  </div>

                  {/* Operational links */}
                  <div className="flex items-center gap-3">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-black border border-neutral-800 text-neutral-300 hover:text-white rounded transition-all"
                        title="View Repository"
                      >
                        <Github className="w-4.5 h-4.5" />
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-[#CCFF00] text-[#0F0F0F] text-xs font-bold rounded hover:bg-[#CCFF00]/90 flex items-center gap-1.5 transition-all shadow-md"
                      >
                        Launch Applet
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="h-[1px] bg-neutral-800" />

                {/* Long description */}
                <div>
                  <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-2.5">
                    Project Architecture
                  </h4>
                  <p className="text-neutral-300 text-sm leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>

                {/* Key specs bento box */}
                {selectedProject.keyFeatures && (
                  <div>
                    <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-3.5">
                      Technical Accomplishments
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {selectedProject.keyFeatures.map((feat) => (
                        <li 
                          key={feat}
                          className="flex items-start gap-2.5 bg-black/40 border border-neutral-800 p-3 rounded"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5" />
                          <span className="text-neutral-300 text-xs leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Meta details */}
                <div className="flex flex-col sm:flex-row gap-5">
                  <div className="grow">
                    <h4 className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest mb-2.5">
                      Engineering Stack
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="text-xs font-mono text-[#CCFF00] bg-[#CCFF00]/10 border border-[#CCFF00]/20 px-2.5 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.metrics && (
                    <div className="shrink-0 bg-black border border-neutral-800 p-4 rounded flex flex-col justify-center min-w-[150px]">
                      <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block mb-1">
                        {selectedProject.metrics.label}
                      </span>
                      <span className="text-xl font-bold font-mono text-[#CCFF00]">
                        {selectedProject.metrics.value}
                      </span>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
