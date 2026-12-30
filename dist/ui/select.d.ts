import { type ReactNode } from 'react';
import { type Group, type Match, type Option } from './search.js';
export type { Group as SelectGroup, Option as SelectOption } from './search.js';
type Props = {
    value: string | number;
    onValueChange?: (value: string) => void;
    /** The same news in the shape a native `select` gives it. */
    onChange?: (event: {
        target: {
            value: string;
        };
    }) => void;
    /** Write the choices as `option` / `optgroup` children, or pass `options` or `groups`. */
    children?: ReactNode;
    options?: readonly Option[];
    groups?: readonly Group[];
    /** A box to type in, above the list; on a phone the list comes up from the bottom. */
    searchable?: boolean;
    /** How typing finds things; pass one that knows more (pinyin, codes) than plain text. */
    match?: Match;
    /** Called when the list opens, to load what `match` needs; the list is redrawn once it settles. */
    onOpen?: () => unknown;
    placeholder?: string;
    searchPlaceholder?: string;
    size?: 'default' | 'sm';
    disabled?: boolean;
    required?: boolean;
    className?: string;
    'aria-label'?: string;
};
/**
 * A drop-down with its own popup. A page that needs it wider or lighter sets `--select-min` / `--select-weight`.
 */
export declare function Select({ value, onValueChange, onChange, children, options, groups, searchable, match, onOpen, placeholder, searchPlaceholder, size, disabled, required, className, 'aria-label': label, }: Props): import("react").JSX.Element;
