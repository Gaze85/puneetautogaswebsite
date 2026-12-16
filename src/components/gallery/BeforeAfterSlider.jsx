import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({ item }) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(95, Math.max(5, pct)));
  };

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        role="slider"
        tabIndex={0}
        aria-label={`Before and after comparison for ${item.title}`}
        aria-valuemin={5}
        aria-valuemax={95}
        aria-valuenow={Math.round(position)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPosition((p) => Math.max(5, p - 5));
          if (e.key === 'ArrowRight') setPosition((p) => Math.min(95, p + 5));
        }}
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden bg-slate-900 touch-none focus:outline-none focus:ring-2 focus:ring-green-600"
      >
        {/* After Image (Full Base Layer) */}
        <img
          src={item.afterImage}
          alt={`${item.title} — After`}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Before Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={item.beforeImage}
            alt={`${item.title} — Before`}
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Corner Labels */}
        <span className="pointer-events-none absolute left-3 top-3 rounded-md bg-amber-600/95 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 rounded-md bg-green-600/95 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow">
          After
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.6)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-green-600 text-white shadow-lg">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-bold text-green-700">
              {item.category}
            </span>
            <span className="text-xs font-medium text-slate-500">{item.date}</span>
          </div>
          <h3 className="mt-2 font-display text-lg font-bold text-slate-900">{item.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.caption}</p>
        </div>
        <span className="shrink-0 text-xs font-semibold text-slate-400">
          Drag slider ↔
        </span>
      </div>
    </div>
  );
}
