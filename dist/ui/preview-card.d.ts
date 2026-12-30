import { PreviewCard as Base } from '@base-ui/react/preview-card';
import type { ReactNode } from 'react';
/** A small card about where a link goes, shown on hover or keyboard focus. Never the only way to reach anything. */
export declare const PreviewCard: <Payload>(props: Base.Root.Props<Payload>) => React.JSX.Element;
/** One card for many links: make a handle, give it to `PreviewCard` and to each trigger with its `payload`. */
export declare const createPreviewCardHandle: typeof Base.createHandle;
/** The link itself. */
export declare const PreviewCardTrigger: Base.Trigger;
export declare function PreviewCardContent({ side, align, sideOffset, bare, className, children, }: {
    side?: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
    sideOffset?: number;
    /** No look of its own: `className` is the whole look. */
    bare?: boolean;
    className?: string;
    children?: ReactNode;
}): import("react").JSX.Element;
