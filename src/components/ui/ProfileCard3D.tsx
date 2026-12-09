import {
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import { Hand, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import {
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { usePortfolioUI } from '../../context/PortfolioUIContext';
import { profile } from '../../data/profile';

interface PhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  isDragging: boolean;
  dragStartX: number;
  dragStartY: number;
  dragOriginX: number;
  dragOriginY: number;
  hoverNormX: number;
  hoverNormY: number;
  isHovering: boolean;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Frosted Tilted 3D Photo Sticker / ID Card inspired by Reference Video (00:00–00:01)
 * with continuous 3D floating tilt, inner photo depth parallax, glare, and elastic grab-drag physics.
 */
export function ProfileCard3D() {
  const osReducedMotion = useReducedMotion();
  const { locale } = usePortfolioUI();
  const isEn = locale === 'en';
  const [forceInteractive3D, setForceInteractive3D] = useState(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const shouldReduceMotion = Boolean(osReducedMotion) && !forceInteractive3D;

  const cardRef = useRef<HTMLDivElement>(null);

  const physicsRef = useRef<PhysicsState>({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragOriginX: 0,
    dragOriginY: 0,
    hoverNormX: 0,
    hoverNormY: 0,
    isHovering: false,
  });

  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const rotateZ = useMotionValue(6);
  const photoShiftX = useMotionValue(0);
  const photoShiftY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareAlpha = useMotionValue(0.25);

  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255, 196, 54, 0.34), rgba(246, 244, 238, 0.2) 38%, transparent 72%)`;

  useAnimationFrame((timeMs, deltaMs) => {
    const p = physicsRef.current;

    if (shouldReduceMotion) {
      cardX.set(0);
      cardY.set(0);
      rotateX.set(0);
      rotateY.set(0);
      rotateZ.set(0);
      photoShiftX.set(0);
      photoShiftY.set(0);
      glareAlpha.set(0);
      return;
    }

    const dt = Math.min(deltaMs / 1000, 0.032);
    const t = timeMs / 1000;

    if (!p.isDragging) {
      const idleTargetX = p.isHovering ? p.hoverNormX * 12 : Math.sin(t * 1.5) * 9;
      const idleTargetY = p.isHovering ? p.hoverNormY * 10 : Math.cos(t * 2.0) * 7;

      const stiffness = 145;
      const damping = 12;

      const ax = (idleTargetX - p.x) * stiffness - p.vx * damping;
      const ay = (idleTargetY - p.y) * stiffness - p.vy * damping;

      p.vx += ax * dt;
      p.vy += ay * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    const idleTiltY = Math.sin(t * 1.5) * 10;
    const idleTiltX = Math.cos(t * 1.85) * 6;
    const baseStickerAngle = 5 + Math.sin(t * 1.2) * 2.2;

    const targetRotY = p.isDragging
      ? clamp(p.x * 0.24 + p.vx * 0.035, -30, 30)
      : p.isHovering
        ? p.hoverNormX * 20 + p.vx * 0.025
        : idleTiltY + p.vx * 0.03;

    const targetRotX = p.isDragging
      ? clamp(-p.y * 0.2 - p.vy * 0.02, -26, 26)
      : p.isHovering
        ? -p.hoverNormY * 17 - p.vy * 0.02
        : idleTiltX - p.vy * 0.02;

    const targetRotZ = clamp(
      baseStickerAngle - p.x * 0.08 - p.vx * 0.015,
      -18,
      20,
    );

    const curRotX = rotateX.get() + (targetRotX - rotateX.get()) * 0.18;
    const curRotY = rotateY.get() + (targetRotY - rotateY.get()) * 0.18;
    const curRotZ = rotateZ.get() + (targetRotZ - rotateZ.get()) * 0.18;

    cardX.set(p.x);
    cardY.set(p.y);
    rotateX.set(curRotX);
    rotateY.set(curRotY);
    rotateZ.set(curRotZ);

    photoShiftX.set(clamp(-curRotY * 0.75, -16, 16));
    photoShiftY.set(clamp(curRotX * 0.68, -14, 14));

    glareX.set(clamp(50 + curRotY * 2.2, 5, 95));
    glareY.set(clamp(45 - curRotX * 2.2, 5, 95));
    glareAlpha.set(p.isDragging || p.isHovering ? 0.95 : 0.5);
  });

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const p = physicsRef.current;
    p.isDragging = true;
    p.dragStartX = event.clientX;
    p.dragStartY = event.clientY;
    p.dragOriginX = p.x;
    p.dragOriginY = p.y;
    p.vx = 0;
    p.vy = 0;
    setIsGrabbing(true);

    if (typeof event.currentTarget.setPointerCapture === 'function') {
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore synthetic test events
      }
    }
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const p = physicsRef.current;

    if (p.isDragging) {
      const dx = event.clientX - p.dragStartX;
      const dy = event.clientY - p.dragStartY;

      const nextX = clamp(p.dragOriginX + dx * 0.82, -140, 140);
      const nextY = clamp(p.dragOriginY + dy * 0.78, -80, 130);

      p.vx = (nextX - p.x) * 26;
      p.vy = (nextY - p.y) * 26;
      p.x = nextX;
      p.y = nextY;
      return;
    }

    if (!cardRef.current) {
      return;
    }
    const rect = cardRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }

    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    p.hoverNormX = clamp(nx, -1, 1);
    p.hoverNormY = clamp(ny, -1, 1);
    p.isHovering = true;
  };

  const handlePointerUpOrCancel = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    const p = physicsRef.current;
    if (p.isDragging) {
      p.isDragging = false;
      setIsGrabbing(false);
      if (typeof event.currentTarget.releasePointerCapture === 'function') {
        try {
          event.currentTarget.releasePointerCapture(event.pointerId);
        } catch {
          // Ignore synthetic test events
        }
      }
    }
  };

  const handlePointerLeave = () => {
    const p = physicsRef.current;
    if (!p.isDragging) {
      p.isHovering = false;
      p.hoverNormX = 0;
      p.hoverNormY = 0;
    }
  };

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) {
      return;
    }

    const p = physicsRef.current;
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      p.vx -= 220;
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      p.vx += 220;
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      p.vy -= 180;
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      p.vy += 180;
    }
  };

  return (
    <div className="relative mx-auto flex w-full max-w-[272px] flex-col items-center select-none sm:max-w-[295px]">
      <div style={{ perspective: 1100 }} className="w-full">
        <motion.div
          ref={cardRef}
          data-testid="hero-profile-card-3d"
          tabIndex={0}
          role="region"
          aria-label={`Kartu ID profil 3D interaktif ${profile.name}`}
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUpOrCancel}
          onPointerCancel={handlePointerUpOrCancel}
          onPointerLeave={handlePointerLeave}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  x: cardX,
                  y: cardY,
                  rotateX,
                  rotateY,
                  rotateZ,
                  transformStyle: 'preserve-3d',
                }
          }
          className={`group relative rounded-[2rem] border-2 border-white/45 bg-white/16 p-3.5 shadow-[0_30px_70px_-15px_rgba(4,12,42,0.6)] backdrop-blur-xl transition-colors duration-200 hover:border-lime ${
            shouldReduceMotion
              ? ''
              : isGrabbing
                ? 'cursor-grabbing touch-none'
                : 'cursor-grab touch-none'
          }`}
        >
          {/* Floating Top-Right Lime Pill Badge (+38px in 3D space) */}
          <div
            style={
              shouldReduceMotion
                ? undefined
                : { transform: 'translateZ(38px)' }
            }
            className="pointer-events-none absolute -top-3 -right-2 z-30 inline-flex items-center gap-1.5 rounded-full border border-blueprint-ink/15 bg-lime px-3 py-1 font-mono text-[11px] font-extrabold text-blueprint-ink shadow-lg"
          >
            <Sparkles aria-hidden="true" className="h-3 w-3" />
            <span>{profile.monogram}.DEV</span>
          </div>

          {/* Rounded Inner Photo Stage with Depth Counter-Parallax */}
          <div
            className="relative aspect-[4/4.6] w-full overflow-hidden rounded-3xl border border-white/30 bg-blueprint-ink"
            style={
              shouldReduceMotion
                ? undefined
                : { transform: 'translateZ(16px)' }
            }
          >
            <motion.img
              src={profile.avatarUrl}
              alt={profile.name}
              draggable={false}
              loading="eager"
              decoding="async"
              style={
                shouldReduceMotion
                  ? undefined
                  : {
                      x: photoShiftX,
                      y: photoShiftY,
                      scale: 1.1,
                    }
              }
              className="pointer-events-none h-full w-full object-cover object-top"
            />

            {!shouldReduceMotion ? (
              <motion.div
                aria-hidden="true"
                style={{
                  background: glareBackground,
                  opacity: glareAlpha,
                }}
                className="pointer-events-none absolute inset-0 z-10 mix-blend-screen"
              />
            ) : null}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-blueprint-ink/85 via-blueprint-ink/15 to-transparent"
            />

            {/* Floating Identity Overlay Inside Glass Card */}
            <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-20 text-left text-white">
              <p className="font-display text-lg leading-tight font-extrabold tracking-tight drop-shadow-xs">
                Web Developer
              </p>
              <p className="mt-0.5 flex items-center gap-1 font-mono text-[11px] text-lime">
                <MapPin aria-hidden="true" className="h-3 w-3" />
                <span>
                  {isEn ? 'Bumiayu · Sem 5' : 'Bumiayu · Semester 5'}
                </span>
              </p>
            </div>
          </div>

          {/* Interactive Card Footer Pill */}
          <div
            style={
              shouldReduceMotion
                ? undefined
                : { transform: 'translateZ(26px)' }
            }
            className="mt-3 flex items-center justify-between rounded-2xl bg-blueprint-ink/55 px-3.5 py-2 font-mono text-[10px] font-semibold text-white uppercase"
          >
            <span className="inline-flex items-center gap-1.5">
              <Hand aria-hidden="true" className="h-3 w-3 text-lime" />
              <span>
                {shouldReduceMotion
                  ? isEn
                    ? 'REDUCED MOTION'
                    : 'MODE HEMAT GERAK'
                  : isGrabbing
                    ? isEn
                      ? 'RELEASE TO SWING'
                      : 'LEPAS UNTUK MENGAYUN'
                    : isEn
                      ? 'DRAG / TILT 3D CARD'
                      : 'TARIK / GESER KARTU 3D'}
              </span>
            </span>
            <span className="h-2 w-2 rounded-full bg-lime" />
          </div>
        </motion.div>
      </div>

      {osReducedMotion ? (
        <button
          type="button"
          onClick={() => setForceInteractive3D((prev) => !prev)}
          className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-blueprint-ink/60 px-3.5 py-1.5 font-mono text-[11px] text-white backdrop-blur-md transition-colors hover:border-lime hover:text-lime"
        >
          <RotateCcw aria-hidden="true" className="h-3 w-3 text-lime" />
          <span>
            {forceInteractive3D
              ? 'Kembalikan Mode Hemat Gerak'
              : 'Aktifkan Efek Gerak Kartu 3D'}
          </span>
        </button>
      ) : null}
    </div>
  );
}
