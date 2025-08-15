import React from 'react';
export type Rect = { x: number; y: number; w: number; h: number };

export function OverlayCanvas({ videoRef, rect, setRect }: {
  videoRef: React.RefObject<HTMLVideoElement>;
  rect: Rect | null;
  setRect: (r: Rect | null) => void;
}) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const [drag, setDrag] = React.useState<null | { sx: number; sy: number }>(null);

  React.useEffect(() => {
    const tick = () => {
      const v = videoRef.current, c = canvasRef.current;
      if (!v || !c) return;
      const ctx = c.getContext('2d'); if (!ctx) return;
      c.width = v.clientWidth; c.height = v.clientHeight;
      ctx.clearRect(0,0,c.width,c.height);
      if (rect) {
        ctx.strokeStyle = '#10b981'; ctx.lineWidth = 2;
        ctx.strokeRect(rect.x, rect.y, rect.w, rect.h);
        ctx.fillStyle = 'rgba(16,185,129,0.2)'; ctx.fillRect(rect.x, rect.y, rect.w, rect.h);
      }
    };
    const id = setInterval(tick, 100);
    return () => clearInterval(id);
  }, [videoRef, rect]);

  const down = (e: React.MouseEvent) => {
    const r = (e.target as HTMLCanvasElement).getBoundingClientRect();
    setDrag({ sx: e.clientX - r.left, sy: e.clientY - r.top });
  };
  const move = (e: React.MouseEvent) => {
    if (!drag) return;
    const r = (e.target as HTMLCanvasElement).getBoundingClientRect();
    const cx = e.clientX - r.left, cy = e.clientY - r.top;
    const x = Math.min(drag.sx, cx), y = Math.min(drag.sy, cy);
    const w = Math.abs(cx - drag.sx), h = Math.abs(cy - drag.sy);
    setRect({ x, y, w, h });
  };
  const up = () => setDrag(null);

  return <canvas ref={canvasRef} className="absolute inset-0" onMouseDown={down} onMouseMove={move} onMouseUp={up} onMouseLeave={up}/>;
}
