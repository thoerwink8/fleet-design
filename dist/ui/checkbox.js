import { jsx as _jsx } from "react/jsx-runtime";
import { Switch as Base } from '@base-ui/react/switch';
import { useEffect, useRef } from 'react';
import { cn } from './cn.js';
/** The native box (theme.css draws it) with a controlled, three-state `checked`. */
export function Checkbox({ checked, onCheckedChange, className, ...props }) {
    const ref = useRef(null);
    useEffect(() => {
        if (ref.current)
            ref.current.indeterminate = checked === 'indeterminate';
    }, [checked]);
    return (_jsx("input", { ref: ref, type: "checkbox", "data-slot": "checkbox", className: cn('relative after:absolute after:-inset-1.5', className), ...(checked === undefined ? {} : { checked: checked === true }), onChange: (e) => onCheckedChange?.(e.target.checked), ...props }));
}
/** On or off, taking effect at once. Without words beside it, give it an `aria-label`. */
export function Switch({ className, ...props }) {
    return (_jsx(Base.Root, { nativeButton: true, render: _jsx("button", { type: "button" }), "data-slot": "switch", className: cn('relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-0 p-0.5 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/30 data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-45 data-unchecked:bg-input', className), ...props, children: _jsx(Base.Thumb, { className: "block size-4 rounded-full bg-card shadow-xs transition-transform data-checked:translate-x-4" }) }));
}
