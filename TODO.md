# TODO

Where things stand as of Tuesday 29 December 2026. This is the operational
list. The strategy and the decisions log live in `PLANNING.md`; the post
backlog lives in `social/ideas.md`.

The previous version of this file was written on 30 August and had drifted
badly out of date by the time it was read again, so the first section is the
honest reckoning and the second is the deliberate cutting back.

---

## Where we actually are

The site last changed on **13 September 2026**, 107 days ago. Annie is 18
weeks past homecoming. The journal covers 21 August to 13 September and stops.

- **19 journal entries**, 21 Aug to 13 Sep, with gaps at 5 to 7 Sep, 10 Sep
  and 12 Sep. Nothing after 13 Sep.
- **One lesson** (`comparison.md`, 31 Aug). Three more were identified in
  August and never dictated.
- **`social/ledger.md` is empty**, though two reels are live and embedded in
  the site. See the reconciliation task below.
- **Nothing has ever been posted to Instagram from the queue.** Eight ideas
  are still sitting in `social/ideas.md`.
- **No photos in Drive after 13 September.** `PHOTOS/z_Archive` holds 119
  files and the newest is `PXL_20260913_*`. `VIDEOS` stops at 28 Aug.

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

**Drop the autumn photos into Drive.** Everything about the catch-up is
blocked on this and nothing else is. The folder is
`F:\My Drive\PUBLIC FACING FILES\ANNIE\PHOTOS\`. Anything from 14 September
onwards, straight off the phone, no sorting needed.

**Then the catch-up pass.** Claude reads the EXIF dates, groups the photos
into candidate days, and comes back with a list of dates and thumbnails. You
say what happened on the ones worth a post. Four or five period entries, not
a hundred. The mechanical work is all on Claude's side; your side is talking.

**Reconcile `social/ledger.md`.** Two reels are live and embedded in the site
but recorded nowhere, so `/social plan` still treats both angles as unused:

- `instagram.com/reel/DcqTl8VMmit/` embedded in the 30 Aug entry
- `instagram.com/reel/DctiKRKsIFM/` embedded in the 1 Sep entry

The posted dates, pillars and angles need a look from you, since none of that
can be read off an embed.

**Rotate the HikerAPI key.** Still outstanding from August. It came through a
chat message, so treat it as exposed. The key lives in
`~/.claude/tools/niche-research/.env`, outside this repo. Relevant again
because the research method is being reused on another project; the method
itself is written up in `METHOD.md` next to it.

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

Four months of unlogged training has presumably produced more. Ten minutes of
dictation each. Claude tidies the prose, never supplies the insight, per
`src/lessons/README.md`.

---

## Content, once the photos land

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
