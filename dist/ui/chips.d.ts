import type { ReactNode } from 'react';
/** A filter strip whose choice changes the address: looks like Chips, is made of links. */
export declare function ChipLinks({ options, value, className, 'aria-label': label, }: {
    options: readonly {
        value: string;
        label: ReactNode;
        count?: number;
        href: string;
    }[];
    value: string;
    className?: string;
    'aria-label': string;
}): import("react").JSX.Element;
/** Pick one of a row that wraps: filters, reasons. Use Segmented for two or three fixed choices. */
export declare function Chips<V extends string>({ options, value, onValueChange, disabled, className, 'aria-label': label, }: {
    options: readonly {
        value: V;
        label: ReactNode;
        count?: number;
    }[];
    value: V | '';
    onValueChange: (value: V) => void;
    disabled?: boolean;
    className?: string;
    'aria-label': string;
}): import("react").JSX.Element;
