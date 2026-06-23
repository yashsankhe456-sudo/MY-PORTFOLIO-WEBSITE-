import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail, Terminal, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../config';
import ThreeDVisual from './ThreeDVisual';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const { personalInfo, funStats } = portfolioConfig;
  const [typedText, setTypedText] = useState('');
  const [stats, setStats] = useState(funStats.map(() => 0));

  // Typist effect for code subheader
  const subheaders = [
    "I craft immersive Web applications.",
    "I build reactive cloud architectures.",
    "I design interactive visual mechanics."
  ];
  const [subHeaderIndex, setSubHeaderIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentFull = subheaders[subHeaderIndex];
    let timer: NodeJS.Timeout;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentFull.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      }, 30);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentFull.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }, 60);
    }

    // Handle switching states
    if (!isDeleting && charIndex === currentFull.length) {
      // Pause at end of text before deleting
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setSubHeaderIndex(prev => (prev + 1) % subheaders.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, subHeaderIndex]);

  // Stat count-up effect
  useEffect(() => {
    const duration = 1500; // ms
    const stepTime = 30;
    const totalSteps = duration / stepTime;

    const timers = funStats.map((stat, idx) => {
      const target = parseFloat(stat.value);
      if (isNaN(target)) return null;

      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        const newValue = Math.min(target, Math.round((target / totalSteps) * currentStep));
        setStats(prev => {
          const updated = [...prev];
          updated[idx] = newValue;
          return updated;
        });

        if (currentStep >= totalSteps) {
          clearInterval(interval);
        }
      }, stepTime);

      return interval;
    });

    return () => {
      timers.forEach(t => t && clearInterval(t));
    };
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-12 overflow-hidden bg-[#0F0F0F] px-6"
    >
      {/* Visual background ambient lighting lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-[#CCFF00]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
        
        {/* Futuristic grid overlay with radial fade */}
        <div 
          className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#CCFF00_1px,transparent_1px),linear-gradient(to_bottom,#CCFF00_1px,transparent_1px)] bg-[size:32px_32px]"
          style={{
            maskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(circle at 50% 50%, black, transparent 80%)'
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center z-10">
        {/* Hero Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Tagline Badge */}
          <div className="inline-flex items-center gap-2 self-start bg-neutral-900 border border-neutral-800 rounded px-3 py-1.5 mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#CCFF00] animate-pulse" />
            <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-neutral-300">
              Open for Internships & Projects
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.1] mb-4 font-display">
            Hello, I'm{' '}
            <span className="text-[#CCFF00]">
              {personalInfo.name}
            </span>
          </h1>

          {/* Animated Typing Subtext */}
          <div className="h-8 flex items-center gap-2 mb-6 text-[#CCFF00] font-mono text-sm md:text-base">
            <Terminal className="w-4 h-4 text-[#CCFF00]" />
            <span className="text-neutral-200">{typedText}</span>
            <span className="w-1.5 h-4.5 bg-[#CCFF00] animate-blink" />
          </div>

          <p className="text-neutral-400 text-base md:text-lg leading-relaxed max-w-xl mb-8">
            {personalInfo.subTagline}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <button
              onClick={() => {
                onNavigate('projects');
                window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'project-seeker' }));
              }}
              className="px-6 py-3 rounded bg-[#CCFF00] text-[#0F0F0F] font-bold flex items-center justify-center gap-2 hover:bg-[#CCFF00]/95 hover:shadow-[0_0_20px_rgba(204,255,0,0.3)] transition-all duration-300 cursor-pointer"
            >
              Explore Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                onNavigate('contact');
                window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'social-initiator' }));
              }}
              className="px-6 py-3 rounded bg-[#121212] border border-neutral-800 text-neutral-300 font-medium flex items-center justify-center gap-2 hover:bg-neutral-800 hover:border-[#CCFF00]/30 hover:text-white transition-all duration-300 cursor-pointer"
            >
              Get In Touch
              <Mail className="w-4 h-4" />
            </button>
          </div>

          {/* Interactive Stat Count Box */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl bg-[#121212] border border-neutral-800 p-4 rounded backdrop-blur-sm">
            {funStats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="flex flex-col p-2 group cursor-default"
                onMouseEnter={() => {
                  // Custom unlock event if they inspect stats
                  window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'stats-inspector' }));
                }}
              >
                <span className="text-2xl font-bold text-white font-mono tracking-tight group-hover:text-[#CCFF00] transition-colors">
                  {stats[index]}
                  <span className="text-[#CCFF00] font-semibold">{stat.suffix}</span>
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-neutral-500 mt-1">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Right Visual Column */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <ThreeDVisual />
        </div>
      </div>

      {/* Embedded flashing cursors styles */}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
      `}</style>
    </section>
  );
}
