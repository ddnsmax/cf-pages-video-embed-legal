import React from 'react';

export function Uploader({ onFile }: { onFile: (f: File) => void }) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  return (
    <div className="flex flex-col items-center gap-2">
      <input
        ref={inputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
      <button
        className="px-4 py-2 rounded-2xl shadow border"
        onClick={() => inputRef.current?.click()}
      >选择本地视频</button>
    </div>
  );
}
