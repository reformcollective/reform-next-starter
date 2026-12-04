# Reform Next Starter

Starter Setup!
Remove each item from the list as you complete it.

## Local Setup

1. Clone using the template in GitHub
1. Copy the starters `.env` file to your own `.env` file (you'll update this during sanity setup or ejection)
1. Update all existing packages with `pnpm update --latest --recursive` (feel free to update the starter repository as well)
1. Update node with `pnpm runtime set node lts`
1. Update pnpm with `pnpm self-update`
1. Update the README.md to add project-specific image and name below
1. Delete the `app/visual-tests` folder

## Online Setup

1. Configure branch rules on github (you should export and import the starter's rule set)
1. In repository settings, enable "Always suggest updating pull request branches", "Allow auto-merge", and "Automatically delete head branches"
1. Set up a Vercel build and link to sanity if available/part of project
1. Add .env variables (if any) to Vercel, Notion, and Github (beware fancy quotes) (see sanity setup).

## Design Setup

1. Add any typography to `app/styles/fonts/typography.ts`, and configure a default text color/style in `app/styles/project.tsx`
1. Add any text styles to `app/styles/text.ts` — get capsize font metrics from [seek-oss.github.io/capsize](https://seek-oss.github.io/capsize/)
1. Configure the library config according to this project's needs.
1. Update the `app/manifest.webmanifest` to include colors and metadata
1. If they exist, export the fullmark, logomark, and wordmark from figma and add them to `app/images`
1. Replace `app/favicon.ico`, `app/opengraph-image.jpg`, and `app/twitter-image.jpg` with project assets

## Sanity Setup or Removal

If this project is using a CMS, set up a new project in Sanity. If we're not sure, just leave it using the starter's project until we know (it's easy to remove if unneeded, but a pain to add back in)

### Removing Sanity

1. in `package.json`, delete any scripts that reference sanity.
1. delete `app/(sanity)`, `app/[[...slug]]`, `app/sections/blog`, and `sanity` folders
1. delete `.vscode/tasks.json`, `sanity.config.ts`, `sanity.types.ts`, and `sanity.cli.ts`, and any other sanity-related files in the root of the project
1. remove `SanityLive`, `SanityFetch`, and `defineQuery`, as well as any dependent code, from `app/layout.tsx`, `app/components/Header.tsx`, `app/components/Footer.tsx`, and `app/sitemap.ts`
1. add `library/sanity` and `library/UniversalImage.tsx` to the `exclude` array in `tsconfig.json` (you'll be using StaticImage instead)
1. remove any sanity-related packages from `package.json`
1. run `pnpm lint` and clean up any type errors or missed sanity files
1. if no env variables remain, you can also remove the `checkEnv` script from `package.json`

### Setting up Sanity

1. You'll need the following variables in your `.env` file:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` is your project ID, for example `m85xxx23`
   - `NEXT_PUBLIC_SANITY_DATASET` is your dataset name, for a new project this is `production` (if we're working on updates while the site is live we'll use `development`)
   - `SANITY_AUTH_TOKEN` is a read only access token. Generate one in Sanity under the `API` tab

## Blog Adoption

Hubs and their detail pages are `page` documents, told apart by the `kind` field, and
their layouts are page sections rather than routes. Editors create a hub by adding a page
with `kind: hub` and a Blog Hub section; its detail pages are pages nested under that
hub's slug with `kind: hubDetail`. Any number of hubs can coexist (`blog`, `press`,
`partners`) with no code changes — a hub is not blog-specific.

Full details in `sanity/schemas/blog/README.md`.

1. Replace `blog1*` placeholder color tokens in `app/styles/colors.css.ts` with project brand colors, and the placeholder fonts in `app/styles/text.ts`
1. Recapture the section preview images in `sanity/schemas/sections/preview/` once the design is in — they are what an editor picks from in the insert menu
1. If the project has no blog, delete `app/sections/blog`, `app/sections/Blog*.tsx`, `sanity/schemas/blog`, and the two blog sections and their projections

## Pre-launch Cleanup

The starter ships internal pages for testing and reference. `app/sitemap.ts` lists every static route under `app/`, so any of these left in place is published in `sitemap.xml` and can be indexed by search engines. Delete them before the site launches.

1. Double check that the `app/visual-tests` folder was deleted during Local Setup. If it still exists, delete it. Then:
   - remove the "Go to Visual Tests" link from `app/components/Footer.tsx`
   - remove the `/visual-tests` preloader skip from `app/components/Preloader/index.tsx`
   - remove the `videoTestCase` document type: delete `sanity/schemas/documents/videoTestCase.ts` and `scripts/seed-video-tests.ts`, and remove its references in `sanity.config.ts`
2. Delete the `app/ui-catalog` folder, and remove the "Go to UI Catalog" link from `app/components/Footer.tsx`
3. Delete the `app/sample-form` folder (`/sample-form`)
4. Delete the `app/action-test` folder (`/action-test`)
5. Run `pnpm lint` and fix anything that referenced the deleted files
6. Check `/sitemap.xml` on the production build: it should list only real site pages

## Launch

The site URL (used for canonical tags, `sitemap.xml` and Open Graph URLs) is read from Vercel's production domain at build time, in `library/siteURL`. Until a build runs after the custom domain is live, it stays set to the `.vercel.app` URL.

1. Once the custom domain is added in Vercel and set as the production domain, open the latest production deployment and choose **Redeploy**, with **Use existing Build Cache** unchecked
2. On the live site, check that the canonical tag in the page source, `/sitemap.xml` and `/robots.txt` all use the custom domain, not `.vercel.app`

<!-- Repository Cover -->
<!-- you can get a nice image by modifying the figma cover, or using the opengraph image -->
<img src="./app/opengraph-image.jpg" alt="Project Name Website Repository" width="100%" style="border-radius: 50px">
<br><br>

# Project Name

Built with Next. Install dependencies with `pnpm i` and run with `pnpm dev`

## Setup

1. Install PNPM
   You need at least pnpm 10. pnpm manages its own version, so any version >=10.x will work.

1. (Optional) Install Node
   You don't strictly need Node, since pnpm will download it for you. If you do want to install node globally, you can do so with pnpm: `pnpm env use --global lts`

1. (Optional) Configure wireit
   Wireit by default will run tasks in parallel where possible. It suppresses logs when doing so, unless there's an error. If you want to see verbose logging output, you can set an environment variable to configure the behavior. You can also disable parallel runs entirely in a similar fashion. See their readme for more details: https://github.com/google/wireit#environment-variables

   I've configured my default logger to be `WIREIT_LOGGER=metrics`

## Lighthouse Checks

The Lighthouse check (`.github/workflows/call-lighthouse.yml`) does **not** run on every pull request. It runs **only on pull requests that have the `lighthouse` label**. Without the label, the check shows as "Skipped", which is expected.

The label must be named exactly `lighthouse` (lowercase). The PR title and branch name don't matter, only the label.

To run Lighthouse on a pull request:

1. Open the pull request on GitHub.
2. In the right sidebar, click **Labels** (the gear icon).
3. Type `lighthouse` and select it. If the label doesn't exist in this repository yet, choose the option to create it.
4. Adding the label starts the check right away. While the label stays on the PR, the check runs again on every new push.

Or from the command line, with the [GitHub CLI](https://cli.github.com/): `gh pr edit <PR number> --add-label lighthouse`

To run it again without pushing, remove the label and add it back. To stop it running, remove the label.

When it runs, it builds the site, scans it with [Unlighthouse](https://unlighthouse.dev/), and publishes the report to the `reformcollective/lighthouse` GitHub Pages site, with a link in a PR comment. Publishing needs the `LIGHTHOUSE_PAT` organization secret to hold a valid token.

---

See [CONVENTIONS.md](CONVENTIONS.md) for code and project structure conventions.
