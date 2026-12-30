import { Select as Base } from '@base-ui/react/select';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Children, Fragment, isValidElement, type ReactNode, useState } from 'react';
import { cn } from './cn.js';
import { Drawer } from './dialog.js';
import { Popover, PopoverContent, PopoverTrigger } from './popover.js';
import { type Group, type Match, type Option, SearchList } from './search.js';
import { useIsMobile } from './use-mobile.js';

export type { Group as SelectGroup, Option as SelectOption } from './search.js';

type OptionProps = { value?: string | number; label?: string; disabled?: boolean; children?: ReactNode };

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((x) => (isValidElement<{ children?: ReactNode }>(x) ? textOf(x.props.children) : String(x)))
    .join('');

/** `option` and `optgroup` children, read into the same shape as the `groups` prop. */
function read(nodes: ReactNode): Group[] {
  const out: { label?: ReactNode; options: Option[] }[] = [];
  const walk = (list: ReactNode, group?: string) => {
    for (const n of Children.toArray(list)) {
      if (!isValidElement<OptionProps>(n)) continue;
      if (n.type === Fragment) walk(n.props.children, group);
      else if (n.type === 'optgroup') walk(n.props.children, n.props.label);
      else {
        let g = out.find((x) => x.label === group);
        if (!g) {
          g = { ...(group === undefined ? {} : { label: group }), options: [] };
          out.push(g);
        }
        g.options.push({
          value: String(n.props.value ?? textOf(n.props.children)),
          label: n.props.children,
          text: textOf(n.props.children),
          ...(n.props.disabled ? { disabled: true } : {}),
        });
      }
    }
  };
  walk(nodes);
  return out;
}

const trigger =
  'inline-flex max-w-full min-w-[var(--select-min,96px)] cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-input bg-card pr-2.5 pl-3 text-left [font-weight:var(--select-weight,500)] text-foreground transition-[border-color,box-shadow] outline-none hover:border-faint focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:bg-background disabled:text-muted-foreground data-disabled:cursor-not-allowed data-disabled:bg-background data-disabled:text-muted-foreground data-popup-open:border-primary data-popup-open:ring-3 data-popup-open:ring-ring/15';
const sizes = { default: 'h-9 text-sm', sm: 'h-8 text-caption' };

const row = (x: Option) => (
  <Base.Item
    key={x.value}
    value={x.value}
    disabled={x.disabled ?? false}
    className="flex min-h-8.5 cursor-pointer items-center justify-between gap-3.5 rounded-lg px-2.5 py-1.5 text-sm leading-normal text-foreground outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-faint data-highlighted:bg-muted data-selected:font-semibold data-selected:text-primary"
  >
    <Base.ItemText>{x.label}</Base.ItemText>
    <span className="flex flex-none items-center gap-2">
      {x.hint ? <span className="text-xs font-normal text-muted-foreground tabular-nums">{x.hint}</span> : null}
      <Base.ItemIndicator className="flex">
        <Check size={15} />
      </Base.ItemIndicator>
    </span>
  </Base.Item>
);

type Props = {
  value: string | number;
  onValueChange?: (value: string) => void;
  /** The same news in the shape a native `select` gives it. */
  onChange?: (event: { target: { value: string } }) => void;
  /** Write the choices as `option` / `optgroup` children, or pass `options` or `groups`. */
  children?: ReactNode;
  options?: readonly Option[];
  groups?: readonly Group[];
  /** A box to type in, above the list; on a phone the list comes up from the bottom. */
  searchable?: boolean;
  /** How typing finds things; pass one that knows more (pinyin, codes) than plain text. */
  match?: Match;
  /** Called when the list opens, to load what `match` needs; the list is redrawn once it settles. */
  onOpen?: () => unknown;
  placeholder?: string;
  searchPlaceholder?: string;
  size?: 'default' | 'sm';
  disabled?: boolean;
  required?: boolean;
  className?: string;
  'aria-label'?: string;
};

/**
 * A drop-down with its own popup. A page that needs it wider or lighter sets `--select-min` / `--select-weight`.
 */
export function Select({
  value,
  onValueChange,
  onChange,
  children,
  options,
  groups,
  searchable,
  match,
  onOpen,
  placeholder = '请选择',
  searchPlaceholder,
  size = 'default',
  disabled,
  required,
  className,
  'aria-label': label,
}: Props) {
  const all: readonly Group[] = groups ?? (options ? [{ options }] : read(children));
  const now = String(value);
  const on = all.flatMap((g) => g.options).find((x) => x.value === now);
  const pick = (v: string) => {
    onValueChange?.(v);
    onChange?.({ target: { value: v } });
  };
  const shown = <span className={cn('truncate', !(on && now) && 'font-normal text-muted-foreground')}>{on?.label ?? placeholder}</span>;
  const arrows = <ChevronsUpDown size={14} aria-hidden="true" className="flex-none text-faint" />;

  const mobile = useIsMobile();
  const [open, setOpen] = useState(false);
  const [, redraw] = useState(0);
  const toggle = (next: boolean) => {
    setOpen(next);
    if (next && onOpen) void Promise.resolve(onOpen()).then(() => redraw((n) => n + 1));
  };

  if (searchable) {
    const list = (
      <SearchList
        groups={all}
        value={now}
        aria-label={label ?? placeholder}
        {...(match ? { match } : {})}
        {...(searchPlaceholder ? { placeholder: searchPlaceholder } : {})}
        autoFocus={!mobile}
        onPick={(v) => {
          pick(v);
          setOpen(false);
        }}
        className={mobile ? '-mx-4 -my-3 max-h-[70dvh]' : 'max-h-[min(440px,var(--available-height))]'}
      />
    );
    const button = (
      <button
        type="button"
        data-slot="select"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        disabled={disabled}
        {...(mobile ? { onClick: () => toggle(true) } : {})}
        className={cn(trigger, sizes[size], className)}
      >
        {shown}
        {arrows}
      </button>
    );
    if (mobile)
      return (
        <>
          {button}
          <Drawer open={open} onOpenChange={toggle} title={label ?? placeholder}>
            {list}
          </Drawer>
        </>
      );
    return (
      <Popover open={open} onOpenChange={toggle}>
        <PopoverTrigger render={button} />
        <PopoverContent align="start" sideOffset={5} className="flex w-(--anchor-width) min-w-55 flex-col overflow-hidden p-0">
          {list}
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Base.Root value={now} disabled={disabled ?? false} required={required ?? false} modal={false} onValueChange={(v) => pick(String(v))}>
      <Base.Trigger data-slot="select" aria-label={label} className={cn(trigger, sizes[size], className)}>
        {shown}
        {arrows}
      </Base.Trigger>
      <Base.Portal>
        <Base.Positioner className="z-80 outline-none" sideOffset={5} alignItemWithTrigger={false}>
          <Base.Popup className="max-h-[min(380px,var(--available-height))] max-w-[min(440px,var(--available-width))] min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-lg outline-none transition-[opacity,transform] duration-100 [scrollbar-width:thin] data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0">
            <Base.List>
              {all.map((g, i) =>
                g.label === undefined ? (
                  g.options.map(row)
                ) : (
                  // biome-ignore lint/suspicious/noArrayIndexKey: groups keep their order
                  <Base.Group key={i}>
                    <Base.GroupLabel className="px-2.5 pt-2 pb-1 text-xs font-semibold text-muted-foreground">{g.label}</Base.GroupLabel>
                    {g.options.map(row)}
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
