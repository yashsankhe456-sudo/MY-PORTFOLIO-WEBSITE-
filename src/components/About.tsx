import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, GraduationCap, Compass, MapPin, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../config';

export default function About() {
  const { personalInfo, timeline } = portfolioConfig;
  const [activeTab, setActiveTab] = useState<'experience' | 'education' | 'philosophy'>('experience');

  const experienceMilestones = timeline.filter(m => m.type === 'experience');
  const educationMilestones = timeline.filter(m => m.type === 'education');

  const philosophyPoints = [
    {
      title: "Interactive Empathy",
      desc: "Code isn't just about compiling statements; it is about creating conversational dialogues with users. Interfaces should be kinetic, tangible, and adapt to pointer physics."
    },
    {
      title: "Performance over Bloat",
      desc: "Beautiful interactions should never cost battery life. By using CSS 3D perspective, hardware acceleration, and lightweight SVGs, we can deliver gorgeous 3D effects at a crisp 60fps."
    },
    {
      title: "Bento-Style Structure",
      desc: "Information architecture should be highly dense, clear, and structured in clean layouts that respect user sightlines and eliminate visual fatigue."
    }
  ];

  const handleTabChange = (tab: 'experience' | 'education' | 'philosophy') => {
    setActiveTab(tab);
    // Achievement unlocking
    if (tab === 'philosophy') {
      window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'philosopher' }));
    }
  };

  return (
    <section id="about" className="py-24 bg-[#0F0F0F] px-6 relative overflow-hidden">
      {/* Background soft ambient lights */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] right-[5%] w-[350px] h-[350px] bg-[#CCFF00]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[20%] left-[5%] w-[350px] h-[350px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col mb-16 max-w-2xl">
          <div className="flex items-center gap-2 mb-3">
            <span className="h-[1px] w-8 bg-[#CCFF00]" />
            <span className="text-xs font-mono font-bold tracking-widest text-[#CCFF00] uppercase">01 // Biography</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight font-display">
            Engineering & Designing Experiences
          </h2>
        </div>

        {/* Content Bento Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Picture & Bio Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative group overflow-hidden rounded border border-neutral-800 bg-[#121212] p-5">
              
              {/* Profile Image Area */}
              <div className="relative w-32 h-32 md:w-40 md:h-40 mx-auto rounded overflow-hidden border border-neutral-800 p-1 mb-6 group-hover:border-[#CCFF00]/40 transition-colors duration-500 shadow-xl">
                <img 
                  src={personalInfo.profilePhotoUrl} 
                  alt={personalInfo.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>

              {/* Bio Statement */}
              <h3 className="text-lg font-bold text-white text-center mb-2 font-display">{personalInfo.name}</h3>
              <p className="text-xs text-[#CCFF00] font-mono text-center mb-4 flex items-center justify-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                {personalInfo.location}
              </p>
              
              <div className="h-[1px] bg-neutral-800 my-4" />

              <p className="text-neutral-400 text-sm leading-relaxed text-center">
                {personalInfo.bio}
              </p>

              {/* Decorative interest badges */}
              <div className="flex flex-wrap gap-2 mt-6 justify-center">
                {["Interaction Design", "Cloud API Architecture", "HCI Principles", "Spring Motion", "Clean Coding"].map((interest) => (
                  <span 
                    key={interest} 
                    className="text-[10px] font-mono text-neutral-400 bg-[#0F0F0F] border border-neutral-800 px-2.5 py-1 rounded hover:border-[#CCFF00]/30 hover:text-[#CCFF00] transition-all cursor-default"
                  >
                    #{interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Timeline & Professional Tabs */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Tabs Selector Bar */}
            <div className="flex bg-neutral-900 border border-neutral-800 p-1 rounded mb-8 self-start">
              <button
                onClick={() => handleTabChange('experience')}
                className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-mono font-bold tracking-wide transition-all cursor-pointer ${
                  activeTab === 'experience'
                    ? 'bg-[#0F0F0F] text-[#CCFF00] border border-neutral-800 shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                JOURNEY
              </button>
              <button
                onClick={() => handleTabChange('education')}
                className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-mono font-bold tracking-wide transition-all cursor-pointer ${
                  activeTab === 'education'
                    ? 'bg-[#0F0F0F] text-[#CCFF00] border border-neutral-800 shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                ACADEMICS
              </button>
              <button
                onClick={() => handleTabChange('philosophy')}
                className={`flex items-center gap-2 px-4 py-2 rounded text-xs font-mono font-bold tracking-wide transition-all cursor-pointer ${
                  activeTab === 'philosophy'
                    ? 'bg-[#0F0F0F] text-[#CCFF00] border border-neutral-800 shadow-sm'
                    : 'text-neutral-400 hover:text-neutral-200'
                }`}
              >
                <Compass className="w-3.5 h-3.5" />
                PHILOSOPHY
              </button>
            </div>

            {/* Timelines Panels / Animated Content */}
            <div className="min-h-[300px]">
              <AnimatePresence mode="wait">
                {activeTab === 'experience' && (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 relative border-l border-neutral-800 pl-6 ml-3"
                  >
                    {experienceMilestones.map((item) => (
                      <div key={item.id} className="relative group">
                        
                        {/* Bullet point accent */}
                        <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border border-[#CCFF00] bg-[#0F0F0F] flex items-center justify-center transition-colors group-hover:bg-[#CCFF00]">
                          <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full group-hover:bg-[#0F0F0F]" />
                        </div>

                        <div>
                          <span className="text-xs font-mono text-[#CCFF00] font-semibold bg-[#CCFF00]/10 px-2 py-0.5 rounded border border-[#CCFF00]/20">
                            {item.period}
                          </span>
                          <h4 className="text-base font-bold text-white mt-2.5 font-display">
                            {item.role} <span className="text-[#CCFF00]">@ {item.company}</span>
                          </h4>
                          
                          <ul className="mt-3.5 space-y-2">
                            {item.description.map((bullet, i) => (
                              <li key={i} className="text-neutral-400 text-xs leading-relaxed flex items-start gap-2">
                                <span className="text-[#CCFF00] font-mono mt-0.5 shrink-0">▸</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'education' && (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6 relative border-l border-neutral-800 pl-6 ml-3"
                  >
                    {educationMilestones.map((item) => (
                      <div key={item.id} className="relative group">
                        
                        {/* Bullet point accent */}
                        <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border border-[#CCFF00] bg-[#0F0F0F] flex items-center justify-center transition-colors group-hover:bg-[#CCFF00]">
                          <div className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full group-hover:bg-[#0F0F0F]" />
                        </div>

                        <div>
                          <span className="text-xs font-mono text-[#CCFF00] font-semibold bg-[#CCFF00]/10 px-2 py-0.5 rounded border border-[#CCFF00]/20">
                            {item.period}
                          </span>
                          <h4 className="text-base font-bold text-white mt-2.5 font-display">
                            {item.role} <span className="text-[#CCFF00]">@ {item.company}</span>
                          </h4>
                          
                          <ul className="mt-3.5 space-y-2">
                            {item.description.map((bullet, i) => (
                              <li key={i} className="text-neutral-400 text-xs leading-relaxed flex items-start gap-2">
                                <span className="text-[#CCFF00] font-mono mt-0.5 shrink-0">▸</span>
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'philosophy' && (
                  <motion.div
                    key="philosophy"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4"
                  >
                    {philosophyPoints.map((point) => (
                      <div 
                        key={point.title}
                        className="p-4 rounded border border-neutral-800 bg-neutral-900/30 hover:border-[#CCFF00]/20 transition-all duration-300 flex flex-col"
                      >
                        <div className="w-8 h-8 rounded bg-[#CCFF00]/10 border border-[#CCFF00]/20 flex items-center justify-center text-[#CCFF00] mb-3.5">
                          <Sparkles className="w-4.5 h-4.5" />
                        </div>
                        <h4 className="text-sm font-bold text-white mb-2 font-display">{point.title}</h4>
                        <p className="text-neutral-400 text-xs leading-relaxed">{point.desc}</p>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
