import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import type { ReactNode } from 'react';
import { cn } from './cn.js';

const chip =
  'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-input bg-card px-3 text-caption font-medium whitespace-nowrap text-foreground-2 transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/30 disabled:opacity-45 data-checked:border-primary data-checked:bg-primary-soft data-checked:text-primary';
const row = 'flex flex-wrap items-center gap-2';

const Body = ({ label, count }: { label: ReactNode; count?: number | undefined }) => (
  <>
    {label}
    {count !== undefined && <span className="text-xs font-normal tabular-nums opacity-70">{count}</span>}
  </>
);

/** A filter strip whose choice changes the address: looks like Chips, is made of links. */
export function ChipLinks({
  options,
  value,
  className,
  'aria-label': label,
}: {
  options: readonly { value: string; label: ReactNode; count?: number; href: string }[];
  value: string;
  className?: string;
  'aria-label': string;
}) {
  return (
    <nav data-slot="chips" aria-label={label} className={cn(row, className)}>
      {options.map((o) => (
        <a
          key={o.value}
          href={o.href}
          aria-current={o.value === value ? 'page' : undefined}
          data-state={o.value === value ? 'checked' : undefined}
          className={cn(chip, 'no-underline')}
        >
          <Body label={o.label} count={o.count} />
        </a>
      ))}
    </nav>
  );
}

/** Pick one of a row that wraps: filters, reasons. Use Segmented for two or three fixed choices. */
export function Chips<V extends string>({
  options,
  value,
  onValueChange,
  disabled,
  className,
  'aria-label': label,
}: {
  options: readonly { value: V; label: ReactNode; count?: number }[];
  value: V | '';
  onValueChange: (value: V) => void;
  disabled?: boolean;
  className?: string;
  'aria-label': string;
}) {
  return (
    <RadioGroup
      data-slot="chips"
      aria-label={label}
      value={value}
      disabled={disabled ?? false}
      onValueChange={(v) => onValueChange(v as V)}
      className={cn(row, className)}
    >
      {options.map((o) => (
        <Radio.Root key={o.value} value={o.value} nativeButton render={<button type="button" />} className={chip}>
          <Body label={o.label} count={o.count} />
        </Radio.Root>
      ))}
    </RadioGroup>
  );
}
