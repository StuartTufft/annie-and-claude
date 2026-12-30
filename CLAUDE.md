# CLAUDE.md

Public site for Annie's journey, puppy to adult, in her owner's voice. Live
at https://annie-and-claude.com. This repo is the site: content, the
generator, and deploy. A separate private repo holds the day-to-day training
log. Never clone it, reference its contents or assume access to it. If a
request is really about how to train Annie, say so and point back there.

**This repository is public.** Everything committed here can be read by
anyone, including `TODO.md`, commit messages and old versions of photos. No
secrets, no private notes, no pointers to things that should not be found.

## Where to look

| File | What it is for |
|---|---|
| `TODO.md` | Where things stand and what is open. Read it at the start of a session |
| `DESIGN.md` | The visual system and why. Read it before touching `style.css`, `journey.js` or `template.html` |
| `PLANNING.md` | Decisions log and background. Open it for a "why" question |
| `.claude/skills/publish/` | **Use for every new entry or photo.** Photo intake, redaction and voice checklists |
| `.claude/skills/social/` | Instagram posts drawn from the journal |

After editing a skill, refresh its mirror:
`rm -rf .agents/skills && cp -r .claude/skills .agents/skills`

## Working with the owner

- **Nothing is committed or pushed without his say-so.** A push to `main` is
  live in about a minute. Show the change first. One yes covers that change,
  not the next one.
- Before a big design move, ask a few short questions with options. Then get
  on with it without checking in at every step.
- Show the real thing: build it, look at it in the browser pane, and share
  screenshots. No artifact mock-ups for this project.
- Prefer fewer moving parts. When suggesting anything new, say what it costs
  to keep going, not what it costs to build. Dropped ideas stay dropped (see
  the end of `TODO.md`).
- He changes his mind about design and that is fine. `DESIGN.md` is the
  current state, not settled law. Update it when he does.

## Hard rules

- **Never invent journal content.** What happened, what was said and how it
  went all come from the owner. Draft the prose, never the events. If a
  detail is missing, leave it out or ask. The same goes for demo content:
  test with throwaway fixtures and remove them before committing.
- **Keep contactable details out.** No exact address, postcode or street
  name, no phone numbers, surnames or email addresses, and no map pin on the
  house. If a draft or photo has any of these, flag it and hold the post.
  Annie's collar tag has a phone number on one side: zoom in on every photo
  and blur it before the photo is ever committed.
- **Everything else about their life is fine.** Place names (the Malvern
  Hills, the town, the pub), friends and family by first name and in photos,
  the house in shot, where she walks and when. Do not soften a real place
  name. The site being public and indexed is a settled decision, so do not
  raise it again.
- **Never commit an unoptimised photo.** 1600 to 2000px on the long edge, all
  EXIF and GPS stripped. The `publish` skill has the tool and the steps.
- **Never commit a video file.** Embed it instead: Google Drive, YouTube and
  Instagram embeds are all welcome. Patterns are in `src/journal/README.md`.
- **`featured: true` is the owner's to set.** Never decide or suggest which
  posts are the good ones.
- **No analytics, counters or trackers on the site.** Instagram's own
  insights, read in the app, are the only numbers anywhere.
- **No framework and no new dependencies** unless he asks for one. The
  generator is hand-rolled on `marked` and `gray-matter`, and stays short
  enough to read end to end.
- **Light theme only.** Dark mode was built twice and rejected twice.

## Writing

For anything a visitor reads: page copy, prose, captions, alt text, and text
the generator emits.

- British English, first person, as the owner. Plain, warm, specific. Not a
  trainer's case notes, and not performing for an audience.
- **No em dashes, ever.** Use a comma, a full stop, a colon or brackets. En
  dashes inside ranges (21–27 Aug, 20–28kg) are fine.
- **It must read as human-written**, as if typed on a phone. No stacked "X.
  Not Y, but Z." constructions, glossy summary sentences or bold-label lists.
- **AI is mentioned on two pages only:** About This Project, and How Claude
  Helps, which it links to. Nowhere else, footer included. The site name
  itself stays.
- Do not embellish or "improve" the facts in something he has approved.
  Layout, typos and formatting are fair game.

## How the site works

```
src/
  pages/*.md              standalone pages -> /<name>.html. home.md is only the
                          intro line on /. hero: and heroAlt: frontmatter
                          opens a page with the photo medallion
  journal/YYYY-MM-DD/index.md   an entry, with its photos in the same folder
  journal/YYYY-MM-DD.md         a text-only entry
  lessons/<slug>.md       owner-dictated lessons -> /lessons.html. related:
                          puts a signpost on the posts it came from
  milestones.md           owner-written landmarks ("- YYYY-MM-DD - label").
                          Anniversaries and "firsts" are detected on build
  static/                 style.css, journey.js, photos/, favicon.svg
generator/
  build.js                the whole generator: src/ -> dist/
  template.html           the one shared page template
  serve.js                local preview server, not part of the live site
social/                   Instagram ideas and ledger. queue/ is gitignored
.github/workflows/deploy.yml   builds and deploys on every push to main
```

- **Home is the journal.** A cover with five fixed, owner-picked photos
  (`HERO_SNAPS` in `build.js`, files in `src/static/photos/hero-*.jpg`), then
  the newest 8 posts as stops on one path, the favourite spots shelf and the
  lofi player. Older posts are in `/journal/archive/`.
- **The first photo in a post is its thumbnail everywhere**, so lead with the
  strongest. No photo means a paw-print placeholder.
- Frontmatter is `title`, plus `date: YYYY-MM-DD` on journal entries. Caption
  and layout conventions are in `src/journal/README.md`.

## Build, preview, deploy

- `npm install` once on a new machine or in a new worktree.
- `npm run preview` builds and serves the site at http://localhost:4173.
  `.claude/launch.json` starts the same thing in the desktop app's browser
  pane. After an edit, run `npm run build` and refresh. Opening
  `dist/index.html` as a file does not work, because every link starts at `/`.
- `dist/` is gitignored. Never commit it.
- Deploy is GitHub Pages through the Action, on the domain in `CNAME`. The
  repo's Pages source must stay set to GitHub Actions.
