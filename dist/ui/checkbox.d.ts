import { type ComponentProps } from 'react';
/** The native box (theme.css draws it) with a controlled, three-state `checked`. */
export declare function Checkbox({ checked, onCheckedChange, className, ...props }: Omit<ComponentProps<'input'>, 'checked' | 'type' | 'ref'> & {
    checked?: boolean | 'indeterminate';
    onCheckedChange?: (checked: boolean) => void;
}): import("react").JSX.Element;
/**
 * On or off, taking effect at once. A plain button, so a `label` around it just works. Without words beside it,
 * give it an `aria-label`.
 */
export declare function Switch({ checked, onCheckedChange, className, onClick, ...props }: Omit<ComponentProps<'button'>, 'type' | 'role' | 'onChange'> & {
    checked: boolean;
    onCheckedChange?: (checked: boolean) => void;
}): import("react").JSX.Element;
