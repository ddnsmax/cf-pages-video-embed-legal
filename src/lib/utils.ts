export type IRect = { x: number; y: number; w: number; h: number };

export function scaleRectToVideoSpace(r: IRect, vw: number, vh: number, cw: number, ch: number): IRect {
  const scaleX = vw / cw;
  const scaleY = vh / ch;
  return {
    x: Math.max(0, Math.round(r.x * scaleX)),
    y: Math.max(0, Math.round(r.y * scaleY)),
    w: Math.max(1, Math.round(r.w * scaleX)),
    h: Math.max(1, Math.round(r.h * scaleY)),
  };
}

export function buildOverlayFilter(rect: IRect, start?: number, end?: number): string {
  const { x, y, w, h } = rect;
  const enableExpr = typeof start === 'number' && typeof end === 'number'
    ? `:enable=between(t\\,${start}\\,${end})`
    : '';
  return (
    `split[vmain][vtmp];` +
    `[vtmp]crop=${w}:${h}:${x}:${y},boxblur=10:1[vb];` +
    `[vmain][vb]overlay=${x}:${y}${enableExpr}`
  );
}
