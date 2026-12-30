type Options = {
    duration?: number;
    action?: {
        label: string;
        onClick: () => void;
    };
};
/** A short word about what just happened: `toast('Saved')`, `toast.error(message)`. Mount `<Toaster/>` once. */
export declare const toast: ((text: string, options?: Options) => string) & {
    success: (text: string, options?: Options) => string;
    error: (text: string, options?: Options) => string;
};
export declare function Toaster(): import("react").JSX.Element;
export {};
