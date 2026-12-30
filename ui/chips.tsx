import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { X } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from './cn.js';
import { Tip } from './tooltip.js';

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

/** The look of a tag, for something that must stay its own element (a link). */
export const chipClass = ({ pressed, dashed }: { pressed?: boolean; dashed?: boolean } = {}) =>
  cn(
    'inline-flex h-7 max-w-60 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs whitespace-nowrap transition-colors',
    pressed ? 'border-primary bg-primary-soft text-primary' : 'border-input bg-card text-foreground-2',
    dashed && 'border-dashed',
  );

/** One tag: a filter that stays pressed, or a thing chosen earlier that can be taken away again. */
export function Chip({
  pressed,
  dashed,
  dot,
  onRemove,
  removeLabel = '移除',
  tip,
  className,
  children,
  ...props
}: Omit<ComponentProps<'button'>, 'children'> & {
  children: ReactNode;
  pressed?: boolean;
  dashed?: boolean;
  dot?: string;
  onRemove?: () => void;
  removeLabel?: string;
  tip?: ReactNode;
}) {
  const look = chipClass({ ...(pressed === undefined ? {} : { pressed }), ...(dashed === undefined ? {} : { dashed }) });
  const body = (
    <>
      {dot ? <i aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ background: dot }} /> : null}
      <span className="min-w-0 truncate">{children}</span>
    </>
  );
  if (!onRemove)
    return (
      <Tip tip={tip}>
        <button type="button" aria-pressed={pressed} className={cn(look, 'cursor-pointer hover:border-primary', className)} {...props}>
          {body}
        </button>
      </Tip>
    );
  return (
    <span className={cn(look, 'pr-1', className)}>
      <Tip tip={tip}>
        <button
          type="button"
          aria-pressed={pressed}
          className="inline-flex min-w-0 cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-inherit hover:text-primary"
          {...props}
        >
          {body}
        </button>
      </Tip>
      <button
        type="button"
        aria-label={removeLabel}
        onClick={onRemove}
        className="grid size-5 shrink-0 cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <X className="size-3" />
      </button>
    </span>
  );
}
