import React from 'react';

export type Rect = { x: number; y: number; w: number; h: number };

export function RegionSelector({
  videoRef,
  rect,
  setRect,
}: {
  videoRef: React.RefObject<HTMLVideoElement>;
  rect: Rect | null;
  setRect: (r: Rect | null) => void;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [dragging, setDragging] = React.useState<null | { sx: number; sy: number }>(null);

  React.useEffect(() => {
    const draw = () => {
      const v = videoRef.current;
      const c = canvasRef.current;
      if (!v || !c) return;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      c.width = v.clientWidth;
      c.height = v.clientHeight;
      ctx.clearRect(0, 0, c.width, c.height);
      if (rect) {
        ctx.strokeStyle = '#22c55e';
        ctx.lineWidth = 2;
        ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
        ctx.fillStyle = 'rgba(34,197,94,0.2)';
        ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      }
    };
    draw();
    const id = setInterval(draw, 100);
    return () => clearInterval(id);
  }, [videoRef, rect]);

  const onDown = (e: React.MouseEvent) => {
    const r = (e.target as HTMLCanvasElement).getBoundingClientRect();
    setDragging({ sx: e.clientX - r.left, sy: e.clientY - r.top });
  };
  const onMove = (e: React.MouseEvent) => {
    if (!dragging) return;
    const r = (e.target as HTMLCanvasElement).getBoundingClientRect();
    const cx = e.clientX - r.left;
    const cy = e.clientY - r.top;
    const x = Math.min(dragging.sx, cx);
    const y = Math.min(dragging.sy, cy);
    const w = Math.abs(cx - dragging.sx);
    const h = Math.abs(cy - dragging.sy);
    setRect({ x, y, w, h });
  };
  const onUp = () => setDragging(null);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0"
      onMouseDown={onDown}
      onMouseMove={onMove}
      onMouseUp={onUp}
      onMouseLeave={onUp}
    />
  );
}
