import { Tabs as Base } from '@base-ui/react/tabs';
import type { ComponentProps, ReactNode } from 'react';
/**
 * Sections of one place, one shown at a time. A choice of view or filter is `Segmented` or `Chips`.
 * `orientation="vertical"` puts the list down the left side.
 */
export declare function Tabs({ className, onValueChange, ...props }: Omit<ComponentProps<typeof Base.Root>, 'className' | 'onValueChange'> & {
    className?: string;
    onValueChange?: (value: string) => void;
}): import("react").JSX.Element;
export declare function TabsList({ className, extra, children }: {
    className?: string;
    extra?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function TabsTrigger({ className, ...props }: Omit<ComponentProps<typeof Base.Tab>, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
export declare function TabsContent({ className, ...props }: Omit<ComponentProps<typeof Base.Panel>, 'className'> & {
    className?: string;
}): import("react").JSX.Element;
