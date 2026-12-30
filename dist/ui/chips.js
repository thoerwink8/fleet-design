import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { cn } from './cn.js';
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
