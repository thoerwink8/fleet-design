import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Dialog as Base } from '@base-ui/react/dialog';
import { Drawer as BaseDrawer } from '@base-ui/react/drawer';
import { X } from 'lucide-react';
import { Button } from './button.js';
import { cn } from './cn.js';
import { useIsMobile } from './use-mobile.js';
const scrim = 'fixed inset-0 z-60 bg-night-2/35 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0';
const surface = 'fixed z-61 flex flex-col bg-card text-card-foreground shadow-lg outline-none';
export const Dialog = Base.Root;
export const DialogTrigger = Base.Trigger;
export const DialogClose = Base.Close;
export function DialogTitle({ className, ...props }) {
    return _jsx(Base.Title, { className: cn('m-0 text-base leading-normal font-semibold text-foreground', className), ...props });
}
export function DialogDescription({ className, ...props }) {
    return _jsx(Base.Description, { className: cn('m-0 text-xs text-muted-foreground', className), ...props });
}
/** The close button in a panel's top corner. */
export function CloseButton() {
    return (_jsx(Base.Close, { render: _jsx(Button, { variant: "ghost", size: "icon", "aria-label": "\u5173\u95ED" }), children: _jsx(X, {}) }));
}
/**
 * The window itself. With `header` it is a large one (full screen on a phone) with a title bar and a close button;
 * without, it is a bare surface that the caller sizes and fills.
 */
export function DialogContent({ className, header, children, ...props }) {
    const large = header !== undefined;
    return (_jsxs(Base.Portal, { children: [_jsx(Base.Backdrop, { className: scrim }), _jsxs(Base.Popup, { "data-slot": "dialog", className: cn(surface, 'transition-[opacity,transform] duration-150 data-ending-style:scale-97 data-ending-style:opacity-0 data-starting-style:scale-97 data-starting-style:opacity-0', large
                    ? 'inset-0 md:inset-auto md:top-1/2 md:left-1/2 md:max-h-[calc(100dvh-48px)] md:w-[calc(100%-48px)] md:max-w-310 md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-2xl'
                    : 'top-1/2 left-1/2 max-h-[calc(100dvh-48px)] w-[min(520px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl', className), ...props, children: [large && (_jsxs("div", { "data-slot": "dialog-header", className: "flex min-h-14 shrink-0 items-center gap-3 border-b border-border px-4 py-2 md:px-5", children: [_jsx("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2", children: header }), _jsx(CloseButton, {})] })), children] })] }));
}
/** Comes up from the bottom of a phone and can be swiped away. */
export function Drawer({ open, onOpenChange, title, desc, children, footer, className }) {
    return (_jsx(BaseDrawer.Root, { open: open, onOpenChange: onOpenChange, swipeDirection: "down", children: _jsxs(BaseDrawer.Portal, { children: [_jsx(BaseDrawer.Backdrop, { className: scrim }), _jsx(BaseDrawer.Viewport, { className: "fixed inset-0 z-61 flex items-end", children: _jsxs(BaseDrawer.Popup, { "data-slot": "drawer", className: cn('flex max-h-[88dvh] w-full [transform:translateY(var(--drawer-swipe-movement-y,0px))] flex-col rounded-t-2xl border-t border-border bg-card text-card-foreground shadow-lg outline-none transition-[translate,transform] duration-200 data-ending-style:translate-y-full data-starting-style:translate-y-full data-swiping:transition-none', className), children: [_jsx("div", { "aria-hidden": "true", className: "mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-input" }), _jsxs("div", { "data-slot": "drawer-header", className: "border-b border-border px-4 pt-2 pb-3", children: [_jsx(BaseDrawer.Title, { className: "m-0 text-base leading-normal font-semibold", children: title }), desc ? _jsx("div", { className: "mt-0.5 text-xs text-muted-foreground", children: desc }) : null] }), _jsx(BaseDrawer.Content, { className: "min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3", children: children }), footer ? (_jsx("div", { className: "flex flex-wrap items-center justify-end gap-2 border-t border-border px-4 py-3 pb-[max(12px,env(safe-area-inset-bottom))]", children: footer })) : (_jsx("div", { className: "h-[env(safe-area-inset-bottom)] shrink-0" }))] }) })] }) }));
}
/** A side panel on a computer, a bottom drawer on a phone. `side="left"` is a menu and stays on the left. */
export function Sheet({ side = 'right', wide, ...p }) {
    const mobile = useIsMobile();
    if (mobile && side === 'right')
        return _jsx(Drawer, { ...p });
    return (_jsx(Base.Root, { open: p.open, onOpenChange: p.onOpenChange, children: _jsxs(Base.Portal, { children: [_jsx(Base.Backdrop, { className: scrim }), _jsxs(Base.Popup, { "data-slot": "sheet", className: cn(surface, 'inset-y-0 w-full transition-[opacity,translate] duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0', side === 'right'
                        ? cn('right-0 border-l border-border data-ending-style:translate-x-full data-starting-style:translate-x-full', wide ? 'sm:max-w-180' : 'sm:max-w-120')
                        : 'left-0 w-70 max-w-[86vw] border-r border-border data-ending-style:-translate-x-full data-starting-style:-translate-x-full', p.className), children: [_jsxs("div", { "data-slot": "sheet-header", className: "flex items-start gap-3 border-b border-border px-5 py-4", children: [_jsxs("div", { className: "min-w-0 flex-1", children: [_jsx(DialogTitle, { children: p.title }), p.desc ? _jsx("div", { className: "mt-0.5 text-xs text-muted-foreground", children: p.desc }) : null] }), _jsx(CloseButton, {})] }), _jsx("div", { className: "min-h-0 flex-1 overflow-y-auto px-5 py-4", children: p.children }), p.footer ? (_jsx("div", { "data-slot": "sheet-footer", className: "flex items-center justify-end gap-2 border-t border-border px-5 py-3", children: p.footer })) : null] })] }) }));
}
