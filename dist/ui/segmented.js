import { jsx as _jsx } from "react/jsx-runtime";
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import { cn } from './cn.js';
/** One of a few, all visible. Arrow keys move the choice. */
export function Segmented({ options, value, onValueChange, disabled, size = 'default', className, 'aria-label': label, }) {
    return (_jsx(RadioGroup, { "data-slot": "segmented", "aria-label": label, value: value, disabled: disabled ?? false, onValueChange: (v) => onValueChange(v), className: cn('inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-lg bg-muted p-0.5 [scrollbar-width:none]', className), children: options.map((o) => (_jsx(Radio.Root, { "data-slot": "segmented-item", value: o.value, disabled: o.disabled ?? false, nativeButton: true, render: _jsx("button", { type: "button" }), className: cn('inline-flex shrink-0 items-center gap-1 rounded-md border-0 bg-transparent font-medium whitespace-nowrap text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 disabled:opacity-45 data-checked:bg-card data-checked:text-foreground data-checked:shadow-xs', size === 'sm' ? 'h-7 px-2.5 text-xs' : 'h-8 px-3 text-caption'), children: o.label }, o.value))) }));
}
