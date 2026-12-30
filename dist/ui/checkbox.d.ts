import { Switch as Base } from '@base-ui/react/switch';
import { type ComponentProps } from 'react';
/** The native box (theme.css draws it) with a controlled, three-state `checked`. */
export declare function Checkbox({ checked, onCheckedChange, className, ...props }: Omit<ComponentProps<'input'>, 'checked' | 'type' | 'ref'> & {
    checked?: boolean | 'indeterminate';
    onCheckedChange?: (checked: boolean) => void;
}): import("react").JSX.Element;
/** On or off, taking effect at once. Without words beside it, give it an `aria-label`. */
export declare function Switch({ className, ...props }: Omit<ComponentProps<typeof Base.Root>, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
