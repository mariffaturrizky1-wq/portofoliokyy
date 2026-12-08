import { afterEach, describe, expect, it, vi } from 'vitest';
import { evaluateWebGLSupport } from './useWebGLSupport';

describe('evaluateWebGLSupport', () => {
  const originalHardwareConcurrency = navigator.hardwareConcurrency;

  afterEach(() => {
    vi.restoreAllMocks();
    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: originalHardwareConcurrency,
    });
  });

  it('degrades to 2D fallback when prefers-reduced-motion is active', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    expect(evaluateWebGLSupport()).toEqual({
      shouldRender3D: false,
      reason: 'reduced-motion',
    });
  });

  it('degrades to 2D fallback on low-end CPU concurrency (<= 2 cores)', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: 2,
    });

    expect(evaluateWebGLSupport()).toEqual({
      shouldRender3D: false,
      reason: 'low-end-device',
    });
  });

  it('degrades to 2D fallback when browser does not expose WebGL context', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: 8,
    });

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

    expect(evaluateWebGLSupport()).toEqual({
      shouldRender3D: false,
      reason: 'webgl-unsupported',
    });
  });

  it('enables 3D rendering when WebGL is supported and device is capable', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    Object.defineProperty(navigator, 'hardwareConcurrency', {
      configurable: true,
      value: 8,
    });

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(
      {} as unknown as WebGLRenderingContext,
    );

    expect(evaluateWebGLSupport()).toEqual({
      shouldRender3D: true,
      reason: 'none',
    });
  });
});
