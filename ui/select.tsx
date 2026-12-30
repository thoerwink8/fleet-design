import { Select as Base } from '@base-ui/react/select';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import { cn } from './cn.js';

type Item = { value: string; label: ReactNode; disabled?: boolean | undefined; group?: string | undefined };
type OptionProps = { value?: string | number; label?: string; disabled?: boolean; children?: ReactNode };

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((x) => (isValidElement<{ children?: ReactNode }>(x) ? textOf(x.props.children) : String(x)))
    .join('');

function read(nodes: ReactNode, group?: string): Item[] {
  return Children.toArray(nodes).flatMap((n) => {
    if (!isValidElement<OptionProps>(n)) return [];
    if (n.type === Fragment) return read(n.props.children, group);
    if (n.type === 'optgroup') return read(n.props.children, n.props.label);
    return [{ value: String(n.props.value ?? textOf(n.props.children)), label: n.props.children, disabled: n.props.disabled, group }];
  });
}

const row = (x: Item) => (
  <Base.Item
    key={x.value}
    value={x.value}
    disabled={x.disabled ?? false}
    className="flex min-h-8.5 cursor-pointer items-center justify-between gap-3.5 rounded-lg px-2.5 py-1.5 text-sm leading-normal text-foreground outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-faint data-highlighted:bg-muted data-selected:font-semibold data-selected:text-primary"
  >
    <Base.ItemText>{x.label}</Base.ItemText>
    <Base.ItemIndicator className="flex flex-none">
      <Check size={15} />
    </Base.ItemIndicator>
  </Base.Item>
);

/**
 * A drop-down written like a native select (`option` and `optgroup` as children) with its own popup.
 * A page that needs it wider or lighter sets `--select-min` / `--select-weight` from its own CSS.
 */
export function Select({
  value,
  onChange,
  children,
  disabled,
  required,
  className,
  'aria-label': label,
}: {
  value: string | number;
  onChange: (event: { target: { value: string } }) => void;
  children: ReactNode;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-label'?: string;
}) {
  const items = read(children);
  const now = String(value);
  const on = items.find((x) => x.value === now);
  const groups = [...new Set(items.map((x) => x.group))];
  return (
    <Base.Root
      value={now}
      disabled={disabled ?? false}
      required={required ?? false}
      modal={false}
      onValueChange={(v) => onChange({ target: { value: String(v) } })}
    >
      <Base.Trigger
        data-slot="select"
        aria-label={label}
        className={cn(
          'inline-flex h-9 max-w-full min-w-[var(--select-min,6rem)] cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-input bg-card pr-2.5 pl-3 text-left text-sm [font-weight:var(--select-weight,500)] text-foreground transition-[border-color,box-shadow] outline-none hover:border-faint focus-visible:ring-3 focus-visible:ring-ring/30 data-disabled:cursor-not-allowed data-disabled:bg-background data-disabled:text-muted-foreground data-popup-open:border-primary data-popup-open:ring-3 data-popup-open:ring-ring/15',
          className,
        )}
      >
        <span className={cn('truncate', !(on && now) && 'font-normal text-muted-foreground')}>{on?.label ?? '请选择'}</span>
        <ChevronsUpDown size={14} aria-hidden="true" className="flex-none text-faint" />
      </Base.Trigger>
      <Base.Portal>
        <Base.Positioner className="z-80 outline-none" sideOffset={5} alignItemWithTrigger={false}>
          <Base.Popup className="max-h-[min(380px,var(--available-height))] max-w-[min(440px,var(--available-width))] min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-lg outline-none transition-[opacity,transform] duration-100 [scrollbar-width:thin] data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0">
            <Base.List>
              {groups.map((g) =>
                g === undefined ? (
                  items.filter((x) => x.group === g).map(row)
                ) : (
                  <Base.Group key={g}>
                    <Base.GroupLabel className="px-2.5 pt-2 pb-1 text-xs font-semibold text-muted-foreground">{g}</Base.GroupLabel>
                    {items.filter((x) => x.group === g).map(row)}
                  </Base.Group>
                ),
              )}
            </Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  );
}
