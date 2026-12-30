import { type VariantProps } from 'class-variance-authority';
import type { ComponentProps, ReactElement, Ref } from 'react';
/** `default` once per page, `outline` for ordinary actions, `text` inside a line, `ghost` around an icon,
 *
 * `bare` has no look at all, for something the page lays out itself: a whole list or table row, a tab, or a hot
 * spot placed over a picture (`className="absolute …"`, wrapped in `Tip` when it needs a tip).
 * `card` is a tile that can be chosen: give it `aria-pressed` (or `role` with `aria-checked`).
 * `term` is a word inside a sentence that opens its explanation, for example as a `PopoverTrigger`. */
export declare const buttonVariants: (props?: ({
    variant?: "bare" | "card" | "danger" | "default" | "destructive" | "ghost" | "outline" | "secondary" | "term" | "text" | null | undefined;
    size?: "default" | "icon" | "icon-lg" | "icon-xs" | "inline" | "lg" | "sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export type ButtonLook = VariantProps<typeof buttonVariants>;
export declare function Button({ className, variant, size, loading, disabled, children, ...props }: Omit<ComponentProps<'button'>, 'ref'> & ButtonLook & {
    loading?: boolean;
    ref?: Ref<HTMLButtonElement>;
    render?: ReactElement;
}): import("react").JSX.Element;
/** Something that goes to another page is a link that looks like a button. */
export declare function ButtonLink({ className, variant, size, children, ...props }: ComponentProps<'a'> & ButtonLook): import("react").JSX.Element;
