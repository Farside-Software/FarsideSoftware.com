# Launch and distribution kits

Prepared 17 December 2026. Drafts for Nick. **Nothing here has been posted, uploaded, sent or submitted**, and no account was created. Every email is a draft that Nick sends himself; creating a Product Hunt account and choosing to launch is his call.

## Read this first

- **Copy rules applied:** no "we", "us" or "our" in anything customer-facing (the app is named; Nick's own Product Hunt comment and press emails use "I"); no competitor apps or companies named; no prices in posts, captions or video descriptions; Maestro is for every Tesla and never framed around the Cybertruck (models are always listed as Model S, 3, X, Y and Cybertruck); Bad Artist names iPhone Duo first when it lists devices and never explains it; no Bluesky.
- **State of the channels (from the notes, 17 Dec):** X posting is paused (`~/.x/PAUSED`; @FarsideSoftware has a reach label since 10 Dec). Instagram @badartistgame is behind a "confirm you're human" check since 12 Dec (Nick's to clear); the browser pane is signed out of @maestro_shows. Bad Artist has **no TikTok account** (TikTok sign-up only works in the phone app). YouTube: Maestro and Bad Artist channels exist; saved sign-ins expire and re-consent is Nick's. No studio-wide (all-apps) YouTube, Instagram or TikTok account is recorded.
- **Tracked links** follow the calendar's rule: `https://farsidesoftware.com/go/<slug>?ct=<channel>_<campaign>`, tag letters, numbers, `_` and `-`, at most 40 characters (all links below were checked by script). Instagram and TikTok captions cannot hold a clickable link, so those captions say "Link in bio" and the per-clip tag is for a Story sticker or pinned comment. Test each new link once before use: `/go/<app>` redirects in the browser, not on the server. Website analytics are off; results show only in App Store Connect's App Analytics under campaigns.
- **Not done:** no link was opened or tested, no video was watched end to end (frames were sampled), and no audio was listened to.

---

## 1. Product Hunt launch kits

Fit, honestly: the studio's own Bad Artist plan files Product Hunt under "What to skip", and an earlier outreach pass could not confirm Product Hunt's rules. Maestro has the best visual hook (the 3-D stage); Backstamp is a small utility and should be treated as one. Pick one app, not three.

### Common launch-day checklist

1. **Nick decides everything below.** Creating a Product Hunt account, choosing to launch and posting are his steps. The studio notes record that a Product Hunt login was not set up (`Company/TODO for Nick.md`), and sign-in, codes and any human check are his alone.
2. Read Product Hunt's current launch guide and rules on the day you start, because they change; the field limits and image sizes in this kit are from memory of the launch form (tagline 60, description 260) and should be re-read there. Do not ask anyone for upvotes: Product Hunt's rules forbid it, and the studio rule against mass requests for ratings points the same way.
3. One product per launch, and one launch at a time. Do not stack Maestro, Bad Artist and Backstamp in the same week; give each its own day and its own tracked link.
4. A week before: finish the maker profile (name, photo, one-line bio), choose the launch day (a weekday), check the app is live and not in review, and re-read the store page for any line that is wrong (Bad Artist: wait for the 1.0.4 description fix).
5. Day before: upload gallery images and the video link, paste the tagline and description from this file, set the website link to the tracked `/go/` link, save the first comment as a draft, and open the page as a logged-out visitor in the Browser pane to look at it.
6. Launch day: the page goes live at midnight Pacific; post the first comment straight away; then spend the day answering every comment in plain words and in the studio voice (first person singular for Nick's own replies; the app is named, never "we").
7. Same day, own channels only: one X post from the right account (no prices; Bad Artist names iPhone Duo first), one LinkedIn page post. No reply blasts: on 4 Dec 31 replies drew about one view each.
8. After: read App Analytics for the `producthunt_*` campaign tag in App Store Connect (site analytics are off), write one line in the launch log, and thank the people who commented.

### Maestro

| Field | Text | Count |
|---|---|---|
| Tagline (60 max) | Turn any song into a Tesla light show | 37 |
| Description (260 max) | Add a song and Maestro writes a light show for your Tesla, then plays it on 3-D cars you can turn and zoom. Save it to a USB drive and the car plays it. Every Tesla, on iPhone, iPad and Mac. No AI, nothing uploaded. Free to try. | 228 |
| Topics | iOS, Mac, Music (and a car or electric-vehicle topic if Product Hunt offers one when the form is filled in; pick at most three) | |
| Website link | `https://farsidesoftware.com/go/maestro?ct=producthunt_maestro` | |
| Thumbnail | `Websites/FarsideSoftware/public/press/maestro/icon.png` (the app icon; Product Hunt wants a square thumbnail, 240x240 or larger). | |

**First comment (Nick's voice, first person singular).** Paste after the page is live. Every product fact below is from the catalog, the live store text or the studio notes; the bracketed line is Nick's to fill in or delete.

````text
Hi, I'm Nick. I make Maestro at Farside Software, a small independent studio.

Maestro turns a song into a light show for a Tesla. You add a song, Maestro listens to it the way a choreographer would (beats, sections, drops, the quiet parts that deserve darkness) and writes a show mapped to the lights your car has. You save it to a USB drive and the car plays it.

What is new in 2.2, released 14 December: a 3-D stage. You can turn and zoom around the cars, watch doors, trunks, mirrors and Falcon Wing doors move with the music, and line up several cars at once before anything goes near the car.

Things I would rather say up front:
- It works with every Tesla: Model S, 3, X, Y and Cybertruck.
- Everything is computed on your device. There is no AI service and nothing is uploaded. The same song, options and seed always give the same show.
- A sample show and your first two exports are free. One purchase unlocks the rest on iPhone, iPad and Mac, with no subscription.
- Maestro is independent and is not affiliated with or endorsed by Tesla, Inc.

[Nick: add one true sentence here about why you built it. Nothing in this draft is a personal anecdote, because none is recorded in the studio notes.]

I would like to hear which Tesla model you play shows on and what the USB step was like for you.
````

**Gallery order** (paths are relative to `~/Developer/Farside Software/`):

| # | What | File | Notes |
|---|---|---|---|
| 1 | Maestro 3-D app preview (video, 29.7 s). Upload to YouTube or Vimeo first (Product Hunt takes a video link, not a file). | `Websites/FarsideSoftware/public/video/maestro-preview.mp4` | Shows the 3-D stage, doors and trunks moving, lineups, Busier/Calmer and the vertical video export, on the cleared sample song. Portrait 720x1560. |
| 2 | Mac screenshot: Any song. Every Tesla. | `Apps/Maestro/Marketing/Maestro 2.2.0/store-screenshots/final/mac/01.png` | 2880x1800 landscape, the best shape for Product Hunt. NOTE: the PNGs in this folder are Git LFS pointers on this Mac (132 bytes); run `git lfs pull` in `Apps/Maestro` to get the images. |
| 3 | Mac screenshot: Add a song. Get a show. | `Apps/Maestro/Marketing/Maestro 2.2.0/store-screenshots/final/mac/02.png` | Same note. |
| 4 | Mac screenshot: Edit every single light (Sequence Editor) | `Apps/Maestro/Marketing/Maestro 2.2.0/store-screenshots/final/mac/03.png` | Same note. |
| 5 | Mac screenshot: Walk around every Tesla | `Apps/Maestro/Marketing/Maestro 2.2.0/store-screenshots/final/mac/04.png` | Same note. |
| 6 | Mac screenshot: Made for the feed (vertical video export) | `Apps/Maestro/Marketing/Maestro 2.2.0/store-screenshots/final/mac/05.png` | Same note. The README calls Mac 05 one of the dimmest shots; swap it for iPad 04 (One car. Or the fleet.) if it looks weak. |
| 7 | Optional: the how-it-works vertical video | `Marketing/Social videos/Maestro social (9x16).mp4` | 16.3 s, 1080x1920, no real car footage. Better as the video link than as a gallery image. |

**Notes**

- Do not use the older real-car clips as the lead: three Cybertruck clips show an employer's sticker, the old studio name and a licence plate (see `Marketing/X/blitz-2026-12-04.md`), and Maestro is never framed around the Cybertruck.
- Product Hunt link field: `https://farsidesoftware.com/go/maestro?ct=producthunt_maestro`.
- Fit: Product Hunt's audience is technical and likes a clear demo; the 3-D stage is the visual hook. Maestro has a seasonal peak (light shows peak in December), so a January launch has a weaker hook than a December one. Timing is Nick's call.

### Bad Artist

| Field | Text | Count |
|---|---|---|
| Tagline (60 max) | Draw badly. Guess loudly. | 25 |
| Description (260 max) | A party game where nobody can draw, and that is the fun. One person draws a secret word, everyone shouts guesses. Play with one phone, on a TV or online. Made for iPhone Duo, plays on any iPhone or iPad. Free to play. | 217 |
| Topics | iOS, Games, Family (pick at most three) | |
| Website link | `https://farsidesoftware.com/go/badartist?ct=producthunt_badartist` | |
| Thumbnail | `Websites/FarsideSoftware/public/press/badartist/icon.png`. | |

**First comment (Nick's voice, first person singular).** Paste after the page is live. Every product fact below is from the catalog, the live store text or the studio notes; the bracketed line is Nick's to fill in or delete.

````text
Hi, I'm Nick, and I make Bad Artist at Farside Software.

Bad Artist is a draw-and-guess party game for people who cannot draw. One player gets four word cards, picks one and draws it. Everyone else shouts guesses out loud, and the artist taps Got It when someone gets it. Local play needs no accounts and no setup.

How it plays:
- Four modes (Free Play, Teams, Rush and Streak) and five twists (One Line, Vanishing Ink, Tiny Canvas, One Colour, Blindfold), all free.
- Over 4,000 words in 21 packs. Eleven packs are free, Holidays & Celebrations among them. Bad Artist Pro is one optional purchase that unlocks the other ten and custom word lists, with no subscription.
- Pass one phone around, put the drawing on a TV, or play online with friends over SharePlay. Quick play over Game Center matches strangers; there is no free-text chat.
- On iPhone Duo, stand it half open: the artist draws on the inside and the drawing shows on the outer screen facing the table. I own one and use it every day, which is why the game is built around it. It plays on any iPhone or iPad too.

[Nick: add one true sentence on why a drawing game. No personal anecdote is recorded in the studio notes, so none is written here.]

If you try it at a real game night, tell me what the table did. That is the part I cannot test alone.
````

**Gallery order** (paths are relative to `~/Developer/Farside Software/`):

| # | What | File | Notes |
|---|---|---|---|
| 1 | Header: the product page art | `Marketing/Duo Scribble launch/final/creative-assets/header.png` | 3840x1646, close to the 1270x760 shape after a crop; check the crop before uploading. |
| 2 | Announcement card, landscape | `Marketing/Duo Scribble launch/final/announcement/bad-artist-announcement-landscape.png` | 3200x1800. |
| 3 | Duo shot 3: Draw inside. Show outside. | `Marketing/Duo Scribble launch/final/duo/03.png` | 1398x2034 portrait. Product Hunt prefers landscape, so place it on a plain background in Affinity first (marketing stills are final only when exported from the layered .af). |
| 4 | iPhone shot 1: Bad drawings, big laughs. | `Marketing/Duo Scribble launch/final/iphone-6.9/01.png` | 1320x2868 portrait; same note. |
| 5 | iPhone shot 2: Put it on the TV | `Marketing/Duo Scribble launch/final/iphone-6.9/02.png` | Same note. |
| 6 | Holiday card, landscape (use only while the holiday pack is the news) | `Marketing/Duo Scribble launch/final/holiday-push/holiday-card-landscape.png` | 3200x1800. Drop it outside December. |
| 7 | Video: the first Guess it clip (octopus) | `Marketing/Duo Scribble launch/social-kit-2026-12-10/1 octopus.mp4` | 13.7 s, 1080x1920, already on the Bad Artist YouTube channel (https://youtube.com/shorts/chL6EoDoS8U), so link that instead of uploading a file. |

**Notes**

- Caution from the studio's own plan: `Marketing/Duo Scribble launch/marketing-plan-2026-12.md` lists Product Hunt under "What to skip" for Bad Artist ("wrong audience"). This kit is built because Nick asked for it; it is a weak fit and the least likely of the three to pay off.
- Product Hunt link field: `https://farsidesoftware.com/go/badartist?ct=producthunt_badartist`. Earlier Bad Artist posts used the Game night custom product page (`?ppid=2da3340c-...`); `/go/` does not carry that parameter, so those two will not be comparable in App Analytics.
- Wait for 1.0.4 to be live before a launch: the live 1.0.3 description still says "Drawings stay on your device", which is wrong for online play (the fix is in `docs/aso-upgrade-kit.md`). A launch sends readers to that page.

### Backstamp

| Field | Text | Count |
|---|---|---|
| Tagline (60 max) | Put the right date back on your Mac photos | 42 |
| Description (260 max) | A small Mac utility for Apple Photos. Backstamp finds photos with missing or wrong dates, shows the evidence for each suggested date, and merges duplicates. Nothing in your library changes until you click Apply. Free to try. | 224 |
| Topics | Mac, Photography, Productivity (pick at most three) | |
| Website link | `https://farsidesoftware.com/go/backstamp?ct=producthunt_backstamp` | |
| Thumbnail | `Websites/FarsideSoftware/public/press/backstamp/icon.png`. | |

**First comment (Nick's voice, first person singular).** Paste after the page is live. Every product fact below is from the catalog, the live store text or the studio notes; the bracketed line is Nick's to fill in or delete.

````text
Hi, I'm Nick, and I make Backstamp at Farside Software. It is a small Mac utility, not a big app, and I would like to describe it that way.

A backstamp is the date a photo lab printed on the back of a print. Backstamp does the same job for a Photos library, iCloud Photos included. It finds photos whose dates are missing or wrong and suggests the right one, and it shows the evidence: file metadata, a matching photo in your library, the phone's file-number sequence, version clues, the filename. It also finds duplicate photos and videos and merges them, carrying over the favourite, the earliest date, the location and the albums. Import Check sorts a folder into new, already in Photos, duplicate and unreadable before you import it.

How it stays safe: it reads freely and writes only when you click Apply. A journal line is written before every change, History can revert, and merged copies go to Recently Deleted. It is sandboxed and uses no network apart from iCloud downloads.

It needs macOS 26. The first 25 fixes are free, and one optional unlock removes the limit. Undo is never behind the paywall.

[Nick: one true sentence on what made you build it. Backstamp began as two small prototype utilities that were merged on 19 November; nothing more personal is recorded.]

If it gets a date wrong, I want to see that case.
````

**Gallery order** (paths are relative to `~/Developer/Farside Software/`):

| # | What | File | Notes |
|---|---|---|---|
| 1 | Every photo gets its date back | `Apps/Backstamp/Marketing/Backstamp 1.0/store-screenshots/final/backstamp-mac-01.png` | 2880x1800 landscape, real file (checked). |
| 2 | See the evidence behind every date | `Apps/Backstamp/Marketing/Backstamp 1.0/store-screenshots/final/backstamp-mac-02.png` | Same. |
| 3 | Merge duplicates, keep the best | `Apps/Backstamp/Marketing/Backstamp 1.0/store-screenshots/final/backstamp-mac-03.png` | Same. |
| 4 | Check a folder before you import | `Apps/Backstamp/Marketing/Backstamp 1.0/store-screenshots/final/backstamp-mac-04.png` | Same. |
| 5 | Nothing changes until you Apply | `Apps/Backstamp/Marketing/Backstamp 1.0/store-screenshots/final/backstamp-mac-05.png` | Same. |
| 6 | Undo anything from History | `Apps/Backstamp/Marketing/Backstamp 1.0/store-screenshots/final/backstamp-mac-06.png` | Same. |
| 7 | Video: Mac App Preview (v3, web) | `Apps/Backstamp/Marketing/Backstamp 1.0/app-preview/Backstamp 1.0 App Preview (Mac) v3 web.mp4` | Upload to YouTube or Vimeo and link it. Which preview version is the live one was not checked. |

**Notes**

- Backstamp is marketed modestly: one plain post per channel, and it already had its one X post and one LinkedIn post (25 Nov). A Product Hunt page is a third channel; whether that is still "modest" is Nick's call. The tagline and comment above stay small on purpose.
- Product Hunt link field: `https://farsidesoftware.com/go/backstamp?ct=producthunt_backstamp` (a Mac-only app, so the link always opens the Mac App Store).
- Screenshots use stock demo photos, never personal ones (owner rule), so the gallery is safe to publish as is.

---

## 2. Shorts, Reels and TikTok upload pack

Fifteen entries from the existing videos. Each has a title (YouTube Shorts, 100 characters max), a description, a short caption for Reels and TikTok, hashtags, and its tracked links. Status says whether it can go as is. **Nothing here has been uploaded.**

### Frame-check note for the Maestro clips

Three older Cybertruck clips show an employer's sticker, the old studio name and the licence plate, so they are banned (listed below). The clips I frame-checked for this pack were sampled one frame every 2.5 seconds at low resolution, so a plate that flashes between samples would be missed, and a plate that is in frame but not readable at that size is still flagged. **Clips I could not clear:** M-02, M-03 and M-04 (real footage; plate or house number in frame, and uncleared commercial songs). Only the Matte renders (M-01, M-05) and the Bad Artist and other-app renders are clear of real-world identifiers. Nick should watch any real-car clip once, full size, with the sound on, before it goes anywhere.

### Rules for this pack

- Post one video per channel per day at most. Christmas captions (Bad Artist) only until 27 Dec; use the evergreen caption after.
- Audio: only audio Nick has cleared. "Oh, Hello!" is cleared for ads (11 Dec). The commercial songs named in the real-car clips are not.
- Pinned comment or Story sticker text: `Link: <the tracked link>`.
- Maestro clips end with the non-affiliation line in the YouTube description; add it to every Maestro upload.

### The 15 entries

#### M-01. Maestro: Song in, Tesla light show out

- **File:** `Marketing/Social videos/Maestro social (9x16).mp4` (1080x1920, 16.3 s)
- **Status:** Ready (check audio first)
- **Already posted?** A 16.3 s variant (`Marketing/X/media/post5-maestro.mp4`) went out on @FarsideSoftware on 10 Dec. The @Maestro_Shows post of this exact file (11 Dec 11:00) did not go out: the schedule halted when the account locked on 10 Dec. Not logged on YouTube, Instagram or TikTok.
- **Frame and audio check:** Matte render of the app (top-down cars on a phone), no real car, no plate. Its audio was not listened to here.
- **Where:** Maestro YouTube channel, Instagram @maestro_shows, TikTok @maestro_shows
- **YouTube Shorts title** (29): Song in, Tesla light show out
- **YouTube description:**

````text
Add a song to Maestro and it finds the beat and times the lights to it. Save the show to a USB drive and plug it into the car.

For Model S, 3, X, Y and Cybertruck, on iPhone, iPad and Mac. A sample show is free to try.

Maestro is not affiliated with or endorsed by Tesla, Inc.

Get Maestro on the App Store: https://farsidesoftware.com/go/maestro?ct=youtube_howitsmade

#tesla #teslalightshow #teslatok #ev #Shorts
````

- **Reels and TikTok caption** (37): Song in, light show out. Link in bio.  
  Hashtags: #tesla #teslalightshow #teslatok #ev
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/maestro?ct=instagram_howitsmade`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/maestro?ct=tiktok_howitsmade`

#### M-02. Maestro: Two Teslas, one song, one light show each

- **File:** `Marketing/Video/2026-11-08/posts/3 Both Cars Wizards In Winter.mp4` (1080x1920, 40.8 s, real footage)
- **Status:** HOLD: Nick to clear the song
- **Already posted?** Not found in any posting log; check the @maestro_shows grid before posting.
- **Frame and audio check:** Frame-checked (one frame every 2.5 s): front views of a Model 3 and a Cybertruck, no tailgate, no sticker, no plate seen. A house number is readable on the garage in the background. The song is Wizards In Winter, a commercial track Nick has not cleared (only "Oh, Hello!" is cleared for ads); YouTube and TikTok may mute it or claim it. The baked-in end card has an untracked farsidesoftware.com line.
- **Where:** Instagram @maestro_shows, TikTok @maestro_shows (YouTube only if the song is cleared)
- **YouTube Shorts title** (41): Two Teslas, one song, one light show each
- **YouTube description:**

````text
Maestro writes a light show for each car from one song. Exporting for several cars makes a folder for each one.

For Model S, 3, X, Y and Cybertruck, on iPhone, iPad and Mac. A sample show is free to try.

Maestro is not affiliated with or endorsed by Tesla, Inc.

Get Maestro on the App Store: https://farsidesoftware.com/go/maestro?ct=youtube_bothcars

#tesla #teslalightshow #teslatok #ev #Shorts
````

- **Reels and TikTok caption** (34): Two Teslas, one song. Link in bio.  
  Hashtags: #tesla #teslalightshow #teslatok #ev
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/maestro?ct=instagram_bothcars`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/maestro?ct=tiktok_bothcars`

#### M-03. Maestro: A Model 3 playing a light show made in seconds

- **File:** `Marketing/Video/2026-11-08/posts/2 Model 3 Wizards In Winter.mp4` (1080x1920, 33.1 s, real footage)
- **Status:** HOLD: plate and song
- **Already posted?** Posted on X by @Maestro_Shows, 4 Dec 09:42 (blitz schedule, entry 0).
- **Frame and audio check:** The last scene is the car's rear and a licence plate is in frame (not readable at the size checked, but in frame). Blur or cut the final 8 s, or leave it out. Garage house number visible in the opening. Same commercial-song issue as M-02. The 4 Dec note calls this clip clean; it is clean of stickers, not of the plate.
- **Where:** Instagram @maestro_shows, TikTok @maestro_shows
- **YouTube Shorts title** (46): A Model 3 playing a light show made in seconds
- **YouTube description:**

````text
A Model 3 playing a light show that Maestro wrote from one song.

For Model S, 3, X, Y and Cybertruck, on iPhone, iPad and Mac. A sample show is free to try.

Maestro is not affiliated with or endorsed by Tesla, Inc.

Get Maestro on the App Store: https://farsidesoftware.com/go/maestro?ct=youtube_model3

#tesla #teslalightshow #teslatok #ev #model3 #Shorts
````

- **Reels and TikTok caption** (51): One song, one Model 3, one light show. Link in bio.  
  Hashtags: #tesla #teslalightshow #teslatok #ev #model3
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/maestro?ct=instagram_model3`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/maestro?ct=tiktok_model3`

#### M-04. Maestro: Drop in a song. Get a Tesla light show.

- **File:** `Marketing/Video/2026-11-12/posts/A Model 3 Drop in a song.mp4` (1080x1920, 19.9 s, real footage)
- **Status:** HOLD: plate
- **Already posted?** Queued for @Maestro_Shows on 10 Dec 11:00 but did not post (the 10 Dec account lock halted the schedule). Not logged anywhere else.
- **Frame and audio check:** The last scene shows the rear of the car with a plate in frame; blur it or trim before the end card. The song is not named in the clip; its rights were not checked.
- **Where:** Instagram @maestro_shows, TikTok @maestro_shows, YouTube Maestro channel
- **YouTube Shorts title** (39): Drop in a song. Get a Tesla light show.
- **YouTube description:**

````text
That is the whole app: pick your Tesla, add a song, and Maestro writes the show.

For Model S, 3, X, Y and Cybertruck, on iPhone, iPad and Mac. A sample show is free to try.

Maestro is not affiliated with or endorsed by Tesla, Inc.

Get Maestro on the App Store: https://farsidesoftware.com/go/maestro?ct=youtube_dropasong

#tesla #teslalightshow #teslatok #ev #iphone #Shorts
````

- **Reels and TikTok caption** (52): Drop in a song. Get a Tesla light show. Link in bio.  
  Hashtags: #tesla #teslalightshow #teslatok #ev #iphone
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/maestro?ct=instagram_dropasong`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/maestro?ct=tiktok_dropasong`

#### M-05. Maestro: Turn, zoom and walk around every Tesla in the show

- **File:** `Websites/FarsideSoftware/public/video/maestro-preview.mp4` (720x1560, 29.7 s (the App Store preview))
- **Status:** Ready (reframe first)
- **Already posted?** Site and App Store only. Not on any social channel in the logs.
- **Frame and audio check:** Frame-checked: app screens only, no real car, no plate; the sample song is "Oh, Hello!" (cleared for ads). Aspect is 6:13, taller than 9:16, so Reels and TikTok will crop it; re-export at 1080x1920 from the Matte project first. Low resolution for the feed.
- **Where:** Maestro YouTube channel, Instagram @maestro_shows, TikTok @maestro_shows
- **YouTube Shorts title** (50): Turn, zoom and walk around every Tesla in the show
- **YouTube description:**

````text
Maestro 2.2 plays the light show on 3-D cars you can turn and zoom. Doors, trunks and mirrors move to the music, you can pick a layout for several cars, and the show exports as a video, vertical for social.

For Model S, 3, X, Y and Cybertruck, on iPhone, iPad and Mac.

Maestro is not affiliated with or endorsed by Tesla, Inc.

Get Maestro on the App Store: https://farsidesoftware.com/go/maestro?ct=youtube_stage3d

#tesla #teslalightshow #teslatok #ev #Shorts
````

- **Reels and TikTok caption** (72): Turn the stage. Zoom in. Watch the doors move to the music. Link in bio.  
  Hashtags: #tesla #teslalightshow #teslatok #ev
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/maestro?ct=instagram_stage3d`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/maestro?ct=tiktok_stage3d`

#### B-01. Bad Artist: Three wrong guesses, one right one

- **File:** `Marketing/Duo Scribble launch/social-kit-2026-12-10/3 cat.mp4` (1080x1920, 14.8 s)
- **Status:** Ready for Reels (Instagram blocked); TikTok needs an account
- **Already posted?** YouTube Short live (12 Dec, https://youtube.com/shorts/uiYsHE7dfVc). Instagram: NOT posted (the 12 Dec human check). X: not posted.
- **Frame and audio check:** Matte render, no real people or cars. Old approval-list copy `approval-list/clip3.mp4` is a 540x960 preview; use the social-kit file.
- **Where:** Instagram @badartistgame (Reel 3), TikTok (account does not exist yet)
- **YouTube Shorts title** (34): Three wrong guesses, one right one
- **YouTube description:**

````text
What would you have said? Bad Artist is the drawing party game for one phone and a whole table.

Get Bad Artist on the App Store: https://farsidesoftware.com/go/badartist?ct=youtube_cat

#partygame #gamenight #drawing #Shorts
````

- **Reels and TikTok caption** (165): Three wrong guesses, one right one. What would you have said? Bad Artist is a drawing party game for one phone and a whole table. Free on the App Store. Link in bio.  
  Hashtags: #partygame #gamenight #drawing
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/badartist?ct=instagram_cat`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/badartist?ct=tiktok_cat`

#### B-02. Bad Artist: Bubbles? A magician? A carrot?

- **File:** `Marketing/Duo Scribble launch/social-kit-2026-12-10/4 snowman.mp4` (1080x1920, 14.8 s)
- **Status:** Ready for Reels; TikTok needs an account
- **Already posted?** YouTube Short live (13 Dec, https://youtube.com/shorts/OHG3z0WOMoQ). Instagram: not posted.
- **Frame and audio check:** Matte render. December theme: use before the holiday caption window closes (27 Dec), or use the evergreen caption.
- **Where:** Instagram @badartistgame, TikTok (needs account)
- **YouTube Shorts title** (30): Bubbles? A magician? A carrot?
- **YouTube description:**

````text
Guess it before the table does. Bad Artist is the party game where nobody can draw.

Get Bad Artist on the App Store: https://farsidesoftware.com/go/badartist?ct=youtube_snowman

#christmasgames #familygamenight #partygame #Shorts
````

- **Reels and TikTok caption** (110): Bubbles? A magician? A carrot? Guess it before the table does. Bad Artist, free on the App Store. Link in bio.  
  Hashtags: #christmasgames #familygamenight #partygame
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/badartist?ct=instagram_snowman`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/badartist?ct=tiktok_snowman`

#### B-03. Bad Artist: A baseball bat? A frying pan? A violin?

- **File:** `Marketing/Duo Scribble launch/social-kit-2026-12-10/5 guitar.mp4` (1080x1920, 14.8 s)
- **Status:** Ready for Reels; TikTok needs an account
- **Already posted?** YouTube Short live (15 Dec, https://youtube.com/shorts/595jJ5KGqX8). Instagram: not posted.
- **Frame and audio check:** Matte render.
- **Where:** Instagram @badartistgame, TikTok (needs account)
- **YouTube Shorts title** (39): A baseball bat? A frying pan? A violin?
- **YouTube description:**

````text
Guess it before the table does. Bad Artist is the party game where nobody can draw.

Get Bad Artist on the App Store: https://farsidesoftware.com/go/badartist?ct=youtube_guitar

#partygame #gamenight #drawing #Shorts
````

- **Reels and TikTok caption** (119): A baseball bat? A frying pan? A violin? Guess it before the table does. Bad Artist, free on the App Store. Link in bio.  
  Hashtags: #partygame #gamenight #drawing
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/badartist?ct=instagram_guitar`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/badartist?ct=tiktok_guitar`

#### B-04. Bad Artist: A tree? Two trees? A moose?

- **File:** `Marketing/Duo Scribble launch/social-kit-2026-12-10/6 reindeer.mp4` (1080x1920, 15.9 s)
- **Status:** Ready for Reels; TikTok needs an account
- **Already posted?** YouTube Short live (14 Dec, https://youtube.com/shorts/JJfpO_VPc50). Instagram: not posted. The plan wanted this on or before 18 Dec.
- **Frame and audio check:** Matte render; shows iPhone Duo half open in laptop pose, as the brand rule requires. Do not explain the device.
- **Where:** Instagram @badartistgame, TikTok (needs account)
- **YouTube Shorts title** (27): A tree? Two trees? A moose?
- **YouTube description:**

````text
On iPhone Duo, the outer screen shows the drawing to the whole table. Any iPhone works too. Bad Artist is the party game where nobody can draw.

Get Bad Artist on the App Store: https://farsidesoftware.com/go/badartist?ct=youtube_reindeer

#christmasgames #familygamenight #partygame #Shorts
````

- **Reels and TikTok caption** (166): A tree? Two trees? A moose? On iPhone Duo the outer screen shows the drawing to the whole table; any iPhone works too. Bad Artist, free on the App Store. Link in bio.  
  Hashtags: #christmasgames #familygamenight #partygame
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/badartist?ct=instagram_reindeer`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/badartist?ct=tiktok_reindeer`

#### B-05. Bad Artist: A crocodile? A giraffe? A dragon?

- **File:** `Marketing/Duo Scribble launch/social-kit-2026-12-10/7 dinosaur.mp4` (1080x1920, 15.9 s)
- **Status:** Ready for Reels; TikTok needs an account
- **Already posted?** YouTube Short live (16 Dec, https://youtube.com/shorts/8rAWSAf6ZfM). Instagram: not posted.
- **Frame and audio check:** Matte render; iPhone Duo in laptop pose.
- **Where:** Instagram @badartistgame, TikTok (needs account)
- **YouTube Shorts title** (33): A crocodile? A giraffe? A dragon?
- **YouTube description:**

````text
Stand an iPhone Duo half open and the outer screen shows the drawing to the room. Any iPhone works too. Bad Artist is the party game where nobody can draw.

Get Bad Artist on the App Store: https://farsidesoftware.com/go/badartist?ct=youtube_dinosaur

#partygame #gamenight #drawing #Shorts
````

- **Reels and TikTok caption** (185): A crocodile? A giraffe? A dragon? Stand an iPhone Duo half open and the outer screen shows the drawing to the room; any iPhone works too. Bad Artist, free on the App Store. Link in bio.  
  Hashtags: #partygame #gamenight #drawing
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/badartist?ct=instagram_dinosaur`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/badartist?ct=tiktok_dinosaur`

#### B-06. Bad Artist: A pencil? A lighthouse? A firework?

- **File:** `Marketing/Duo Scribble launch/social-kit-2026-12-10/8 rocket.mp4` (1080x1920, 13.7 s)
- **Status:** Ready for Reels; TikTok needs an account
- **Already posted?** YouTube Short live (17 Dec, https://youtube.com/shorts/JRD_f4Tl6LM). Instagram: not posted.
- **Frame and audio check:** Matte render; plain iPhone, the draw screen.
- **Where:** Instagram @badartistgame, TikTok (needs account)
- **YouTube Shorts title** (35): A pencil? A lighthouse? A firework?
- **YouTube description:**

````text
Guess it before the table does. Bad Artist is the party game where nobody can draw.

Get Bad Artist on the App Store: https://farsidesoftware.com/go/badartist?ct=youtube_rocket

#partygame #gamenight #drawing #Shorts
````

- **Reels and TikTok caption** (115): A pencil? A lighthouse? A firework? Guess it before the table does. Bad Artist, free on the App Store. Link in bio.  
  Hashtags: #partygame #gamenight #drawing
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/badartist?ct=instagram_rocket`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/badartist?ct=tiktok_rocket`

#### B-07. Bad Artist: iPhone Duo, half open: the whole table sees the drawing

- **File:** `Marketing/Duo Scribble launch/videos/v5/Bad Artist Duo Showpiece (9x16) v5 draft 2 web.mp4` (720x1280, 40.0 s, web-size draft)
- **Status:** HOLD: draft, not approved
- **Already posted?** Never posted. The notes call showpiece v5 "pending for the header".
- **Frame and audio check:** A draft at web size, not the final master. Nick has not signed it off, and an earlier score was hated ("hate, hate the preview music"); listen before use.
- **Where:** Instagram @badartistgame, Bad Artist YouTube channel, TikTok (needs account)
- **YouTube Shorts title** (55): iPhone Duo, half open: the whole table sees the drawing
- **YouTube description:**

````text
On iPhone Duo, the artist draws on the inside and the drawing shows live on the outer screen facing the table. Bad Artist also plays on any iPhone or iPad.

Get Bad Artist on the App Store: https://farsidesoftware.com/go/badartist?ct=youtube_duoshowpiece

#partygame #gamenight #drawing #Shorts
````

- **Reels and TikTok caption** (121): iPhone Duo, half open: draw on the inside, the table watches the outside. Bad Artist, free on the App Store. Link in bio.  
  Hashtags: #partygame #gamenight #drawing
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/badartist?ct=instagram_duoshowpiece`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/badartist?ct=tiktok_duoshowpiece`

#### O-01. Opalite: Pick a color, get every code

- **File:** `Marketing/Social videos/Opalite social (9x16).mp4` (1080x1920, 16.3 s)
- **Status:** Needs an account decision
- **Already posted?** A copy sits in `Marketing/X/media/post1-opalite.mp4`; whether it was posted was not confirmed in the schedule logs. No studio YouTube, Instagram or TikTok account is recorded in the notes; the Maestro and Bad Artist channels are single-app.
- **Frame and audio check:** Matte render, no real people. End card shows an untracked farsidesoftware.com/opalite line.
- **Where:** Needs a studio account (none recorded)
- **YouTube Shorts title** (28): Pick a color, get every code
- **YouTube description:**

````text
Opalite is a color studio for iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro. Pick colors from photos, check WCAG and APCA contrast, work in OKLCH and Display P3, and export palettes to CSS, SwiftUI, Procreate and Adobe.

Get Opalite on the App Store: https://farsidesoftware.com/go/opalite?ct=youtube_palettes

#colorpalette #uidesign #swiftui #accessibility #Shorts
````

- **Reels and TikTok caption** (42): Pick a color, get every code. Link in bio.  
  Hashtags: #colorpalette #uidesign #swiftui #accessibility
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/opalite?ct=instagram_palettes`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/opalite?ct=tiktok_palettes`

#### K-01. Backstamp: Wrong dates on your photos? Fix them on a Mac

- **File:** `Marketing/Social videos/Backstamp social (9x16).mp4` (1080x1920, 16.3 s)
- **Status:** Optional (modest app); needs an account decision
- **Already posted?** Backstamp had its one X post and one LinkedIn post on 25 Nov (per the content calendar); a no-end-card variant is `Marketing/X/media/post9-backstamp-no-endcard.mp4`. Backstamp is meant to get one plain post per channel.
- **Frame and audio check:** Matte render with stock demo photos; no personal photos. Needs a studio account that does not exist.
- **Where:** Needs a studio account (none recorded)
- **YouTube Shorts title** (45): Wrong dates on your photos? Fix them on a Mac
- **YouTube description:**

````text
Backstamp is a small Mac utility for Apple Photos. It finds photos with missing or wrong dates, shows the evidence for each suggested date, and merges duplicates. Nothing changes until you click Apply.

Get Backstamp on the App Store: https://farsidesoftware.com/go/backstamp?ct=youtube_datesback

#applephotos #macapps #photolibrary #Shorts
````

- **Reels and TikTok caption** (92): Wrong dates on your photos? Backstamp finds the real ones. A small Mac utility. Link in bio.  
  Hashtags: #applephotos #macapps #photolibrary
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/backstamp?ct=instagram_datesback`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/backstamp?ct=tiktok_datesback`

#### G-01. Mygra: Log a migraine in seconds

- **File:** `Marketing/Social videos/Mygra social (9x16).mp4` (1080x1920, 16.3 s)
- **Status:** Optional; needs an account decision
- **Already posted?** Posted on X by @FarsideSoftware, 6 Dec 11:00 (`Marketing/X/media/post4-mygra.mp4`, blitz entry 4).
- **Frame and audio check:** Matte render, no real data. Health app: keep the copy to what the app does, with no medical claim.
- **Where:** Needs a studio account (none recorded)
- **YouTube Shorts title** (25): Log a migraine in seconds
- **YouTube description:**

````text
Mygra is a migraine journal for iPhone and Apple Watch. Log an attack in seconds, see your month at a glance, and pull in Apple Health and weather. It gives no medical advice.

Get Mygra on the App Store: https://farsidesoftware.com/go/mygra?ct=youtube_logfast

#migraine #chronicmigraine #Shorts
````

- **Reels and TikTok caption** (63): Log a migraine in seconds. Your month at a glance. Link in bio.  
  Hashtags: #migraine #chronicmigraine
- **Tracked links:** Instagram Story sticker or comment `https://farsidesoftware.com/go/mygra?ct=instagram_logfast`; TikTok comment or bio-style tag `https://farsidesoftware.com/go/mygra?ct=tiktok_logfast`

### Already posted or not to use

| Video | Where it lives | Where it has been posted | Rule |
|---|---|---|---|
| Maestro 3-D promos: Every Tesla, Falcon wings, Get in close, Teaser loop (9:16) | Referenced at `~/Movies/Matte/Maestro 3D/2.2/` (outside the Farside folder, so not opened here) | YouTube: Every Tesla public 15 Dec (https://youtube.com/shorts/oQ4P4uMjC8k), the other three scheduled for 22:00 UTC on 15, 16 and 17 Dec. Instagram @maestro_shows: Every Tesla Reel 15 Dec. X: all four. | Do not re-upload. |
| The 32 s ad: both cars, then GOAT | `Marketing/Video/2026-11-08/posts/0 Ad Both Cars then GOAT.mp4` | X 8 Nov; YouTube Short https://youtube.com/shorts/pxhAPQUtwAI. | Do not re-upload. Not frame-checked in the notes; the first half is the M-02 footage. |
| Bad Artist Guess it: octopus, flying saucer, cat, snowman, reindeer, guitar, dinosaur, rocket | `Marketing/Duo Scribble launch/social-kit-2026-12-10/` | YouTube: all eight, one a day 10 to 17 Dec. Instagram: octopus (10 Dec) and flying saucer (11 Dec) only. X: clips in the paused 16 to 20 Dec schedule. | TikTok: none. Octopus and flying saucer are the two clips not in the entries above; they are the natural first two TikTok posts once an account exists. |
| Matte social videos: Opalite, SetDeck, Mygra, Maestro, Waffle, Stork, Backstamp | `Marketing/Social videos/` | X, Nov to Dec 2026 for some (Mygra 6 Dec confirmed in the schedule logs; others not confirmed). Not logged anywhere else. | SetDeck, Waffle and Stork are not in the 15 entries. |

**Do not use:**

- `Marketing/Video/2026-11-08/posts/1 Cybertruck Wizards In Winter.mp4`, `.../5 Cybertruck Please Please Please.mp4`, `Marketing/Video/2026-11-12/posts/B Model 3 vs Cybertruck.mp4` (and their copies in `Marketing/Video/Instagram queue/` as files 2 and 6): Tailgate with an employer's sticker, the old studio name and the plate (`Marketing/X/blitz-2026-12-04.md`). Do not post.
- `.../4 Cybertruck GOAT.mp4`, `Marketing/Video/2026-11-12/posts/C Cybertruck light show.mp4` and `... loud.mp4`: Same Cybertruck footage. Frame-checked at 2.5 s steps: front and side only, no tailgate seen. Not used because the baked-in on-screen text says "Cybertruck light show" and Maestro is never framed around the Cybertruck; the audio (a commercial song) is also uncleared.
- `Marketing/Video/2026-11-08/posts/Maestro long - Cybertruck and Model 3 light shows.mp4` (16:9, 2 min 42 s): Not frame-checked; a long-form YouTube candidate only, Cybertruck-led title. Not used.
- `Marketing/Maestro Event Display/assets/stage.mp4` (2160x2160, 118 s): A looping display file for the holiday event page, not a Short.
- `Websites/FarsideSoftware/public/video/*-preview*.mp4` for the other apps (App Store previews, 540x1170 to 1280x960): Not square-on 9:16; not reviewed. Re-export from the Matte projects if wanted.

**Bad Artist and TikTok.** No Bad Artist TikTok account exists; the account (`badartist-tiktok@farsidesoftware.com`, handle wanted `@badartistgame`) has to be created in the TikTok phone app by Nick. The existing approved TikTok caption for clips 1 to 3 is in `Marketing/Duo Scribble launch/social-push-2026-12-10.md`; B-01 reuses it. Earlier Bad Artist posts linked to the Game night custom product page (`?ppid=2da3340c-...`); `/go/badartist` does not carry that parameter, so a tracked link and a product-page link are not comparable in App Analytics. Use one or the other per channel.

**Planned Maestro 3-D clips not yet made.** The 30-day calendar scripts new vertical clips (ring of Teslas, holiday song, Christmas, USB steps and so on). They are not rendered and are not in this pack.

---

## 3. Press and Apple-blog outreach kit

Each email is a draft for Nick to send himself from his own mail; nothing was sent or saved to Mail. Subject and body are under 150 words; the bracketed lines are placeholders Nick fills or deletes. Replace `[Personalise ...]` with one true, specific line about the writer's recent work, or delete it. Emails use the tracked `ct=press_<outlet>` link (always `press_` plus the outlet) and the press kit `https://farsidesoftware.com/press`.

**Before sending anything:**

- Contact addresses are in `Marketing/Outreach/Maestro outreach 2026-11-12.md` for the outlets it covers (Not a Tesla App tip form, Teslarati form, 9to5Mac tips address, MacStories has no published tips address, so use a bio contact or Mastodon). Indie newsletters: choose the recipients; the same file lists some (for example an indie-apps showcase). Daring Fireball: use the site's published contact route. Addresses were not re-verified.
- The 12 Nov pitch drafts in that file were never marked sent. They carry the old studio name, a sale that ended on 22 November and a first-person-plural "our"; **do not send them**. Use these instead, and check that no outlet already got the old version.
- Promo codes: Bad Artist has its own codes (`Marketing/Duo Scribble launch/pro-codes-2026-12.csv`, about 25 meant to go out, expiring 31 Jan 2027; never paste a code in public or into this file). Maestro, Opalite and Backstamp have no codes in the notes; offering one means Nick creates an offer code in App Store Connect first.
- Do not send Bad Artist press until 1.0.4's corrected description is live, since the live text still says drawings stay on the device.
- Honest odds: the Tesla blogs are the best fit for Maestro. The big Apple sites rarely cover small utilities and games, and the studio's Bad Artist plan advises skipping cold emails to them; the Bad Artist drafts are there because Nick asked.

### Maestro

#### Maestro to Not a Tesla App (news tip)

**Subject:** Tip: an app that writes Tesla light shows from a song, with a 3-D preview

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

I make Maestro, an iPhone, iPad and Mac app that turns a song into a light show for a Tesla. It finds the beats, sections and drops, writes the show, and saves the two files the car plays from a USB drive. Model S, 3, X, Y and Cybertruck are all covered.

Version 2.2 came out on 14 December. You can now watch the show on 3-D cars before it goes near the car, with doors, trunks, mirrors and Falcon Wing doors moving in time.

Everything is computed on the device: no AI service, nothing uploaded, and the same song always gives the same show. It is free to try. Maestro is not affiliated with Tesla, Inc.

App: https://farsidesoftware.com/go/maestro?ct=press_nata
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

146 words.

#### Maestro to Teslarati

**Subject:** For owners with a USB drive: Maestro writes a light show from any song

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

Owners can play custom light shows from a USB drive, but writing one takes time. Maestro, an iPhone, iPad and Mac app I make, does it from a song: it finds the beats and the quiet passages and writes a show mapped to the lights each model has, then saves the files into the LightShow folder on the drive.

It works for every Tesla. The 2.2 update on 14 December added a 3-D stage, so you can watch the show play on the cars, with doors, trunks and mirrors moving, before you walk out to the car.

It is free to try, with a sample show and two free exports. Maestro is independent and not affiliated with Tesla, Inc.

App: https://farsidesoftware.com/go/maestro?ct=press_teslarati
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

148 words.

#### Maestro to 9to5Mac

**Subject:** Indie app tip: Maestro turns a song into a Tesla light show (iPhone, iPad, Mac)

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

Maestro is a small app from an independent studio that turns a song into a light show for a Tesla. The interesting part is the 3-D stage added in 2.2: you can turn and zoom around the cars and watch doors, trunks and mirrors move with the music before exporting to a USB drive.

It is native on iPhone, iPad and Mac, made for iPhone Duo, and works with every Tesla. The show is computed on the device, with no AI service and nothing uploaded. The Mac version writes straight into a drive's LightShow folder and has a timeline editor for every channel.

Free to try. Not affiliated with Tesla, Inc.

App: https://farsidesoftware.com/go/maestro?ct=press_9to5mac
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

140 words.

#### Maestro to MacStories

**Subject:** Indie app: Maestro, a Tesla light show from any song

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

I make Maestro, a one-person-studio app for iPhone, iPad and Mac. You add a song and it writes a light show for a Tesla, then plays it on 3-D cars you can turn and zoom. The Mac version adds a Sequence Editor with every channel on a timeline and writes shows straight onto a USB drive.

It is a niche tool, but a well-defined one: no AI, nothing uploaded, and the same song and options give the same show. I know you write about apps you have tested, so I would be glad to send a promo code for the full version.

Free to try. Not affiliated with Tesla, Inc.

App: https://farsidesoftware.com/go/maestro?ct=press_macstories&platform=mac
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

139 words. Note: Promo codes for Maestro are not in the studio notes: Nick would have to create an offer code in App Store Connect before promising one.

#### Maestro to Daring Fireball

**Subject:** A small one: Maestro, Tesla light shows from a song

````text
Hello,

No ask beyond a look. Maestro is a native app for iPhone, iPad and Mac that turns a song into a Tesla light show. It listens to the track, writes the show, and plays it on 3-D cars you can turn and zoom before it goes onto a USB drive for the car.

The 3-D stage arrived in 2.2 on 14 December. It is a single-purpose tool, made by one person in Indiana, with a free sample show and no subscription.

https://farsidesoftware.com/go/maestro?ct=press_df
https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

88 words. Note: Honest odds: low. This is a cold tip to a link blog that rarely covers apps like this. Keep it this short or do not send it.

#### Maestro to Indie Apple newsletter

**Subject:** Indie app for your newsletter: Maestro, light shows for Teslas

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

I make Maestro, an indie app for iPhone, iPad and Mac. You add a song and it writes a light show for a Tesla, then plays it on 3-D cars you can turn and zoom. A USB drive carries the show to the car.

It is a narrow app done carefully: the show is computed on the device, with no AI service and no upload, and it works for every Tesla. Version 2.2, with the 3-D stage, came out on 14 December. Free to try.

A short screen recording or a promo code is yours if it would help. Maestro is not affiliated with Tesla, Inc.

App: https://farsidesoftware.com/go/maestro?ct=press_indie
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

135 words.

### Opalite

#### Opalite to 9to5Mac

**Subject:** Indie app tip: Opalite, a color studio on every Apple device

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

Opalite is a color studio from an independent studio, on iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro, with two-column layouts on iPhone Duo. It picks colors from photos, checks contrast with both WCAG and APCA, works in OKLCH and Display P3, simulates color blindness, and exports palettes to CSS, SwiftUI, Procreate and Adobe.

One detail for your readers: on the Mac, an opt-in local server lets AI coding tools read a person's palettes and check contrast. It is off until the user turns it on.

Free, with one optional unlock and no subscription. Your library lives in your own iCloud.

App: https://farsidesoftware.com/go/opalite?ct=press_9to5mac
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

132 words.

#### Opalite to MacStories

**Subject:** Indie app: Opalite 2.0, a color studio for every Apple device

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

I make Opalite, a color studio for iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro. Version 2.0 redesigned it around palettes and layered canvases. It pulls colors from a photo, camera or website, checks text contrast with WCAG and APCA, and exports palettes as CSS, SwiftUI code, Procreate swatches, Adobe ASE and design-token files.

Shortcuts and Siri, widgets, an iMessage app and a Share extension are in. The Mac app is built with Catalyst, and I would rather say so here than have it be a surprise.

Free, with a one-time unlock and no subscription. Happy to send the unlock for a review.

App: https://farsidesoftware.com/go/opalite?ct=press_macstories&platform=mac
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

134 words. Note: Check before sending: the unlock code offer needs an Opalite offer code created in App Store Connect.

#### Opalite to Daring Fireball

**Subject:** A small one: Opalite, color picker and contrast tools

````text
Hello,

No ask beyond a look. Opalite is a color studio I make for iPhone, iPad, Mac, Watch, TV and Vision Pro. It checks contrast with WCAG and APCA side by side, works in OKLCH and Display P3, and exports palettes as CSS, SwiftUI code and design tokens.

The Mac app is Catalyst, and I would rather you heard that from me. Free to use, one optional unlock, no subscription, and the library lives in the person's own iCloud.

https://farsidesoftware.com/go/opalite?ct=press_df
https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

85 words. Note: Honest odds: low, and a Catalyst Mac app may be a turn-off for this reader. Keep or drop the Catalyst line as Nick prefers; it is true.

#### Opalite to Indie Apple newsletter

**Subject:** Indie app for your newsletter: Opalite, a color studio

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

I make Opalite, an indie color studio for Apple devices. It picks colors from photos, organizes them into palettes, checks contrast with WCAG and APCA, simulates color blindness, and exports to CSS, SwiftUI, Procreate and Adobe formats. Everything syncs through iCloud, and there are Watch, TV and Vision Pro versions.

It is free to use, with a single optional unlock and no subscription. Since 2.0 it has a calmer design and layered canvases.

If a short clip or a screenshot set helps, the press kit has them. I can also send an unlock code for a review.

App: https://farsidesoftware.com/go/opalite?ct=press_indie
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

126 words.

### Bad Artist

#### Bad Artist to 9to5Mac

**Subject:** iPhone Duo app tip: a party game that uses the outer screen

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

Bad Artist is a draw-and-guess party game built around iPhone Duo. Stand it half open like a laptop: the artist draws on the inside and the drawing shows live on the outer screen facing the table. It also plays on any iPhone or iPad, on a TV by AirPlay, and online through SharePlay and Game Center.

One person draws a secret word, everyone else shouts guesses. Four modes and five twists are free, with over 4,000 words in 21 packs; Pro is one optional purchase.

Pro unlock code, one per recipient: [PASTE the redeem_link from the next unused row of Marketing/Duo Scribble launch/pro-codes-2026-12.csv, then write the recipient and date in that row. Expires 31 Jan 2027.]

App: https://farsidesoftware.com/go/badartist?ct=press_9to5mac
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

145 words. Note: Caution: the studio's Bad Artist plan lists cold emails to big Apple sites about a small game under "What to skip". This is sent only if Nick wants it. Wait for 1.0.4's corrected description before sending.

#### Bad Artist to MacStories

**Subject:** Indie game: Bad Artist, a drawing party game for iPhone Duo

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

I make Bad Artist, a party game for people who cannot draw. One person draws a secret word, everyone else shouts guesses, and nobody has to be good at it. It is built around iPhone Duo, where the drawing shows on the outer screen so the whole table can see it, and it plays on any iPhone or iPad too.

It runs on one phone with no accounts, on a TV, or online with friends over SharePlay. Here is the full game to try:

Pro unlock code, one per recipient: [PASTE the redeem_link from the next unused row of Marketing/Duo Scribble launch/pro-codes-2026-12.csv, then write the recipient and date in that row. Expires 31 Jan 2027.]

App: https://farsidesoftware.com/go/badartist?ct=press_macstories
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

144 words. Note: Same caution as the 9to5Mac draft.

#### Bad Artist to Indie Apple newsletter

**Subject:** Indie game for your newsletter: Bad Artist

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

Bad Artist is an indie party game for iPhone Duo, iPhone and iPad. One person draws a secret word and everyone shouts guesses. Four modes, five twists and over 4,000 words in 21 packs, with eleven packs free. There is no subscription, and no ads or tracking.

Play with one phone, on a TV, or online through SharePlay. If you have an iPhone Duo, half open on a table is how it is meant to be played.

Pro unlock code, one per recipient: [PASTE the redeem_link from the next unused row of Marketing/Duo Scribble launch/pro-codes-2026-12.csv, then write the recipient and date in that row. Expires 31 Jan 2027.]

App: https://farsidesoftware.com/go/badartist?ct=press_indie
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

137 words.

### Backstamp

#### Backstamp to 9to5Mac

**Subject:** Mac utility tip: Backstamp puts the right date back on Photos library items

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

Backstamp is a small Mac utility for Apple Photos libraries, iCloud Photos included. It finds photos with missing or wrong dates and suggests the right one, showing its evidence: file metadata, a matching photo in the library, the phone's file-number sequence. It also finds and merges duplicates, and Import Check sorts a folder into new, already in Photos, duplicate and unreadable before importing.

Nothing changes until the user clicks Apply, every change is journaled and can be reverted from History, and merged copies go to Recently Deleted. It needs macOS 26 and is free for the first 25 fixes.

App: https://farsidesoftware.com/go/backstamp?ct=press_9to5mac
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

128 words.

#### Backstamp to MacStories

**Subject:** Small Mac utility: Backstamp, for photos that lost their dates

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

I make Backstamp, a small Mac utility, so this is a small ask. If your Photos library has pictures with the wrong date, or the same picture twice, it finds them and proposes fixes with the evidence for each date. It writes to the library only when you click Apply, journals every change and can undo from History.

It works on iCloud Photos libraries too, is sandboxed, and uses no network apart from iCloud downloads. It needs macOS 26. The first 25 fixes are free.

I would be glad to send the unlock for a review if you want to try it on a messy library.

App: https://farsidesoftware.com/go/backstamp?ct=press_macstories
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

135 words. Note: Check before sending: needs a Backstamp offer code created in App Store Connect.

#### Backstamp to Indie Apple newsletter

**Subject:** Indie Mac utility for your newsletter: Backstamp

````text
Hi,

[Personalise: one line on a recent piece of theirs. Delete this line if there is nothing true to say.]

Backstamp is an independent Mac utility that repairs a Photos library: it finds photos with missing or wrong dates and puts the right date back, and it finds duplicates and merges them, keeping the best copy and carrying over the favourite, earliest date, location and albums.

It is deliberately cautious. It reads freely, writes only when you click Apply, and keeps a History you can revert from. It needs macOS 26 and is free for 25 fixes, with one optional unlock.

The press kit has the icon and screenshots with demo photos.

App: https://farsidesoftware.com/go/backstamp?ct=press_indie
Press kit: https://farsidesoftware.com/press

Nick Molargik
Farside Software
````

121 words.

---

## Open questions and things only Nick can do

1. Product Hunt: whether to launch at all, which app first, and the account (his sign-in). Bad Artist is the weakest fit.
2. Which accounts post what: Opalite, Backstamp and Mygra clips have no home until Nick decides on a studio-wide YouTube, Instagram or TikTok account.
3. Clear Instagram's human check on @badartistgame and sign @maestro_shows back in; create the Bad Artist TikTok account in the phone app.
4. Real-car clips (M-02, M-03, M-04): watch once at full size with sound, then decide on blurring the plate and on the song. Re-export M-05 at 1080x1920.
5. Run `git lfs pull` in `Apps/Maestro` before using the 2.2.0 store screenshots (they are LFS pointers on this Mac). It was not run here.
6. Offer codes for Maestro, Opalite and Backstamp reviews, if he wants to offer them.
7. Tracked link vs the Game night product page for Bad Artist (see above).
8. Every line here is machine-drafted and untested on cold readers; the studio's rule is two or three fresh readers per customer-facing line before it goes into an asset.

