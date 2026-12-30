import { type VariantProps } from 'class-variance-authority';
import type { ComponentProps, Ref } from 'react';
/** `default` once per page, `outline` for ordinary actions, `text` inside a line, `ghost` around an icon. */
export declare const buttonVariants: (props?: ({
    variant?: "default" | "destructive" | "ghost" | "outline" | "secondary" | "text" | null | undefined;
    size?: "default" | "icon" | "inline" | "lg" | "sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type ButtonLook = VariantProps<typeof buttonVariants>;
export declare function Button({ className, variant, size, ...props }: Omit<ComponentProps<'button'>, 'ref'> & ButtonLook & {
    ref?: Ref<HTMLButtonElement>;
}): import("react").JSX.Element;
/** Something that goes to another page is a link that looks like a button. */
export declare function ButtonLink({ className, variant, size, children, ...props }: ComponentProps<'a'> & ButtonLook): import("react").JSX.Element;
