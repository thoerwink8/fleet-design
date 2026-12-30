import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import { Check, Search, X } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { cn } from './cn.js';

export type Option = {
  value: string;
  label: ReactNode;
  /** Plain words to search and highlight; not needed when `label` is a string. */
  text?: string;
  /** More words that find it (a code, an alias); never shown. */
  keywords?: string;
  disabled?: boolean;
  /** Small grey words at the right. */
  hint?: ReactNode;
};
export type Group = { label?: ReactNode; options: readonly Option[] };

/** How well an option answers what was typed: higher is better, `hl` marks the matched characters, `null` is no. */
export type Match = (plain: string, extra: string, query: string) => { score: number; hl: number[] } | null;

/** Contiguous text first, then the extra words, then the letters in order. */
export const match: Match = (plain, extra, query) => {
  const s = query.trim().toLowerCase();
  if (!s) return { score: 0, hl: [] };
  const low = plain.toLowerCase();
  const at = low.indexOf(s);
  if (at >= 0) return { score: 3000 - at * 10 - (low.length - s.length), hl: Array.from({ length: s.length }, (_, i) => at + i) };
  if (extra.toLowerCase().includes(s)) return { score: 2500, hl: [] };
  const hl: number[] = [];
  for (let i = 0; i < low.length && hl.length < s.length; i++) if (low[i] === s[hl.length]) hl.push(i);
  return hl.length === s.length ? { score: 1000 - ((hl.at(-1) ?? 0) - (hl[0] ?? 0)), hl } : null;
};

const plain = (o: Option) => o.text ?? (typeof o.label === 'string' ? o.label : o.value);

function Marked({ text, hl }: { text: string; hl: number[] }) {
  if (!hl.length) return text;
  const on = new Set(hl);
  return [...text].map((c, i) =>
    on.has(i) ? (
      // biome-ignore lint/suspicious/noArrayIndexKey: characters never move
      <mark key={i} className="bg-transparent font-semibold text-primary">
        {c}
      </mark>
    ) : (
      c
    ),
  );
}

/**
 * A list you type into: the body of a searchable drop-down and of a jump-to box. Up and down choose, Enter picks.
 * With something typed the matches become one list, best first; `filtered` says the caller already did that.
 */
export function SearchList({
  groups,
  value,
  onPick,
  query,
  onQueryChange,
  search = true,
  filtered = false,
  match: find = match,
  placeholder = '搜索',
  empty,
  right,
  autoFocus = true,
  className,
  'aria-label': label,
}: {
  groups: readonly Group[];
  value?: string;
  onPick: (value: string) => void;
  query?: string;
  onQueryChange?: (query: string) => void;
  search?: boolean;
  filtered?: boolean;
  match?: Match;
  placeholder?: string;
  empty?: ReactNode;
  right?: ReactNode;
  autoFocus?: boolean;
  className?: string;
  'aria-label': string;
}) {
  const [own, setOwn] = useState('');
  const q = query ?? own;
  const type = (next: string) => {
    setOwn(next);
    onQueryChange?.(next);
  };
  let shown: { label?: ReactNode; rows: { o: Option; hl: number[] }[] }[];
  if (filtered || !q.trim()) shown = groups.map((g) => ({ label: g.label, rows: g.options.map((o) => ({ o, hl: [] })) }));
  else {
    const hits = groups
      .flatMap((g) => g.options)
      .flatMap((o) => {
        const hit = find(plain(o), `${o.keywords ?? ''} ${o.value}`, q);
        return hit ? [{ o, ...hit }] : [];
      })
      .sort((a, b) => Number(!!a.o.disabled) - Number(!!b.o.disabled) || b.score - a.score);
    shown = [{ rows: hits }];
  }
  shown = shown.filter((g) => g.rows.length);
  const flat = shown.flatMap((g) => g.rows.map((r) => r.o.value));
  return (
    <Base.Root
      inline
      open
      items={flat}
      filter={null}
      value={q}
      onValueChange={(next, details) => {
        // choosing a row must not copy its value into the box
        if (details.reason !== 'item-press') type(next);
      }}
      autoHighlight="always"
      keepHighlight
      loopFocus
    >
      <div data-slot="search-list" className={cn('flex min-h-0 flex-col overflow-hidden', className)}>
        <div className={cn('flex shrink-0 items-center gap-2 border-b border-border px-3', !search && 'sr-only')}>
          <Search aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          <Base.Input
            data-slot="search-input"
            aria-label={label}
            placeholder={placeholder}
            autoFocus={autoFocus}
            className="h-10 min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 shadow-none focus:shadow-none max-md:h-11 max-md:text-base"
          />
          {q ? (
            <button
              type="button"
              aria-label="清空"
              onClick={() => type('')}
              className="flex cursor-pointer border-0 bg-transparent p-0 text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          ) : null}
          {right}
        </div>
        <Base.List className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 [scrollbar-width:thin]">
          {shown.map((g, gi) => (
            <Base.Group
              // biome-ignore lint/suspicious/noArrayIndexKey: groups keep their order
              key={gi}
              className={cn(gi > 0 && 'mt-1 border-t border-border pt-1')}
            >
              {g.label ? (
                <Base.GroupLabel className="px-2.5 pt-1.5 pb-1 text-xs font-semibold text-muted-foreground">{g.label}</Base.GroupLabel>
              ) : null}
              {g.rows.map(({ o, hl }) => (
                <Base.Item
                  data-slot="search-item"
                  key={o.value}
                  value={o.value}
                  disabled={o.disabled ?? false}
                  onClick={() => onPick(o.value)}
                  className="flex min-h-8.5 cursor-pointer items-center gap-2 rounded-lg py-1.5 pr-2.5 pl-2 text-sm leading-normal text-foreground outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-faint data-highlighted:bg-muted aria-checked:font-semibold aria-checked:text-primary max-md:min-h-11"
                  aria-checked={value === undefined ? undefined : o.value === value}
                >
                  {value !== undefined && <Check size={15} className={cn('flex-none', o.value !== value && 'invisible')} />}
                  <span className="min-w-0 flex-1 truncate">
                    {typeof o.label === 'string' || o.text ? <Marked text={plain(o)} hl={hl} /> : o.label}
                  </span>
                  {o.hint ? <span className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums">{o.hint}</span> : null}
                </Base.Item>
              ))}
            </Base.Group>
          ))}
        </Base.List>
        {!flat.length && <p className="m-0 px-3 py-6 text-center text-sm text-muted-foreground">{empty ?? `没有匹配「${q}」的`}</p>}
      </div>
    </Base.Root>
  );
}
