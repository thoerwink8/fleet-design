import { Popover as Base } from '@base-ui/react/popover';
import type { ComponentProps, ReactNode } from 'react';
export declare const Popover: typeof Base.Root;
/** The thing that opens it. Use `render` to make another control the trigger: `<PopoverTrigger render={<Button />}>`. */
export declare const PopoverTrigger: Base.Trigger;
export declare const PopoverClose: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").PopoverCloseProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
export declare function PopoverContent({ side, align, sideOffset, className, children, ...props }: Omit<ComponentProps<typeof Base.Popup>, 'className'> & {
    side?: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    className?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
