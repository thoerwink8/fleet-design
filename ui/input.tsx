import { Search } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from './cn.js';

/** Text and number boxes take their look from theme.css; these add the layout around them. */
export function Input({ className, ...props }: ComponentProps<'input'>) {
  return <input data-slot="input" className={cn('min-w-0', className)} {...props} />;
}

/** A search box with the magnifier inside. `wrapClassName` sizes the whole thing. */
export function SearchInput({ className, wrapClassName, ...props }: ComponentProps<'input'> & { wrapClassName?: string }) {
  return (
    <span className={cn('relative block min-w-0', wrapClassName)}>
      <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input type="search" className={cn('w-full pl-8', className)} {...props} />
    </span>
  );
}

export function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return <textarea data-slot="textarea" className={cn('min-h-16 w-full min-w-0 resize-y', className)} {...props} />;
}

export function Label({ className, ...props }: ComponentProps<'label'>) {
  // biome-ignore lint/a11y/noLabelWithoutControl: the caller passes htmlFor or wraps the control
  return <label data-slot="label" className={cn('text-xs text-muted-foreground select-none', className)} {...props} />;
}

/** One line of a form: the small label above, the control below. */
export function Field({
  label,
  htmlFor,
  children,
  className,
}: {
  label: ReactNode;
  htmlFor?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-slot="field" className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <Label {...(htmlFor ? { htmlFor } : {})}>{label}</Label>
      {children}
    </div>
  );
}
