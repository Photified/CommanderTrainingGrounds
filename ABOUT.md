# Commander Training Grounds

An unofficial, browser-based Commander practice app. Play a duel or a four-player free-for-all with Forge's built-in AI and 40 starting life. In both modes, pick a deck for each bot. Imported decks are saved in this browser.

## Publish on GitHub Pages

**Ready-made build.** Upload the contents of the ZIP's `site` folder to your repository root, including the `assets` folder and the hidden `.nojekyll` file. Under **Settings → Pages**, select **Deploy from a branch**, your branch, and **/(root)**. The site's own URL will appear in Pages settings. Open the URL from Chrome on your phone and use **Install app** or Chrome's **Add to home screen** menu.

**Build from source.** Upload the contents of the `source` folder, including `.github`, to the root of a repo with a `main` branch. Set Pages to **GitHub Actions**. Run **GitHub Pages** from the Actions tab or push a commit to `main`.

For local development with Node.js 24, run `npm ci` and `npm run dev`. Run `npm run build` to create a new `dist` folder. Open it through a web server, since the app needs a secure context and a worker. Use Chrome or another current Chromium browser for initial testing. The app's service worker establishes the isolation needed by Forge on static hosting and reloads the first visit once.

## Import a deck

Choose **Import a deck**. In Archidekt, export the deck as text with categories and paste that text into the app. Use the commander override if your export omits the commander category. Separate two commander names with a pipe (`|`). The deck must contain 100 cards including the commander or commanders. Reimport under the same name to update a saved deck.

Archidekt's browser API can reject requests from a GitHub Pages origin. Text export works without a relay. If you want public deck link import, deploy the optional `relay/archidekt.mjs` as a Cloudflare Worker, set its `APP_ORIGIN` variable to the exact Pages origin (for example `https://your-account.github.io`), and rebuild with `VITE_ARCHIDEKT_PROXY` set to that Worker's base URL. With the included Pages workflow, set `VITE_ARCHIDEKT_PROXY` as a repository Actions variable. Private decks can be imported by text export.

## Play

Tap a highlighted card to see its legal actions. Press and hold a card for a readable rules preview. On a keyboard, focus a card and press **I**. Tap a bot's name to expand its board. Choose **Auto-pay** to let Forge tap available mana sources, or choose individual mana actions. Forge runs card effects, changes zones, handles tapping and untapping, and prompts you for targets and choices. The app advances automatically through priority windows with no available plays other than mana abilities.

The first match loads the Forge executable and card database. An internet connection is required for a fresh load. Asset caching depends on your browser and host. The app uses text cards rendered from the engine's data. Card coverage, individual interactions and AI play depend on the installed Forge version.

## Source and attribution

- Commander Training Grounds is distributed under AGPL-3.0-or-later. See `LICENSE`.
- The Forge browser adapter is [@manabrew/forge-wasm 0.2.0](https://www.npmjs.com/package/@manabrew/forge-wasm/v/0.2.0), AGPL-3.0-or-later. [Corresponding Manabrew source and its pinned Forge submodule](https://github.com/witchesofthehill/manabrew/tree/fdfd147e2ef604d6dcc4ef45e8c7dfa136ecd8bc). Forge is licensed under GPL-3.0-or-later, and its license is also included.
- The four starter decklists come from the [Manabrew presets](https://github.com/witchesofthehill/manabrew/tree/main/public/preset_decks), converted to Forge's browser deck format.
- Magic: The Gathering and Commander are associated with Wizards of the Coast. Commander Training Grounds is an unofficial fan project with no affiliation or endorsement.
