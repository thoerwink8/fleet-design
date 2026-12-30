import { Dialog as Base } from '@base-ui/react/dialog';
import type { ComponentProps, ReactNode } from 'react';
export declare const Dialog: <Payload>(props: Base.Root.Props<Payload>) => React.JSX.Element;
export declare const DialogTrigger: Base.Trigger;
export declare const DialogClose: import("react").ForwardRefExoticComponent<Omit<import("@base-ui/react").DialogCloseProps, "ref"> & import("react").RefAttributes<HTMLButtonElement>>;
export declare function DialogTitle({ className, ...props }: Omit<ComponentProps<typeof Base.Title>, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
export declare function DialogDescription({ className, ...props }: Omit<ComponentProps<typeof Base.Description>, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
/** The close button in a panel's top corner. */
export declare function CloseButton(): import("react").JSX.Element;
/**
 * The window itself. With `header` it is a large one (full screen on a phone) with a title bar and a close button;
 * without, it is a bare surface that the caller sizes and fills.
 */
export declare function DialogContent({ className, header, children, ...props }: Omit<ComponentProps<typeof Base.Popup>, 'className'> & {
    className?: string;
    header?: ReactNode;
    children?: ReactNode;
}): import("react").JSX.Element;
type PanelProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: ReactNode;
    desc?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    className?: string;
};
/** Comes up from the bottom of a phone and can be swiped away. */
export declare function Drawer({ open, onOpenChange, title, desc, children, footer, className }: PanelProps): import("react").JSX.Element;
/** A side panel on a computer, a bottom drawer on a phone. `side="left"` is a menu and stays on the left. */
export declare function Sheet({ side, wide, ...p }: PanelProps & {
    side?: 'right' | 'left';
    wide?: boolean;
}): import("react").JSX.Element;
export {};
