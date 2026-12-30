import type { ReactNode } from 'react';
export type SegmentedOption<V extends string = string> = {
    value: V;
    label: ReactNode;
    disabled?: boolean;
};
/** One of a few, all visible. Arrow keys move the choice. */
export declare function Segmented<V extends string>({ options, value, onValueChange, disabled, size, className, 'aria-label': label, }: {
    options: readonly SegmentedOption<V>[];
    value: V;
    onValueChange: (value: V) => void;
    disabled?: boolean;
    size?: 'default' | 'sm';
    className?: string;
    'aria-label': string;
}): import("react").JSX.Element;
