import React from 'react';

export function Uploader({ onPick }: { onPick: (f: File) => void }) {
  const input = React.useRef<HTMLInputElement | null>(null);
  return (
    <div className="flex flex-col items-center gap-2">
      <input ref={input} type="file" accept="video/*" className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) onPick(f); }} />
      <button className="px-4 py-2 rounded border shadow" onClick={() => input.current?.click()}>
        选择本地视频
      </button>
    </div>
  );
}
