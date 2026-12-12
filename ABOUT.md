# Commander Training Grounds

A top-down, single-player Commander tabletop for desktop and phone.

## Playing

Import an Archidekt text export with categories. The current imported deck stays on your device. Select **Duel** or **Four-player**, then start a match. One or three distinct decks are drawn from the 184 Forge precons. You bring your own deck.

Tap your card to select a legal action, and hold any visible card to read it at full size. Tap **Graveyard** or **Exile** on any mat to open that pile. Hold a face-up card in the pile to inspect it. Opponent hands and face-down cards remain hidden. On a keyboard, focus a card and press **I** to inspect it.

Printed fronts are loaded from Scryfall. The bundled image index references representative printings from the Oracle Cards export. If an image is temporarily unavailable, the game still shows the card name and engine rules text. Archidekt public links use the optional relay when configured, since Archidekt's browser API can reject direct requests from GitHub Pages. Text export works on the static site.

## Building

Use Node.js 24. Run `npm ci`, then `npm run dev` for local development or `npm run build` for a deployable `dist/`. Publish the contents of `dist/` on GitHub Pages. The build packs the large engine binary for the web uploader, and the app's service worker restores its original bytes on demand.

To enable public Archidekt link import, deploy the optional `relay/archidekt.mjs`, set its `APP_ORIGIN` to the exact site origin, and set `VITE_ARCHIDEKT_PROXY` to the relay URL when building.

## Credits and source

- Commander Training Grounds is distributed under AGPL-3.0-or-later. See `LICENSE`.
- Forge is licensed under GPL-3.0-or-later. See `LICENSE-FORGE`.
- The Forge web adapter comes from [Manabrew](https://github.com/witchesofthehill/manabrew/tree/eae43ad3586eb9a965ed32b04fcca36d5e109b3f/packages/forge-wasm), AGPL-3.0-or-later. The browser launcher, worker, and WASM were retrieved from the Manabrew web build on December 11, 2026. The pinned assets and their SHA-256 digests are recorded in `vendor/forge/provenance.json`.
- Opponent decklists come from the [Forge Commander precon catalog](https://github.com/Card-Forge/forge/tree/cd2891bd2d7aee308ca80fb97fe59f96e66897e7/forge-gui/res/quest/commanderprecons). The card image index was generated from [Scryfall's Oracle Cards data](https://scryfall.com/docs/api/bulk-data).
- Magic: The Gathering card artwork and associated marks belong to their respective rights holders. Commander Training Grounds is an unofficial fan project.
