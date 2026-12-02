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

## Beginner's Guide — No Programming Experience Required

You don't need to be a programmer to use this tool. You don't need to install Python, Git, browser extensions or any other software.

The three JavaScript files contain instructions that your browser can execute directly.

### Step 1 — Open YouTube Studio

1. Open Microsoft Edge.
2. Go to https://studio.youtube.com/
3. Sign in to your YouTube account.
4. Click **Content** in the left-hand menu.
5. Select the **Playlists** tab.
6. Make sure you are managing the correct channel.
7. Select 50 rows per page, if available.

The original workflow was tested using Microsoft Edge and the Portuguese (Portugal) interface.

### Step 2 — Learn how to run a script

1. Open one of the JavaScript (.js) files directly on GitHub. Alternatively, if you have downloaded the files to your computer, right-click the file and select Open with → Notepad (or any plain-text editor).
Important: Do not double-click downloaded JavaScript files. These scripts are designed to run inside your browser's developer console, not directly in Windows.

2. Read and review the code. If you cannot understand what it does, ask someone with programming experience to help you.
3. Use the **Copy raw file** button to copy the code.
4. Return to the YouTube Studio tab.
5. Press **F12** on your keyboard.
6. Select the **Console** tab.
7. Paste the reviewed code into the console and press Enter.

Never execute code from untrusted sources or bypass browser security warnings.

### Step 3 — Count your playlists

Open [01-inventory.js](01-inventory.js) and follow the instructions above.

This script collects information about your playlists across multiple pages.

It does not delete anything.

Check that the reported number matches the total displayed in YouTube Studio.

### Step 4 — Choose which playlists to delete

Open [02-protect-playlists.js](02-protect-playlists.js) and run it using the same procedure.

Enter the numbers of the unwanted playlists.

For example, entering `1-20,25` selects playlists 1 through 20 and playlist 25.

All unselected playlists are protected.

Carefully review both lists before approving the deletion plan.

### Step 5 — Test the automatic deletion

Open [03-cleaner.js](03-cleaner.js) and run it.

Start with a limit of three playlists.

Check that the correct playlists have been deleted and that your legitimate playlists remain.

### Step 6 — Complete the cleanup

If the test was successful, run the third script again and enter a larger limit.

Avoid interacting with YouTube Studio while the script is running.

### How to stop the script

Enter the following command in the browser console:

`window.stopPlaylistCleaner = true`

An already-confirmed deletion cannot be undone.

### Final verification

Run the inventory script again and check that all your legitimate playlists remain.

If unwanted playlists are still present, create a new deletion plan.

### Important

This project is currently in beta. The original implementation successfully removed 223 unwanted playlists, but the generalized public version requires further testing.

Playlist deletion is permanent.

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
