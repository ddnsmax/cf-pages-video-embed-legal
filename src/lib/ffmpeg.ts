import { createFFmpeg, fetchFile } from '@ffmpeg/ffmpeg';
import type { IRect } from './utils';
import { buildOverlayFilter } from './utils';

let ffmpeg: ReturnType<typeof createFFmpeg> | null = null;

export async function ensureFFmpeg() {
  if (!ffmpeg) {
    ffmpeg = createFFmpeg({ log: true });
  }
  if (!ffmpeg.isLoaded()) {
    await ffmpeg.load();
  }
  return ffmpeg;
}

export async function blurRegion(
  file: File,
  rect: IRect,
  opts: { start?: number; end?: number; width: number; height: number }
): Promise<Blob> {
  const ff = await ensureFFmpeg();
  const data = await fetchFile(file);
  const inName = 'input.mp4';
  const outName = 'output.mp4';

  ff.FS('writeFile', inName, data);

  const { start, end } = opts;
  const filter = buildOverlayFilter(rect, start, end);

  const args = [
    '-y',
    '-i', inName,
    '-vf', filter,
    '-c:v', 'libx264',
    '-preset', 'veryfast',
    '-crf', '23',
    '-pix_fmt', 'yuv420p',
    '-c:a', 'copy',
    outName,
  ];

  await ff.run(...args);
  const output = ff.FS('readFile', outName);

  try { ff.FS('unlink', inName); } catch {}
  try { ff.FS('unlink', outName); } catch {}

  return new Blob([output.buffer], { type: 'video/mp4' });
}
