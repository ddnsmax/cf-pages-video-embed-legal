import { createFFmpeg, fetchFile } from '@ffmpeg/ffmpeg';

let ffmpeg: ReturnType<typeof createFFmpeg> | null = null;

export async function ensureFFmpeg() {
  if (!ffmpeg) ffmpeg = createFFmpeg({ log: true });
  if (!ffmpeg.isLoaded()) await ffmpeg.load();
  return ffmpeg;
}

export async function processVideo(
  file: File,
  rect: { x: number; y: number; w: number; h: number },
  mode: 'blur' | 'pixel',
  range?: { start?: number; end?: number }
): Promise<Blob> {
  const ff = await ensureFFmpeg();
  const data = await fetchFile(file);
  const inName = 'in.mp4';
  const outName = 'out.mp4';
  ff.FS('writeFile', inName, data);

  const { x, y, w, h } = rect;
  const enable = (range?.start != null && range?.end != null)
    ? `:enable=between(t\\,${range!.start}\\,${range!.end})` : '';

  const region = `[vtmp]crop=${w}:${h}:${x}:${y}${mode === 'blur' ? ',boxblur=10:1' : ',scale=iw/20:ih/20,scale=iw*20:ih*20:flags=neighbor'}[m]`;
  const filter = `split[v][vtmp];${region};[v][m]overlay=${x}:${y}${enable}`;

  await ff.run(
    '-y', '-i', inName,
    '-vf', filter,
    '-c:v', 'libx264',
    '-preset', 'veryfast',
    '-crf', '23',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'copy',
    outName
  );

  const out = ff.FS('readFile', outName);
  try { ff.FS('unlink', inName); } catch {}
  try { ff.FS('unlink', outName); } catch {}
  return new Blob([out.buffer], { type: 'video/mp4' });
}
