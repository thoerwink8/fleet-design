import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from './cn.js';
const ALIGN = { left: 'text-left', center: 'text-center', right: 'text-right tabular-nums' };
/** Scrolls sideways inside its box on a narrow screen; the head stays put. Put it in a `Card`. */
export function Table({ className, wrapperClassName, ...props }) {
    return (_jsx("div", { "data-slot": "table-container", className: cn('relative w-full overflow-auto', wrapperClassName), children: _jsx("table", { "data-slot": "table", className: cn('w-full min-w-160 border-separate border-spacing-0 text-sm', className), ...props }) }));
}
export function TableHeader(props) {
    return _jsx("thead", { "data-slot": "table-header", ...props });
}
export function TableBody(props) {
    return _jsx("tbody", { "data-slot": "table-body", ...props });
}
export function TableRow({ className, ...props }) {
    return (_jsx("tr", { "data-slot": "table-row", className: cn('transition-colors hover:bg-subtle data-[state=selected]:bg-primary-soft', className), ...props }));
}
export function TableHead({ className, align = 'left', ...props }) {
    return (_jsx("th", { "data-slot": "table-head", className: cn('sticky top-0 z-1 h-9 border-b border-border bg-subtle px-3 text-xs font-medium whitespace-nowrap text-foreground-2 first:pl-4 last:pr-4', ALIGN[align], className), ...props }));
}
export function TableCell({ className, align = 'left', ...props }) {
    return (_jsx("td", { "data-slot": "table-cell", className: cn('h-10 border-b border-border/70 px-3 align-middle first:pl-4 last:pr-4', ALIGN[align], className), ...props }));
}
export { TableCell as TD, TableHead as TH, TableRow as TR };
