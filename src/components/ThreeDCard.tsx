import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';

interface ThreeDCardProps {
  children: React.ReactNode;
  className?: string;
  maxRotation?: number; // default 12 degrees
}

export default function ThreeDCard({ children, className = '', maxRotation = 12 }: ThreeDCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(0);
  const [glowY, setGlowY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Calculate mouse position relative to card (0 to 1)
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const percentageX = x / rect.width;
    const percentageY = y / rect.height;

    // Calculate rotation (-maxRotation to maxRotation)
    // Moving mouse to the right rotates card around Y axis (tilting right side back, left side forward)
    const rotY = (percentageX - 0.5) * maxRotation * 2;
    // Moving mouse down rotates card around X axis (tilting top forward, bottom back)
    const rotX = -(percentageY - 0.5) * maxRotation * 2;

    setRotateX(rotX);
    setRotateY(rotY);

    // Track dynamic glow spotlight positioning
    setGlowX(percentageX * 100);
    setGlowY(percentageY * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden cursor-pointer transition-shadow duration-300 ${className}`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      animate={{
        rotateX: rotateX,
        rotateY: rotateY,
        scale: isHovered ? 1.02 : 1,
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 18,
      }}
    >
      {/* Dynamic Glow Spotlight Overlays */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 z-10"
        style={{
          opacity: isHovered ? 0.12 : 0,
          background: `radial-gradient(circle 140px at ${glowX}% ${glowY}%, #CCFF00, transparent 80%)`,
        }}
      />
      
      {/* Thin ambient card border highlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-[inherit] border border-[#CCFF00]/15 z-20"
        style={{
          opacity: isHovered ? 1 : 0.4,
        }}
      />

      {/* Content wrapper with depth translation effect */}
      <div
        style={{
          transform: isHovered ? 'translateZ(15px)' : 'translateZ(0px)',
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="h-full w-full"
      >
        {children}
      </div>
    </motion.div>
  );
}
