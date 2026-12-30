import { type ComponentProps, useEffect, useRef, useState } from 'react';

type State = 'loading' | 'done' | 'failed';

/** What one address has come to; a new address starts over. */
function useLoad(src: string | undefined) {
  const [seen, setSeen] = useState<{ src: string; ok: boolean; late: boolean }>();
  const asked = useRef<{ src: string; at: number }>(undefined);
  if (src && asked.current?.src !== src) asked.current = { src, at: performance.now() };
  const state: State = !src || seen?.src !== src ? 'loading' : seen.ok ? 'done' : 'failed';
  return {
    state,
    /** Someone watched it being empty. One already in the cache just shows, with no entrance. */
    late: state === 'done' && seen?.late === true,
    settle: (ok: boolean) => {
      if (src) setSeen({ src, ok, late: performance.now() - (asked.current?.at ?? 0) > SEEN_MS });
    },
  };
}

const LOST = '没读到';
const SEEN_MS = 150;
/** One clear pixel. A picture left on a broken address keeps the browser's torn-page mark whatever its styles say. */
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/**
 * A picture that holds its place while it loads and says so when it cannot be read. It is the `img` itself with no box
 * around it, so the page's sizes apply to it; one with no size of its own waits as a square. Leave `src` empty while
 * the address is still being fetched.
 */
export function Img({
  src,
  alt = '',
  title,
  onLoad,
  onError,
  ...props
}: Omit<ComponentProps<'img'>, 'src'> & { src?: string | undefined }) {
  const { state, late, settle } = useLoad(src);
  const failed = state === 'failed';
  return (
    <img
      data-slot="image"
      data-state={state}
      data-late={late || undefined}
      src={failed ? BLANK : src || undefined}
      alt={alt}
      title={failed ? `${alt || '图片'}${LOST}` : title}
      onLoad={(e) => {
        // the clear pixel arriving says nothing about the picture
        if (failed) return;
        settle(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        settle(false);
        onError?.(e);
      }}
      {...props}
    />
  );
}

/**
 * The same for a film: it waits until its first frame can be shown. With `preload="none"` nothing of the film is
 * fetched, so what it waits for is the cover.
 */
export function Video({
  src,
  poster,
  preload,
  title,
  onLoadedData,
  onError,
  ...props
}: Omit<ComponentProps<'video'>, 'src'> & { src?: string | undefined }) {
  const idle = preload === 'none' && Boolean(src);
  const cover = idle ? poster : undefined;
  const { state, late, settle } = useLoad(cover ?? src);
  const last = useRef(settle);
  last.current = settle;
  useEffect(() => {
    if (!cover) return;
    const picture = new Image();
    picture.onload = () => last.current(true);
    picture.onerror = () => last.current(false);
    picture.src = cover;
  }, [cover]);
  const shown: State = idle && !cover ? 'done' : state;
  return (
    <video
      data-slot="image"
      data-state={shown}
      data-late={late || undefined}
      src={src || undefined}
      poster={poster}
      preload={preload}
      title={shown === 'failed' ? `视频${LOST}` : title}
      onLoadedData={(e) => {
        if (!cover) settle(true);
        onLoadedData?.(e);
      }}
      onError={(e) => {
        settle(false);
        onError?.(e);
      }}
      {...props}
    />
  );
}
