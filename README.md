# YouTube Playlist Cleaner

Browser-console workflow for removing unwanted playlists from your own YouTube channel using YouTube Studio. No extensions, Python or API credentials required.

## Background and validation

On December 2, 2026, the original Portuguese-language workflow was used in Microsoft Edge to remove 223 unwanted playlists from an inventory of 238 (3 in a test and 220 in the main run), with 15 IDs excluded. The normal YouTube page reloaded after deletion, while Studio preserved the JavaScript context. Final independent inventory verification was not documented in the test report.

This generalized release adapts the tested workflow with explicit target selection and configurable limits. It has not been live-tested as a whole; English selectors are also unverified. YouTube may change its interface at any time.

## Safety

- Use only on a channel you own or are authorized to manage. Deletion is permanent.
- Read each script before running it. Never paste code from unknown sources into DevTools or bypass browser self-XSS warnings.
- Verify the signed-in channel, the inventory count against the Studio footer, and every selected target. Do not rely on playlist ordering alone.
- The scripts do not send data to external servers. The approved plan is stored in localStorage on studio.youtube.com; it contains playlist IDs and row text. Do not publish that data or screenshots of private playlists.
- Unwanted playlists can indicate unauthorized account activity. Review Google account security, devices and third-party access independently.

## Usage

1. Open https://studio.youtube.com/ and select Content > Playlists. Clear filters. Use Portuguese (Portugal), the tested interface language. Choose 50 rows per page if available.
2. Open browser Developer Tools > Console. Review and run `01-inventory.js`. Compare the total with the footer. If there is a mismatch or error, stop.
3. Review the numbered inventory. Run `02-protect-playlists.js` and enter only the numbers of unwanted playlists (e.g. `1-20,25`). Review both tables and approve the plan only if correct. All unselected playlists are excluded.
4. Close any open menus or dialogs. Run `03-cleaner.js`, enter a limit of 3, and confirm the requested phrase. Verify the three deletions and that legitimate playlists remain.
5. Run the same script again with a larger limit if the test succeeds. It works on approved IDs on the first page, which may refill after each deletion. It stops if no targets remain on that page; this is not proof that all pages are clean. Re-inventory and build a new plan if necessary.
6. Run a fresh inventory and verify the remaining IDs against the protected list. Remove the local plan when finished using `localStorage.removeItem('playlistCleanerPlan')`.

To stop: enter `window.stopPlaylistCleaner = true` in the console. An already-confirmed deletion cannot be undone. Close any pending confirmation dialog manually. Do not interact with the page during a run.

## Limitations

DOM selectors and pagination are not a supported API. Fixed waits can fail on slow connections, and disappearance from a visible table is not definitive server confirmation. The official YouTube Data API is an alternative for robust integrations. This project is unofficial and not affiliated with YouTube or Google.

Developed collaboratively with ChatGPT. Feedback and improvements welcome.

Suggested license: MIT (repository owner should select a license before publishing).
