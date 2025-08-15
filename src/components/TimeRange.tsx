import React from 'react';

export function TimeRange({
  start,
  end,
  setStart,
  setEnd,
  duration,
}: {
  start: string;
  end: string;
  setStart: (v: string) => void;
  setEnd: (v: string) => void;
  duration: number | null;
}) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <label className="flex flex-col text-sm">
        开始时间（秒，可空）
        <input className="border rounded p-2" value={start} onChange={e => setStart(e.target.value)} placeholder="如 1.5" />
      </label>
      <label className="flex flex-col text-sm">
        结束时间（秒，可空）
        <input className="border rounded p-2" value={end} onChange={e => setEnd(e.target.value)} placeholder="如 8.0" />
      </label>
      {duration !== null && (
        <div className="col-span-2 text-xs text-gray-500">视频时长：{duration.toFixed(2)} s</div>
      )}
    </div>
  );
}
