import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Toast as Base } from '@base-ui/react/toast';
import { cn } from './cn.js';
const manager = Base.createToastManager();
function add(kind, text, options = {}) {
    const id = manager.add({
        title: text,
        type: kind,
        priority: kind === 'error' ? 'high' : 'low',
        timeout: options.duration ?? (options.action ? 8000 : 4000),
        ...(options.action
            ? {
                actionProps: {
                    children: options.action.label,
                    onClick: () => {
                        options.action?.onClick();
                        manager.close(id);
                    },
                },
            }
            : {}),
    });
    return id;
}
/** A short word about what just happened: `toast('Saved')`, `toast.error(message)`. Mount `<Toaster/>` once. */
export const toast = Object.assign((text, options) => add('plain', text, options), {
    success: (text, options) => add('success', text, options),
    error: (text, options) => add('error', text, options),
});
function List() {
    const { toasts } = Base.useToastManager();
    return (_jsx(Base.Portal, { children: _jsx(Base.Viewport, { className: "fixed bottom-6 left-1/2 z-93 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 flex-col items-center gap-2 max-md:bottom-18", children: toasts.map((t) => (_jsxs(Base.Root, { toast: t, "data-slot": "toast", className: cn('flex items-center gap-3 rounded-lg bg-night-2 px-4 py-2.5 text-sm text-card shadow-lg transition-opacity duration-150 data-ending-style:opacity-0 data-limited:hidden data-starting-style:opacity-0', t.type === 'error' && 'bg-destructive text-white'), children: [_jsx(Base.Title, { className: "m-0 text-sm font-normal" }), t.actionProps && (_jsx(Base.Action, { className: "cursor-pointer rounded-md border-0 bg-card/15 px-2.5 py-1 text-caption font-medium text-inherit" }))] }, t.id))) }) }));
}
export function Toaster() {
    return (_jsx(Base.Provider, { toastManager: manager, limit: 3, children: _jsx(List, {}) }));
}
