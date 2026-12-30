import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import type { ReactNode } from 'react';
import { cn } from './cn.js';

export type SegmentedOption<V extends string = string> = { value: V; label: ReactNode; disabled?: boolean };

/** One of a few, all visible. Arrow keys move the choice. */
export function Segmented<V extends string>({
  options,
  value,
  onValueChange,
  disabled,
  size = 'default',
  className,
  'aria-label': label,
}: {
  options: readonly SegmentedOption<V>[];
  value: V;
  onValueChange: (value: V) => void;
  disabled?: boolean;
  size?: 'default' | 'sm';
  className?: string;
  'aria-label': string;
}) {
  return (
    <RadioGroup
      data-slot="segmented"
      aria-label={label}
      value={value}
      disabled={disabled ?? false}
      onValueChange={(v) => onValueChange(v as V)}
      className={cn(
        'inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg bg-muted p-0.5 [scrollbar-width:none]',
        className,
      )}
    >
      {options.map((o) => (
        <Radio.Root
          data-slot="segmented-item"
          key={o.value}
          value={o.value}
          disabled={o.disabled ?? false}
          nativeButton
          render={<button type="button" />}
          className={cn(
            'inline-flex shrink-0 items-center gap-1 rounded-md border-0 bg-transparent font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-45 data-checked:bg-card data-checked:text-foreground data-checked:shadow-xs',
            size === 'sm' ? 'h-7 px-2.5 text-xs' : 'h-8 px-3 text-caption',
          )}
        >
          {o.label}
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
