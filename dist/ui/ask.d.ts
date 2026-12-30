/** Ask before doing: `await ask('Delete this token?', 'Delete', true)`. The first line is the title, the rest explains. */
export declare function ask(text: string, yes?: string, danger?: boolean): Promise<boolean>;
/** Mount once, at the root of the app. */
export declare function AskHost(): import("react").JSX.Element;
