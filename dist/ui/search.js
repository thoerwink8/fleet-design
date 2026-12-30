import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Autocomplete as Base } from '@base-ui/react/autocomplete';
import { Check, Search, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from './cn.js';
/** Contiguous text first, then the extra words, then the letters in order. */
export const match = (plain, extra, query) => {
    const s = query.trim().toLowerCase();
    if (!s)
        return { score: 0, hl: [] };
    const low = plain.toLowerCase();
    const at = low.indexOf(s);
    if (at >= 0)
        return { score: 3000 - at * 10 - (low.length - s.length), hl: Array.from({ length: s.length }, (_, i) => at + i) };
    if (extra.toLowerCase().includes(s))
        return { score: 2500, hl: [] };
    const hl = [];
    for (let i = 0; i < low.length && hl.length < s.length; i++)
        if (low[i] === s[hl.length])
            hl.push(i);
    return hl.length === s.length ? { score: 1000 - ((hl.at(-1) ?? 0) - (hl[0] ?? 0)), hl } : null;
};
const plain = (o) => o.text ?? (typeof o.label === 'string' ? o.label : o.value);
function Marked({ text, hl }) {
    if (!hl.length)
        return text;
    const on = new Set(hl);
    return [...text].map((c, i) => on.has(i) ? (_jsx("mark", { className: "bg-transparent font-semibold text-primary", children: c }, i)) : (c));
}
/**
 * A list you type into: the body of a searchable drop-down and of a jump-to box. Up and down choose, Enter picks.
 * With something typed the matches become one list, best first; `filtered` says the caller already did that.
 */
export function SearchList({ groups, value, onPick, query, onQueryChange, search = true, filtered = false, match: find = match, placeholder = '搜索', empty, right, autoFocus = true, className, 'aria-label': label, }) {
    const [own, setOwn] = useState('');
    const q = query ?? own;
    const type = (next) => {
        setOwn(next);
        onQueryChange?.(next);
    };
    let shown;
    if (filtered || !q.trim())
        shown = groups.map((g) => ({ label: g.label, rows: g.options.map((o) => ({ o, hl: [] })) }));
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
    return (_jsx(Base.Root, { inline: true, open: true, items: flat, filter: null, value: q, onValueChange: (next, details) => {
            // choosing a row must not copy its value into the box
            if (details.reason !== 'item-press')
                type(next);
        }, autoHighlight: "always", keepHighlight: true, loopFocus: true, children: _jsxs("div", { "data-slot": "search-list", className: cn('flex min-h-0 flex-col overflow-hidden', className), children: [_jsxs("div", { className: cn('flex shrink-0 items-center gap-2 border-b border-border px-3', !search && 'sr-only'), children: [_jsx(Search, { "aria-hidden": "true", className: "size-4 shrink-0 text-muted-foreground" }), _jsx(Base.Input, { "data-slot": "search-input", "aria-label": label, placeholder: placeholder, autoFocus: autoFocus, className: "h-10 min-w-0 flex-1 rounded-none border-0 bg-transparent px-0 shadow-none focus:shadow-none max-md:h-11 max-md:text-base" }), q ? (_jsx("button", { type: "button", "aria-label": "\u6E05\u7A7A", onClick: () => type(''), className: "flex cursor-pointer border-0 bg-transparent p-0 text-muted-foreground hover:text-foreground", children: _jsx(X, { className: "size-3.5" }) })) : null, right] }), _jsx(Base.List, { className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 [scrollbar-width:thin]", children: shown.map((g, gi) => (_jsxs(Base.Group
                    // biome-ignore lint/suspicious/noArrayIndexKey: groups keep their order
                    , { className: cn(gi > 0 && 'mt-1 border-t border-border pt-1'), children: [g.label ? (_jsx(Base.GroupLabel, { className: "px-2.5 pt-1.5 pb-1 text-xs font-semibold text-muted-foreground", children: g.label })) : null, g.rows.map(({ o, hl }) => (_jsxs(Base.Item, { "data-slot": "search-item", value: o.value, disabled: o.disabled ?? false, onClick: () => onPick(o.value), className: "flex min-h-8.5 cursor-pointer items-center gap-2 rounded-lg py-1.5 pr-2.5 pl-2 text-sm leading-normal text-foreground outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-faint data-highlighted:bg-muted aria-checked:font-semibold aria-checked:text-primary max-md:min-h-11", "aria-checked": value === undefined ? undefined : o.value === value, children: [value !== undefined && _jsx(Check, { size: 15, className: cn('flex-none', o.value !== value && 'invisible') }), _jsx("span", { className: "min-w-0 flex-1 truncate", children: typeof o.label === 'string' || o.text ? _jsx(Marked, { text: plain(o), hl: hl }) : o.label }), o.hint ? _jsx("span", { className: "shrink-0 text-xs font-normal text-muted-foreground tabular-nums", children: o.hint }) : null] }, o.value)))] }, gi))) }), !flat.length && _jsx("p", { className: "m-0 px-3 py-6 text-center text-sm text-muted-foreground", children: empty ?? `没有匹配「${q}」的` })] }) }));
}
