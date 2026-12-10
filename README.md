# Morrow

Morrow is a static, installable study workspace. It has no build step or account requirement.

## Run locally

Start the local preview server from this folder:

```cmd
node serve.cjs
```

Then open http://localhost:8000. A local server is needed for service worker, secure browser encryption, and install support.

## Privacy & security

- Study data stays in the browser profile and is not sent to a Morrow account.
- Optional encrypted vault uses AES-GCM with a PBKDF2-derived passphrase key; data is encrypted while locked.
- Choose auto-lock after 1, 5, or 15 minutes, or lock manually.
- Export and restore passphrase-protected encrypted backups.
- The local preview server adds a restrictive Content Security Policy and browser security headers.
- A forgotten vault passphrase cannot be reset. Keep an encrypted backup and remember its passphrase.

## Included

Focus and break timers, tasks, flashcards, recall ratings, scratchpad, weekly progress, synthesized soundscapes, Morrow sunrise-and-book logo, and 192/512 pixel PWA icons.

The weekly chart loads Chart.js when available and has a canvas fallback.
