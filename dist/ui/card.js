import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from './cn.js';
/** A block of related content. A card never holds another bordered card. */
export function Card({ className, ...props }) {
    return (_jsx("div", { "data-slot": "card", className: cn('rounded-xl border border-border bg-card text-card-foreground shadow-xs', className), ...props }));
}
/** Either give `title` (with `desc` and `action`), or give children and lay them out yourself. */
export function CardHeader({ title, desc, action, className, children, ...props }) {
    return (_jsxs("div", { "data-slot": "card-header", className: cn('flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-5 pt-4 pb-3', className), ...props, children: [title !== undefined && (_jsxs("div", { className: "min-w-0", children: [_jsx(CardTitle, { children: title }), desc ? _jsx(CardDescription, { className: "mt-0.5", children: desc }) : null] })), action ? (_jsx("div", { "data-slot": "card-action", className: "flex flex-wrap items-center gap-2", children: action })) : null, children] }));
}
export function CardTitle({ className, children, ...props }) {
    return (_jsx("h3", { "data-slot": "card-title", className: cn('m-0 text-base leading-normal font-semibold text-foreground', className), ...props, children: children }));
}
export function CardDescription({ className, ...props }) {
    return _jsx("p", { "data-slot": "card-description", className: cn('m-0 text-xs text-muted-foreground', className), ...props });
}
export function CardContent({ className, ...props }) {
    return _jsx("div", { "data-slot": "card-content", className: cn('px-5 pb-4', className), ...props });
}
export function CardFooter({ className, ...props }) {
    return _jsx("div", { "data-slot": "card-footer", className: cn('flex items-center gap-2 border-t border-border px-5 py-3', className), ...props });
}
/** One number with its name. Several go side by side in a `StatGroup`. */
export function Stat({ label, value, hint, className }) {
    return (_jsxs("div", { "data-slot": "stat", className: cn('min-w-0 px-5 py-4', className), children: [_jsx("div", { className: "text-xs text-muted-foreground", children: label }), _jsx("div", { className: "mt-1 truncate text-xl font-semibold tabular-nums", children: value }), hint ? _jsx("div", { className: "mt-1 text-xs text-muted-foreground", children: hint }) : null] }));
}
export function StatGroup({ className, children }) {
    return (_jsx(Card, { className: cn('overflow-hidden', className), children: _jsx("div", { className: "-mr-px -mb-px grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] [&>*]:border-r [&>*]:border-b [&>*]:border-border", children: children }) }));
}
