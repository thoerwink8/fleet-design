import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { AlertDialog } from '@base-ui/react/alert-dialog';
import { useSyncExternalStore } from 'react';
import { Button } from './button.js';
let now = null;
const subs = new Set();
const put = (next) => {
    now = next;
    for (const f of subs)
        f();
};
const subscribe = (f) => {
    subs.add(f);
    return () => void subs.delete(f);
};
/** Ask before doing: `await ask('Delete this token?', 'Delete', true)`. The first line is the title, the rest explains. */
export function ask(text, yes = '确定', danger = false) {
    now?.done(false);
    return new Promise((done) => put({ text, yes, danger, done }));
}
const fade = 'transition-[opacity,transform] duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0';
/** Mount once, at the root of the app. */
export function AskHost() {
    const x = useSyncExternalStore(subscribe, () => now, () => null);
    const end = (ok) => {
        x?.done(ok);
        put(null);
    };
    const [title, ...rest] = (x?.text ?? '').split('\n').filter(Boolean);
    return (_jsx(AlertDialog.Root, { open: !!x, onOpenChange: (open) => {
            if (!open)
                end(false);
        }, children: _jsxs(AlertDialog.Portal, { children: [_jsx(AlertDialog.Backdrop, { className: `fixed inset-0 z-90 bg-night-2/35 ${fade}` }), _jsxs(AlertDialog.Popup, { "data-slot": "ask", className: `fixed top-1/2 left-1/2 z-91 w-[min(430px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-card p-6 shadow-lg outline-none data-ending-style:scale-97 data-starting-style:scale-97 ${fade}`, children: [_jsx(AlertDialog.Title, { className: "m-0 text-base leading-normal font-semibold text-foreground", children: title }), rest.length > 0 && (_jsx(AlertDialog.Description, { className: "mt-2 mb-0 text-sm leading-[1.7] whitespace-pre-wrap text-foreground-2", children: rest.join('\n') })), _jsxs("div", { className: "mt-5.5 flex justify-end gap-2.5", children: [_jsx(AlertDialog.Close, { render: _jsx(Button, { variant: "outline" }), children: "\u5148\u4E0D" }), _jsx(Button, { variant: x?.danger ? 'destructive' : 'default', onClick: () => end(true), children: x?.yes })] })] })] }) }));
}
