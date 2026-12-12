# Morrow

Morrow is a static, installable study workspace. It has no build step or account requirement.

## Run locally

Start the local preview server from this folder:

```cmd
node serve.cjs
```

Then open http://localhost:8000. A local server is needed for service worker, secure browser encryption, and install support.

## Publish or update on GitHub Pages

1. Create a GitHub repository, or open the repository that already hosts Morrow.
2. Upload the contents of this project folder to the branch and folder used by Pages. Keep `index.html`, `manifest.webmanifest`, `sw.js`, both `icon-*.png` files, `logo.svg`, `app.js`, and `styles.css` together in the published folder.
3. In GitHub, open **Settings → Pages**. Choose **Deploy from a branch**, select your publishing branch and `/ (root)` (or the folder where you uploaded the files), then save.
4. Wait for the Pages deployment to finish and open the published HTTPS address. In Chrome, reload once; if the old icon remains, uninstall the existing Morrow shortcut and install it again from the updated site.

The install icons are real PNG artwork with the sunrise and open book in the Android mask-safe area. To regenerate them after changing the design, run `node generate-icons.cjs` from this folder. The service worker cache version must also be bumped in `sw.js` whenever published assets change.

## Privacy & security

- Study data stays in the browser profile and is not sent to a Morrow account.
- Optional encrypted vault uses AES-GCM with a PBKDF2-derived passphrase key; data is encrypted while locked.
- Choose auto-lock after 1, 5, or 15 minutes, or lock manually.
- Export and restore passphrase-protected encrypted backups.
- The local preview server adds a restrictive Content Security Policy and browser security headers.
- GitHub Pages supplies HTTPS; the preview server's response headers apply only when using `node serve.cjs` locally.
- A forgotten vault passphrase cannot be reset. Keep an encrypted backup and remember its passphrase.

## Included

Focus and break timers, tasks, flashcards, recall ratings, scratchpad, weekly progress, synthesized soundscapes, Morrow sunrise-and-book logo, and 192/512 pixel PWA icons.

The interface has responsive phone layouts, safe-area-aware controls, and 16px mobile form inputs to prevent automatic zoom on iPhone.

The weekly chart loads Chart.js when available and has a canvas fallback.
