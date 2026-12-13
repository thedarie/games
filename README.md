# Good Game

A mobile-first party games app built with React, TypeScript, and Vite. It runs entirely in the browser and is designed to work well on a phone passed between players.

## Games

### Charades

Choose a prompt category, act out prompts without speaking, and score points before the 60-second timer ends.

### Who am I?

Four players each receive a well-known fictional or real-world identity. The other players see the identity, then the player asks yes-or-no questions and tries to guess. The last player to guess correctly is the one who takes a sip. Non-alcoholic drinks work too.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

To access the development server from another device on the same network:

```bash
npm run dev -- --host 0.0.0.0
```

Vite prints the local and network URLs when the server starts. Stop it with `Ctrl+C`.

## Build

```bash
npm run build
```

The static production files are written to `dist/`.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds and deploys the app whenever changes are pushed to `main`. In the repository settings, select **Settings → Pages → Build and deployment → GitHub Actions** as the source.

The Vite config uses relative asset paths so the app can be hosted under a GitHub Pages project URL.
