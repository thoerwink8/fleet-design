import { AlertDialog } from '@base-ui/react/alert-dialog';
import { useSyncExternalStore } from 'react';
import { Button } from './button.js';

type Ask = { text: string; yes: string; danger: boolean; done: (ok: boolean) => void };
let now: Ask | null = null;
const subs = new Set<() => void>();
const put = (next: Ask | null) => {
  now = next;
  for (const f of subs) f();
};
const subscribe = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};

/** Ask before doing: `await ask('Delete this token?', 'Delete', true)`. The first line is the title, the rest explains. */
export function ask(text: string, yes = '确定', danger = false): Promise<boolean> {
  now?.done(false);
  return new Promise((done) => put({ text, yes, danger, done }));
}

const fade = 'transition-[opacity,transform] duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0';

/** Mount once, at the root of the app. */
export function AskHost() {
  const x = useSyncExternalStore(
    subscribe,
    () => now,
    () => null,
  );
  const end = (ok: boolean) => {
    x?.done(ok);
    put(null);
  };
  const [title, ...rest] = (x?.text ?? '').split('\n').filter(Boolean);
  return (
    <AlertDialog.Root
      open={!!x}
      onOpenChange={(open) => {
        if (!open) end(false);
      }}
    >
      <AlertDialog.Portal>
        <AlertDialog.Backdrop className={`fixed inset-0 z-90 bg-night-2/35 ${fade}`} />
        <AlertDialog.Popup
          data-slot="ask"
          className={`fixed top-1/2 left-1/2 z-91 w-[min(430px,calc(100vw-32px))] -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-card p-6 shadow-lg outline-none data-ending-style:scale-97 data-starting-style:scale-97 ${fade}`}
        >
          <AlertDialog.Title className="m-0 text-base leading-normal font-semibold text-foreground">{title}</AlertDialog.Title>
          {rest.length > 0 && (
            <AlertDialog.Description className="mt-2 mb-0 text-sm leading-[1.7] whitespace-pre-wrap text-foreground-2">
              {rest.join('\n')}
            </AlertDialog.Description>
          )}
          <div className="mt-5.5 flex justify-end gap-2.5">
            <AlertDialog.Close render={<Button variant="outline" />}>先不</AlertDialog.Close>
            <Button variant={x?.danger ? 'destructive' : 'default'} onClick={() => end(true)}>
              {x?.yes}
            </Button>
          </div>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
