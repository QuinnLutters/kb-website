# KB Website

The website side of our Industry Project for AmeXio and the Royal Library (KB). It makes the community archive accessible outside the library.

Live site: https://kb-website-teal.vercel.app

Built with Next.js (App Router), TypeScript and Tailwind CSS, and deployed on Vercel.

## Getting started

You need Node.js 20 or newer and Git. Accept the collaborator invite for this repo first, then run:

```bash
git clone https://github.com/QuinnLutters/kb-website.git
cd kb-website
npm install
npm run dev
```

Open http://localhost:3000. The page updates while you edit. The feed lives in `src/app/(feed)/page.tsx`. All texts are in `src/data/content.ts` and the photos with their credits in `src/data/photos.ts`, so you can add a memory there without touching the pages. Open `/restart` to clear your choices and start again, for example between two test participants.

## How we work

Never push straight to `main`, because every change on `main` goes live on the site right away.

1. Pull the latest `main` before you start: `git checkout main && git pull`.
2. Make a branch for your task, named after it: `git checkout -b feature/archive-feed`.
3. Commit small steps with a clear message, then push your branch: `git push -u origin feature/archive-feed`.
4. Open a pull request on GitHub. Vercel adds a preview link to it within a few minutes, so you can test the change and share it.
5. At least one teammate reviews the pull request before it is merged, as agreed in the team alignment meeting. Final products also need an accessibility check, since everything we deliver has to meet WCAG.
6. Merge the pull request. The live site updates on its own.

Before you open a pull request, check that `npm run build` and `npm run lint` pass. A failing build also fails the Vercel preview.

## No secrets in the code

This repo is public, so anyone can read it. API keys, passwords and tokens never go in the code or in a commit. Ask Quinn to add them in Vercel (Settings, Environment Variables). For local work you get them in a `.env.local` file, which Git ignores.

## Useful links

- Next.js docs: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs
- Vercel project (Quinn has access): https://vercel.com/quinn-lutters/kb-website
