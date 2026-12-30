import { Pause, Play } from 'lucide-react';
import { type CSSProperties, useRef, useState } from 'react';
import { cn } from './cn.js';

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** An audio preview bar, written like a native audio element. */
export function Sound({
  src,
  preload = 'metadata',
  onError,
  className,
  'aria-label': label = '试听',
}: {
  src: string;
  preload?: 'none' | 'metadata';
  onError?: () => void;
  className?: string;
  'aria-label'?: string;
}) {
  const box = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  const [at, setAt] = useState(0);
  const [len, setLen] = useState(0);
  const [bad, setBad] = useState(false);
  const all = Number.isFinite(len) ? len : 0;
  const toggle = () => {
    const a = box.current;
    if (!a) return;
    if (a.paused) void a.play().catch(() => {});
    else a.pause();
  };
  return (
    <span
      data-slot="sound"
      className={cn(
        'inline-flex h-10 w-full max-w-80 items-center gap-2.5 rounded-2xl border border-border bg-card pr-3 pl-1.5',
        className,
      )}
    >
      {/* biome-ignore lint/a11y/useMediaCaption: a preview of the caller's own audio, there is no caption track */}
      <audio
        ref={box}
        src={src}
        preload={preload}
        onPlay={() => setOn(true)}
        onPause={() => setOn(false)}
        onEnded={() => setAt(0)}
        onTimeUpdate={(e) => setAt(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setLen(e.currentTarget.duration)}
        onError={() => {
          setBad(true);
          onError?.();
        }}
      />
      <button
        type="button"
        onClick={toggle}
        disabled={bad}
        aria-label={(on ? '暂停：' : '播放：') + label}
        className={cn(
          'grid size-7 flex-none place-items-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/30 enabled:hover:bg-primary enabled:hover:text-card disabled:opacity-45',
          on ? 'bg-primary text-card' : 'bg-primary-soft text-primary',
        )}
      >
        {on ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <input
        type="range"
        min={0}
        max={all || 1}
        step={0.05}
        value={Math.min(at, all || 1)}
        disabled={!all}
        aria-label={`${label}进度`}
        className="flex-1"
        style={{ '--at': `${all ? (at / all) * 100 : 0}%` } as CSSProperties}
        onChange={(e) => {
          const t = Number(e.target.value);
          setAt(t);
          if (box.current) box.current.currentTime = t;
        }}
      />
      <small className="flex-none text-xs tabular-nums text-muted-foreground">
        {bad ? '读不到' : `${clock(at)}${all ? ` / ${clock(all)}` : ''}`}
      </small>
    </span>
  );
}
