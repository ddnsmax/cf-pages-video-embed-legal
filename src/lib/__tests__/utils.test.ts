import { describe, it, expect } from 'vitest';
import { scaleRectToVideoSpace, buildOverlayFilter } from '../utils';

describe('scaleRectToVideoSpace', () => {
  it('scales correctly when video is 2x DOM', () => {
    const r = scaleRectToVideoSpace({ x: 10, y: 5, w: 20, h: 30 }, 200, 100, 100, 50);
    expect(r).toEqual({ x: 20, y: 10, w: 40, h: 60 });
  });

  it('enforces min size 1x1 and non-negative coords', () => {
    const r = scaleRectToVideoSpace({ x: -5, y: -5, w: 0, h: 0 }, 1920, 1080, 960, 540);
    expect(r.x).toBeGreaterThanOrEqual(0);
    expect(r.y).toBeGreaterThanOrEqual(0);
    expect(r.w).toBe(1);
    expect(r.h).toBe(1);
  });
});

describe('buildOverlayFilter', () => {
  it('builds filter without timing', () => {
    const f = buildOverlayFilter({ x: 10, y: 20, w: 30, h: 40 });
    expect(f).toContain('crop=30:40:10:20');
    expect(f).toContain('overlay=10:20');
    expect(f).not.toContain('enable=between');
  });

  it('builds filter with timing', () => {
    const f = buildOverlayFilter({ x: 1, y: 2, w: 3, h: 4 }, 0.5, 2.5);
    expect(f).toContain('enable=between');
  });
});
