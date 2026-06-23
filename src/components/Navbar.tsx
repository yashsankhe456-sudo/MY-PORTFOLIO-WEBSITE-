import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Trophy, CheckCircle, Award } from 'lucide-react';
import { Achievement } from '../types';

interface NavbarProps {
  achievements: Achievement[];
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ achievements, activeSection, onNavigate }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showAchievementsPanel, setShowAchievementsPanel] = useState(false);
  const [recentlyUnlocked, setRecentlyUnlocked] = useState<string | null>(null);

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Listen for achievement unlocks to show a visual notifier
  useEffect(() => {
    const handleUnlockNotify = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const title = customEvent.detail;
      setRecentlyUnlocked(title);
      
      const timer = setTimeout(() => {
        setRecentlyUnlocked(null);
      }, 4000);
      return () => clearTimeout(timer);
    };

    window.addEventListener('achievement-unlocked-notify', handleUnlockNotify);
    return () => window.removeEventListener('achievement-unlocked-notify', handleUnlockNotify);
  }, []);

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-40 bg-[#0F0F0F]/85 backdrop-blur-md border-b border-neutral-900">
        {/* Top Scroll Indicator */}
        <div 
          className="h-[3px] bg-[#CCFF00] origin-left transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <span className="w-8 h-8 rounded bg-[#CCFF00] flex items-center justify-center font-mono font-bold text-[#0F0F0F] text-sm tracking-tighter group-hover:scale-105 transition-transform duration-300">
              YS
            </span>
            <span className="font-sans font-medium text-neutral-200 tracking-tight group-hover:text-[#CCFF00] transition-colors duration-300">
              Yash Sankhe
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer relative py-1 ${
                  activeSection === item.id 
                    ? 'text-[#CCFF00]' 
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#CCFF00]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Achievements Trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setShowAchievementsPanel(true);
                // Custom event to unlock an achievement just for opening achievements!
                window.dispatchEvent(new CustomEvent('unlock-achievement', { detail: 'curious-explorer' }));
              }}
              className="relative p-2 rounded bg-neutral-900 border border-neutral-800 text-[#CCFF00] hover:text-white hover:border-[#CCFF00]/40 transition-all duration-300 flex items-center gap-1.5 group cursor-pointer"
              title="Unlocked Achievements"
            >
              <Trophy className="w-4.5 h-4.5 group-hover:rotate-12 transition-transform duration-300" />
              <span className="text-xs font-mono font-bold bg-[#0F0F0F] text-[#CCFF00] px-1.5 py-0.5 rounded border border-[#CCFF00]/20">
                {unlockedCount}/{achievements.length}
              </span>
              
              {/* Pulsing indicator if there are achievements unlocked */}
              {unlockedCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CCFF00] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#CCFF00]"></span>
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 md:hidden text-neutral-400 hover:text-white bg-neutral-900 rounded border border-neutral-800"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-neutral-900 bg-[#0F0F0F] px-6 py-4 flex flex-col gap-4 overflow-hidden"
            >
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setIsOpen(false);
                    onNavigate(item.id);
                  }}
                  className={`text-left text-base font-medium py-2 transition-colors duration-300 ${
                    activeSection === item.id ? 'text-[#CCFF00]' : 'text-neutral-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Floating Recently Unlocked Toast Alert */}
      <AnimatePresence>
        {recentlyUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#121212]/95 border border-[#CCFF00]/30 rounded p-4 shadow-xl backdrop-blur-md flex items-start gap-3.5"
          >
            <div className="w-10 h-10 rounded bg-[#CCFF00]/10 border border-[#CCFF00]/30 flex items-center justify-center text-[#CCFF00] shrink-0">
              <Award className="w-6 h-6 animate-bounce" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#CCFF00] font-bold">
                Achievement Unlocked!
              </div>
              <h4 className="text-sm font-semibold text-white mt-0.5">
                {recentlyUnlocked}
              </h4>
              <p className="text-xs text-neutral-400 mt-1">
                Unlocked by interacting with the portfolio website.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievements Overlay / Modal Panel */}
      <AnimatePresence>
        {showAchievementsPanel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAchievementsPanel(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Content Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-[#121212] border border-neutral-800 rounded p-6 shadow-2xl overflow-hidden"
            >
              {/* Highlight bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#CCFF00]" />

              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#CCFF00]" />
                  <h3 className="text-lg font-bold text-white font-display">
                    Interactive Achievements
                  </h3>
                </div>
                <button
                  onClick={() => setShowAchievementsPanel(false)}
                  className="p-1 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              <p className="text-xs text-neutral-400 mb-6 leading-relaxed">
                As a developer, I love gamifying experiences! Unlock these achievements naturally by interacting with different sections of my portfolio.
              </p>

              {/* Achievements Grid List */}
              <div className="space-y-3.5 max-h-[350px] overflow-y-auto pr-1">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`flex items-start gap-3.5 p-3 rounded border transition-all duration-300 ${
                      achievement.unlocked
                        ? 'bg-[#0F0F0F]/80 border-[#CCFF00]/20'
                        : 'bg-neutral-900/40 border-neutral-800/60 opacity-60'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded flex items-center justify-center shrink-0 border transition-all ${
                        achievement.unlocked
                          ? 'bg-[#CCFF00]/10 border-[#CCFF00]/30 text-[#CCFF00]'
                          : 'bg-neutral-950 border-neutral-800 text-neutral-500'
                      }`}
                    >
                      {achievement.unlocked ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <span className="text-sm font-mono font-semibold">?</span>
                      )}
                    </div>
                    <div className="grow">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4
                          className={`text-sm font-semibold transition-colors ${
                            achievement.unlocked ? 'text-white' : 'text-neutral-400 font-medium'
                          }`}
                        >
                          {achievement.title}
                        </h4>
                        {achievement.unlocked && achievement.unlockedAt && (
                          <span className="text-[9px] font-mono text-[#CCFF00] bg-[#CCFF00]/5 px-1 py-0.2 rounded">
                            {achievement.unlockedAt}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Progress bar */}
              <div className="mt-6 pt-5 border-t border-neutral-800 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">
                  Completeness Progress:
                </span>
                <span className="text-sm font-mono font-bold text-[#CCFF00]">
                  {Math.round((unlockedCount / achievements.length) * 100)}%
                </span>
              </div>
              <div className="w-full h-1.5 bg-neutral-950 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-[#CCFF00] transition-all duration-500"
                  style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
