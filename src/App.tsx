import React from 'react';
import { Uploader } from './components/Uploader';
import { OverlayCanvas, Rect } from './components/OverlayCanvas';
import { processVideo } from './lib/ffmpeg';

export default function App() {
  const [file, setFile] = React.useState<File | null>(null);
  const [mode, setMode] = React.useState<'blur' | 'pixel'>('blur');
  const [rect, setRect] = React.useState<Rect | null>(null);
  const [start, setStart] = React.useState('');
  const [end, setEnd] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [outUrl, setOutUrl] = React.useState<string | null>(null);
  const [agree, setAgree] = React.useState(false);

  const vref = React.useRef<HTMLVideoElement | null>(null);
  const [duration, setDuration] = React.useState<number | null>(null);

  const onMeta = () => { if (vref.current) setDuration(vref.current.duration); };

  async function run() {
    if (!file || !vref.current || !rect) return;
    setBusy(true); setOutUrl(null);
    try {
      // map canvas rect to real pixels
      const vw = vref.current.videoWidth, vh = vref.current.videoHeight;
      const cw = vref.current.clientWidth, ch = vref.current.clientHeight;
      const scaleX = vw / cw, scaleY = vh / ch;
      const R = { x: Math.round(rect.x*scaleX), y: Math.round(rect.y*scaleY), w: Math.round(rect.w*scaleX), h: Math.round(rect.h*scaleY) };
      const s = start.trim() === '' ? undefined : Math.max(0, Number(start));
      const e = end.trim() === '' ? undefined : Math.max(0, Number(end));
      const blob = await processVideo(file, R, mode, { start: s, end: e });
      const url = URL.createObjectURL(blob); setOutUrl(url);
    } catch (err:any) { alert('处理失败：' + err.message); }
    finally { setBusy(false); }
  }

  return (
    <div className="min-h-screen p-6 flex flex-col items-center gap-6">
      <h1 className="text-2xl font-semibold">CF Video Sanitize</h1>
      <p className="text-sm text-gray-600">仅处理您有权处理的视频；不提供第三方平台解析/去平台水印。</p>

      <label className="text-sm flex items-center gap-2">
        <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} /> 我已阅读并同意只处理自有内容
      </label>

      {!file && <Uploader onPick={setFile} />}

      {file && (
        <div className="max-w-3xl w-full grid gap-4">
          <div className="relative border rounded-xl overflow-hidden">
            <video ref={vref} className="w-full block" src={URL.createObjectURL(file)} controls onLoadedMetadata={onMeta}/>
            <OverlayCanvas videoRef={vref} rect={rect} setRect={setRect} />
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <label className="text-sm">开始时间秒<input className="border rounded p-2 w-full" value={start} onChange={e=>setStart(e.target.value)} placeholder="如 0.0"/></label>
            <label className="text-sm">结束时间秒<input className="border rounded p-2 w-full" value={end} onChange={e=>setEnd(e.target.value)} placeholder="留空=全程"/></label>
            {duration!=null && <div className="text-xs text-gray-500 sm:col-span-2">视频时长：{duration.toFixed(2)} s</div>}
          </div>

          <div className="flex items-center gap-3">
            <label className="text-sm flex items-center gap-2">
              <input type="radio" checked={mode==='blur'} onChange={()=>setMode('blur')} /> 模糊
            </label>
            <label className="text-sm flex items-center gap-2">
              <input type="radio" checked={mode==='pixel'} onChange={()=>setMode('pixel')} /> 像素化
            </label>
          </div>

          <div className="flex gap-3">
            <button disabled={!agree || !rect || busy} onClick={run} className="px-4 py-2 rounded border shadow disabled:opacity-50">{busy?'处理中…':'开始处理'}</button>
            <button onClick={()=>{setRect(null); setStart(''); setEnd(''); setOutUrl(null);}} className="px-4 py-2 rounded border">重置</button>
          </div>

          {outUrl && <div className="grid gap-2"><video src={outUrl} controls className="w-full"/><a href={outUrl} download="sanitized.mp4" className="px-3 py-2 border rounded inline-block w-max">下载 sanitized.mp4</a></div>}
        </div>
      )}
    </div>
  );
}
