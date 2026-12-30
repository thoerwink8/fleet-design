import { type ComponentProps, useEffect, useRef } from 'react';
import { cn } from './cn.js';

/** The native box (theme.css draws it) with a controlled, three-state `checked`. */
export function Checkbox({
  checked,
  onCheckedChange,
  className,
  ...props
}: Omit<ComponentProps<'input'>, 'checked' | 'type' | 'ref'> & {
  checked?: boolean | 'indeterminate';
  onCheckedChange?: (checked: boolean) => void;
}) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = checked === 'indeterminate';
  }, [checked]);
  return (
    <input
      ref={ref}
      type="checkbox"
      data-slot="checkbox"
      className={cn('relative after:absolute after:-inset-1.5', className)}
      {...(checked === undefined ? {} : { checked: checked === true })}
      onChange={(e) => onCheckedChange?.(e.target.checked)}
      {...props}
    />
  );
}

/**
 * On or off, taking effect at once. A plain button, so a `label` around it just works. Without words beside it,
 * give it an `aria-label`.
 */
export function Switch({
  checked,
  onCheckedChange,
  className,
  onClick,
  ...props
}: Omit<ComponentProps<'button'>, 'type' | 'role' | 'onChange'> & { checked: boolean; onCheckedChange?: (checked: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      data-slot="switch"
      data-state={checked ? 'checked' : 'unchecked'}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) onCheckedChange?.(!checked);
      }}
      className={cn(
        'relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-0 bg-input p-0.5 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-45 data-checked:bg-primary',
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        data-state={checked ? 'checked' : 'unchecked'}
        className="block size-4 rounded-full bg-card shadow-xs transition-transform data-checked:translate-x-4"
      />
    </button>
  );
}
