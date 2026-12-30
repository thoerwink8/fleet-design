import { type ReactNode } from 'react';
/**
 * A drop-down written like a native select (`option` and `optgroup` as children) with its own popup.
 * A page that needs it wider or lighter sets `--select-min` / `--select-weight` from its own CSS.
 */
export declare function Select({ value, onChange, children, disabled, required, className, 'aria-label': label, }: {
    value: string | number;
    onChange: (event: {
        target: {
            value: string;
        };
    }) => void;
    children: ReactNode;
    disabled?: boolean;
    required?: boolean;
    className?: string;
    'aria-label'?: string;
}): import("react").JSX.Element;
