import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { useRef, type MouseEvent, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  testId?: string;
}

const SPRING_CONFIG = {
  stiffness: 260,
  damping: 24,
  mass: 0.8,
};

export function TiltCard({
  children,
  className,
  maxTilt = 6,
  glare = true,
  testId,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const glareOpacity = useMotionValue(0);

  const smoothX = useSpring(mouseX, SPRING_CONFIG);
  const smoothY = useSpring(mouseY, SPRING_CONFIG);
  const smoothGlare = useSpring(glareOpacity, SPRING_CONFIG);

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glarePercentX = useTransform(smoothX, [0, 1], [0, 100]);
  const glarePercentY = useTransform(smoothY, [0, 1], [0, 100]);

  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${glarePercentX}% ${glarePercentY}%, rgba(255, 196, 54, 0.16), rgba(7, 56, 50, 0.08) 42%, transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }

    const normX = Math.min(
      1,
      Math.max(0, (event.clientX - rect.left) / rect.width),
    );
    const normY = Math.min(
      1,
      Math.max(0, (event.clientY - rect.top) / rect.height),
    );

    mouseX.set(normX);
    mouseY.set(normY);
    glareOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={cardRef}
        data-testid={testId}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={cn('relative transition-colors duration-200', className)}
      >
        {children}

        {glare && !shouldReduceMotion ? (
          <motion.div
            aria-hidden="true"
            style={{
              background: glareBackground,
              opacity: smoothGlare,
            }}
            className="pointer-events-none absolute inset-0 z-20"
          />
        ) : null}
      </motion.div>
    </div>
  );
}
