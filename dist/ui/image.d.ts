import { type ComponentProps } from 'react';
/**
 * A picture that holds its place while it loads and says so when it cannot be read. It is the `img` itself with no box
 * around it, so the page's sizes apply to it; one with no size of its own waits as a square. Leave `src` empty while
 * the address is still being fetched.
 */
export declare function Img({ src, alt, title, onLoad, onError, ...props }: Omit<ComponentProps<'img'>, 'src'> & {
    src?: string | undefined;
}): import("react").JSX.Element;
/**
 * The same for a film: it waits until its first frame can be shown. With `preload="none"` nothing of the film is
 * fetched, so what it waits for is the cover.
 */
export declare function Video({ src, poster, preload, title, onLoadedData, onError, ...props }: Omit<ComponentProps<'video'>, 'src'> & {
    src?: string | undefined;
}): import("react").JSX.Element;
