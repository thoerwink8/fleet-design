import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { X } from 'lucide-react';
import { cn } from './cn.js';
import { Tip } from './tooltip.js';
const chip = 'inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-input bg-card px-3 text-caption font-medium whitespace-nowrap text-foreground-2 transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/30 disabled:opacity-45 data-checked:border-primary data-checked:bg-primary-soft data-checked:text-primary';
const row = 'flex flex-wrap items-center gap-2';
const Body = ({ label, count }) => (_jsxs(_Fragment, { children: [label, count !== undefined && _jsx("span", { className: "text-xs font-normal tabular-nums opacity-70", children: count })] }));
/** A filter strip whose choice changes the address: looks like Chips, is made of links. */
export function ChipLinks({ options, value, className, 'aria-label': label, }) {
    return (_jsx("nav", { "data-slot": "chips", "aria-label": label, className: cn(row, className), children: options.map((o) => (_jsx("a", { href: o.href, "aria-current": o.value === value ? 'page' : undefined, "data-state": o.value === value ? 'checked' : undefined, className: cn(chip, 'no-underline'), children: _jsx(Body, { label: o.label, count: o.count }) }, o.value))) }));
}
/** Pick one of a row that wraps: filters, reasons. Use Segmented for two or three fixed choices. */
export function Chips({ options, value, onValueChange, disabled, className, 'aria-label': label, }) {
    return (_jsx(RadioGroup, { "data-slot": "chips", "aria-label": label, value: value, disabled: disabled ?? false, onValueChange: (v) => onValueChange(v), className: cn(row, className), children: options.map((o) => (_jsx(Radio.Root, { value: o.value, nativeButton: true, render: _jsx("button", { type: "button" }), className: chip, children: _jsx(Body, { label: o.label, count: o.count }) }, o.value))) }));
}
/** The look of a tag, for something that must stay its own element (a link). */
export const chipClass = ({ pressed, dashed } = {}) => cn('inline-flex h-7 max-w-60 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs whitespace-nowrap transition-colors', pressed ? 'border-primary bg-primary-soft text-primary' : 'border-input bg-card text-foreground-2', dashed && 'border-dashed');
/** One tag: a filter that stays pressed, or a thing chosen earlier that can be taken away again. */
export function Chip({ pressed, dashed, dot, onRemove, removeLabel = '移除', tip, className, children, ...props }) {
    const look = chipClass({ ...(pressed === undefined ? {} : { pressed }), ...(dashed === undefined ? {} : { dashed }) });
    const body = (_jsxs(_Fragment, { children: [dot ? _jsx("i", { "aria-hidden": "true", className: "size-2 shrink-0 rounded-full", style: { background: dot } }) : null, _jsx("span", { className: "min-w-0 truncate", children: children })] }));
    if (!onRemove)
        return (_jsx(Tip, { tip: tip, children: _jsx("button", { type: "button", "aria-pressed": pressed, className: cn(look, 'cursor-pointer hover:border-primary', className), ...props, children: body }) }));
    return (_jsxs("span", { className: cn(look, 'pr-1', className), children: [_jsx(Tip, { tip: tip, children: _jsx("button", { type: "button", "aria-pressed": pressed, className: "inline-flex min-w-0 cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-inherit hover:text-primary", ...props, children: body }) }), _jsx("button", { type: "button", "aria-label": removeLabel, onClick: onRemove, className: "grid size-5 shrink-0 cursor-pointer place-items-center rounded-sm border-0 bg-transparent p-0 text-muted-foreground hover:bg-muted hover:text-foreground", children: _jsx(X, { className: "size-3" }) })] }));
}
