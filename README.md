# Morrow

Morrow is a static, installable study workspace. It has no build step. Signing in uses Supabase Auth (see SETUP.md).

## Run locally

Start the local preview server from this folder:

```cmd
node serve.cjs
```

Then open http://localhost:8000. A local server is needed for service worker, secure browser encryption, and install support.

## Publish or update on GitHub Pages

1. Create a GitHub repository, or open the repository that already hosts Morrow.
2. Upload the contents of this project folder to the branch and folder used by Pages. Keep `index.html`, `manifest.webmanifest`, `sw.js`, `refresh.html`, `refresh.js`, all `icon-*` assets, `favicon.*`, `logo.svg`, `app.js`, and `styles.css` together in the published folder.
3. In GitHub, open **Settings → Pages**. Choose **Deploy from a branch**, select your publishing branch and `/ (root)` (or the folder where you uploaded the files), then save.
4. Wait for the Pages deployment to finish and open the published HTTPS address. In Chrome, reload once; if the old icon remains, uninstall the existing Morrow shortcut and install it again from the updated site.

If an installed or previously cached copy still shows old files, open `refresh.html` from the published Morrow folder. It clears only Morrow's service-worker and Cache Storage entries; browser-saved study data is not touched.

The install icons are real PNG artwork with the sunrise and open book in the Android mask-safe area. A square SVG and PNG-backed ICO favicon are included for browser tabs and Windows shortcuts. To regenerate the icons after changing the design, run `node generate-icons.cjs` from this folder. The service worker cache version must also be bumped in `sw.js` whenever published assets change.

## Privacy & security

- Study data stays in the browser profile and is not synced. Email and password sign-in is handled by Supabase. Accounts on the same browser share the same study data.
- Optional encrypted vault uses AES-GCM with a PBKDF2-derived passphrase key; data is encrypted while locked.
- Choose auto-lock after 1, 5, or 15 minutes, or lock manually.
- Export and restore passphrase-protected encrypted backups.
- The local preview server adds a restrictive Content Security Policy and browser security headers.
- GitHub Pages supplies HTTPS; the preview server's response headers apply only when using `node serve.cjs` locally.
- A forgotten vault passphrase cannot be reset. Keep an encrypted backup and remember its passphrase.

## Included

Focus and break timers, tasks, flashcards, recall ratings, scratchpad, weekly progress, synthesized soundscapes, Morrow sunrise-and-book logo, and desktop/PWA app icons.

The interface uses a left-rail desktop workspace and responsive phone layouts with a bottom dock, safe-area-aware controls, and 16px mobile form inputs to prevent automatic zoom on iPhone. The PWA manifest declares separate standard and maskable icon purposes so desktop launchers can select the regular icon.

The weekly chart loads Chart.js when available and has a canvas fallback.
