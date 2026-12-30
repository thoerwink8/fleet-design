import { Inbox } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from './button.js';
import { cn } from './cn.js';

/** Nothing here yet: say why it is empty and what to press next. */
export function Empty({
  title,
  desc,
  action,
  children,
  icon,
  className,
}: {
  title: ReactNode;
  desc?: ReactNode;
  /** What to press next. */
  action?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-slot="empty"
      className={cn(
        'grid justify-items-center gap-1.5 px-5 py-11 text-center text-sm leading-[1.7] text-muted-foreground [&>:is(a,button)]:mt-2 [&>svg]:text-faint [&_p]:m-0 [&_p]:max-w-110',
        className,
      )}
    >
      {icon ?? <Inbox size={28} strokeWidth={1.6} />}
      <h3 className="m-0 text-sm leading-[1.7] text-foreground">{title}</h3>
      {desc ? <p>{desc}</p> : null}
      {children}
      {action ? <div className="mt-2">{action}</div> : null}
    </div>
  );
}

/** One block standing where content will be; its look is in theme.css, shared with pictures on the way. */
export function Skeleton({ className }: { className?: string }) {
  return <i data-slot="skeleton" aria-hidden="true" className={cn('block rounded-md', className)} />;
}

/**
 * The outline of what is coming. Pick the shape of the content so the page does not jump when it arrives:
 * `rows` a list of items with a thumbnail, `cards` a grid of text cards, `media` a grid of pictures,
 * `table` a table, `detail` one record's page, `lines` a small area of text.
 */
export type WaitShape = 'rows' | 'cards' | 'media' | 'table' | 'detail' | 'lines';

const card = 'rounded-xl border border-border bg-card';
const times = (n: number) => Array.from({ length: n }, (_, i) => i);
const COUNT: Record<WaitShape, number> = { rows: 4, cards: 6, media: 10, table: 6, detail: 3, lines: 3 };

function Lines({ n }: { n: number }) {
  return times(n).map((i) => <Skeleton key={i} className={cn('h-3.5', i === n - 1 ? 'w-3/5' : 'w-full')} />);
}

const SHAPES: Record<WaitShape, (n: number) => ReactNode> = {
  rows: (n) => (
    <div className="grid gap-3">
      {times(n).map((i) => (
        <div key={i} className={cn(card, 'flex items-center gap-4 p-4')}>
          <Skeleton className="h-18 w-14 flex-none" />
          <div className="grid flex-1 gap-2.5">
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-3.5 w-2/3" />
            <Skeleton className="h-3.5 w-1/2" />
          </div>
          <Skeleton className="h-9 w-20 flex-none max-sm:hidden" />
        </div>
      ))}
    </div>
  ),
  cards: (n) => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-4">
      {times(n).map((i) => (
        <div key={i} className={cn(card, 'grid gap-3 p-4')}>
          <Skeleton className="h-4 w-2/3" />
          <Lines n={3} />
          <div className="flex gap-2 pt-1">
            <Skeleton className="h-5.5 w-14" />
            <Skeleton className="h-5.5 w-20" />
          </div>
        </div>
      ))}
    </div>
  ),
  media: (n) => (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(180px,45%),1fr))] gap-4">
      {times(n).map((i) => (
        <div key={i} className={cn(card, 'overflow-hidden')}>
          <Skeleton className="aspect-3/4 w-full rounded-none" />
          <div className="grid gap-2 p-3">
            <Skeleton className="h-3.5 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  ),
  table: (n) => (
    <div className={cn(card, 'divide-y divide-border')}>
      {times(n + 1).map((i) => (
        <div key={i} className="grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-4 py-3.5">
          {times(4).map((c) => (
            <Skeleton key={c} className={cn('h-3.5', i === 0 ? 'w-1/2' : 'w-4/5')} />
          ))}
        </div>
      ))}
    </div>
  ),
  detail: (n) => (
    <div className="grid gap-4">
      <div className="grid gap-2.5">
        <Skeleton className="h-7 w-1/3" />
        <Skeleton className="h-3.5 w-1/2" />
      </div>
      {times(n).map((i) => (
        <div key={i} className={cn(card, 'grid gap-3 p-5')}>
          <Skeleton className="h-4 w-32" />
          <Lines n={3} />
        </div>
      ))}
    </div>
  ),
  lines: (n) => (
    <div className="grid gap-2.5">
      <Lines n={n} />
    </div>
  ),
};

export function Wait({
  shape = 'rows',
  count,
  label = '正在读取',
  className,
}: {
  shape?: WaitShape;
  count?: number;
  label?: string;
  className?: string;
}) {
  return (
    <div data-slot="wait" data-shape={shape} role="status" aria-label={label} className={className}>
      {SHAPES[shape](count ?? COUNT[shape])}
    </div>
  );
}

/** It could not be read: say so, and offer to try again when that can help. */
export function Failed({ children, onRetry, className }: { children: ReactNode; onRetry?: () => void; className?: string }) {
  return (
    <p
      data-slot="failed"
      role="alert"
      className={cn('rounded-lg bg-bad-soft px-3 py-2 text-sm leading-relaxed text-destructive', className)}
    >
      {children}
      {onRetry && (
        <Button variant="text" className="ml-2 text-sm" onClick={onRetry}>
          再读一次
        </Button>
      )}
    </p>
  );
}

/**
 * Anything read from somewhere goes through this, so no page can forget a state: the outline while the first read is
 * running, the error when there is nothing to show, and the old content plus the error when a later read fails.
 */
export function Load<T>({
  value,
  error,
  onRetry,
  wait,
  children,
}: {
  value: T | null | undefined;
  error?: string | null | undefined;
  onRetry?: () => void;
  wait?: Parameters<typeof Wait>[0];
  children: (value: T) => ReactNode;
}) {
  const failed = error ? <Failed {...(onRetry ? { onRetry } : {})}>{error}</Failed> : null;
  if (value === null || value === undefined) return failed ?? <Wait {...wait} />;
  return (
    <>
      {failed}
      {children(value)}
    </>
  );
}
