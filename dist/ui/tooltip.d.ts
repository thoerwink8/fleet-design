import { Tooltip as Base } from '@base-ui/react/tooltip';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
export declare const TooltipProvider: import("react").FC<import("@base-ui/react").TooltipProviderProps>;
export declare const Tooltip: <Payload>(props: Base.Root.Props<Payload>) => React.JSX.Element;
export declare function TooltipTrigger({ delay, ...props }: ComponentProps<typeof Base.Trigger>): import("react").JSX.Element;
export declare function TooltipContent({ side, sideOffset, className, children, }: {
    side?: 'top' | 'bottom' | 'left' | 'right';
    sideOffset?: number;
    className?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
/**
 * A tip on one element, for rich content; a plain string can simply be a `title` (see `Tips`).
 * `wrap` is for a child that may be disabled: a disabled button gets no pointer events.
 */
export declare function Tip({ tip, children, side, wrap, className, }: {
    tip?: ReactNode;
    children: ReactElement;
    side?: 'top' | 'bottom' | 'left' | 'right';
    wrap?: boolean;
    className?: string;
}): import("react").JSX.Element;
