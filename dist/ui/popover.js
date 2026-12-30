import { jsx as _jsx } from "react/jsx-runtime";
import { Popover as Base } from '@base-ui/react/popover';
import { cn } from './cn.js';
export const Popover = Base.Root;
/** The thing that opens it. Use `render` to make another control the trigger: `<PopoverTrigger render={<Button />}>`. */
export const PopoverTrigger = Base.Trigger;
export const PopoverClose = Base.Close;
export function PopoverContent({ side = 'bottom', align = 'center', sideOffset = 6, className, children, ...props }) {
    return (_jsx(Base.Portal, { children: _jsx(Base.Positioner, { className: "z-80 outline-none", side: side, align: align, sideOffset: sideOffset, collisionPadding: 12, children: _jsx(Base.Popup, { "data-slot": "popover", className: cn('w-72 max-w-(--available-width) origin-(--transform-origin) rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg outline-none transition-[opacity,transform] duration-100 data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0', className), ...props, children: children }) }) }));
}
