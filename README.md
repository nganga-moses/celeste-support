# Harmonic Labs docs

Two [Astro Starlight](https://starlight.astro.build) sites, styled like harmoniclabs.io.

| Folder | Site | Audience |
| --- | --- | --- |
| `support/` | support.harmoniclabs.io | Customers using Kaos, Tyko, and Celeste Companion |
| `platform/` | platform.harmoniclabs.io | Developers building on the Celeste API, Celeste Engine, and Celeste Embodied |
| `shared/` | — | Theme, logo, header links, and Starlight settings both sites use |

Articles are Markdown in `<site>/src/content/docs/`. Each folder there is a sidebar group, and `sidebar.order` in an article's frontmatter sets its position. Help Center collection cards and article counts on the home page come from those folders automatically; add a new collection to both `support/astro.config.mjs` and `support/src/components/Collections.astro`.

## Run locally

Needs Node 22.12 or later.

```bash
cd support   # or platform
npm install
npm run dev
```

## Deploy on Vercel

Create two Vercel projects from this repository:

| Project | Root directory | Domain |
| --- | --- | --- |
| Help Center | `support` | support.harmoniclabs.io |
| Developer platform | `platform` | platform.harmoniclabs.io |

In each project, turn on **Include files outside the root directory in the Build Step** (both sites read `shared/`), and set Node.js to 22.x. Vercel detects Astro and uses `npm run build` with `dist` as the output.

Each site's `vercel.json` skips the build when a commit doesn't touch that site's folder or `shared/`, so a Help Center change doesn't redeploy the developer platform.

## Before launch

See `REVIEW.md` for facts to confirm before these sites go public.
