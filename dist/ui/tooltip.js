import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Tooltip as Base } from '@base-ui/react/tooltip';
import { cn } from './cn.js';
export const TooltipProvider = Base.Provider;
export const Tooltip = Base.Root;
export function TooltipTrigger({ delay = 200, ...props }) {
    return _jsx(Base.Trigger, { delay: delay, ...props });
}
export function TooltipContent({ side = 'top', sideOffset = 6, className, children, }) {
    return (_jsx(Base.Portal, { children: _jsx(Base.Positioner, { className: "z-95", side: side, sideOffset: sideOffset, collisionPadding: 12, children: _jsx(Base.Popup, { "data-slot": "tooltip", className: cn('max-w-[min(320px,calc(100vw-24px))] rounded-lg bg-night-2 px-2.5 py-1.5 text-caption leading-normal break-words whitespace-pre-line text-card transition-opacity duration-100 data-ending-style:opacity-0 data-starting-style:opacity-0', className), children: children }) }) }));
}
/**
 * A tip on one element, for rich content; a plain string can simply be a `title` (see `Tips`).
 * `wrap` is for a child that may be disabled: a disabled button gets no pointer events.
 */
export function Tip({ tip, children, side = 'top', wrap = false, className, }) {
    if (tip === undefined || tip === null || tip === '' || tip === false)
        return children;
    return (_jsxs(Tooltip, { children: [_jsx(TooltipTrigger, { render: wrap ? (_jsx("span", { className: cn('inline-flex', className), tabIndex: 0, children: children })) : (children) }), _jsx(TooltipContent, { side: side, children: tip })] }));
}
