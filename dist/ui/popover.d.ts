import { Popover as Base } from '@base-ui/react/popover';
import type { ComponentProps, ReactNode } from 'react';
export declare const Popover: typeof Base.Root;
/** One popover for many triggers: make a handle, give it to `Popover` and to each `PopoverTrigger` with its `payload`. */
export declare const createPopoverHandle: typeof Base.createHandle;
export declare const PopoverTitle: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").PopoverTitleProps, "ref"> & import("react").RefAttributes<HTMLHeadingElement>>;
/** The thing that opens it. Use `render` to make another control the trigger: `<PopoverTrigger render={<Button />}>`. */
export declare const PopoverTrigger: Base.Trigger;
export declare const PopoverClose: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").PopoverCloseProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
export declare function PopoverContent({ side, align, sideOffset, collisionPadding, anchor, bare, className, children, ...props }: Omit<ComponentProps<typeof Base.Popup>, 'className'> & {
    side?: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    collisionPadding?: ComponentProps<typeof Base.Positioner>['collisionPadding'];
    /** Hang from something other than the trigger: an element or a ref to it. */
    anchor?: ComponentProps<typeof Base.Positioner>['anchor'];
    /** No look of its own: `className` is the whole look. */
    bare?: boolean;
    className?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
/** The small point toward what opened it; put it inside `PopoverContent`. */
export declare function PopoverArrow({ className }: {
    className?: string;
}): import("react").JSX.Element;
