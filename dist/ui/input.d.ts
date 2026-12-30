import type { ComponentProps, ReactNode } from 'react';
/** Text and number boxes take their look from theme.css; these add the layout around them. */
export declare function Input({ className, ...props }: ComponentProps<'input'>): import("react").JSX.Element;
/** A search box with the magnifier inside. `wrapClassName` sizes the whole thing. */
export declare function SearchInput({ className, wrapClassName, ...props }: ComponentProps<'input'> & {
    wrapClassName?: string;
}): import("react").JSX.Element;
export declare function Textarea({ className, ...props }: ComponentProps<'textarea'>): import("react").JSX.Element;
export declare function Label({ className, ...props }: ComponentProps<'label'>): import("react").JSX.Element;
/** One line of a form: the small label above, the control below. */
export declare function Field({ label, htmlFor, children, className, }: {
    label: ReactNode;
    htmlFor?: string;
    children: ReactNode;
    className?: string;
}): import("react").JSX.Element;
