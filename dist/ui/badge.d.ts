import { type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
/** A short state tag. Colour says good or bad, never which kind. */
export declare const badgeVariants: (props?: ({
    variant?: "bad" | "default" | "down" | "gold" | "ok" | "outline" | "primary" | "solid" | "up" | "warn" | null | undefined;
    size?: "default" | "sm" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
/** `dot` puts a round mark in front; pass a colour to set it apart from the words. */
export declare function Badge({ className, variant, size, dot, children, ...props }: ComponentProps<'span'> & VariantProps<typeof badgeVariants> & {
    dot?: boolean | string;
}): import("react").JSX.Element;
