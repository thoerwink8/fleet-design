import { type ReactNode } from 'react';
export type Option = {
    value: string;
    label: ReactNode;
    /** Plain words to search and highlight; not needed when `label` is a string. */
    text?: string;
    /** More words that find it (a code, an alias); never shown. */
    keywords?: string;
    disabled?: boolean;
    /** Small grey words at the right. */
    hint?: ReactNode;
};
export type Group = {
    label?: ReactNode;
    options: readonly Option[];
};
/** How well an option answers what was typed: higher is better, `hl` marks the matched characters, `null` is no. */
export type Match = (plain: string, extra: string, query: string) => {
    score: number;
    hl: number[];
} | null;
/** Contiguous text first, then the extra words, then the letters in order. */
export declare const match: Match;
/**
 * A list you type into: the body of a searchable drop-down and of a jump-to box. Up and down choose, Enter picks.
 * With something typed the matches become one list, best first; `filtered` says the caller already did that.
 */
export declare function SearchList({ groups, value, onPick, query, onQueryChange, search, filtered, match: find, placeholder, empty, right, autoFocus, className, 'aria-label': label, }: {
    groups: readonly Group[];
    value?: string;
    onPick: (value: string) => void;
    query?: string;
    onQueryChange?: (query: string) => void;
    search?: boolean;
    filtered?: boolean;
    match?: Match;
    placeholder?: string;
    empty?: ReactNode;
    right?: ReactNode;
    autoFocus?: boolean;
    className?: string;
    'aria-label': string;
}): import("react").JSX.Element;
