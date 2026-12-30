import { Dialog as Base } from '@base-ui/react/dialog';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { X } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { Button } from './button.js';
import { cn } from './cn.js';
import { useIsMobile } from './use-mobile.js';

const scrim = 'fixed inset-0 z-60 bg-night-2/35 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0';
const surface = 'fixed z-61 flex flex-col bg-card text-card-foreground shadow-lg outline-none';

export const Dialog = Base.Root;
export const DialogTrigger = Base.Trigger;
export const DialogClose = Base.Close;

export function DialogTitle({ className, ...props }: Omit<ComponentProps<typeof Base.Title>, 'className'> & { className?: string }) {
  return <Base.Title className={cn('m-0 text-base leading-normal font-semibold text-foreground', className)} {...props} />;
}

export function DialogDescription({
  className,
  ...props
}: Omit<ComponentProps<typeof Base.Description>, 'className'> & { className?: string }) {
  return <Base.Description className={cn('m-0 text-xs text-muted-foreground', className)} {...props} />;
}

/** The close button in a panel's top corner. */
export function CloseButton() {
  return (
    <Base.Close render={<Button variant="ghost" size="icon" aria-label="关闭" />}>
      <X />
    </Base.Close>
  );
}

/**
 * The window itself. With `header` it is a large one (full screen on a phone) with a title bar and a close button;
 * without, it is a bare surface that the caller sizes and fills.
 */
export function DialogContent({
  className,
  header,
  children,
  ...props
}: Omit<ComponentProps<typeof Base.Popup>, 'className'> & { className?: string; header?: ReactNode; children?: ReactNode }) {
  const large = header !== undefined;
  return (
    <Base.Portal>
      <Base.Backdrop className={scrim} />
      <Base.Popup
        data-slot="dialog"
        className={cn(
          surface,
          'transition-[opacity,transform] duration-150 data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0',
          large
            ? 'inset-0 md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[calc(100dvh-48px)] md:w-[calc(100%-48px)] md:max-w-310 md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl'
            : 'top-1/2 left-1/2 max-h-[calc(100dvh-48px)] w-[min(520px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl',
          className,
        )}
        {...props}
      >
        {large && (
          <div data-slot="dialog-header" className="flex min-h-14 shrink-0 items-center gap-3 border-b border-border px-4 py-2 md:px-5">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2">{header}</div>
            <CloseButton />
          </div>
        )}
        {children}
      </Base.Popup>
    </Base.Portal>
  );
}

type PanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: ReactNode;
  desc?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
};

/** Comes up from the bottom of a phone and can be swiped away. */
export function Drawer({ open, onOpenChange, title, desc, children, footer, className }: PanelProps) {
  return (
    <BaseDrawer.Root open={open} onOpenChange={onOpenChange} swipeDirection="down">
      <BaseDrawer.Portal>
        <BaseDrawer.Backdrop className={scrim} />
        <BaseDrawer.Viewport className="fixed inset-0 z-61 flex items-end">
          <BaseDrawer.Popup
            data-slot="drawer"
            className={cn(
              'flex max-h-[88dvh] w-full [transform:translateY(var(--drawer-swipe-movement-y,0px))] flex-col rounded-t-2xl border-t border-border bg-card text-card-foreground shadow-lg outline-none transition-[translate,transform] duration-200 data-ending-style:translate-y-full data-starting-style:translate-y-full data-swiping:transition-none',
              className,
            )}
          >
            <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-input" />
            <div data-slot="drawer-header" className="border-b border-border px-4 pt-2 pb-3">
              <BaseDrawer.Title className="m-0 text-base leading-normal font-semibold">{title}</BaseDrawer.Title>
              {desc ? <div className="mt-0.5 text-xs text-muted-foreground">{desc}</div> : null}
            </div>
            <BaseDrawer.Content className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3">{children}</BaseDrawer.Content>
            {footer ? (
              <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]">
                {footer}
              </div>
            ) : (
              <div className="h-[env(safe-area-inset-bottom)] shrink-0" />
            )}
          </BaseDrawer.Popup>
        </BaseDrawer.Viewport>
      </BaseDrawer.Portal>
    </BaseDrawer.Root>
  );
}

/** A side panel on a computer, a bottom drawer on a phone. `side="left"` is a menu and stays on the left. */
export function Sheet({ side = 'right', wide, ...p }: PanelProps & { side?: 'right' | 'left'; wide?: boolean }) {
  const mobile = useIsMobile();
  if (mobile && side === 'right') return <Drawer {...p} />;
  return (
    <Base.Root open={p.open} onOpenChange={p.onOpenChange}>
      <Base.Portal>
        <Base.Backdrop className={scrim} />
        <Base.Popup
          data-slot="sheet"
          className={cn(
            surface,
            'inset-y-0 w-full transition-[opacity,translate] duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0',
            side === 'right'
              ? cn(
                  'right-0 border-l border-border data-ending-style:translate-x-full data-starting-style:translate-x-full',
                  wide ? 'sm:max-w-180' : 'sm:max-w-120',
                )
              : 'left-0 w-70 max-w-[86vw] border-r border-border data-ending-style:-translate-x-full data-starting-style:-translate-x-full',
            p.className,
          )}
        >
          <div data-slot="sheet-header" className="flex items-start gap-3 border-b border-border px-5 py-4">
            <div className="min-w-0 flex-1">
              <DialogTitle>{p.title}</DialogTitle>
              {p.desc ? <div className="mt-0.5 text-xs text-muted-foreground">{p.desc}</div> : null}
            </div>
            <CloseButton />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{p.children}</div>
          {p.footer ? (
            <div data-slot="sheet-footer" className="flex items-center justify-end gap-2 border-t border-border px-5 py-3">
              {p.footer}
            </div>
          ) : null}
        </Base.Popup>
      </Base.Portal>
    </Base.Root>
  );
}
