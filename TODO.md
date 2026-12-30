# TODO

Where things stand as of Wednesday 30 December 2026. This is the operational
list. The strategy and the decisions log live in `PLANNING.md`; the post
backlog lives in `social/ideas.md`.

---

## Where we actually are

The site is up to date and live at annie-and-claude.com. The reset on 29 and
30 December did the catch-up and rebuilt the home page.

- **26 journal entries**, 21 Aug to 26 Dec. Daily-ish up to 13 Sep, then
  seven period entries for the autumn (20 Sep, 5 Oct, 17 Oct, 30 Oct, 14 Nov,
  17 Dec, 26 Dec), written from owner dictation.
- **Four featured posts**: 21 Aug, 28 Aug, 14 Nov, 26 Dec.
- **The home page** is a cover with five fixed, owner-picked photos
  (`src/static/photos/hero-*.jpg`), then the newest 8 posts as stops on one
  winding path the pup walks, the favourite spots shelf, and the Snuggle with
  Annie lofi player (YouTube playlist) at the foot. The site scales up on
  wide screens. Details in `DESIGN.md`.
- **About Annie** links to the YouTube channel, youtube.com/@snugglewithannie.
- **One lesson** (`comparison.md`, 31 Aug). Still the biggest gap.
- **`social/ledger.md` is empty**, though two reels are live and embedded in
  the site. See the reconciliation task below.
- **Nothing has ever been posted to Instagram from the queue.**

## Working on this from the Claude desktop app

Open this folder as a **Local** session with **Worktree** off. Local matters:
the photos come from the Google Drive folder synced to the owner's PC, and
the photo tools live in `~/.claude/tools/photo-tool/`. A cloud session can
see neither, so it only suits wording and layout fixes.

- `CLAUDE.md` holds the rules and loads by itself.
- New entry or new photos: the `publish` skill. Instagram: `social`.
- Preview: ask for the site in the browser pane, or `npm run preview`.
- Push to `main` only after the owner says yes. It is live in about a minute.

## What got cut, 29 December

The project had grown more moving parts than it had energy to feed, which is
exactly the failure mode `PLANNING.md` warned about. So:

- **The newsletter is gone.** "A letter from Annie" is removed entirely: the
  skill, `newsletter/`, the `NEWSLETTER` constant, the postcard card and its
  CSS. Never sent once in four months. Reasoning is in the decisions log.
- **The privacy page obligation goes with it.** Nothing on the site collects
  an email address any more, so there is nothing to disclose. This was the
  task blocking everything else in the old list, and it evaporated.
- **No daily cadence.** The 14 Sep to 29 Dec gap gets a few period entries,
  dated when things actually happened, not a backfilled entry per day.

What is left is the shape the project started as: a journal, some lessons, and
Instagram posts made out of both.

---

## Do first

**Reconcile `social/ledger.md`.** Two reels are live and embedded in the site
but recorded nowhere, so `/social plan` still treats both angles as unused:

- `instagram.com/reel/DcqTl8VMmit/` embedded in the 30 Aug entry
- `instagram.com/reel/DctiKRKsIFM/` embedded in the 1 Sep entry

The posted dates, pillars and angles need a look from you, since none of that
can be read off an embed.

**Tidy the Drive photo folder.** The autumn photos are still in the download
folders inside `PHOTOS` (`Photos-1-001 (4)`, `Photos-1-001 (5)` and
`whatsapp download`), and the ones already used have not been moved to
`z_Archive`. The 500MB zip next to them looks like a leftover of folder (5).

**Small things left open from the reset**, all owner calls:

- The catch-up entries left out some photos and trimmed some of the dictated
  wording. Restore anything that is missed.
- Three of the cover photos link to posts matched by subject: the ball to
  14 Nov, the two dogs to 5 Oct, the vine to 17 Oct.
- "Keeping things private" on How Claude Helps still says posts hold back
  when the house is empty. That rule was relaxed in December, so the wording
  is now stricter than what happens.
- Three labels were written without being checked: "My favourite spots",
  "Surprise me" and "Every day".

---

## The one that still matters most

**Dictate some lessons.** `src/lessons/` has one file in it. This was called
the biggest single gap in August and four months later it is a bigger one, for
the same reasons: it is the most saveable format on Instagram, it is the only
content that makes the site about raising a dog rather than only about one
dog, and it is the evidence base for anything ever built off the back of this.

The material already exists in the journal. The three identified in August
are still unwritten:

- Telling her off for sofa-biting was teaching the opposite of what we wanted
  (26 Aug)
- Making the crate door *reopening* the reliable part, not the closing
  (26 Aug)
- Controlling the environment, and what happens when you cannot (30 Aug)

The autumn entries will have more in them. Ten minutes of
dictation each. Claude tidies the prose, never supplies the insight, per
`src/lessons/README.md`.

---

## Content

**Eight post ideas are still queued** in `social/ideas.md`, all using photos
already committed. They have not gone stale, because nothing has been posted.
The suggested opening three still stand: the sofa-biting carousel (highest
save potential), homecoming (pin it), paw pads (costs nothing).

Two need a decision now that time has moved:

- **Idea #2, two weeks home**, was calendar-timed to 4 September and that date
  has passed. The 4 Sep entry exists but its photos are the chewed wallpaper,
  not an echo of `2026-08-21/nap.jpg`. Either retire it or re-aim the
  then-vs-now format at a landmark that is actually ahead.
- **Idea #4, the mats she weed on**, still has no photo. Either take one of
  the mats or let it run as a text-led card. Do not substitute an unrelated
  photo.

**The hero reel was never filmed.** The shot list is still waiting at
`social/queue/2026-08-31-hero/shotlist.md`: Chill Annie, then Baby Shark
Annie, eight shots, roughly 15 seconds cut, loops back on itself. If only one
shot happens, get shot 4, the frame where her eyes change. Worth checking the
premise still holds, since an 18-week-old dog may not do the baby shark flip
the way an eight-week-old did. If she has grown out of it, that is itself the
then-vs-now post.

---

## When you feel like it

- **Set up Google Search Console.** Verify `annie-and-claude.com` and submit
  `https://annie-and-claude.com/sitemap.xml`. The sitemap exists and is
  correct; nothing is indexed until Google is told it is there. Four months of
  not being indexed is four months of the crossbreed page not being found.
  Worth doing Bing Webmaster Tools at the same time, since Bing's index feeds
  some AI answers.
- **Add `#coltriever` to the Instagram bio**, if it is still not there. The
  bio was written before the research came back. `#coltriever` has 34,419
  posts against `#gollie`'s 25,684 and is a much cleaner tag. Reasoning is in
  `.claude/skills/social/references/formats.md`.
- **Add to the crossbreed page.** It is live at
  `/golden-retriever-border-collie.html` and built entirely from one
  dictation. Another ten minutes of material makes it materially better, and
  it is the page most likely to bring strangers to the site from search.
- **Tell the build story somewhere dev-facing.** LLM citation tracks with
  being linked from elsewhere far more than with anything on your own domain.
  This is also where the Claude association gets made properly, since the
  Instagram grid deliberately never mentions it.

---

## Not doing, on purpose

Recorded so they do not get re-proposed. Fuller reasoning in `PLANNING.md`
and the skill files.

- **The newsletter.** Dropped 29 Dec 2026. Do not rebuild it, do not propose
  a replacement on another platform, and do not re-add a sign-up card.
- Auto-publishing to Instagram via Meta's API. App Review is 2 to 4 weeks and
  rejectable, to save about a minute a day.
- Any transcription or rough-cut tooling. Premiere 2025 already does it
  better.
- Ongoing scraping or a metrics dashboard. Insights get read in the app,
  weekly at most.
- Analytics of any kind on the site.
- After Effects overlay templates. Revisit after four hero reels, once it is
  clear which overlays actually repeat.
- Backfilling a journal entry per day for the 14 Sep to 29 Dec gap. A few
  truthful period entries, not an invented daily record.
- A second niche research pass, unless a specific question comes up that the
  peer reels data would answer.
