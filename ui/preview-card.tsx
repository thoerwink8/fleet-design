import { PreviewCard as Base } from '@base-ui/react/preview-card';
import type { ReactNode } from 'react';
import { cn } from './cn.js';

/** A small card about where a link goes, shown on hover or keyboard focus. Never the only way to reach anything. */
export const PreviewCard = Base.Root;

/** One card for many links: make a handle, give it to `PreviewCard` and to each trigger with its `payload`. */
export const createPreviewCardHandle = Base.createHandle;

/** The link itself. */
export const PreviewCardTrigger = Base.Trigger;

export function PreviewCardContent({
  side = 'bottom',
  align = 'center',
  sideOffset = 8,
  bare = false,
  className,
  children,
}: {
  side?: 'top' | 'bottom' | 'left' | 'right';
  align?: 'start' | 'center' | 'end';
  sideOffset?: number;
  /** No look of its own: `className` is the whole look. */
  bare?: boolean;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <Base.Portal>
      <Base.Positioner className="z-80 outline-none" side={side} align={align} sideOffset={sideOffset} collisionPadding={12}>
        <Base.Popup
          data-slot="preview-card"
          className={cn(
            !bare &&
              'w-80 max-w-(--available-width) origin-(--transform-origin) rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg outline-none transition-[opacity,transform] duration-100 data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0',
            className,
          )}
        >
          {children}
        </Base.Popup>
      </Base.Positioner>
    </Base.Portal>
  );
}
