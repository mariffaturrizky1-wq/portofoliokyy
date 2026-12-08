import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import {
  ensureGsapPlugins,
  isReducedMotionPreferred,
} from '../../utils/gsapSetup';

const SESSION_KEY = 'mmr_curtain_intro_seen_v1';

interface BlueprintCurtainIntroProps {
  /** Used in dedicated unit tests to exercise the intro inside test mode */
  forceShow?: boolean;
}

function shouldPlayIntro(forceShow: boolean): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  if (isReducedMotionPreferred()) {
    return false;
  }
  if (!forceShow && import.meta.env.MODE === 'test') {
    return false;
  }
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== '1';
  } catch {
    return false;
  }
}

/**
 * Snappy ~0.8s GSAP Blueprint Curtain Reveal (runs once per browser session).
 */
export function BlueprintCurtainIntro({
  forceShow = false,
}: BlueprintCurtainIntroProps) {
  const [visible, setVisible] = useState<boolean>(() =>
    shouldPlayIntro(forceShow),
  );
  const [percent, setPercent] = useState(0);

  const curtainRef = useRef<HTMLDivElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) {
      return;
    }

    try {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // Ignore restricted storage environments
    }

    const curtainEl = curtainRef.current;
    if (!curtainEl) {
      return;
    }

    const gsap = ensureGsapPlugins();
    const counterState = { val: 0 };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setVisible(false);
        },
      });

      tl.to(counterState, {
        val: 100,
        duration: 0.48,
        ease: 'power2.out',
        onUpdate: () => {
          setPercent(Math.round(counterState.val));
        },
      });

      if (barFillRef.current) {
        tl.fromTo(
          barFillRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.48,
            ease: 'power2.out',
            transformOrigin: 'left center',
          },
          0,
        );
      }

      tl.to(curtainEl, {
        yPercent: -102,
        duration: 0.36,
        ease: 'power4.inOut',
      });
    }, curtainEl);

    return () => {
      ctx.revert();
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={curtainRef}
      data-testid="blueprint-curtain-intro"
      className="bg-blueprint-grid fixed inset-0 z-60 flex flex-col items-center justify-between px-6 py-10 text-white select-none"
    >
      <div className="flex w-full max-w-5xl items-center justify-between font-mono text-xs text-white/75">
        <span>PORTFOLIO // BOOTSTRAP</span>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[11px] text-white transition-colors hover:border-lime hover:text-lime"
        >
          Lewati
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-blueprint-ink/60 p-1.5 shadow-xl">
          <span className="rounded-full bg-white px-3.5 py-1 font-display text-sm font-extrabold text-blueprint">
            {profile.monogram}
          </span>
          <span className="rounded-full bg-lime px-3 py-1 font-mono text-xs font-extrabold text-blueprint-ink">
            FULLSTACK
          </span>
        </div>

        <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
          {profile.name}
        </p>

        <div className="mt-6 w-56 overflow-hidden rounded-full bg-white/15 p-0.5 sm:w-64">
          <div
            ref={barFillRef}
            className="h-1.5 w-full rounded-full bg-lime"
          />
        </div>

        <p className="mt-2.5 font-mono text-xs font-bold text-lime tabular-nums">
          {String(percent).padStart(2, '0')}%
        </p>
      </div>

      <p className="font-mono text-[11px] tracking-widest text-white/65 uppercase">
        {profile.location}
      </p>
    </div>
  );
}
