import { Tooltip as Base } from '@base-ui/react/tooltip';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { cn } from './cn.js';

export const TooltipProvider = Base.Provider;
export const Tooltip = Base.Root;

export function TooltipTrigger({ delay = 200, ...props }: ComponentProps<typeof Base.Trigger>) {
  return <Base.Trigger delay={delay} {...props} />;
}

export function TooltipContent({
  side = 'top',
  sideOffset = 6,
  className,
  children,
}: {
  side?: 'top' | 'bottom' | 'left' | 'right';
  sideOffset?: number;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Base.Portal>
      <Base.Positioner className="z-95" side={side} sideOffset={sideOffset} collisionPadding={12}>
        <Base.Popup
          data-slot="tooltip"
          className={cn(
            'max-w-[min(320px,calc(100vw-24px))] rounded-lg bg-night-2 px-2.5 py-1.5 text-caption leading-normal break-words whitespace-pre-line text-card transition-opacity duration-100 data-ending-style:opacity-0 data-starting-style:opacity-0',
            className,
          )}
        >
          {children}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}

/**
 * A tip on one element, for rich content; a plain string can simply be a `title` (see `Tips`).
 * `wrap` is for a child that may be disabled: a disabled button gets no pointer events.
 */
export function Tip({
  tip,
  children,
  side = 'top',
  wrap = false,
  className,
}: {
  tip?: ReactNode;
  children: ReactElement;
  side?: 'top' | 'bottom' | 'left' | 'right';
  wrap?: boolean;
  className?: string;
}) {
  if (tip === undefined || tip === null || tip === '' || tip === false) return children;
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          wrap ? (
            // biome-ignore lint/a11y/noNoninteractiveTabindex: the wrapper stands in for a disabled control
            <span className={cn('inline-flex', className)} tabIndex={0}>
              {children}
            </span>
          ) : (
            children
          )
        }
      />
      <TooltipContent side={side}>{tip}</TooltipContent>
    </Tooltip>
  );
}
