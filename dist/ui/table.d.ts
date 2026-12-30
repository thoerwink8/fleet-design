import type { ComponentProps } from 'react';
type Align = 'left' | 'center' | 'right';
/** Scrolls sideways inside its box on a narrow screen; the head stays put. Put it in a `Card`. */
export declare function Table({ className, wrapperClassName, ...props }: ComponentProps<'table'> & {
    wrapperClassName?: string;
}): import("react").JSX.Element;
export declare function TableHeader(props: ComponentProps<'thead'>): import("react").JSX.Element;
export declare function TableBody(props: ComponentProps<'tbody'>): import("react").JSX.Element;
export declare function TableRow({ className, ...props }: ComponentProps<'tr'>): import("react").JSX.Element;
export declare function TableHead({ className, align, ...props }: Omit<ComponentProps<'th'>, 'align'> & {
    align?: Align;
}): import("react").JSX.Element;
export declare function TableCell({ className, align, ...props }: Omit<ComponentProps<'td'>, 'align'> & {
    align?: Align;
}): import("react").JSX.Element;
export { TableCell as TD, TableHead as TH, TableRow as TR };
