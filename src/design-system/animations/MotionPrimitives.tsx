import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import {
  fadeInVariants,
  fadeUpVariants,
  hoverLiftProps,
  pageTransitionVariants,
  scaleInVariants,
  staggerContainerVariants,
  staggerItemVariants,
} from './presets';

interface RevealProps extends HTMLMotionProps<'div'> {
  variant?: 'fade' | 'fadeUp' | 'scale';
  delay?: number;
  once?: boolean;
}

export function Reveal({
  variant = 'fadeUp',
  delay = 0,
  once = true,
  children,
  ...props
}: RevealProps) {
  const prefersReduced = useReducedMotion();
  const baseVariant =
    variant === 'fade' ? fadeInVariants : variant === 'scale' ? scaleInVariants : fadeUpVariants;

  if (prefersReduced) {
    return <div className={props.className}>{children as React.ReactNode}</div>;
  }

  return (
    <motion.div
      variants={baseVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 'some' }}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({ children, className, ...props }: HTMLMotionProps<'div'>) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children as React.ReactNode}</div>;
  }
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className, ...props }: HTMLMotionProps<'div'>) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children as React.ReactNode}</div>;
  }
  return (
    <motion.div variants={staggerItemVariants} className={className} {...props}>
      {children}
    </motion.div>
  );
}

export function HoverLift({ children, className, ...props }: HTMLMotionProps<'div'>) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children as React.ReactNode}</div>;
  }
  return (
    <motion.div className={className} {...hoverLiftProps} {...props}>
      {children}
    </motion.div>
  );
}

export function PageTransition({ children, className, ...props }: HTMLMotionProps<'div'>) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) {
    return <div className={className}>{children as React.ReactNode}</div>;
  }
  return (
    <motion.div
      variants={pageTransitionVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

