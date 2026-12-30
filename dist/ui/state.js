import { Fragment as _Fragment, jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Inbox } from 'lucide-react';
import { Button } from './button.js';
import { cn } from './cn.js';
/** Nothing here yet: say why it is empty and what to press next. */
export function Empty({ title, desc, action, children, icon, className, }) {
    return (_jsxs("div", { "data-slot": "empty", className: cn('grid justify-items-center gap-1.5 px-5 py-11 text-center text-sm leading-[1.7] text-muted-foreground [&>:is(a,button)]:mt-2 [&>svg]:text-faint [&_p]:m-0 [&_p]:max-w-110', className), children: [icon ?? _jsx(Inbox, { size: 28, strokeWidth: 1.6 }), _jsx("h3", { className: "m-0 text-sm leading-[1.7] text-foreground", children: title }), desc ? _jsx("p", { children: desc }) : null, children, action ? _jsx("div", { className: "mt-2", children: action }) : null] }));
}
/** One block standing where content will be; its look is in theme.css, shared with pictures on the way. */
export function Skeleton({ className }) {
    return _jsx("i", { "data-slot": "skeleton", "aria-hidden": "true", className: cn('block rounded-md', className) });
}
const card = 'rounded-xl border border-border bg-card';
const times = (n) => Array.from({ length: n }, (_, i) => i);
const COUNT = { rows: 4, cards: 6, media: 10, table: 6, detail: 3, lines: 3 };
function Lines({ n }) {
    return times(n).map((i) => _jsx(Skeleton, { className: cn('h-3.5', i === n - 1 ? 'w-3/5' : 'w-full') }, i));
}
const SHAPES = {
    rows: (n) => (_jsx("div", { className: "grid gap-3", children: times(n).map((i) => (_jsxs("div", { className: cn(card, 'flex items-center gap-4 p-4'), children: [_jsx(Skeleton, { className: "h-18 w-14 flex-none" }), _jsxs("div", { className: "grid flex-1 gap-2.5", children: [_jsx(Skeleton, { className: "h-4 w-1/3" }), _jsx(Skeleton, { className: "h-3.5 w-2/3" }), _jsx(Skeleton, { className: "h-3.5 w-1/2" })] }), _jsx(Skeleton, { className: "h-9 w-20 flex-none max-sm:hidden" })] }, i))) })),
    cards: (n) => (_jsx("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-4", children: times(n).map((i) => (_jsxs("div", { className: cn(card, 'grid gap-3 p-4'), children: [_jsx(Skeleton, { className: "h-4 w-2/3" }), _jsx(Lines, { n: 3 }), _jsxs("div", { className: "flex gap-2 pt-1", children: [_jsx(Skeleton, { className: "h-5.5 w-14" }), _jsx(Skeleton, { className: "h-5.5 w-20" })] })] }, i))) })),
    media: (n) => (_jsx("div", { className: "grid grid-cols-[repeat(auto-fill,minmax(min(180px,45%),1fr))] gap-4", children: times(n).map((i) => (_jsxs("div", { className: cn(card, 'overflow-hidden'), children: [_jsx(Skeleton, { className: "aspect-3/4 w-full rounded-none" }), _jsxs("div", { className: "grid gap-2 p-3", children: [_jsx(Skeleton, { className: "h-3.5 w-3/4" }), _jsx(Skeleton, { className: "h-3 w-1/2" })] })] }, i))) })),
    table: (n) => (_jsx("div", { className: cn(card, 'divide-y divide-border'), children: times(n + 1).map((i) => (_jsx("div", { className: "grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 px-4 py-3.5", children: times(4).map((c) => (_jsx(Skeleton, { className: cn('h-3.5', i === 0 ? 'w-1/2' : 'w-4/5') }, c))) }, i))) })),
    detail: (n) => (_jsxs("div", { className: "grid gap-4", children: [_jsxs("div", { className: "grid gap-2.5", children: [_jsx(Skeleton, { className: "h-7 w-1/3" }), _jsx(Skeleton, { className: "h-3.5 w-1/2" })] }), times(n).map((i) => (_jsxs("div", { className: cn(card, 'grid gap-3 p-5'), children: [_jsx(Skeleton, { className: "h-4 w-32" }), _jsx(Lines, { n: 3 })] }, i)))] })),
    lines: (n) => (_jsx("div", { className: "grid gap-2.5", children: _jsx(Lines, { n: n }) })),
};
export function Wait({ shape = 'rows', count, label = '正在读取', className, }) {
    return (_jsx("div", { "data-slot": "wait", "data-shape": shape, role: "status", "aria-label": label, className: className, children: SHAPES[shape](count ?? COUNT[shape]) }));
}
/** It could not be read: say so, and offer to try again when that can help. */
export function Failed({ children, onRetry, className }) {
    return (_jsxs("p", { "data-slot": "failed", role: "alert", className: cn('rounded-lg bg-bad-soft px-3 py-2 text-sm leading-relaxed text-destructive', className), children: [children, onRetry && (_jsx(Button, { variant: "text", className: "ml-2 text-sm", onClick: onRetry, children: "\u518D\u8BFB\u4E00\u6B21" }))] }));
}
/**
 * Anything read from somewhere goes through this, so no page can forget a state: the outline while the first read is
 * running, the error when there is nothing to show, and the old content plus the error when a later read fails.
 */
export function Load({ value, error, onRetry, wait, children, }) {
    const failed = error ? _jsx(Failed, { ...(onRetry ? { onRetry } : {}), children: error }) : null;
    if (value === null || value === undefined)
        return failed ?? _jsx(Wait, { ...wait });
    return (_jsxs(_Fragment, { children: [failed, children(value)] }));
}
