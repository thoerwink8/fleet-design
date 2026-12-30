import type { ReactNode } from 'react';
/** One of a few, all visible. Arrow keys move the choice. */
export declare function Segmented<V extends string>({ options, value, onValueChange, disabled, className, 'aria-label': label, }: {
    options: readonly {
        value: V;
        label: ReactNode;
        disabled?: boolean;
    }[];
    value: V;
    onValueChange: (value: V) => void;
    disabled?: boolean;
    className?: string;
    'aria-label': string;
}): import("react").JSX.Element;
