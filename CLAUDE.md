# decisivefinance: rules for any Claude session working in this repository

Last updated 2026-12-12. This repository is the source of decisive.finance, the public site of
Decisive Finance, built with Astro (blog, guarantee, glossary, partners and tier pages). The
repository is public: anything committed here is world-readable.

## How a change ships

- Cloudflare Pages deploys `main` on every push, so a merge to `main` is a live change within about
  60 seconds. Work on a branch and open a pull request. Never push to `main` unless the founder
  says so in this session.
- The test that must pass is `npm run build`. The repository has no other test suite.
- The weekly W-1 seat pushes blog posts and LinkedIn drafts to `main` from its own runs, per
  `docs/weekly-blog-automation.md`. A thread must not edit a post dated in the future without saying
  so in its pull request.
- Content queue and slots: `content-queue.md` and `node scripts/next-slot.mjs`.
- Stays on the founder's Mac, never attempted from a cloud session: Cloudflare dashboard changes,
  DNS, any `wrangler` command, any secret, and installing local tooling.

## What never goes in this repository

- A client name without written consent, or any client figure.
- Fee mechanics beyond the published bands.
- Wording that is not in OA canon (the positioning canon and its Phrase Book, owned by the OA
  project). A wording change on the site is OA's to approve, not this repository's.
- A secret, a personal email address, a calendar ID, or a personal detail about anyone. Write roles.

## Who approves

The founder approves every change and every merge. External wording on the site is approved by OA.

## Writing rules, everywhere including code comments and commit messages

No em dashes, no en dashes, no spaced hyphen as a dash. Ranges use "to". US spelling. Absolute dates
(2026-12-12, not "tomorrow"). Define every abbreviation the first time. Never invent a figure, date,
quote or name; if you did not open the source, write "not found".

## Loose scripts in the repository root (all ignored by git, none committed)

These sit on the founder's Mac only. Do not delete any.

| Script | Status |
|---|---|
| `ship-blog.sh` | Live. Ships blog posts to `main` from a clean copy of `origin/main`. |
| `push-main.sh` | Live but blunt. Pushes `main`; Pages deploys it. Prefer a pull request. |
| `publish-2026-11-02-costs-nobody-decided-on.sh` | Spent. Published the post dated 2026-11-10, which is in `main`. |

Also at the root: `PUSH.md` is the original 2026 launch walk-through and is out of date (it says 18
posts and Canon v1 voice); do not follow it for a current change.
