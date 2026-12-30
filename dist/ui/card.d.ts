import type { ComponentProps, ReactNode } from 'react';
/** A block of related content. A card never holds another bordered card. */
export declare function Card({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
/** Either give `title` (with `desc` and `action`), or give children and lay them out yourself. */
export declare function CardHeader({ title, desc, action, className, children, ...props }: Omit<ComponentProps<'div'>, 'title'> & {
    title?: ReactNode;
    desc?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
export declare function CardTitle({ className, children, ...props }: ComponentProps<'h3'>): import("react").JSX.Element;
export declare function CardDescription({ className, ...props }: ComponentProps<'p'>): import("react").JSX.Element;
export declare function CardContent({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
export declare function CardFooter({ className, ...props }: ComponentProps<'div'>): import("react").JSX.Element;
/** One number with its name. Several go side by side in a `StatGroup`. */
export declare function Stat({ label, value, hint, className }: {
    label: ReactNode;
    value: ReactNode;
    hint?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
export declare function StatGroup({ className, children }: {
    className?: string;
    children: ReactNode;
}): import("react").JSX.Element;
