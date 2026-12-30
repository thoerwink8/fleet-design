import type { ReactNode } from 'react';
/** Nothing here yet: say why it is empty and what to press next. */
export declare function Empty({ title, desc, action, children, icon, className, }: {
    title: ReactNode;
    desc?: ReactNode;
    /** What to press next. */
    action?: ReactNode;
    children?: ReactNode;
    icon?: ReactNode;
    className?: string;
}): import("react").JSX.Element;
/** One block standing where content will be; its look is in theme.css, shared with pictures on the way. */
export declare function Skeleton({ className }: {
    className?: string;
}): import("react").JSX.Element;
/**
 * The outline of what is coming. Pick the shape of the content so the page does not jump when it arrives:
 * `rows` a list of items with a thumbnail, `cards` a grid of text cards, `media` a grid of pictures,
 * `table` a table, `detail` one record's page, `lines` a small area of text.
 */
export type WaitShape = 'rows' | 'cards' | 'media' | 'table' | 'detail' | 'lines';
export declare function Wait({ shape, count, label, className, }: {
    shape?: WaitShape;
    count?: number;
    label?: string;
    className?: string;
}): import("react").JSX.Element;
/** It could not be read: say so, and offer to try again when that can help. */
export declare function Failed({ children, onRetry, className }: {
    children: ReactNode;
    onRetry?: () => void;
    className?: string;
}): import("react").JSX.Element;
/**
 * Anything read from somewhere goes through this, so no page can forget a state: the outline while the first read is
 * running, the error when there is nothing to show, and the old content plus the error when a later read fails.
 */
export declare function Load<T>({ value, error, onRetry, wait, children, }: {
    value: T | null | undefined;
    error?: string | null | undefined;
    onRetry?: () => void;
    wait?: Parameters<typeof Wait>[0];
    children: (value: T) => ReactNode;
}): import("react").JSX.Element;
