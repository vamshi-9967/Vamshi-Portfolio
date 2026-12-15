import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

interface Card3DProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: number;
  depth?: number;
  onClick?: () => void;
  magnetic?: boolean;
}

export const Card3D: React.FC<Card3DProps> = ({
  children,
  className = '',
  glowColor,
  intensity = 12,
  depth = 25,
  onClick,
  magnetic = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();

  const activeGlowColor = glowColor || (theme === 'dark' ? 'rgba(37, 99, 235, 0.28)' : 'rgba(37, 99, 235, 0.20)');

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);

  // Smooth physical springs
  const mouseXSpring = useSpring(x, { stiffness: 240, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 240, damping: 20 });
  const magneticX = useSpring(magX, { stiffness: 180, damping: 18 });
  const magneticY = useSpring(magY, { stiffness: 180, damping: 18 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], prefersReducedMotion ? ['0deg', '0deg'] : [`${intensity}deg`, `-${intensity}deg`]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], prefersReducedMotion ? ['0deg', '0deg'] : [`-${intensity}deg`, `${intensity}deg`]);

  // Specular glare reflection coordinates
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / rect.width - 0.5;
    const yPct = mouseY / rect.height - 0.5;

    x.set(xPct);
    y.set(yPct);

    if (magnetic) {
      magX.set((mouseX - rect.width / 2) * 0.15);
      magY.set((mouseY - rect.height / 2) * 0.15);
    }

    setGlarePos({
      x: (mouseX / rect.width) * 100,
      y: (mouseY / rect.height) * 100,
    });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
    magX.set(0);
    magY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        rotateX,
        rotateY,
        x: magnetic ? magneticX : 0,
        y: magnetic ? magneticY : 0,
        transformStyle: 'preserve-3d',
      }}
      whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
      transition={{ scale: { duration: 0.25 } }}
      className={`relative perspective-1000 ${className}`}
    >
      {/* Specular glare reflection layer */}
      {!prefersReducedMotion && isHovered && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none z-30 transition-opacity duration-300 opacity-60"
          style={{
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, ${activeGlowColor}, transparent 65%)`,
          }}
        />
      )}

      {/* 3D Content Container with preserve-3d */}
      <div
        className="w-full h-full"
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </div>
    </motion.div>
  );
};
