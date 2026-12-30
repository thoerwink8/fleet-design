import { Button as Base } from '@base-ui/react/button';
import { cva, type VariantProps } from 'class-variance-authority';
import { LoaderCircle } from 'lucide-react';
import type { ComponentProps, ReactElement, Ref } from 'react';
import { cn } from './cn.js';

/** `default` once per page, `outline` for ordinary actions, `text` inside a line, `ghost` around an icon,
 *
 * `bare` has no look at all, for something the page lays out itself: a whole list or table row, a tab, or a hot
 * spot placed over a picture (`className="absolute …"`, wrapped in `Tip` when it needs a tip).
 * `card` is a tile that can be chosen: give it `aria-pressed` (or `role` with `aria-checked`).
 * `term` is a word inside a sentence that opens its explanation, for example as a `PopoverTrigger`. */
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 border border-transparent font-medium whitespace-nowrap no-underline transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/30 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary-strong',
        outline: 'border-input bg-card text-foreground hover:bg-muted aria-expanded:bg-muted',
        secondary: 'bg-primary-soft text-primary hover:bg-primary-soft-2',
        ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
        destructive: 'bg-destructive text-white hover:bg-destructive/90',
        danger: 'border-destructive/30 bg-card text-destructive hover:bg-bad-soft',
        text: 'text-primary hover:underline underline-offset-4',
        bare: '',
        card: 'flex-col items-start justify-start gap-1 rounded-xl border-border bg-card p-4 text-left text-sm font-normal whitespace-normal text-foreground hover:bg-muted aria-checked:border-primary aria-checked:bg-primary-soft aria-pressed:border-primary aria-pressed:bg-primary-soft',
        term: 'inline cursor-help rounded-sm border-0 p-0 font-normal whitespace-normal underline decoration-muted-foreground decoration-dashed underline-offset-4 hover:decoration-primary',
      },
      size: {
        default: 'h-9 rounded-lg px-3.5 text-sm',
        sm: 'h-8 rounded-lg px-3 text-caption',
        lg: 'h-10 rounded-lg px-4 text-sm',
        icon: 'size-8 rounded-lg',
        'icon-lg': 'size-9 rounded-lg',
        'icon-xs': 'size-6 rounded-md',
        inline: 'h-auto rounded-sm p-0 text-caption',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

export type ButtonLook = VariantProps<typeof buttonVariants>;

// A text button sits flush with the words around it. A bare one gets no class at all, not even the shared ones:
// any of them would override the page's own layout.
const look = ({ variant, size }: ButtonLook) => (variant === 'bare' ? '' : cn(buttonVariants({ variant, size: size ?? sizeFor(variant) })));

// `card` and `term` take their size from what they hold.
const sizeFor = (variant: ButtonLook['variant']) =>
  variant === 'text' ? 'inline' : variant === 'card' || variant === 'term' ? null : 'default';

export function Button({
  className,
  variant,
  size,
  loading,
  disabled,
  children,
  ...props
}: Omit<ComponentProps<'button'>, 'ref'> & ButtonLook & { loading?: boolean; ref?: Ref<HTMLButtonElement>; render?: ReactElement }) {
  return (
    <Base
      data-slot="button"
      data-variant={variant ?? 'default'}
      className={cn(look({ variant, size }), className)}
      disabled={(disabled || loading) ?? false}
      {...(loading ? { 'aria-busy': true } : {})}
      {...props}
    >
      {loading ? <LoaderCircle className="animate-spin" aria-hidden="true" /> : null}
      {children}
    </Base>
  );
}

/** Something that goes to another page is a link that looks like a button. */
export function ButtonLink({ className, variant, size, children, ...props }: ComponentProps<'a'> & ButtonLook) {
  return (
    <a data-slot="button" data-variant={variant ?? 'default'} className={cn(look({ variant, size }), className)} {...props}>
      {children}
    </a>
  );
}
