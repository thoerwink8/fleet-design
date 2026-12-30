import { Toast as Base } from '@base-ui/react/toast';
import { cn } from './cn.js';

type Options = { duration?: number; action?: { label: string; onClick: () => void } };
type Kind = 'plain' | 'success' | 'error';

const manager = Base.createToastManager();

function add(kind: Kind, text: string, options: Options = {}): string {
  const id: string = manager.add({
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
export const toast = Object.assign((text: string, options?: Options) => add('plain', text, options), {
  success: (text: string, options?: Options) => add('success', text, options),
  error: (text: string, options?: Options) => add('error', text, options),
});

function List() {
  const { toasts } = Base.useToastManager();
  return (
    <Base.Portal>
      <Base.Viewport className="fixed bottom-6 left-1/2 z-93 flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 flex-col items-center gap-2 max-md:bottom-18">
        {toasts.map((t) => (
          <Base.Root
            key={t.id}
            toast={t}
            data-slot="toast"
            className={cn(
              'flex items-center gap-3 rounded-lg bg-night-2 px-4 py-2.5 text-sm text-card shadow-lg transition-opacity duration-150 data-ending-style:opacity-0 data-limited:hidden data-starting-style:opacity-0',
              t.type === 'error' && 'bg-destructive text-white',
            )}
          >
            <Base.Title className="m-0 text-sm font-normal" />
            {t.actionProps && (
              <Base.Action className="cursor-pointer rounded-md border-0 bg-card/15 px-2.5 py-1 text-caption font-medium text-inherit" />
            )}
          </Base.Root>
        ))}
      </Base.Viewport>
    </Base.Portal>
  );
}

export function Toaster() {
  return (
    <Base.Provider toastManager={manager} limit={3}>
      <List />
    </Base.Provider>
  );
}
