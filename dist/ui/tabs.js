import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Tabs as Base } from '@base-ui/react/tabs';
import { cn } from './cn.js';
/**
 * Sections of one place, one shown at a time. A choice of view or filter is `Segmented` or `Chips`.
 * `orientation="vertical"` puts the list down the left side.
 */
export function Tabs({ className, onValueChange, ...props }) {
    return (_jsx(Base.Root, { "data-slot": "tabs", className: cn('flex flex-col data-vertical:flex-row data-vertical:gap-4', className), ...(onValueChange ? { onValueChange: (v) => onValueChange(String(v)) } : {}), ...props }));
}
export function TabsList({ className, extra, children }) {
    return (_jsxs("div", { "data-slot": "tabs-bar", className: cn('flex items-center gap-4 border-b border-border has-[>[data-orientation=vertical]]:shrink-0 has-[>[data-orientation=vertical]]:flex-col has-[>[data-orientation=vertical]]:items-stretch has-[>[data-orientation=vertical]]:border-r has-[>[data-orientation=vertical]]:border-b-0', className), children: [_jsx(Base.List, { "data-slot": "tabs-list", className: "-mb-px flex min-w-0 flex-1 items-center gap-6 overflow-x-auto [scrollbar-width:none] data-vertical:-mr-px data-vertical:mb-0 data-vertical:flex-col data-vertical:items-stretch data-vertical:gap-1 data-vertical:overflow-x-visible", children: children }), extra ? _jsx("div", { className: "flex shrink-0 items-center gap-2", children: extra }) : null] }));
}
export function TabsTrigger({ className, ...props }) {
    return (_jsx(Base.Tab, { "data-slot": "tabs-trigger", className: cn('inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 border-0 border-b-2 border-transparent bg-transparent p-0 text-sm whitespace-nowrap text-foreground-2 transition-colors outline-none hover:text-foreground focus-visible:text-primary data-active:border-primary data-active:font-medium data-active:text-primary data-vertical:border-r-2 data-vertical:border-b-0 data-vertical:pr-4', className), ...props }));
}
export function TabsContent({ className, ...props }) {
    return _jsx(Base.Panel, { "data-slot": "tabs-content", className: cn('outline-none', className), ...props });
}
