import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from './cn.js';

/** A short state tag. Colour says good or bad, never which kind. */
export const badgeVariants = cva(
  'inline-flex h-5.5 w-fit shrink-0 items-center gap-1 rounded-md px-2 text-xs font-medium whitespace-nowrap not-italic [&>svg]:size-3',
  {
    variants: {
      variant: {
        default: 'bg-muted text-foreground-2',
        primary: 'bg-primary-soft text-primary',
        ok: 'bg-ok-soft text-ok',
        warn: 'bg-warn-soft text-warn',
        bad: 'bg-bad-soft text-destructive',
        up: 'bg-up-soft text-up',
        down: 'bg-down-soft text-down',
        gold: 'border border-gold-line bg-gold-soft text-gold',
        outline: 'border border-input bg-transparent text-foreground-2',
        solid: 'bg-primary text-primary-foreground',
      },
      size: { default: '', sm: 'h-5 px-1.5' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants> & { dot?: boolean | string };

/**
 * `dot` puts a round mark in front; pass a colour to set it apart from the words. With `onClick` it is a button,
 * for a tag that opens something.
 */
export function Badge({ className, variant, size, dot, children, ...props }: BadgeProps) {
  const Root = (props.onClick ? 'button' : 'span') as 'span';
  return (
    <Root
      data-slot="badge"
      className={cn(
        badgeVariants({ variant, size }),
        props.onClick && 'cursor-pointer outline-none hover:brightness-95 focus-visible:ring-3 focus-visible:ring-ring/30',
        className,
      )}
      {...(props.onClick ? { type: 'button' } : {})}
      {...props}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-current"
          {...(typeof dot === 'string' ? { style: { background: dot } } : {})}
        />
      ) : null}
      {children}
    </Root>
  );
}
