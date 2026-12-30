import { jsx as _jsx } from "react/jsx-runtime";
import { Popover as Base } from '@base-ui/react/popover';
import { cn } from './cn.js';
export const Popover = Base.Root;
/** One popover for many triggers: make a handle, give it to `Popover` and to each `PopoverTrigger` with its `payload`. */
export const createPopoverHandle = Base.createHandle;
export const PopoverTitle = Base.Title;
/** The thing that opens it. Use `render` to make another control the trigger: `<PopoverTrigger render={<Button />}>`. */
export const PopoverTrigger = Base.Trigger;
export const PopoverClose = Base.Close;
export function PopoverContent({ side = 'bottom', align = 'center', sideOffset = 6, collisionPadding = 12, anchor, bare = false, className, children, ...props }) {
    return (_jsx(Base.Portal, { children: _jsx(Base.Positioner, { className: "z-80 outline-none", side: side, align: align, sideOffset: sideOffset, collisionPadding: collisionPadding, ...(anchor ? { anchor } : {}), children: _jsx(Base.Popup, { "data-slot": "popover", className: cn(!bare &&
                    'w-72 max-w-(--available-width) origin-(--transform-origin) rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg outline-none transition-[opacity,transform] duration-100 data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0', className), ...props, children: children }) }) }));
}
/** The small point toward what opened it; put it inside `PopoverContent`. */
export function PopoverArrow({ className }) {
    return (_jsx(Base.Arrow, { className: cn('size-2.5 rotate-45 border-border bg-popover data-[side=bottom]:-top-1.5 data-[side=bottom]:border-t data-[side=bottom]:border-l data-[side=left]:-right-1.5 data-[side=left]:border-t data-[side=left]:border-r data-[side=right]:-left-1.5 data-[side=right]:border-b data-[side=right]:border-l data-[side=top]:-bottom-1.5 data-[side=top]:border-r data-[side=top]:border-b', className) }));
}
