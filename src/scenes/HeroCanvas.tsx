import { Canvas } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import { KineticSculpture } from './KineticSculpture';

export default function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsTabVisible(document.visibilityState === 'visible');
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    const element = containerRef.current;
    let observer: IntersectionObserver | null = null;

    if (element && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsInViewport(entry.isIntersecting);
          }
        },
        { threshold: 0.05 },
      );
      observer.observe(element);
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      observer?.disconnect();
    };
  }, []);

  const isActive = isInViewport && isTabVisible;

  return (
    <div
      ref={containerRef}
      data-testid="hero-canvas-container"
      className="h-full w-full"
    >
      <Canvas
        dpr={[1, 1.5]}
        frameloop={isActive ? 'always' : 'never'}
        camera={{ position: [0, -0.08, 4.95], fov: 40 }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
        }}
      >
        <ambientLight intensity={0.78} />
        <directionalLight
          position={[3.5, 4.5, 5]}
          intensity={2.2}
          color="#FFFFFF"
        />
        <directionalLight
          position={[-3.8, -1.5, -2]}
          intensity={1.55}
          color="#FF4D2D"
        />
        <directionalLight
          position={[3.2, 2.2, -2.5]}
          intensity={1.1}
          color="#38BDF8"
        />
        <KineticSculpture />
      </Canvas>
    </div>
  );
}
