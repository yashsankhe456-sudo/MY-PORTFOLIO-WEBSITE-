import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function ThreeDVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tracking for spatial 3D parallax layers
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 120 };
  const parallaxX = useSpring(mouseX, springConfig);
  const parallaxY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
      
      mouseX.set(x * 60); // Max 60px displacement
      mouseY.set(y * 60);
    };

    const container = containerRef.current;
    if (container) {
      window.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-[320px] md:h-[450px] flex items-center justify-center select-none"
      style={{ perspective: 1200 }}
    >
      {/* Background ambient radial glow in lime / charcoal tones */}
      <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full bg-gradient-to-tr from-[#CCFF00]/10 to-white/5 blur-3xl animate-pulse" />

      {/* Parallax Layer 1: Distant code starfield / tiny dots */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          translateZ: -100,
        }}
        className="absolute inset-0 pointer-events-none flex items-center justify-center"
      >
        <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-[#CCFF00] rounded-full animate-ping" />
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 bg-white/65 rounded-full" />
        <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-[#CCFF00]/40 rounded-full blur-[1px]" />
        <div className="absolute bottom-1/3 right-1/3 w-1 h-1 bg-neutral-600 rounded-full" />
      </motion.div>

      {/* Parallax Layer 2: Middle CSS 3D Orbital Rings */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          translateZ: 20,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-[260px] h-[260px] md:w-[360px] md:h-[360px] flex items-center justify-center"
      >
        {/* Ring 1 - Horizontal tilted orbit */}
        <div
          className={`absolute inset-0 border-[1.5px] border-[#CCFF00]/30 rounded-full transition-transform duration-700 ease-out`}
          style={{
            transform: `rotateX(70deg) rotateY(15deg) rotateZ(${isHovered ? '360deg' : '0deg'})`,
            animation: isHovered ? 'spin 6s linear infinite' : 'spin 18s linear infinite',
          }}
        />

        {/* Ring 2 - Vertical tilted orbit */}
        <div
          className="absolute inset-0 border-[1px] border-dashed border-neutral-600 rounded-full"
          style={{
            transform: 'rotateX(25deg) rotateY(65deg)',
            animation: 'spin-reverse 24s linear infinite',
          }}
        />

        {/* Ring 3 - Flat orbit with gradient accent */}
        <div
          className="absolute inset-6 border-[2px] border-transparent border-t-[#CCFF00]/50 border-b-neutral-700 rounded-full"
          style={{
            transform: 'rotateX(45deg) rotateY(-45deg)',
            animation: 'spin 12s linear infinite',
          }}
        />

        {/* Floating node particles on the orbits */}
        <div
          className="absolute w-4 h-4 bg-[#CCFF00] rounded-full shadow-[0_0_15px_rgba(204,255,0,0.8)]"
          style={{
            animation: 'orbit-1 12s linear infinite',
            transformStyle: 'preserve-3d',
          }}
        />
        <div
          className="absolute w-3.5 h-3.5 bg-white rounded-full shadow-[0_0_12px_rgba(255,255,255,0.8)]"
          style={{
            animation: 'orbit-2 16s linear infinite',
            transformStyle: 'preserve-3d',
          }}
        />
      </motion.div>

      {/* Parallax Layer 3: Foreground Main Glowing Sphere */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          translateZ: 120,
        }}
        className="absolute flex flex-col items-center justify-center pointer-events-none"
      >
        {/* Core Sphere element */}
        <div
          className={`w-16 h-16 md:w-24 md:h-24 rounded-full bg-gradient-to-tr from-[#CCFF00] to-neutral-800 p-[1px] shadow-[0_0_50px_rgba(204,255,0,0.25)] flex items-center justify-center transition-all duration-500 ${
            isHovered ? 'scale-110 shadow-[0_0_65px_rgba(204,255,0,0.55)]' : ''
          }`}
        >
          <div className="w-full h-full bg-[#0F0F0F] rounded-full flex items-center justify-center font-mono text-[10px] md:text-xs text-[#CCFF00] font-semibold border border-[#CCFF00]/10">
            <div className="flex flex-col items-center">
              <span className="text-white">&lt;DEV/&gt;</span>
              <span className="text-[8px] tracking-widest text-[#CCFF00] mt-1 uppercase">Active</span>
            </div>
          </div>
        </div>

        {/* Outer pulsing ring */}
        <div
          className={`absolute w-24 h-24 md:w-32 md:h-32 rounded-full border border-[#CCFF00]/40 animate-pulse duration-[2000ms] ${
            isHovered ? 'scale-105 border-white/60' : ''
          }`}
        />
      </motion.div>

      {/* Floating UI Cards representing engineering pillars */}
      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          translateZ: 150,
        }}
        className="absolute top-10 right-4 md:right-12 bg-[#121212]/90 backdrop-blur-md border border-neutral-800 p-2.5 rounded shadow-lg font-mono text-[10px] text-[#F5F5F5] pointer-events-none hidden sm:block"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex items-center gap-1.5 text-[#CCFF00]">
          <span className="w-1.5 h-1.5 bg-[#CCFF00] rounded-full animate-ping" />
          <span>FPS: 60.00</span>
        </div>
        <div className="text-[9px] text-neutral-500 mt-0.5">Latency: 12ms</div>
      </motion.div>

      <motion.div
        style={{
          x: parallaxX,
          y: parallaxY,
          translateZ: 140,
        }}
        className="absolute bottom-8 left-4 md:left-10 bg-[#121212]/90 backdrop-blur-md border border-neutral-800 p-2.5 rounded shadow-lg font-mono text-[10px] text-[#F5F5F5] pointer-events-none hidden sm:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[#CCFF00]">const</span> stack = [<br />
        &nbsp;&nbsp;<span className="text-white">"React"</span>,<br />
        &nbsp;&nbsp;<span className="text-white">"Node"</span><br />
        ];
      </motion.div>

      {/* Embedding necessary CSS animation classes */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes orbit-1 {
          0% { transform: rotateX(70deg) rotateY(15deg) rotateZ(0deg) translate(130px) rotateZ(0deg); }
          100% { transform: rotateX(70deg) rotateY(15deg) rotateZ(360deg) translate(130px) rotateZ(-360deg); }
        }
        @keyframes orbit-2 {
          0% { transform: rotateX(25deg) rotateY(65deg) rotateZ(360deg) translate(-110px) rotateZ(-360deg); }
          100% { transform: rotateX(25deg) rotateY(65deg) rotateZ(0deg) translate(-110px) rotateZ(0deg); }
        }
        @media (min-width: 768px) {
          @keyframes orbit-1 {
            0% { transform: rotateX(70deg) rotateY(15deg) rotateZ(0deg) translate(180px) rotateZ(0deg); }
            100% { transform: rotateX(70deg) rotateY(15deg) rotateZ(360deg) translate(180px) rotateZ(-360deg); }
          }
          @keyframes orbit-2 {
            0% { transform: rotateX(25deg) rotateY(65deg) rotateZ(360deg) translate(-180px) rotateZ(-360deg); }
            100% { transform: rotateX(25deg) rotateY(65deg) rotateZ(0deg) translate(-180px) rotateZ(0deg); }
          }
        }
      `}</style>
    </div>
  );
}
