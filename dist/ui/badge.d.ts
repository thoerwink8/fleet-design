import { type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
/** A short state tag. Colour says good or bad, never which kind. */
export declare const badgeVariants: (props?: ({
    variant?: "bad" | "default" | "ok" | "primary" | "warn" | null | undefined;
} & import("class-variance-authority/types").ClassProp) | undefined) => string;
export declare function Badge({ className, variant, ...props }: ComponentProps<'span'> & VariantProps<typeof badgeVariants>): import("react").JSX.Element;
