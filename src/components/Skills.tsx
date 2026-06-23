import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Code2, Server, Cloud, Palette, Cpu, SlidersHorizontal } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function Skills() {
  const { skills } = portfolioConfig;
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Languages', 'Frontend', 'Backend', 'Tools & Cloud', 'Design & Other'];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Languages': return <Code2 className="w-3.5 h-3.5" />;
      case 'Frontend': return <SlidersHorizontal className="w-3.5 h-3.5" />;
      case 'Backend': return <Server className="w-3.5 h-3.5" />;
      case 'Tools & Cloud': return <Cloud className="w-3.5 h-3.5" />;
      case 'Design & Other': return <Palette className="w-3.5 h-3.5" />;
      default: return <Cpu className="w-3.5 h-3.5" />;
    }
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Trigger achievements if they play with filters
    window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'tech-polymath' }));
  };

  const filteredSkills = skills.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="skills" className="py-24 bg-[#0F0F0F] px-6 relative overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[40%] left-[10%] w-[450px] h-[450px] bg-[#CCFF00]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[30%] right-[10%] w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="h-[1px] w-8 bg-[#CCFF00]" />
              <span className="text-xs font-mono font-bold tracking-widest text-[#CCFF00] uppercase">02 // Stack</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-display">
              Interactive Tech Sandbox
            </h2>
            <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
              These are the core languages, frameworks, and infrastructure tools I use to turn designs into working cloud-scale web applets. Feel free to search or filter!
            </p>
          </div>

          {/* Real-time Filter/Search Panel */}
          <div className="flex flex-col sm:flex-row gap-3 min-w-[280px] sm:min-w-[400px]">
            <div className="relative flex items-center grow">
              <Search className="absolute left-3.5 w-4 h-4 text-neutral-500" />
              <input
                type="text"
                placeholder="Search skills (e.g. React)..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.length > 2) {
                    window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'curious-explorer' }));
                  }
                }}
                className="w-full bg-neutral-900 border border-neutral-800 text-neutral-200 pl-10 pr-4 py-2.5 rounded text-xs font-mono focus:border-[#CCFF00]/50 focus:outline-none transition-all duration-300 shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Categories Horizontal Tabs bar */}
        <div className="flex flex-wrap gap-2 mb-10 pb-2 border-b border-neutral-900 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded text-xs font-mono font-bold tracking-wide transition-all cursor-pointer border ${
                activeCategory === cat
                  ? 'bg-[#CCFF00]/10 border-[#CCFF00]/30 text-[#CCFF00] shadow-sm'
                  : 'bg-[#0F0F0F] border-neutral-800 text-neutral-400 hover:text-white hover:border-[#CCFF00]/20'
              }`}
            >
              {getCategoryIcon(cat)}
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Dynamic Skills Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 min-h-[220px]">
          <AnimatePresence mode="popLayout">
            {filteredSkills.length > 0 ? (
              filteredSkills.map((skill, index) => (
                <motion.div
                  layout
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.3) }}
                  className="bg-neutral-900/40 border border-neutral-800 p-4.5 rounded flex flex-col justify-between group hover:border-[#CCFF00]/20 hover:bg-neutral-900/60 transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded bg-[#0F0F0F] border border-neutral-800 flex items-center justify-center text-[#CCFF00] font-mono font-bold text-xs group-hover:text-white transition-colors">
                        {skill.name.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white group-hover:text-[#CCFF00] transition-colors font-display">
                          {skill.name}
                        </h4>
                        <span className="text-[9px] font-mono text-neutral-500">
                          {skill.category}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-[#CCFF00] font-bold bg-[#CCFF00]/10 border border-[#CCFF00]/20 px-1.5 py-0.5 rounded">
                      {skill.yearsOfExperience} yrs
                    </span>
                  </div>

                  {/* Level Progress Slider */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500 mb-1.5">
                      <span>Proficiency:</span>
                      <span className="text-[#CCFF00] font-bold">{skill.level}%</span>
                    </div>
                    <div className="w-full h-1 bg-neutral-950 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="h-full bg-[#CCFF00]"
                      />
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full py-16 flex flex-col items-center justify-center border border-dashed border-neutral-800 rounded bg-neutral-900/10 text-center">
                <SlidersHorizontal className="w-8 h-8 text-neutral-600 mb-3 animate-pulse" />
                <p className="text-sm font-semibold text-neutral-400 font-display">No matching skills found</p>
                <p className="text-xs text-neutral-500 mt-1">Try resetting the search query or category tabs</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
