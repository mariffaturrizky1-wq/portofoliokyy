import { useEffect, useState } from 'react';

export type FallbackReason =
  | 'none'
  | 'ssr'
  | 'reduced-motion'
  | 'low-end-device'
  | 'webgl-unsupported';

export interface WebGLSupportState {
  shouldRender3D: boolean;
  reason: FallbackReason;
}

interface NavigatorConnectionLike {
  saveData?: boolean;
}

export function detectWebGLCapability(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ??
      canvas.getContext('webgl') ??
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

export function isLowEndDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return false;
  }

  if (
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 2
  ) {
    return true;
  }

  const navWithConnection = navigator as Navigator & {
    connection?: NavigatorConnectionLike;
  };

  if (navWithConnection.connection?.saveData) {
    return true;
  }

  return false;
}

export function evaluateWebGLSupport(): WebGLSupportState {
  if (typeof window === 'undefined') {
    return { shouldRender3D: false, reason: 'ssr' };
  }

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return { shouldRender3D: false, reason: 'reduced-motion' };
  }

  if (isLowEndDevice()) {
    return { shouldRender3D: false, reason: 'low-end-device' };
  }

  if (!detectWebGLCapability()) {
    return { shouldRender3D: false, reason: 'webgl-unsupported' };
  }

  return { shouldRender3D: true, reason: 'none' };
}

export function useWebGLSupport(): WebGLSupportState {
  const [state, setState] = useState<WebGLSupportState>(() =>
    evaluateWebGLSupport(),
  );

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => {
      setState(evaluateWebGLSupport());
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return state;
}
