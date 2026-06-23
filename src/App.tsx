import { useState, useEffect } from 'react';
import { Achievement } from './types';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'page-scroll',
    title: 'Deep Explorer',
    description: 'Scroll to the absolute bottom of the portfolio page to inspect the footer.',
    icon: 'compass',
    unlocked: false
  },
  {
    id: 'curious-explorer',
    title: 'Curious Inspector',
    description: 'Investigate the achievements panel or search skills inside the hub.',
    icon: 'search',
    unlocked: false
  },
  {
    id: 'stats-inspector',
    title: 'Telemetry Analyst',
    description: 'Analyze the dynamic landing stats console in the hero section.',
    icon: 'activity',
    unlocked: false
  },
  {
    id: 'project-seeker',
    title: 'Project Seeker',
    description: 'Open a project details modal to study its technical accomplishments.',
    icon: 'folder',
    unlocked: false
  },
  {
    id: 'tech-enthusiast',
    title: 'Tech Enthusiast',
    description: 'Open and inspect 3 or more projects to study their tech specs.',
    icon: 'cpu',
    unlocked: false
  },
  {
    id: 'tech-polymath',
    title: 'Tech Polymath',
    description: 'Explore and filter through different skill categories.',
    icon: 'sliders',
    unlocked: false
  },
  {
    id: 'philosopher',
    title: 'Digital Philosopher',
    description: 'Read about the interaction design and performance philosophy.',
    icon: 'book',
    unlocked: false
  },
  {
    id: 'social-initiator',
    title: 'Social Connector',
    description: 'Trigger a social gateway connection or click to copy my email.',
    icon: 'mail',
    unlocked: false
  },
  {
    id: 'mail-deliverer',
    title: 'Mail Transmitter',
    description: 'Successfully transmit a custom message payload through the contact terminal.',
    icon: 'send',
    unlocked: false
  }
];

export default function App() {
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [activeSection, setActiveSection] = useState('home');

  // Load achievement states from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('portfolio_achievements_v1');
      if (stored) {
        const parsed = JSON.parse(stored) as Record<string, { unlocked: boolean; unlockedAt: string }>;
        setAchievements((prev) =>
          prev.map((ach) => {
            if (parsed[ach.id]?.unlocked) {
              return {
                ...ach,
                unlocked: true,
                unlockedAt: parsed[ach.id].unlockedAt
              };
            }
            return ach;
          })
        );
      }
    } catch (e) {
      console.error('Failed to read achievements cache', e);
    }
  }, []);

  // Sync achievements to localStorage on unlock
  const unlockAchievement = (id: string) => {
    setAchievements((prev) => {
      const achIndex = prev.findIndex((a) => a.id === id);
      if (achIndex === -1 || prev[achIndex].unlocked) return prev; // already unlocked or not found

      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const updated = [...prev];
      updated[achIndex] = {
        ...updated[achIndex],
        unlocked: true,
        unlockedAt: timeStr
      };

      // Store in localStorage
      try {
        const storedMap: Record<string, { unlocked: boolean; unlockedAt: string }> = {};
        updated.forEach((a) => {
          if (a.unlocked) {
            storedMap[a.id] = { unlocked: true, unlockedAt: a.unlockedAt || '' };
          }
        });
        localStorage.setItem('portfolio_achievements_v1', JSON.stringify(storedMap));
      } catch (e) {
        console.error(e);
      }

      // Notify Navbar via a secondary event to display a beautiful screen toast
      window.dispatchEvent(
        new CustomEvent('achievement-unlocked-notify', { detail: updated[achIndex].title })
      );

      return updated;
    });
  };

  // Custom event delegation for achievement unlocks
  useEffect(() => {
    const handleUnlockEvent = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      const achievementId = customEvent.detail;
      unlockAchievement(achievementId);
    };

    window.addEventListener('unlock-achievement', handleUnlockEvent);
    return () => window.removeEventListener('unlock-achievement', handleUnlockEvent);
  }, []);

  // Monitor Scroll for Active Section and Footer Scroll achievement
  useEffect(() => {
    const handleScroll = () => {
      // 1. Scroll-to-bottom achievement detection
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 100 && window.scrollY >= totalHeight - 10) {
        unlockAchievement('page-scroll');
      }

      // 2. Active Section detection by coordinates
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      let currentSection = 'home';

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If top of section is near or above middle of screen, mark as active
          if (rect.top <= window.innerHeight * 0.45) {
            currentSection = sectionId;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle smooth scroll navigation triggers
  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0F0F0F] text-neutral-100 overflow-hidden font-sans">
      
      {/* Custom Mouse Trailing Cursor */}
      <CustomCursor />

      {/* Persistent Blurred Navbar */}
      <Navbar 
        achievements={achievements} 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
      />

      {/* Main Sections Body */}
      <main className="relative">
        
        {/* Cinematic Landing Screen */}
        <Hero onNavigate={handleNavigate} />

        {/* Biography Tabs Milestones */}
        <About />

        {/* Categorized Skills Bento Hub */}
        <Skills />

        {/* 3D Tilted Projects grid showcase */}
        <Projects />

        {/* Contact Input terminal + confetti */}
        <Contact />

      </main>

      {/* Humble Footer */}
      <footer className="bg-[#0F0F0F] border-t border-neutral-900 py-10 px-6 text-center text-xs text-neutral-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>&copy; {new Date().getFullYear()} Yash Sankhe. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <span className="text-[#CCFF00] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#CCFF00] animate-pulse" />
              Fully Interactive Sandbox
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
