import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Select as Base } from '@base-ui/react/select';
import { Check, ChevronsUpDown } from 'lucide-react';
import { Children, Fragment, isValidElement } from 'react';
import { cn } from './cn.js';
const textOf = (node) => Children.toArray(node)
    .map((x) => (isValidElement(x) ? textOf(x.props.children) : String(x)))
    .join('');
function read(nodes, group) {
    return Children.toArray(nodes).flatMap((n) => {
        if (!isValidElement(n))
            return [];
        if (n.type === Fragment)
            return read(n.props.children, group);
        if (n.type === 'optgroup')
            return read(n.props.children, n.props.label);
        return [{ value: String(n.props.value ?? textOf(n.props.children)), label: n.props.children, disabled: n.props.disabled, group }];
    });
}
const row = (x) => (_jsxs(Base.Item, { value: x.value, disabled: x.disabled ?? false, className: "flex min-h-8.5 cursor-pointer items-center justify-between gap-3.5 rounded-lg px-2.5 py-1.5 text-sm leading-normal text-foreground outline-none select-none data-disabled:cursor-not-allowed data-disabled:text-faint data-highlighted:bg-muted data-selected:font-semibold data-selected:text-primary", children: [_jsx(Base.ItemText, { children: x.label }), _jsx(Base.ItemIndicator, { className: "flex flex-none", children: _jsx(Check, { size: 15 }) })] }, x.value));
/**
 * A drop-down written like a native select (`option` and `optgroup` as children) with its own popup.
 * A page that needs it wider or lighter sets `--select-min` / `--select-weight` from its own CSS.
 */
export function Select({ value, onChange, children, disabled, required, className, 'aria-label': label, }) {
    const items = read(children);
    const now = String(value);
    const on = items.find((x) => x.value === now);
    const groups = [...new Set(items.map((x) => x.group))];
    return (_jsxs(Base.Root, { value: now, disabled: disabled ?? false, required: required ?? false, modal: false, onValueChange: (v) => onChange({ target: { value: String(v) } }), children: [_jsxs(Base.Trigger, { "data-slot": "select", "aria-label": label, className: cn('inline-flex h-9 max-w-full min-w-[var(--select-min,6rem)] cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-input bg-card pr-2.5 pl-3 text-left text-sm [font-weight:var(--select-weight,500)] text-foreground transition-[border-color,box-shadow] outline-none hover:border-faint focus-visible:ring-3 focus-visible:ring-ring/30 data-disabled:cursor-not-allowed data-disabled:bg-background data-disabled:text-muted-foreground data-popup-open:border-primary data-popup-open:ring-3 data-popup-open:ring-ring/15', className), children: [_jsx("span", { className: cn('truncate', !(on && now) && 'font-normal text-muted-foreground'), children: on?.label ?? '请选择' }), _jsx(ChevronsUpDown, { size: 14, "aria-hidden": "true", className: "flex-none text-faint" })] }), _jsx(Base.Portal, { children: _jsx(Base.Positioner, { className: "z-80 outline-none", sideOffset: 5, alignItemWithTrigger: false, children: _jsx(Base.Popup, { className: "max-h-[min(380px,var(--available-height))] max-w-[min(440px,var(--available-width))] min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-xl border border-border bg-popover p-1.5 shadow-lg outline-none transition-[opacity,transform] duration-100 [scrollbar-width:thin] data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-starting-style:-translate-y-1 data-starting-style:opacity-0", children: _jsx(Base.List, { children: groups.map((g) => g === undefined ? (items.filter((x) => x.group === g).map(row)) : (_jsxs(Base.Group, { children: [_jsx(Base.GroupLabel, { className: "px-2.5 pt-2 pb-1 text-xs font-semibold text-muted-foreground", children: g }), items.filter((x) => x.group === g).map(row)] }, g))) }) }) }) })] }));
}
