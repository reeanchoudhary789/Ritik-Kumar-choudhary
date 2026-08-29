import React from 'react';
import { motion, HTMLMotionProps } from 'motion/react';

interface CinematicRevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  duration?: number;
  blur?: boolean;
  scale?: number;
  once?: boolean;
}

export const CinematicReveal: React.FC<CinematicRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.75,
  blur = true,
  scale,
  once = true,
  ...props
}) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up': return { y: 35 };
      case 'down': return { y: -35 };
      case 'left': return { x: 35 };
      case 'right': return { x: -35 };
      case 'none': return {};
    }
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...getInitialPosition(),
        ...(scale ? { scale } : {}),
        ...(blur ? { filter: 'blur(6px)' } : {})
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)'
      }}
      viewport={{ once, margin: '-60px' }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1] // Cinematic smooth deceleration curve
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export const CinematicStagger: React.FC<{
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
}> = ({ children, className = '', staggerDelay = 0.1, once = true }) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-60px' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export const CinematicItem: React.FC<{
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}> = ({ children, className = '', direction = 'up' }) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up': return { y: 30 };
      case 'down': return { y: -30 };
      case 'left': return { x: 30 };
      case 'right': return { x: -30 };
      case 'none': return {};
    }
  };

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          filter: 'blur(4px)',
          ...getInitialPosition()
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1]
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
