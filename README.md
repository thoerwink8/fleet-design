# fleet-design

A shared Tailwind component kit and interface check for products that use one interface language. Behaviour comes from [Base UI](https://base-ui.com); this package owns the look.

## ui/: the Tailwind component kit

The components every project uses. Tailwind v4 classes on Base UI, tokens in one CSS file, installed as a dependency at a tag so there is no local copy to drift. A project never hand-writes a control or keeps its own copy of one: what is missing is added here, released, and picked up by raising the version.

```sh
pnpm add github:thoerwink8/fleet-design#v0.8.0 @base-ui/react lucide-react
```

```css
/* the one stylesheet entry */
@import 'tailwindcss';
@import '@fleet/design/ui/theme.css';
```

```ts
// vite.config.ts: the check runs inside every build, however it is started
import fleetUi from '@fleet/design/ui/vite';

export default defineConfig({ plugins: [react(), tailwindcss(), fleetUi()] });
```

A project that already has pages runs `pnpm exec fleet-ui-check --init` once to record them in `ui-debt.json`; the numbers may only go down. After an upgrade that adds a rule, `--init` again records only that rule. A CI job that builds needs `fetch-depth: 2` on its checkout, so there is an older record to compare with.

| Import (`@fleet/design/ui/…`) | What it is for                                                                                                                         |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `button`                      | `Button` (`loading`, `danger`, `text` inside a line), `ButtonLink`                                                                     |
| `input`                       | `Input`, `SearchInput`, `Textarea`, `Label`, `Field`                                                                                   |
| `checkbox`                    | `Checkbox` (three states), `Switch`                                                                                                    |
| `select`                      | a drop-down, from `option` children or `options` / `groups`; `searchable` adds a box to type in and becomes a bottom drawer on a phone |
| `search`                      | `SearchList`: the list you type into, for a jump-to box; `match` takes a smarter matcher (pinyin, codes)                               |
| `segmented`, `chips`          | one of a few; a filter strip that wraps (`ChipLinks` when the choice is in the address); `Chip`, a tag that can be pressed or removed  |
| `tabs`                        | sections of one place                                                                                                                  |
| `card`                        | `Card` and its parts, `Stat`, `StatGroup`                                                                                              |
| `table`                       | `Table` and its parts (`TH`, `TD`, `TR` are short names)                                                                               |
| `badge`                       | a state tag                                                                                                                            |
| `image`                       | `Img`, `Video`: a band of light crosses the space while loading and the picture comes into focus; says so when unreadable              |
| `dialog`                      | `Dialog`, `Sheet` (side panel, a drawer on a phone), `Drawer`                                                                          |
| `popover`, `tooltip`          | a floating panel; `Tip` on one element                                                                                                 |
| `ask`                         | `await ask('Delete?')`; mount `<AskHost/>` once                                                                                        |
| `toast`                       | `toast('Saved')`; mount `<Toaster/>` once                                                                                              |
| `tips`                        | mount `<Tips/>` once; every `title` attribute becomes a tip                                                                            |
| `sound`                       | audio preview bar                                                                                                                      |
| `state`                       | `Load` (read → outline, error, content), `Wait` (the outline, pick the shape), `Empty`, `Failed`, `Skeleton`                           |

Lengths in the theme are px on purpose: with rem, a browser set to a 12px default font draws every control at three quarters size.

A project's own colours for data (chart series, market phases) are new tokens in its stylesheet entry; the shared ones are changed here.

The package is not published to npm. `dist/` is committed, so installing from git needs no build step (see [Why dist/ is committed](#why-dist-is-committed)). The rules for changing this repository are in [AGENTS.md](AGENTS.md).

## Commands

| Command       | What it does                                                            |
| ------------- | ----------------------------------------------------------------------- |
| `pnpm build`  | compile `ui/` into `dist/ui/`                                           |
| `pnpm check`  | everything below                                                        |
| `pnpm smoke`  | install the packed package into an empty project and build it with Vite |
| `pnpm format` | format with Biome                                                       |

`pnpm check` runs: `dist/ui` is current; TypeScript; the cases of `fleet-ui-check`; a scan for local paths, private names and images; Biome. CI runs `pnpm check` and `pnpm smoke`.

## Why dist/ is committed

Installing from git with a `prepare` script would build on every consumer's machine: pnpm would have to fetch this repo's dev dependencies first, and recent pnpm versions do not run dependency build scripts until the consumer approves them. Committing `dist/` keeps installation a plain file copy on Windows and Linux CI, with nothing to approve and no tools to install. The `dist/ui is current` check keeps the committed files equal to a fresh build, so they cannot drift from `ui/`.

## License

[MIT](LICENSE)
