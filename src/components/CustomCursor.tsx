import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'button' | 'text' | 'view'>('default');

  // Motion values for smooth trailing spring effect
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const cursorSpringX = useSpring(cursorX, springConfig);
  const cursorSpringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Check if device supports fine pointers (mice)
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) {
      setIsVisible(false);
      return;
    }

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    // Event delegation to check hover types
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const interactive = target.closest('button, a, [role="button"], input, textarea, select');
      const viewInteractive = target.closest('[data-cursor="view"]');
      const textInteractive = target.closest('h1, h2, h3, .text-hover-effect');

      if (viewInteractive) {
        setIsHovered(true);
        setHoverType('view');
      } else if (interactive) {
        setIsHovered(true);
        setHoverType('button');
      } else if (textInteractive) {
        setIsHovered(true);
        setHoverType('text');
      } else {
        setIsHovered(false);
        setHoverType('default');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  const variants = {
    default: {
      width: 10,
      height: 10,
      backgroundColor: '#CCFF00',
    },
    button: {
      width: 48,
      height: 48,
      backgroundColor: 'transparent',
      border: '2px solid #CCFF00',
    },
    text: {
      width: 4,
      height: 36,
      borderRadius: '1px',
      backgroundColor: '#CCFF00',
    },
    view: {
      width: 72,
      height: 72,
      backgroundColor: 'rgba(204, 255, 0, 0.15)',
      border: '1px solid rgba(204, 255, 0, 0.4)',
    }
  };

  const activeVariant = variants[hoverType];

  return (
    <>
      {/* Outer Glow / Cursor follower */}
      <motion.div
        id="custom-cursor-follower"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 mix-blend-difference hidden md:block"
        style={{
          x: cursorSpringX,
          y: cursorSpringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovered ? (hoverType === 'view' ? 72 : 48) : 24,
          height: isHovered ? (hoverType === 'view' ? 72 : 48) : 24,
          backgroundColor: isHovered 
            ? hoverType === 'view' ? 'rgba(204, 255, 0, 0.15)' : 'transparent'
            : 'rgba(204, 255, 0, 0.1)',
          border: isHovered
            ? hoverType === 'text' ? '0px solid transparent' : '1.5px solid rgba(204, 255, 0, 0.8)'
            : '1px solid rgba(204, 255, 0, 0.3)',
          scale: isClicked ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      />

      {/* Inner Dot */}
      <motion.div
        id="custom-cursor-dot"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-50 hidden md:block"
        style={{
          x: cursorSpringX,
          y: cursorSpringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: activeVariant.width,
          height: activeVariant.height,
          backgroundColor: activeVariant.backgroundColor,
          border: activeVariant.border,
          borderRadius: activeVariant.borderRadius || '50%',
          scale: isClicked ? 0.75 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      >
        {hoverType === 'view' && (
          <span className="text-[10px] text-[#CCFF00] font-mono font-semibold tracking-wider flex items-center justify-center h-full">
            VIEW
          </span>
        )}
      </motion.div>
    </>
  );
}
