import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// The added type size must be registered, or it is read as a colour and pushes the real text colour out.
const merge = extendTailwindMerge({ extend: { classGroups: { 'font-size': [{ text: ['caption'] }] } } });

/** Joins class names; a later class wins over an earlier one. */
export const cn = (...parts: ClassValue[]) => merge(clsx(parts));
