import React from 'react';
import { Uploader } from './components/Uploader';
import { RegionSelector, Rect } from './components/RegionSelector';
import { TimeRange } from './components/TimeRange';
import { blurRegion } from './lib/ffmpeg';
import { scaleRectToVideoSpace } from './lib/utils';

export default function App() {
  const [agree, setAgree] = React.useState(false);
  const [file, setFile] = React.useState<File | null>(null);
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [rect, setRect] = React.useState<Rect | null>(null);
  const [start, setStart] = React.useState('');
  const [end, setEnd] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [duration, setDuration] = React.useState<number | null>(null);
  const [outUrl, setOutUrl] = React.useState<string | null>(null);

  const onLoadedMetadata = () => {
    const v = videoRef.current;
    if (v) setDuration(v.duration);
  };

  const onProcess = async () => {
    if (!file || !rect || !videoRef.current) return;
    setBusy(true);
    setOutUrl(null);
    try {
      const v = videoRef.current;
      const vw = v.videoWidth;
      const vh = v.videoHeight;
      const cw = v.clientWidth;
      const ch = v.clientHeight;

      const rr = scaleRectToVideoSpace(rect, vw, vh, cw, ch);

      const s = start.trim() === '' ? undefined : Math.max(0, Number(start));
      const e = end.trim() === '' ? undefined : Math.max(0, Number(end));

      const blob = await blurRegion(file, rr, { start: s, end: e, width: vw, height: vh });
      const url = URL.createObjectURL(blob);
      setOutUrl(url);
    } catch (e) {
      alert('处理失败：' + (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen p-6 flex flex-col items-center gap-6">
      <header className="max-w-3xl w-full">
        <h1 className="text-2xl font-semibold">本地视频去水印/打码（用户自有素材）</h1>
        <p className="text-sm text-gray-600 mt-2">
          本工具仅用于处理您**拥有合法权利**的视频；不支持解析/下载第三方平台或移除平台防护水印。
          <a className="underline ml-2" href="/terms.html" target="_blank">使用条款</a>
        </p>
      </header>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        我确认对所处理视频拥有必要权利并遵守当地法律
      </label>

      {!file && <Uploader onFile={(f) => setFile(f)} />}

      {file && (
        <div className="max-w-3xl w-full grid gap-4">
          <div className="relative border rounded-2xl overflow-hidden">
            <video
              ref={videoRef}
              className="w-full block"
              src={URL.createObjectURL(file)}
              controls
              onLoadedMetadata={onLoadedMetadata}
            />
            <RegionSelector videoRef={videoRef} rect={rect} setRect={setRect} />
          </div>

          <TimeRange start={start} end={end} setStart={setStart} setEnd={setEnd} duration={duration} />

          <div className="flex gap-3">
            <button
              disabled={!agree || !rect || busy}
              onClick={onProcess}
              className="px-4 py-2 rounded-2xl border shadow disabled:opacity-50"
            >{busy ? '处理中…' : '开始处理'}</button>

            <button
              className="px-4 py-2 rounded-2xl border"
              onClick={() => { setRect(null); setStart(''); setEnd(''); setOutUrl(null); }}
            >重置</button>
          </div>

          {outUrl && (
            <div className="grid gap-2">
              <h3 className="font-medium">输出预览与下载</h3>
              <video src={outUrl} controls className="w-full" />
              <a href={outUrl} download="output.mp4" className="px-3 py-2 border rounded-2xl inline-block w-max">下载 output.mp4</a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
