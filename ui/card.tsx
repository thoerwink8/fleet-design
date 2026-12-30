import type { ComponentProps, ReactNode } from 'react';
import { cn } from './cn.js';

/** A block of related content. A card never holds another bordered card. */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div data-slot="card" className={cn('rounded-xl border border-border bg-card text-card-foreground shadow-xs', className)} {...props} />
  );
}

/** Either give `title` (with `desc` and `action`), or give children and lay them out yourself. */
export function CardHeader({
  title,
  desc,
  action,
  className,
  children,
  ...props
}: Omit<ComponentProps<'div'>, 'title'> & { title?: ReactNode; desc?: ReactNode; action?: ReactNode }) {
  return (
    <div
      data-slot="card-header"
      className={cn('flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-5 pt-4 pb-3', className)}
      {...props}
    >
      {title !== undefined && (
        <div className="min-w-0">
          <CardTitle>{title}</CardTitle>
          {desc ? <CardDescription className="mt-0.5">{desc}</CardDescription> : null}
        </div>
      )}
      {action ? (
        <div data-slot="card-action" className="flex flex-wrap items-center gap-2">
          {action}
        </div>
      ) : null}
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }: ComponentProps<'h3'>) {
  return (
    <h3 data-slot="card-title" className={cn('m-0 text-base leading-normal font-semibold text-foreground', className)} {...props}>
      {children}
    </h3>
  );
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
  return <p data-slot="card-description" className={cn('m-0 text-xs text-muted-foreground', className)} {...props} />;
}

export function CardContent({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-content" className={cn('px-5 pb-4', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
  return <div data-slot="card-footer" className={cn('flex items-center gap-2 border-t border-border px-5 py-3', className)} {...props} />;
}

/** One number with its name. Several go side by side in a `StatGroup`. */
export function Stat({ label, value, hint, className }: { label: ReactNode; value: ReactNode; hint?: ReactNode; className?: string }) {
  return (
    <div data-slot="stat" className={cn('min-w-0 px-5 py-4', className)}>
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-1 truncate text-xl font-semibold tabular-nums">{value}</div>
      {hint ? <div className="mt-1 text-xs text-muted-foreground">{hint}</div> : null}
    </div>
  );
}

export function StatGroup({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <div className="-mr-px -mb-px grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] [&>*]:border-r [&>*]:border-b [&>*]:border-border">
        {children}
      </div>
    </Card>
  );
}
