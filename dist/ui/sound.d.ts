/** An audio preview bar, written like a native audio element. */
export declare function Sound({ src, preload, onError, className, 'aria-label': label, }: {
    src: string;
    preload?: 'none' | 'metadata';
    onError?: () => void;
    className?: string;
    'aria-label'?: string;
}): import("react").JSX.Element;
