import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Search } from 'lucide-react';
import { cn } from './cn.js';
/** Text and number boxes take their look from theme.css; these add the layout around them. */
export function Input({ className, ...props }) {
    return _jsx("input", { "data-slot": "input", className: cn('min-w-0', className), ...props });
}
/** A search box with the magnifier inside. `wrapClassName` sizes the whole thing. */
export function SearchInput({ className, wrapClassName, ...props }) {
    return (_jsxs("span", { className: cn('relative block min-w-0', wrapClassName), children: [_jsx(Search, { "aria-hidden": "true", className: "pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" }), _jsx(Input, { type: "search", className: cn('w-full pl-8', className), ...props })] }));
}
export function Textarea({ className, ...props }) {
    return _jsx("textarea", { "data-slot": "textarea", className: cn('min-h-16 w-full min-w-0 resize-y', className), ...props });
}
export function Label({ className, ...props }) {
    // biome-ignore lint/a11y/noLabelWithoutControl: the caller passes htmlFor or wraps the control
    return _jsx("label", { "data-slot": "label", className: cn('text-xs text-muted-foreground select-none', className), ...props });
}
/** One line of a form: the small label above, the control below. */
export function Field({ label, htmlFor, children, className, }) {
    return (_jsxs("div", { "data-slot": "field", className: cn('flex min-w-0 flex-col gap-1.5', className), children: [_jsx(Label, { ...(htmlFor ? { htmlFor } : {}), children: label }), children] }));
}
