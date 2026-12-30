import { Tabs as Base } from '@base-ui/react/tabs';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from './cn.js';

/**
 * Sections of one place, one shown at a time. A choice of view or filter is `Segmented` or `Chips`.
 * `orientation="vertical"` puts the list down the left side.
 */
export function Tabs({
  className,
  onValueChange,
  ...props
}: Omit<ComponentProps<typeof Base.Root>, 'className' | 'onValueChange'> & {
  className?: string;
  onValueChange?: (value: string) => void;
}) {
  return (
    <Base.Root
      data-slot="tabs"
      className={cn('flex flex-col data-vertical:flex-row data-vertical:gap-4', className)}
      {...(onValueChange ? { onValueChange: (v: unknown) => onValueChange(String(v)) } : {})}
      {...props}
    />
  );
}

export function TabsList({ className, extra, children }: { className?: string; extra?: ReactNode; children: ReactNode }) {
  return (
    <div
      data-slot="tabs-bar"
      className={cn(
        'flex items-center gap-4 border-b border-border has-[>[data-orientation=vertical]]:shrink-0 has-[>[data-orientation=vertical]]:flex-col has-[>[data-orientation=vertical]]:items-stretch has-[>[data-orientation=vertical]]:border-r has-[>[data-orientation=vertical]]:border-b-0',
        className,
      )}
    >
      <Base.List
        data-slot="tabs-list"
        className="-mb-px flex min-w-0 flex-1 items-center gap-6 overflow-x-auto [scrollbar-width:none] data-vertical:-mr-px data-vertical:mb-0 data-vertical:flex-col data-vertical:items-stretch data-vertical:gap-1 data-vertical:overflow-x-visible"
      >
        {children}
      </Base.List>
      {extra ? <div className="flex shrink-0 items-center gap-2">{extra}</div> : null}
    </div>
  );
}

export function TabsTrigger({ className, ...props }: Omit<ComponentProps<typeof Base.Tab>, 'className'> & { className?: string }) {
  return (
    <Base.Tab
      data-slot="tabs-trigger"
      className={cn(
        'inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 border-0 border-b-2 border-transparent bg-transparent p-0 text-sm whitespace-nowrap text-foreground-2 transition-colors outline-none hover:text-foreground focus-visible:text-primary data-active:border-primary data-active:font-medium data-active:text-primary data-vertical:border-r-2 data-vertical:border-b-0 data-vertical:pr-4',
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: Omit<ComponentProps<typeof Base.Panel>, 'className'> & { className?: string }) {
  return <Base.Panel data-slot="tabs-content" className={cn('outline-none', className)} {...props} />;
}
