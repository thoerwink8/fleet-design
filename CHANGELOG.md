# Changelog

Changes to what consuming projects install. A version is a batch, not a single change (see `AGENTS.md`).

## Unreleased

- **Breaking:** the earlier `.fa-*` system is removed: the `tokens.css`, `tokens.json`, `styles.css`, `reset.css`, `styles/*`, `tailwind`, `tailwind/extend`, `react` and `react/*` exports, and the preview site. Only the `ui/` paths and `fleet-ui-check` remain.

## 0.8.0

- `Button variant="bare"`: no look, for a whole row, card or tab. `preview-card`, popover handles for many triggers, and `bare` popup content.
- `Button variant="card"` (a tile that can be chosen) and `variant="term"` (a word that opens its explanation).
- `Badge` with `onClick` is a button. `Tabs orientation="vertical"`.

## 0.7.1

- Loading placeholder that reads as loading; pictures come into focus.

## 0.7.0

- `Img` and `Video` with a loading placeholder.

## 0.6.1

- Interface check: entry-only stylesheets, one-time record for new rules.

## 0.6.0

- `ui/` kit completed; the interface check ships with it; lengths in px.

## 0.5.0

- `ui/`: a Tailwind component kit installed by tag.
