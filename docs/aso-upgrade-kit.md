# ASO upgrade kit: all eight live apps

Prepared 17 December 2026. Draft for Nick to review; nothing here has been pasted into App Store Connect, nothing was changed there (every call was a GET), and no text has been published.

## How to use this kit

- Each app section lists what is **live today** (read from App Store Connect), then the **proposed** Title, Subtitle, US keyword field, Promotional Text and full Description, each with a computed character count against its limit.
- **Promotional Text can change at any time.** Name, subtitle, keywords and description only change with a new app version. Only Bad Artist has an editable version open (1.0.4, PREPARE_FOR_SUBMISSION; Stork also has an old rejected visionOS 2.3 entry, which is not a path for iPhone copy). Every other app is READY_FOR_SALE with nothing in preparation, so those fields wait for the next version. Nick decides when any version is created or submitted.
- Copy rules applied to every line: no "we", "us" or "our" (the app is named instead); no competitors named; no prices in promotional text, subtitles or screenshot lines; Maestro leads with every Tesla and never the Cybertruck; no "private by design"; iPhone Duo is named, never explained. The Mygra, Opalite and Backstamp descriptions keep the live pricing sentences (required for the Mygra subscription, and live for the others).
- Keyword fields: comma-separated, no spaces, no word repeated from the same locale's title or subtitle, no repeated word inside the field, and, in the main and conservative fields, no third-party trademark or competitor terms apart from "Tesla" (which sits in Maestro's subtitle, so it is not repeated in the field). The two aggressive options are the exception on purpose. Apple's own marks (iPhone, iPad, Siri, AirPlay, SharePlay, iCloud) were also left out of the fields, although the live fields use some of them.
- Translations were written by an AI model and are **machine-drafted: every localized line needs native-speaker review** before it goes into App Store Connect. The Maestro Japanese and the other Japanese lines especially.
- Localization scope: Maestro in de, no (Norwegian Bokmål, App Store Connect code `no`), nl, fr, es, ja; Opalite, Mygra, Stork and Waffle in es, fr-CA, ja. Maestro's live da, sv, it, ko and zh-Hans, and the live es, fr-CA and ja localizations of SetDeck, were not touched. Bad Artist and Backstamp exist in English only.

## What was read (all GET requests)

`~/.appstoreconnect/asc.py get` on `/v1/apps`, then for each of the eight apps `/v1/apps/{id}/appInfos` and `.../appInfoLocalizations` (name, subtitle), `/v1/apps/{id}/appStoreVersions` and `/v1/appStoreVersions/{id}/appStoreVersionLocalizations` (keywords, promotionalText, description) for the READY_FOR_SALE version of each platform. Also read: `Websites/FarsideSoftware/src/data/catalog.mjs`, the knowledge pack files 01, 02, 03, 04 and 06, and the screenshot sources listed in the caption section. Feature claims were checked against the catalog, the live descriptions and, where a new claim was added, the app source (Opalite APCA, OKLCH and Display P3; Mygra and Stork WeatherKit use; Mygra's absence of URLSession).

Live versions read: Maestro 2.2.0 (iOS and Mac), Opalite 2.0.2 (iOS and Mac), Mygra 3.0.1, Bad Artist 1.0.3, Stork 4.0.1, Waffle 2.0.2, SetDeck 3.0.1, Backstamp 1.0.1 (Mac).

## Findings in the live copy

- SetDeck's live description ends with "contact us" (first person). Fixed in the proposal.
- Mygra's live description says "Private by design"; Bad Artist's says "Private by design ... no data collected. Drawings stay on your device", which cannot hold for online play. Stork's says "HIPAA-conscious by design". All three are reworded in the proposals.
- The live Maestro and Opalite keyword fields use Tesla model names, xLights, Procreate, SwiftUI and Adobe. Each of the two now has a conservative (trademark-free) and an aggressive (third-party terms) option side by side, with the guideline 2.3.7 risk spelled out. SwiftUI (Apple's own framework) is back in Opalite's main field.
- The App Store name for SetDeck is "SetDeck: Workout Tracker" but `catalog.mjs` says storeName "SetDeck".
- Opalite's live en-US keyword fields differ between iOS and Mac, and so do Maestro's; the proposals use one set for both.

## Character-count validation

Computed with `len()` on every proposed field (118 fields). Over limit: **0**. Keyword rules also checked by script: no spaces, no duplicate words, no word from the title or subtitle, no listed trademark term, no first-person or competitor wording in the English copy.

| App | Locale | Field | Chars | Limit | Result |
|---|---|---|---|---|---|
| Maestro | en-US | Title | 27 | 30 | within |
| Maestro | en-US | Subtitle | 22 | 30 | within |
| Maestro | en-US | US keywords | 100 | 100 | within |
| Maestro | en-US | Promotional text | 156 | 170 | within |
| Maestro | en-US | Description (iOS) | 3911 | 4000 | within |
| Maestro | en-US | Description (Mac) | 3783 | 4000 | within |
| Maestro | en-US | Keywords, conservative option | 100 | 100 | within |
| Maestro | en-US | Keywords, aggressive option | 99 | 100 | within |
| Maestro | de-DE | Title | 27 | 30 | within |
| Maestro | de-DE | Subtitle | 24 | 30 | within |
| Maestro | de-DE | Keywords | 95 | 100 | within |
| Maestro | de-DE | Promotional text | 157 | 170 | within |
| Maestro | no | Title | 27 | 30 | within |
| Maestro | no | Subtitle | 22 | 30 | within |
| Maestro | no | Keywords | 77 | 100 | within |
| Maestro | no | Promotional text | 162 | 170 | within |
| Maestro | nl-NL | Title | 27 | 30 | within |
| Maestro | nl-NL | Subtitle | 23 | 30 | within |
| Maestro | nl-NL | Keywords | 81 | 100 | within |
| Maestro | nl-NL | Promotional text | 168 | 170 | within |
| Maestro | fr-FR | Title | 27 | 30 | within |
| Maestro | fr-FR | Subtitle | 26 | 30 | within |
| Maestro | fr-FR | Keywords | 94 | 100 | within |
| Maestro | fr-FR | Promotional text | 166 | 170 | within |
| Maestro | es-ES | Title | 27 | 30 | within |
| Maestro | es-ES | Subtitle | 25 | 30 | within |
| Maestro | es-ES | Keywords | 98 | 100 | within |
| Maestro | es-ES | Promotional text | 158 | 170 | within |
| Maestro | ja | Title | 19 | 30 | within |
| Maestro | ja | Subtitle | 16 | 30 | within |
| Maestro | ja | Keywords | 68 | 100 | within |
| Maestro | ja | Promotional text | 79 | 170 | within |
| Opalite | en-US | Title | 22 | 30 | within |
| Opalite | en-US | Subtitle | 27 | 30 | within |
| Opalite | en-US | US keywords | 98 | 100 | within |
| Opalite | en-US | Promotional text | 167 | 170 | within |
| Opalite | en-US | Description (iOS) | 2827 | 4000 | within |
| Opalite | en-US | Description (Mac) | 3020 | 4000 | within |
| Opalite | en-US | Keywords, conservative option | 98 | 100 | within |
| Opalite | en-US | Keywords, aggressive option | 98 | 100 | within |
| Opalite | es-ES | Title | 22 | 30 | within |
| Opalite | es-ES | Subtitle | 28 | 30 | within |
| Opalite | es-ES | Keywords | 98 | 100 | within |
| Opalite | es-ES | Promotional text | 169 | 170 | within |
| Opalite | fr-CA | Title | 22 | 30 | within |
| Opalite | fr-CA | Subtitle | 27 | 30 | within |
| Opalite | fr-CA | Keywords | 97 | 100 | within |
| Opalite | fr-CA | Promotional text | 160 | 170 | within |
| Opalite | ja | Title | 22 | 30 | within |
| Opalite | ja | Subtitle | 15 | 30 | within |
| Opalite | ja | Keywords | 76 | 100 | within |
| Opalite | ja | Promotional text | 80 | 170 | within |
| Mygra | en-US | Title | 23 | 30 | within |
| Mygra | en-US | Subtitle | 28 | 30 | within |
| Mygra | en-US | US keywords | 99 | 100 | within |
| Mygra | en-US | Promotional text | 165 | 170 | within |
| Mygra | en-US | Description | 3148 | 4000 | within |
| Mygra | es-ES | Title | 25 | 30 | within |
| Mygra | es-ES | Subtitle | 28 | 30 | within |
| Mygra | es-ES | Keywords | 100 | 100 | within |
| Mygra | es-ES | Promotional text | 158 | 170 | within |
| Mygra | fr-CA | Title | 28 | 30 | within |
| Mygra | fr-CA | Subtitle | 27 | 30 | within |
| Mygra | fr-CA | Keywords | 98 | 100 | within |
| Mygra | fr-CA | Promotional text | 154 | 170 | within |
| Mygra | ja | Title | 14 | 30 | within |
| Mygra | ja | Subtitle | 10 | 30 | within |
| Mygra | ja | Keywords | 52 | 100 | within |
| Mygra | ja | Promotional text | 78 | 170 | within |
| Bad Artist | en-US | Title | 24 | 30 | within |
| Bad Artist | en-US | Subtitle | 30 | 30 | within |
| Bad Artist | en-US | US keywords | 94 | 100 | within |
| Bad Artist | en-US | Promotional text | 162 | 170 | within |
| Bad Artist | en-US | Description | 2721 | 4000 | within |
| Stork | en-US | Title | 19 | 30 | within |
| Stork | en-US | Subtitle | 27 | 30 | within |
| Stork | en-US | US keywords | 94 | 100 | within |
| Stork | en-US | Promotional text | 156 | 170 | within |
| Stork | en-US | Description | 2556 | 4000 | within |
| Stork | es-ES | Title | 25 | 30 | within |
| Stork | es-ES | Subtitle | 26 | 30 | within |
| Stork | es-ES | Keywords | 99 | 100 | within |
| Stork | es-ES | Promotional text | 144 | 170 | within |
| Stork | fr-CA | Title | 29 | 30 | within |
| Stork | fr-CA | Subtitle | 27 | 30 | within |
| Stork | fr-CA | Keywords | 98 | 100 | within |
| Stork | fr-CA | Promotional text | 161 | 170 | within |
| Stork | ja | Title | 10 | 30 | within |
| Stork | ja | Subtitle | 13 | 30 | within |
| Stork | ja | Keywords | 64 | 100 | within |
| Stork | ja | Promotional text | 90 | 170 | within |
| Waffle | en-US | Title | 14 | 30 | within |
| Waffle | en-US | Subtitle | 28 | 30 | within |
| Waffle | en-US | US keywords | 95 | 100 | within |
| Waffle | en-US | Promotional text | 162 | 170 | within |
| Waffle | en-US | Description | 2543 | 4000 | within |
| Waffle | es-ES | Title | 14 | 30 | within |
| Waffle | es-ES | Subtitle | 26 | 30 | within |
| Waffle | es-ES | Keywords | 98 | 100 | within |
| Waffle | es-ES | Promotional text | 167 | 170 | within |
| Waffle | fr-CA | Title | 14 | 30 | within |
| Waffle | fr-CA | Subtitle | 29 | 30 | within |
| Waffle | fr-CA | Keywords | 95 | 100 | within |
| Waffle | fr-CA | Promotional text | 158 | 170 | within |
| Waffle | ja | Title | 14 | 30 | within |
| Waffle | ja | Subtitle | 15 | 30 | within |
| Waffle | ja | Keywords | 55 | 100 | within |
| Waffle | ja | Promotional text | 92 | 170 | within |
| SetDeck | en-US | Title | 24 | 30 | within |
| SetDeck | en-US | Subtitle | 26 | 30 | within |
| SetDeck | en-US | US keywords | 99 | 100 | within |
| SetDeck | en-US | Promotional text | 163 | 170 | within |
| SetDeck | en-US | Description | 3117 | 4000 | within |
| Backstamp | en-US | Title | 27 | 30 | within |
| Backstamp | en-US | Subtitle | 27 | 30 | within |
| Backstamp | en-US | US keywords | 96 | 100 | within |
| Backstamp | en-US | Promotional text | 166 | 170 | within |
| Backstamp | en-US | Description | 2114 | 4000 | within |

## Maestro

App Store Connect id 6803264666. Read on 17 Dec 2026 (GET only). Live versions: iOS 2.2.0 (READY_FOR_SALE), macOS 2.2.0 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | Maestro - Light Show Studio | 27 |
| Subtitle | Tesla Light Show Maker | 22 |
| Keywords (iOS) | `lightshow,fseq,cybertruck,model,3,y,juniper,highland,christmas,xmas,custom,creator,xlights,mp3,usb` | 98 |
| Promotional text (iOS) | Turn and zoom a 3-D stage and watch every Tesla play your light show, with doors, trunks and mirrors moving to the music. Add a song to start. | 142 |
| Description (iOS) | opens: "Add a song. Maestro listens to it the way a choreographer would, then writes a complete li..." | 3740 |
| Keywords (Mac) | `lightshow,fseq,cybertruck,model,3,y,s,x,juniper,highland,christmas,holiday,xlights,music,usb` | 92 |
| Promotional text (Mac) | Turn and zoom a 3-D stage and watch every Tesla play your light show, with doors, trunks and mirrors moving to the music. Add a song to start. | 142 |
| Description (Mac) | opens: "Add a song. Maestro listens to it the way a choreographer would, then writes a complete li..." | 3612 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | Maestro - Light Show Studio | 27 | 30 (ok) |
| Subtitle | Any Song. Every Tesla. | 22 | 30 (ok) |
| US keywords | `lightshow,fseq,3d,stage,usb,christmas,holiday,xmas,music,sync,car,ev,custom,creator,mp3,sequence,nye` | 100 | 100 (ok) |
| Promotional text | Any song, every Tesla. Maestro writes the light show, plays it on 3-D cars you can turn and zoom, and gets it ready for your USB drive. Add a song to start. | 156 | 170 (ok) |
| Description (iOS) | see below | 3911 | 4000 (ok) |
| Description (Mac) | see below | 3783 | 4000 (ok) |

#### Keyword options (en-US): conservative vs aggressive

Both fields are checked by script below: 100 characters at most, no spaces after commas, no word from the title or subtitle, no duplicate. Paste the same field on iOS and Mac.

| | Conservative (trademark-free) | Aggressive (uses third-party terms) |
|---|---|---|
| Field | `lightshow,fseq,3d,stage,usb,christmas,holiday,xmas,music,sync,car,ev,custom,creator,mp3,sequence,nye` | `lightshow,fseq,xlights,cybertruck,model3,modely,juniper,toybox,usb,christmas,xmas,mp3,custom,nye,3d` |
| Characters | 100 of 100 | 99 of 100 |
| Third-party terms | none (Apple's own framework names are fine) | xLights (a third-party app), Cybertruck, Model 3, Model Y (Tesla marks), Juniper (Tesla's Model Y codename) and Toybox (Tesla's in-car feature name) |
| Risk | Lowest. Nothing in it names another company's product. | Real, see below. |

**Risk of the aggressive set.** App Review Guideline 2.3.7 says keywords must describe the app accurately and must not be stuffed with trademarked terms or other names to game search. A third-party name in the keyword field is the pattern that guideline is written against, and a rejection (or a later removal notice from the mark owner) would hold up the whole version, not just the field. The live fields already carry some of these terms and were accepted, which is some evidence but not a guarantee, because review is per submission. Tesla's marks and xLights are not Farside's to use as search hooks, so this set is Nick's call, not a default. Maestro's brand rule still applies in the store copy: every Tesla leads, and Cybertruck sits in the field only as a search term, never in a headline or description lead.

**Recommendation.** Ship the conservative set in the version that carries the new subtitle. If the next search report (App Store Connect, Analytics, Search terms) shows the dropped terms mattered, switch to the aggressive set in a later version and watch review. Do not run both ideas at once, or the effect cannot be read.

Keywords and promotional text are set per platform in App Store Connect; paste the same values on the iOS and the Mac localization.

**Proposed description for iPhone and iPad** (3911 chars):

````text
Add a song and Maestro writes a light show for your Tesla, then plays it on 3-D cars you can turn, zoom and walk around. Save the show to a USB drive and the car plays it.

Maestro listens to a song the way a choreographer would: the beat, the builds, the drops, and the quiet passages that deserve darkness. It works with every Tesla: Model S, Model 3, Model X, Model Y and Cybertruck.

No AI, just signal processing. Maestro measures your music on your iPhone or iPad and choreographs from the math. Nothing is uploaded, and the same song with the same seed always gives the same show.

BRING IN A SONG
New Show takes a song from Files or Music, or a video from Files or Photos. Songs bought from the iTunes Store or synced from a computer work; songs from a subscription do not. You can also share songs and videos to Maestro from other apps.

WATCH IT IN 3-D
The preview is a 3-D stage on asphalt at night. Turn it, zoom in and move around the cars, while the lamps throw their colour on the ground. Every Tesla is a detailed 3-D car, inside and out: Model S, Model 3, Model X, Model Y and Cybertruck, including the earlier Model 3 and Model Y.

SHOWS THAT FOLLOW THE MUSIC
Maestro writes every show from scratch. Lights land on the sounds you hear, quiet passages stay calm, and the big moments get the whole car. If a section is not right, make it calmer or busier, or reroll it and keep the rest. You can also move where a section starts and ends, or change its type.

THE STAGE STAYS IN VIEW
Sections, Look and Lineup open beside or under the stage instead of covering it, so you see every change as you make it. The timeline is drawn as section bands: drag to scrub, tap a band to jump. Stage Only clears the controls away for a full-screen show, and turning your iPhone sideways gives the stage more room.

BUILT FOR THE ACTUAL HARDWARE
Every Tesla lamp behaves differently, and Maestro knows each one: headlights that ramp, signatures that snap, light bars and cabin ambient strips. Command budgets and thermal limits are respected so the car does not refuse your show.

MOVING PARTS PLAY ALONG
Falcon Wing doors, Model X front doors, liftgates and trunks, windows, mirrors, Model S door handles, charge ports and the Cybertruck frunk all move with the show on the stage.

SET UP YOUR OWN LINEUP
Put as many as 15 of each model on the stage. Pick a layout, such as rows, columns, a ring or a wedge, or move and turn each car by hand. Then watch the whole fleet play together.

MADE FOR IPHONE DUO
Unfold for the stage, a full timeline and the editing console together. Half-fold it and the cars stand on the upright half.

ONE LIBRARY, EVERY DEVICE
Your shows sync through iCloud between iPhone, iPad and Mac. Stitch several shows into one longer performance, fine-tune in the Sequence Editor on the Mac, and export from whichever device is nearest the car.

FROM SONG TO STREET
Export hands the two files the car wants, checked against Tesla's rules, to the share sheet: save them to a USB drive in the Files app, or AirDrop them to your Mac. Plug the drive into the car, open Toybox and schedule the show. Maestro also renders videos to share, including a vertical cut sized for TikTok, Reels and Shorts. Videos show the same 3-D stage, from the camera angle you pick.

TRY IT FREE
A finished sample show is included, and your first two exported shows are free. One purchase unlocks unlimited shows and unlimited exports on iPhone, iPad and Mac, plus the Sequence Editor on the Mac. No subscription.

Available in English, Spanish, German, Dutch, Norwegian, French, Italian, Swedish, Danish, Simplified Chinese, Japanese and Korean.

Maestro is an independent app and is not affiliated with or endorsed by Tesla, Inc. Tesla, Model S, Model 3, Model X, Model Y, and Cybertruck are trademarks of Tesla, Inc. A Tesla vehicle with light show support and a USB drive are required to play shows on a car.
````

**Proposed description for Mac** (3783 chars):

````text
Add a song and Maestro writes a light show for your Tesla, then plays it on 3-D cars you can turn, zoom and walk around. Save the show to a USB drive and the car plays it.

Maestro listens to a song the way a choreographer would: the beat, the builds, the drops, and the quiet passages that deserve darkness. It works with every Tesla: Model S, Model 3, Model X, Model Y and Cybertruck.

No AI, just signal processing. Maestro measures your music on your Mac and choreographs from the math. Nothing is uploaded, and the same song with the same seed always gives the same show.

BRING IN A SONG OR A VIDEO
Choose a song or video file, pick a video from Photos, or drag a file onto the window. Maestro uses a video’s sound.

WATCH IT IN 3-D
The preview is a 3-D stage on asphalt at night. Turn it, zoom in and move around the cars, while the lamps throw their colour on the ground. Every Tesla is a detailed 3-D car, inside and out: Model S, Model 3, Model X, Model Y and Cybertruck, including the earlier Model 3 and Model Y.

SHOWS THAT FOLLOW THE MUSIC
Maestro writes every show from scratch. Lights land on the sounds you hear, quiet passages stay calm, and the big moments get the whole car. If a section is not right, make it calmer or busier, or reroll it and keep the rest. You can also move where a section starts and ends, or change its type.

THE STAGE STAYS IN VIEW
Sections, Look and Lineup open beside the stage instead of covering it, so you see every change as you make it. The timeline is drawn as section bands: drag to scrub, click a band to jump. Stage Only clears everything else away and turns your Mac into the party screen.

THE SEQUENCE EDITOR
Every channel on a timeline. Move, stretch, add and delete blocks, snap to the beat grid, and see the selected light outlined on every car that has it. Your hand edits and the choreography live side by side.

BUILT FOR THE ACTUAL HARDWARE
Every Tesla lamp behaves differently, and Maestro knows each one: headlights that ramp, signatures that snap, light bars and cabin ambient strips. Command budgets and thermal limits are respected so the car does not refuse your show.

MOVING PARTS PLAY ALONG
Falcon Wing doors, Model X front doors, liftgates and trunks, windows, mirrors, Model S door handles, charge ports and the Cybertruck frunk all move with the show on the stage.

SET UP YOUR OWN LINEUP
Put as many as 15 of each model on the stage. Pick a layout, such as rows, columns, a ring or a wedge, or move and turn each car by hand. Then watch the whole fleet play together.

ONE LIBRARY, EVERY DEVICE
Your shows sync through iCloud between Mac, iPhone and iPad. Stitch several shows into one longer performance, and export from whichever device is nearest the car.

FROM SONG TO STREET
Export writes the two files the car wants, checked against Tesla's rules, straight into the LightShow folder on your USB drive. Plug the drive into the car, open Toybox and schedule the show. Exporting for several cars makes a folder for each one. Maestro also renders videos to share, including a vertical cut sized for TikTok, Reels and Shorts. Videos show the same 3-D stage, from the camera angle you pick.

TRY IT FREE
A finished sample show is included, and your first two exported shows are free. One purchase unlocks unlimited shows, unlimited exports and the Sequence Editor, on Mac, iPhone and iPad. No subscription.

Available in English, Spanish, German, Dutch, Norwegian, French, Italian, Swedish, Danish, Simplified Chinese, Japanese and Korean.

Maestro is an independent app and is not affiliated with or endorsed by Tesla, Inc. Tesla, Model S, Model 3, Model X, Model Y, and Cybertruck are trademarks of Tesla, Inc. A Tesla vehicle with light show support and a USB drive are required to play shows on a car.
````

**Why these changes**

- Title unchanged on purpose: the App Name is where Apple checks trademarks hardest, and "Tesla" is already carried by the subtitle that Apple accepted. Subtitle now repeats the first screenshot headline ("Any song. Every Tesla.", read by 12 cold readers in the 2.2.0 round) so the product page and the first screenshot say the same thing.
- Alternative subtitle if "Light Show" in the title is felt to be wasted on a repeat: "Tesla Light Show Maker" (live today, 22 chars).
- Keywords: dropped cybertruck, model, 3, y, s, x, juniper, highland and xlights from the live field because the brief allows no trademark terms other than Tesla. Those are the terms Tesla owners type, so this is a real trade-off and Nick's call: keep cybertruck and model3/modely if search impressions matter more than trademark caution. Keywords repeat no word of the title or subtitle.
- Description: only the opening paragraph and one heading change ("A REAL 3-D STAGE" becomes "WATCH IT IN 3-D"); every other paragraph is the live text, which already matches the code and the catalog. The Tesla non-affiliation line is kept.
- Promotional text is not tied to a date, so it can stay until the New Year event ends and needs no new version to change.

### Localized fields (machine-drafted, needs native review before use)

Keyword limit is 100 characters per locale; each locale has its own field. Titles and subtitles are 30 characters per locale. Counts are Python `len()` of the text.

#### de-DE

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Maestro - Light Show Studio | Maestro - Light Show Studio | 27 | 27 (ok, max 30) |
| Subtitle | Tesla Lichtshow Generator | Jeder Song. Jeder Tesla. | 25 | 24 (ok, max 30) |
| Keywords | `lichtershow,weihnachten,fseq,cybertruck,model3,modely,auto,musik,led,usb,xlights,sequenzer` | `lichtshow,lichtershow,weihnachten,silvester,musik,sync,led,usb,fseq,auto,3d,bühne,sequenz,feier` | 90 | 95 (ok, max 100) |
| Promotional text | Dreh und zoome eine 3-D-Bühne und sieh jedem Tesla bei deiner Lichtshow zu, mit Türen, Kofferräumen und Spiegeln, die sich zur Musik bewegen. Song hinzufügen und los. | Jeder Song, jeder Tesla. Maestro schreibt die Lichtshow, spielt sie auf 3D-Autos ab, die du drehen und zoomen kannst, und macht sie fertig für den USB-Stick. | 166 | 157 (ok, max 170) |

#### no

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Maestro - Light Show Studio | Maestro - Light Show Studio | 27 | 27 (ok, max 30) |
| Subtitle | Tesla lysshow på sekunder | Hver sang. Hver Tesla. | 25 | 22 (ok, max 30) |
| Keywords | `jul,julelys,fseq,cybertruck,model3,modely,bil,musikk,led,usb,xlights,sekvenser,fest,lys` | `lysshow,jul,julelys,nyttår,musikk,synk,led,usb,fseq,bil,3d,scene,sekvens,fest` | 87 | 77 (ok, max 100) |
| Promotional text | Drei og zoom en 3D-scene og se hver Tesla spille lysshowet ditt, med dører, bagasjerom og speil som beveger seg til musikken. Legg til en sang for å starte. | Hver sang, hver Tesla. Maestro skriver lysshowet, spiller det av på 3D-biler du kan snu og zoome, og gjør det klart for USB-pinnen. Legg til en sang for å starte. | 156 | 162 (ok, max 170) |

#### nl-NL

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Maestro - Light Show Studio | Maestro - Light Show Studio | 27 | 27 (ok, max 30) |
| Subtitle | Tesla lichtshow maker | Elk nummer. Elke Tesla. | 21 | 23 (ok, max 30) |
| Keywords | `kerst,fseq,cybertruck,model3,modely,auto,muziek,led,usb,xlights,sequencer,feest,verlichting` | `lichtshow,kerst,nieuwjaar,muziek,sync,led,usb,fseq,auto,3d,podium,sequencer,feest` | 91 | 81 (ok, max 100) |
| Promotional text | Draai en zoom op een 3D-podium en zie elke Tesla je lichtshow spelen, met deuren, kofferbakken en spiegels die op de muziek bewegen. Voeg een nummer toe om te beginnen. | Elk nummer, elke Tesla. Maestro schrijft de lichtshow, speelt hem af op 3D-auto's die je kunt draaien en zoomen en zet hem klaar voor je USB-stick. Voeg een nummer toe. | 168 | 168 (ok, max 170) |

#### fr-FR

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Maestro : Studio Light Show | Maestro : Studio Light Show | 27 | 27 (ok, max 30) |
| Subtitle | Light shows Tesla en musique | Tout morceau. Toute Tesla. | 28 | 26 (ok, max 30) |
| Keywords | `lightshow,fseq,cybertruck,model 3,model y,voiture,noël,xlights,synchro,led,usb,spectacle,clé` | `lightshow,spectacle,noël,réveillon,musique,synchro,led,usb,fseq,voiture,3d,scène,séquence,fête` | 92 | 94 (ok, max 100) |
| Promotional text | Ajoutez un morceau, obtenez un light show pour toute Tesla. Faites pivoter et zoomez sur une scène 3D où portes, coffres et rétroviseurs bougent avec la musique. | Tout morceau, toute Tesla. Maestro écrit le light show, le joue sur des voitures 3D à faire pivoter et zoomer, puis le prépare pour votre clé USB. Ajoutez un morceau. | 161 | 166 (ok, max 170) |

#### es-ES

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Maestro - Light Show Studio | Maestro - Light Show Studio | 27 | 27 (ok, max 30) |
| Subtitle | Crea shows de luces Tesla | Cada canción. Cada Tesla. | 25 | 25 (ok, max 30) |
| Keywords | `espectáculo,navidad,fseq,cybertruck,model3,modely,coche,música,sincronizar,led,usb,xlights,fiestas` | `espectáculo,navidad,nochevieja,música,sincronizar,led,usb,fseq,coche,3d,escenario,secuencia,fiesta` | 98 | 98 (ok, max 100) |
| Promotional text | Añade una canción y obtén un show de luces para cualquier Tesla. Gira y acércate a un escenario 3D donde puertas, maleteros y retrovisores se mueven con la música. | Cada canción, cada Tesla. Maestro crea el show de luces, lo reproduce en coches 3D que puedes girar y acercar, y lo deja listo para tu USB. Añade una canción. | 163 | 158 (ok, max 170) |

#### ja

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Maestro: ライトショースタジオ | Maestro: ライトショースタジオ | 19 | 19 (ok, max 30) |
| Subtitle | 曲からTeslaのライトショー | どんな曲も、すべてのTeslaに | 15 | 16 (ok, max 30) |
| Keywords | `テスラ,クリスマス,イルミネーション,音楽,同期,LED,車,fseq,xlights,usb,cybertruck,model 3,model y,サイバートラック,ホリデー,パーティ,USBメモリ` | `テスラ,イルミネーション,クリスマス,年末,音楽,同期,LED,車,fseq,usb,USBメモリ,3D,ステージ,シーケンス,パーティ` | 100 | 68 (ok, max 100) |
| Promotional text | 3Dステージを回してズームし、あらゆるTeslaがライトショーを再生する様子を確認。ドアもトランクもミラーも音楽に合わせて動きます。曲を入れて始めましょう。 | どんな曲も、どのTeslaにも。Maestroがライトショーを作り、回転・ズームできる3Dの車で再生し、USBメモリ用に書き出せます。曲を入れて始めましょう。 | 78 | 79 (ok, max 170) |

## Opalite

App Store Connect id 6755093664. Read on 17 Dec 2026 (GET only). Live versions: iOS 2.0.2 (READY_FOR_SALE), macOS 2.0.2 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | Opalite - Color Studio | 22 |
| Subtitle | Color Picker & Palette Tools | 28 |
| Keywords (iOS) | `hex,oklch,p3,wcag,apca,contrast,eyedropper,swatch,harmony,procreate,swiftui,css,colorblind,palette` | 98 |
| Promotional text (iOS) | Opalite 2.0: a calmer look, layered canvases and two-column pages on iPhone Duo. Onyx is one purchase, no subscription: unlimited palettes, canvases and pro exports. | 165 |
| Description (iOS) | opens: "Take control of your colors.  Pick colors from photos, check WCAG contrast, simulate color..." | 2798 |
| Keywords (Mac) | `hex,wcag,contrast,eyedropper,swatch,harmony,procreate,swiftui,css,rgb,hsl,cmyk,colorblind,design` | 96 |
| Promotional text (Mac) | Opalite 2.0: a calmer look, layered canvases and a fuller palette page. Onyx is one purchase, no subscription: unlimited palettes, canvases and pro exports. | 156 |
| Description (Mac) | opens: "Take control of your colors.  Pick colors from photos, check WCAG contrast, simulate color..." | 2991 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | Opalite - Color Studio | 22 | 30 (ok) |
| Subtitle | Palettes, Contrast & Export | 27 | 30 (ok) |
| US keywords | `hex,wcag,apca,oklch,p3,eyedropper,picker,swatch,harmony,rgb,hsl,cmyk,colorblind,design,css,swiftui` | 98 | 100 (ok) |
| Promotional text | Pick colors from photos, check WCAG and APCA contrast, simulate color blindness and export palettes to code. Free to start; Onyx is a one-time unlock, no subscription. | 167 | 170 (ok) |
| Description (iOS) | see below | 2827 | 4000 (ok) |
| Description (Mac) | see below | 3020 | 4000 (ok) |

#### Keyword options (en-US): conservative vs aggressive

Both fields are checked by script below: 100 characters at most, no spaces after commas, no word from the title or subtitle, no duplicate. Paste the same field on iOS and Mac.

| | Conservative (trademark-free) | Aggressive (uses third-party terms) |
|---|---|---|
| Field | `hex,wcag,apca,oklch,p3,eyedropper,picker,swatch,harmony,rgb,hsl,cmyk,colorblind,design,css,swiftui` | `hex,wcag,apca,oklch,p3,eyedropper,picker,swatch,harmony,procreate,adobe,swiftui,css,colorblind,rgb` |
| Characters | 98 of 100 | 98 of 100 |
| Third-party terms | none (Apple's own framework names are fine) | Procreate and Adobe (third-party marks) |
| Risk | Lowest. Nothing in it names another company's product. | Real, see below. |

**Risk of the aggressive set.** App Review Guideline 2.3.7 says keywords must describe the app accurately and must not be stuffed with trademarked terms or other names to game search. A third-party name in the keyword field is the pattern that guideline is written against, and a rejection (or a later removal notice from the mark owner) would hold up the whole version, not just the field. The live fields already carry some of these terms and were accepted, which is some evidence but not a guarantee, because review is per submission. Tesla's marks and xLights are not Farside's to use as search hooks, so this set is Nick's call, not a default. Procreate and Adobe are already named, as export formats, in the description, which is a nominative use; the keyword field is stricter because it is invisible to the reader.

**Recommendation.** Ship the conservative set in the version that carries the new subtitle. If the next search report (App Store Connect, Analytics, Search terms) shows the dropped terms mattered, switch to the aggressive set in a later version and watch review. Do not run both ideas at once, or the effect cannot be read.

Keywords and promotional text are set per platform in App Store Connect; paste the same values on the iOS and the Mac localization.

**Proposed description for iPhone and iPad** (2827 chars):

````text
Take control of your colors.

Pick colors from photos, check WCAG and APCA contrast, work in OKLCH and Display P3, simulate color blindness, and export palettes to Procreate, SwiftUI, CSS, and Adobe — all in one app. Opalite is the color toolkit designers, developers, and digital artists actually use, built natively for iPhone, iPad, Mac, Apple Watch, Apple TV, and Apple Vision Pro.

▸ PICK COLORS SIX WAYS
Spectrum for precise hues
Grid of preset swatches
Channel sliders for fine-tuning
Hex, RGB, HSL, and CMYK codes, with paste from any design tool
Shuffle for instant inspiration
Sample from photos, the camera, or anything on your Mac's screen

▸ UNDERSTAND EVERY COLOR
Codes in every format, one tap to copy
Harmonies: complementary, analogous, triadic, tetradic, and split
Tints, shades, and tones
Name suggestions powered by Apple Intelligence

▸ ORGANIZE YOUR LIBRARY
Unlimited colors, free forever
Palettes with notes, tags, preview backgrounds, and archiving
Drag and drop between palettes, manual ordering
Search your whole library instantly
iCloud sync across iPhone, iPad, Mac, Apple Watch, Apple TV, and Vision Pro

▸ DESIGN FOR EVERYONE
WCAG contrast checker with AA and AAA results
Color vision simulation — protanopia, deuteranopia, tritanopia, achromatopsia — across the whole app

▸ DRAW ON CANVAS
Apple Pencil and PencilKit, with hover
Shapes, placed images, and SVG placement
A swatch strip that sets your ink from any palette
One canvas free, unlimited with Onyx

▸ JOIN THE COMMUNITY
Publish colors and palettes for creators worldwide
Browse and search what others share
Save Community colors and palettes to your library (Onyx)

▸ EXPORT ANYWHERE
Opalite files, PNG, and PDF portfolios
Procreate swatches, Adobe ASE, GIMP palettes, CSS, and SwiftUI (Onyx)
Quick Look previews and thumbnails for Opalite files

▸ EVERYWHERE YOU WORK
Unfolded on iPhone Duo, Opalite shows your saved colors and your palettes together, so a whole project's colors fit on one screen
SwatchBar: a slim window for copying hex codes and picking ink beside other apps on iPad, Mac, and Vision Pro
Siri and Shortcuts, Spotlight, Home Screen quick actions, and widgets
An iMessage app for sending swatches, and a Share Extension that samples colors from any image
A watch complication, and an immersive color constellation on Vision Pro

▸ SIMPLE PRICING
Free, forever: unlimited colors, 5 palettes, 1 canvas, every picker, the contrast checker, color vision simulation, and Community browsing
Onyx: one-time $9.99, no subscription. Unlimited palettes and canvases, Community saves, and pro export formats, on every device signed in with your Apple Account

No ads and no tracking. Your library lives in your own iCloud.
Indie-made by Farside Software.

Terms: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
````

**Proposed description for Mac** (3020 chars):

````text
Take control of your colors.

Pick colors from photos, check WCAG and APCA contrast, work in OKLCH and Display P3, simulate color blindness, and export palettes to Procreate, SwiftUI, CSS, and Adobe — all in one app. Opalite is the color toolkit designers, developers, and digital artists actually use, built natively for iPhone, iPad, Mac, Apple Watch, Apple TV, and Apple Vision Pro.

▸ PICK COLORS SIX WAYS
Spectrum for precise hues
Grid of preset swatches
Channel sliders for fine-tuning
Hex, RGB, HSL, and CMYK codes, with paste from any design tool
Shuffle for instant inspiration
Sample from photos, the camera, or anything on your Mac's screen

▸ UNDERSTAND EVERY COLOR
Codes in every format, one tap to copy
Harmonies: complementary, analogous, triadic, tetradic, and split
Tints, shades, and tones
Name suggestions powered by Apple Intelligence

▸ ORGANIZE YOUR LIBRARY
Unlimited colors, free forever
Palettes with notes, tags, preview backgrounds, and archiving
Drag and drop between palettes, manual ordering
Search your whole library instantly
iCloud sync across iPhone, iPad, Mac, Apple Watch, Apple TV, and Vision Pro

▸ DESIGN FOR EVERYONE
WCAG contrast checker with AA and AAA results
Color vision simulation — protanopia, deuteranopia, tritanopia, achromatopsia — across the whole app

▸ DRAW ON CANVAS
Apple Pencil and PencilKit, with hover
Shapes, placed images, and SVG placement
A swatch strip that sets your ink from any palette
One canvas free, unlimited with Onyx

▸ JOIN THE COMMUNITY
Publish colors and palettes for creators worldwide
Browse and search what others share
Save Community colors and palettes to your library (Onyx)

▸ EXPORT ANYWHERE
Opalite files, PNG, and PDF portfolios
Procreate swatches, Adobe ASE, GIMP palettes, CSS, and SwiftUI (Onyx)
Quick Look previews and thumbnails for Opalite files

▸ EVERYWHERE YOU WORK
Unfolded on iPhone Duo, Opalite shows your saved colors and your palettes together, so a whole project's colors fit on one screen
SwatchBar: a slim window for copying hex codes and picking ink beside other apps on iPad, Mac, and Vision Pro
Siri and Shortcuts, Spotlight, Home Screen quick actions, and widgets
An iMessage app for sending swatches, and a Share Extension that samples colors from any image
A watch complication, and an immersive color constellation on Vision Pro
Agent Access on Mac: turn on the built-in MCP server and AI coding tools such as Claude Code can read your palettes, export them as code and check contrast, and create palettes if you allow it

▸ SIMPLE PRICING
Free, forever: unlimited colors, 5 palettes, 1 canvas, every picker, the contrast checker, color vision simulation, and Community browsing
Onyx: one-time $9.99, no subscription. Unlimited palettes and canvases, Community saves, and pro export formats, on every device signed in with your Apple Account

No ads and no tracking. Your library lives in your own iCloud.
Indie-made by Farside Software.

Terms: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
````

**Why these changes**

- Title unchanged. Subtitle moves from the generic "Color Picker & Palette Tools" to the three jobs the product page screenshots sell (palettes, contrast, export); "color picker" and "picker" are kept in the keyword field instead ("picker" is in the proposed keywords).
- Keywords: SwiftUI is back in the main proposal (Apple's own framework, so no third-party trademark; "canvas" made room). Procreate and Adobe stay out of the conservative set and go in the aggressive option below (see the side-by-side table). The description still names them, which is nominative use for export formats and matches the live text. OKLCH, APCA and Display P3 are verified in the Opalite source (ColorDetailView, PaletteAccessibilityViews, CoreStyling).
- Description: adds APCA, OKLCH and Display P3 to the opening paragraph (all in the catalog and the code, none in the live description) and replaces "No accounts" with "No ads and no tracking" because Community publishing goes through Apple's public CloudKit database, so an absolute privacy claim would overreach.
- The live iOS description still has no Agent Access paragraph (it is Mac only, and stays Mac only in the Mac text).

### Localized fields (machine-drafted, needs native review before use)

Keyword limit is 100 characters per locale; each locale has its own field. Titles and subtitles are 30 characters per locale. Counts are Python `len()` of the text.

#### es-ES

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Opalite - Color Studio | Opalite - Color Studio | 22 | 22 (ok, max 30) |
| Subtitle | Selector de color y paletas | Paletas, contraste, exportar | 27 | 28 (ok, max 30) |
| Keywords | `hex,wcag,contraste,cuentagotas,muestras,armonía,procreate,swiftui,css,rgb,hsl,cmyk,daltonismo,diseño` | `hex,wcag,apca,oklch,p3,cuentagotas,muestras,armonía,rgb,hsl,cmyk,daltonismo,diseño,css,lienzo,foto` | 100 | 98 (ok, max 100) |
| Promotional text | Opalite 2.0: un aspecto más sereno, lienzos por capas y dos columnas en iPhone Duo. Onyx es un pago único sin suscripción: paletas, lienzos y exportación pro ilimitados. | Elige colores de fotos, comprueba el contraste WCAG y APCA, simula el daltonismo y exporta paletas a código. Gratis para empezar; Onyx es un pago único, sin suscripción. | 169 | 169 (ok, max 170) |

#### fr-CA

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Opalite - Color Studio | Opalite - Color Studio | 22 | 22 (ok, max 30) |
| Subtitle | Couleurs, palettes, contraste | Palettes, contraste, export | 29 | 27 (ok, max 30) |
| Keywords | `hex,wcag,pipette,nuancier,harmonie,procreate,swiftui,css,rgb,hsl,cmyk,daltonisme,design,dégradé` | `hex,wcag,apca,oklch,p3,pipette,nuancier,harmonie,rgb,hsl,cmyk,daltonisme,design,css,canevas,photo` | 95 | 97 (ok, max 100) |
| Promotional text | Opalite 2.0 : un look plus calme, des canevas en calques et deux colonnes sur iPhone Duo. Onyx, achat unique sans abonnement : palettes, canevas et exports pro illimités. | Prélevez des couleurs sur une photo, vérifiez le contraste WCAG et APCA, simulez le daltonisme, exportez en code. Gratuit; Onyx : achat unique, sans abonnement. | 170 | 160 (ok, max 170) |

#### ja

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Opalite - Color Studio | Opalite - Color Studio | 22 | 22 (ok, max 30) |
| Subtitle | カラーピッカー＆パレット管理 | パレット管理とコントラスト確認 | 14 | 15 (ok, max 30) |
| Keywords | `配色,色見本,hex,wcag,コントラスト,スポイト,procreate,swiftui,css,rgb,hsl,cmyk,色覚,デザイン,グラデーション` | `配色,色見本,カラーピッカー,hex,wcag,apca,oklch,p3,スポイト,rgb,hsl,cmyk,色覚,デザイン,css,キャンバス,写真` | 78 | 76 (ok, max 100) |
| Promotional text | Opalite 2.0：落ち着いたデザイン、レイヤー対応のキャンバス、iPhone Duoでの2列表示。Onyxはサブスクなしの一度の購入で、パレット、キャンバス、プロ向け書き出しが無制限に。 | 写真から色を拾い、WCAGとAPCAのコントラストを確認し、色覚シミュレーションやコード書き出しにも対応。無料で始められ、Onyxはサブスクなしの買い切りです。 | 96 | 80 (ok, max 170) |

## Mygra

App Store Connect id 6747298583. Read on 17 Dec 2026 (GET only). Live versions: iOS 3.0.1 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | Mygra: Migraine Tracker | 23 |
| Subtitle | Headache Diary & Trigger Log | 28 |
| Keywords | `journal,symptoms,pain,aura,weather,pressure,medication,doctor,report,cycle,health,sleep,watch,siri` | 98 |
| Promotional text | A calmer migraine journal with a richer free dashboard, iPhone Duo support and more Siri shortcuts. No account, no tracking. Plus adds the Migraine Assistant. | 158 |
| Description | opens: "Keep a clear, private record of your migraines.  Mygra is a calm, private migraine journal..." | 3075 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | Mygra: Migraine Tracker | 23 | 30 (ok) |
| Subtitle | Headache Diary & Weather Log | 28 | 30 (ok) |
| US keywords | `journal,symptoms,pain,aura,triggers,pressure,medication,doctor,report,cycle,sleep,attack,stress,pdf` | 99 | 100 (ok) |
| Promotional text | Log a migraine in seconds, with weather and Apple Health attached. Logging, the dashboard and the calendar are free forever. Plus adds the Assistant and PDF reports. | 165 | 170 (ok) |
| Description | see below | 3148 | 4000 (ok) |

**Proposed description** (3148 chars):

````text
Keep a clear, private record of your migraines.

Mygra is a calm, private migraine journal. Log an attack in seconds, attach how you slept and what the weather was doing, and see your history take shape. Everything stays on your device and in your own iCloud, and connects with Apple Health for the full picture.

FREE TO DOWNLOAD, CORE LOGGING FREE FOREVER
• Record start and end times, pain and stress on a 0–10 scale, triggers from a curated list (or your own), medications, foods, and notes.
• Follow an attack as it happens with a Live Activity on your Lock Screen and in the Dynamic Island. Adjust pain with - and + or tap End without opening the app.
• Health and weather are attached automatically, so each entry records how you slept, what you drank, and the conditions outside.
• A dashboard that shows this month against last month, a 30-day calendar strip, your most-logged triggers and medications, and when your migraines tend to start.
• A calendar colored by severity, plus a searchable history grouped by month, with pins, tags, and filters.
• Completed migraines are written back to Apple Health as headaches.

EVERYWHERE YOU ARE
• iPhone, iPad, Apple Watch, and Apple Vision Pro.
• Built for iPhone Duo: two-column detail pages, a calendar beside the day's list, and a Settings split view when unfolded.
• Apple Watch app and complication, and a Home Screen widget with days since your last migraine.
• Siri and Shortcuts: ask when your last migraine was or how many you have had this month, log a medication or a trigger, and start or end a migraine by voice. Water and caffeine actions too.

MYGRA PLUS
Add the insight layer when you want it:
• Migraine Assistant: chat with on-device Apple Intelligence that can look up your actual entries and streams its answers as it writes. Every word stays on your device.
• Quick Bits and trigger analysis: trends across triggers, sleep, hydration, and weather.
• Weather alerts: a notification when barometric pressure or the weather changes sharply.
• Cycle Insights: see how your attacks line up with your menstrual cycle.
• Doctor-ready PDF reports and CSV export of your full history.

Mygra Plus is $2.99 a month, $14.99 a year with a 7-day free trial, or $29.99 once, yours forever. Subscriptions renew automatically until cancelled in Settings. Family Sharing included. Bought Mygra before 2.0? Plus is yours, free, forever.

WHERE YOUR DATA LIVES
Your entries live on your device and in your personal iCloud. Mygra has no accounts, no servers, no ads and no tracking. The Migraine Assistant runs on your device. Weather conditions come from Apple's weather service.

Whether you live with chronic migraines or the occasional bad headache, Mygra helps you keep a clear record so you can talk it through with your care team.

Mygra is a journal, not a medical device. Insights are for informational purposes only and are not medical advice. The Migraine Assistant requires Apple Intelligence. Available in English, Spanish, French (Canada), and Japanese.

Privacy policy: https://farsidesoftware.com/privacy
Terms: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
````

**Why these changes**

- Title unchanged. Subtitle keeps "Headache Diary" (the live phrase people search) and swaps "Trigger Log" for "Weather Log" because weather is attached automatically and is the more distinctive hook; "triggers" moves to the keyword field.
- Keywords drop weather (now in the subtitle), health, watch and siri from the live field, and add triggers, attack, calendar, stress, pdf and chronic.
- Description: only the closing privacy block changes. "Private by design" and "AI analysis never leaves your device" are replaced by what the code supports: no Farside servers (no URLSession use in the Mygra sources), entries on the device and in the user's iCloud, and weather from Apple's WeatherKit (WeatherManager.swift imports WeatherKit). How WeatherKit uses location was not traced, so the line says only that weather comes from Apple's weather service.
- Subscription disclosure text (prices, 7-day trial, renewal, Family Sharing) is the live text and stays because Apple requires it for an auto-renewable subscription. It is the one description with prices; do not copy those lines into posts or ads.

### Localized fields (machine-drafted, needs native review before use)

Keyword limit is 100 characters per locale; each locale has its own field. Titles and subtitles are 30 characters per locale. Counts are Python `len()` of the text.

#### es-ES

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Mygra: Diario de migrañas | Mygra: Diario de migrañas | 25 | 25 (ok, max 30) |
| Subtitle | Registro de cefaleas y dolor | Registro de cefaleas y clima | 28 | 28 (ok, max 30) |
| Keywords | `jaqueca,síntomas,aura,clima,presión,medicación,médico,informe,ciclo,salud,sueño,reloj,siri` | `jaqueca,síntomas,dolor,aura,desencadenantes,presión,medicación,médico,informe,ciclo,sueño,crisis,pdf` | 90 | 100 (ok, max 100) |
| Promotional text | Un diario de migrañas más sereno, con un panel gratuito más completo, iPhone Duo y más atajos de Siri. Sin cuenta ni seguimiento. Plus añade el Asistente de migrañas. | Registra una migraña en segundos, con clima y Apple Salud. El registro, el panel y el calendario son gratis siempre. Plus suma el Asistente de migrañas y PDF. | 166 | 158 (ok, max 170) |

#### fr-CA

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Mygra : Journal de migraines | Mygra : Journal de migraines | 28 | 28 (ok, max 30) |
| Subtitle | Suivi des maux de tête | Suivi maux de tête et météo | 22 | 27 (ok, max 30) |
| Keywords | `céphalée,symptômes,aura,météo,pression,médicament,médecin,rapport,cycle,santé,sommeil,siri` | `céphalée,symptômes,douleur,aura,déclencheurs,pression,médicament,médecin,rapport,cycle,sommeil,pdf` | 90 | 98 (ok, max 100) |
| Promotional text | Un journal de migraines plus apaisant : tableau de bord gratuit enrichi, iPhone Duo et plus de raccourcis Siri. Sans compte ni suivi. Plus ajoute l'Assistant migraine. | Notez une migraine en secondes, avec météo et Santé jointes. Journal, tableau de bord et calendrier gratuits. Plus ajoute l'Assistant migraine et les PDF. | 167 | 154 (ok, max 170) |

#### ja

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Mygra：片頭痛トラッカー | Mygra：片頭痛トラッカー | 14 | 14 (ok, max 30) |
| Subtitle | 頭痛日記とトリガーの記録 | 頭痛日記と天気の記録 | 12 | 10 (ok, max 30) |
| Keywords | `症状,痛み,前兆,天気,気圧,薬,医師,レポート,周期,健康,睡眠,Siri,体調` | `症状,痛み,前兆,気圧,薬,医師,レポート,周期,睡眠,カレンダー,発作,ストレス,PDF,慢性,偏頭痛` | 41 | 52 (ok, max 100) |
| Promotional text | より穏やかな片頭痛ジャーナル。充実した無料ダッシュボード、iPhone Duo対応、Siriショートカットを拡充。アカウント不要、トラッキングなし。Plusで片頭痛アシスタントを追加。 | 片頭痛を数秒で記録。天気とヘルスケアのデータも自動で添付。記録、ダッシュボード、カレンダーはずっと無料。Plusで片頭痛アシスタントとPDFレポートを追加。 | 92 | 78 (ok, max 170) |

## Bad Artist

App Store Connect id 6840200981. Read on 17 Dec 2026 (GET only). Live versions: iOS 1.0.3 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | Bad Artist: Draw & Guess | 24 |
| Subtitle | Party game, no talent required | 30 |
| Keywords | `drawing,charades,family,night,friends,kids,adults,holiday,christmas,shareplay,airplay,duo,doodle` | 96 |
| Promotional text | Nobody at the table can draw, and that's the point. One person draws a secret word, everyone shouts guesses, everybody loses. Free to play. | 139 |
| Description | opens: "Bad Artist is the party game where nobody can draw, and that's the fun. One person draws a..." | 2570 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | Bad Artist: Draw & Guess | 24 | 30 (ok) |
| Subtitle | Party game, no talent required | 30 | 30 (ok) |
| US keywords | `drawing,charades,family,night,friends,kids,teams,holiday,christmas,online,doodle,sketch,duo,tv` | 94 | 100 (ok) |
| Promotional text | Game night, sorted. One person draws a secret word, everyone shouts guesses, nobody can draw. The Holidays & Celebrations pack is free. One phone, a TV or online. | 162 | 170 (ok) |
| Description | see below | 2721 | 4000 (ok) |

**Proposed description** (2721 chars):

````text
Bad Artist is the party game where nobody can draw, and that's the fun. One person draws a secret word on the phone, everyone else shouts guesses, and the artist taps Got It when someone gets it. No accounts, no setup, kids to grandparents.

HOW IT WORKS
One player is the artist, in the loosest sense. They get four word cards, pick one, and draw it with a finger or Apple Pencil. Everyone else shouts guesses out loud. When someone gets it, the artist taps Got It. Stuck? Tap Skip. Then pass the phone and the next person draws, equally badly.

FOUR WAYS TO PLAY (ALL FREE)
Free Play: no scores, just turns.
Teams: two to four teams, with an optional steal: when time runs out, the other teams get one guess.
Rush: as many words as you can before the clock runs out.
Streak: everyone works together, and each word you get takes 3 seconds off the next turn's timer.

FIVE TWISTS (ALL FREE)
One Line, Vanishing Ink, Tiny Canvas, One Colour and Blindfold. Switch one on to make the drawings even worse.

ON A TV OR ON IPHONE DUO
Put the drawing on a TV by AirPlay or cable, so the whole table can enjoy it while the artist holds the phone. On iPhone Duo, stand it half-open like a laptop: the artist draws on the inside and the drawing shows live on the outer screen facing everyone else. Bad Artist also plays on a single screen on any iPhone or iPad.

WORDS FOR EVERY AGE
Over 4,000 words in 21 packs, from Little Kids and Animals to Sayings. Eleven packs are free, Holidays & Celebrations among them. Bad Artist Pro unlocks the other ten and custom word lists, as a single purchase with no subscription. Family Sharing is on.

MADE FOR LAUGHING AT THE PICTURES
24 colours, five brush sizes, a paint bucket, undo and redo. Replay every drawing, save the funniest, and see your latest ones on a wall on the Home screen. Bad Artist follows your device: paper and marker in light mode, a dark evening table in dark mode (pick one in Setup). After each turn the app adds a dry one-line remark, such as "A triumph of guessing."

ONLINE, TOO
Play with friends who are not in the room using SharePlay: tap Play with friends to send an invitation through Messages, or start the game for everyone on a FaceTime call. Friends can join at any point, even mid-game, and the game carries on if the person who started it leaves. Quick play matches you with strangers through Game Center. There is no free-text chat.

NO ADS, NO TRACKING
No ads and no tracking, and Bad Artist collects no data about you. Playing in the room needs no accounts and no setup. In an online game, drawings go only to the other players, through Apple's SharePlay or Game Center.

Questions or ideas: support@farsidesoftware.com
farsidesoftware.com/badartist
````

**Why these changes**

- Title and subtitle unchanged: the subtitle is the only place "party game" is indexed, and the cheeky line "Draw badly. Guess loudly." (best-testing launch card) is better kept for art and posts than spent on a 25-character slot. If Nick prefers it as the subtitle, add "party" to the keywords first.
- Keywords: removed shareplay and airplay (Apple marks) and added teams, online, sketch and tv, and dropped adults. The previous field had dropped teams, online and tv on 4 Dec; this restores them because the product now sells online play and TV play in its description. "drawing" stays although "draw" is in the title, since players search the longer word; the script treats it as distinct.
- Promotional text: store text stays game-first (Duo is named first only in X posts). The holiday angle lives here, as the brand rules say. Revert to the live evergreen line after 1 January. The free Holidays & Celebrations pack is in the catalog and the description.
- Description: only the last block changes. "No data collected. Drawings stay on your device" cannot be verified for online play (SharePlay and Game Center carry drawings between players), so the line now says only what is true: no ads, no tracking, and local play needs no accounts.
- ASC shows a 1.0.4 version in PREPARE_FOR_SUBMISSION (not live), so a keyword or description change can ride that version. The live version is 1.0.3 (en-US only; no other locale exists yet).

### Ready-to-paste snippet: Bad Artist 1.0.4 description (replaces the privacy block)

Live in 1.0.3 (read from App Store Connect today):

````text
PRIVATE BY DESIGN
No ads, no tracking, no data collected. Drawings stay on your device.
````

Why it is wrong: Bad Artist plays online through SharePlay (Group Activities) and Game Center, and the drawings are sent to the other players, so "drawings stay on your device" does not hold. Checked in the v1.0.3 worktree (`Packages/BadArtist/Sources/BadArtistServices/GroupPlay/GroupSessionTransport.swift` and `.../Online/GameKitTransport.swift`). "No data collected" is true of the developer: `BadArtist/PrivacyInfo.xcprivacy` declares no collected data types and no tracking, and there is no URLSession or other networking in the app apart from GameKit.

Replace it with (open version 1.0.4 is editable; paste over the block that starts at "PRIVATE BY DESIGN" and leave the support lines under it as they are):

````text
NO ADS, NO TRACKING
No ads and no tracking, and Bad Artist collects no data about you. Playing in the room needs no accounts and no setup. In an online game, drawings go only to the other players, through Apple's SharePlay or Game Center.
````

Snippet 238 chars; the full description with it is 2721 chars (limit 4000, ok). The "no data collected" claim should also match the App Privacy answers in App Store Connect; check that page when the version is submitted. 

## Stork

App Store Connect id 6740038476. Read on 17 Dec 2026 (GET only). Live versions: iOS 4.0.1 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | Stork: Delivery Log | 19 |
| Subtitle | L&D Nurse & Midwife Logbook | 27 |
| Keywords | `birth,baby,catches,labor,obgyn,newborn,maternity,nicu,tracker,journal,career,shift,cesarean,epidural` | 100 |
| Promotional text | Log every delivery free, no account. New icon, a calmer design, and two-column layouts on iPhone Duo. Stork Pro is a one-time unlock for export, sharing, and more. | 163 |
| Description | opens: "Record every delivery you catch, see your career take shape, and celebrate each birth.  Bu..." | 2603 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | Stork: Delivery Log | 19 | 30 (ok) |
| Subtitle | L&D Nurse & Midwife Logbook | 27 | 30 (ok) |
| US keywords | `birth,baby,labor,obgyn,newborn,maternity,nicu,stats,tracker,career,cesarean,epidural,dashboard` | 94 | 100 (ok) |
| Promotional text | Log every delivery in seconds, free and with no account. See your career take shape. Stork Pro adds PDF and CSV export, share cards and Lock Screen widgets. | 156 | 170 (ok) |
| Description | see below | 2556 | 4000 (ok) |

**Proposed description** (2556 chars):

````text
Record every delivery you catch, see your career take shape, and celebrate each birth.

Built for Labor & Delivery nurses, midwives, and OB-GYNs, Stork makes it simple to log, review, and analyze your delivery stats in one privacy-first app.

FREE TO DOWNLOAD, LOGGING AND STATS FREE
• Log each delivery in seconds: babies and their measurements, delivery method, epidural use, NICU stays, nurse catches, personal tags, and notes. Back-date any delivery to any date.
• Each entry adds a marble to your Delivery Jar, a playful picture of every miracle you have been part of.
• A customizable dashboard: delivery counts, sex distribution, delivery methods, time-of-day and day-of-week patterns, year-over-year growth, personal bests, and more.
• Search and filter your entire log by notes, tags, method, and date range, then browse month by month in the calendar.
• Your Year in Births, a free year-end recap you can share.
• Apple Watch app, Home Screen widgets, Siri and Shortcuts, Spotlight, and keyboard shortcuts on iPad and Mac.
• iCloud sync across iPhone, iPad, and Mac.

BUILT FOR EVERY SCREEN, INCLUDING IPHONE DUO
Unfold an iPhone Duo and Stork uses both screens: the jar beside your stats, your deliveries beside the detail, the calendar month beside the chosen day, the delivery form in two columns, and export options beside a live preview. Settings is a split view on iPad and the unfolded Duo.

STORK PRO
A one-time purchase, no subscription, Family Sharing included. Pro unlocks:
• Milestone share cards for celebrating with friends and colleagues
• Sharing your Delivery Jar picture
• PDF and CSV export for portfolios, reviews, and your own analysis
• Insight cards and a delivery heat map
• Weather at each delivery
• Lock Screen and interactive widgets

Your data is never locked: every delivery you log stays yours and stays visible. Bought Stork before 3.0? Pro is yours, free, forever.

YOUR DATA, PRIVATE
Stork is built so you never enter patient information: no patient details and no facility tracking, only your personal stats, stored in your private iCloud. No accounts, no ads, no tracking.

Perfect for Labor & Delivery nurses, midwives, OB-GYNs, and maternity unit staff. Available in English, Spanish, French (Canada), and Japanese.

Whether you are logging your first delivery or your thousandth, Stork streamlines your workflow, visualizes your impact, and keeps every birth beautifully organized.

Privacy policy: https://farsidesoftware.com/privacy
Terms: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/
````

**Why these changes**

- Title and subtitle unchanged: "L&D Nurse & Midwife Logbook" already names both audiences and the object they use; nothing in the code or catalog argues for a different framing.
- Keywords drop "catches" and "shift" from the live field (low-intent) and add stats and dashboard, which are features the code ships.
- Description: the live "HIPAA-conscious by design" line is replaced by the plainer, verifiable statement already in the same sentence (no patient details, no facility tracking). The owner decided on 28 Nov not to use compliance wording where it cannot be backed (onboarding already changed); the store text should follow.
- Stork uses WeatherKit for "weather at each delivery" (Pro), so the "no tracking" wording stays about analytics and ads, not about network use.

### Localized fields (machine-drafted, needs native review before use)

Keyword limit is 100 characters per locale; each locale has its own field. Titles and subtitles are 30 characters per locale. Counts are Python `len()` of the text.

#### es-ES

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Stork: Registro de Partos | Stork: Registro de Partos | 25 | 25 (ok, max 30) |
| Subtitle | Para enfermeras y matronas | Para enfermeras y matronas | 26 | 26 (ok, max 30) |
| Keywords | `nacimiento,bebé,obstetricia,ginecólogo,maternidad,neonato,estadísticas,carrera,cesárea,epidural,ucin` | `nacimiento,bebé,obstetricia,ginecólogo,maternidad,neonato,uci,estadísticas,carrera,cesárea,epidural` | 100 | 99 (ok, max 100) |
| Promotional text | Registra cada parto gratis y sin cuenta. Nuevo icono, diseño más sereno y dos columnas en iPhone Duo. Stork Pro es un pago único para exportar, compartir y más. | Registra cada parto en segundos, gratis y sin cuenta. Mira tu carrera tomar forma. Stork Pro añade PDF y CSV, tarjetas para compartir y widgets. | 160 | 144 (ok, max 170) |

#### fr-CA

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Stork : Carnet d'accouchement | Stork : Carnet d'accouchement | 29 | 29 (ok, max 30) |
| Subtitle | Infirmières et sages-femmes | Infirmières et sages-femmes | 27 | 27 (ok, max 30) |
| Keywords | `naissance,bébé,obstétrique,maternité,nouveau-né,statistiques,journal,quart,césarienne,épidurale,usin` | `naissance,bébé,obstétrique,maternité,nouveau-né,statistiques,journal,césarienne,épidurale,carrière` | 100 | 98 (ok, max 100) |
| Promotional text | Consignez chaque accouchement gratuitement, sans compte. Nouvelle icône, design plus calme, deux colonnes sur iPhone Duo. Stork Pro : achat unique pour exporter. | Consignez chaque accouchement en secondes, gratuit et sans compte. Voyez votre carrière prendre forme. Stork Pro : export PDF et CSV, cartes à partager, widgets. | 161 | 161 (ok, max 170) |

#### ja

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Stork：分娩記録 | Stork：分娩記録 | 10 | 10 (ok, max 30) |
| Subtitle | 助産師・産科ナースの記録帳 | 助産師・産科ナースの記録帳 | 13 | 13 (ok, max 30) |
| Keywords | `出産,お産,看護師,産婦人科,赤ちゃん,新生児,産科,NICU,マタニティ,統計,シフト,キャリア,帝王切開,硬膜外,日誌,トラッカー` | `出産,お産,看護師,産婦人科,赤ちゃん,新生児,NICU,マタニティ,統計,シフト,キャリア,帝王切開,硬膜外,日誌,トラッカー` | 67 | 64 (ok, max 100) |
| Promotional text | すべての分娩を無料で記録、アカウント不要。新アイコン、落ち着いたデザイン、iPhone Duoの2カラム表示。Stork Proは書き出しや共有が解除される買い切りです。 | すべての分娩を数秒で記録。無料、アカウント不要。ダッシュボードでキャリアを振り返れます。Stork ProでPDF・CSV書き出し、シェアカード、ロック画面ウィジェットが使えます。 | 85 | 90 (ok, max 170) |

## Waffle

App Store Connect id 6751783473. Read on 17 Dec 2026 (GET only). Live versions: iOS 2.0.2 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | Waffle Browser | 14 |
| Subtitle | Live Web Grid & Split Screen | 28 |
| Keywords | `multi,multitasking,dashboard,duo,foldable,fold,dual,window,four,tabs,side,monitor,adblock,trading` | 97 |
| Promotional text | See four websites side by side on an unfolded iPhone Duo. Fold it shut and they stay open. Two at a time are free; a one-time upgrade unlocks all four. | 151 |
| Description | opens: "See more of the web at once: a grid of live pages on iPad, two live pages on iPhone, and f..." | 2543 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | Waffle Browser | 14 | 30 (ok) |
| Subtitle | Live Web Grid & Split Screen | 28 | 30 (ok) |
| US keywords | `multitasking,multiview,dashboard,duo,foldable,tabs,monitor,adblock,panes,refresh,window,trading` | 95 | 100 (ok) |
| Promotional text | Two live pages on iPhone, a grid on iPad, four on an unfolded iPhone Duo. Block ads and trackers, auto-refresh any page and sync layouts with iCloud. Free to use. | 162 | 170 (ok) |
| Description | see below | 2543 | 4000 (ok) |

**Proposed description** (2543 chars):

````text
See more of the web at once: a grid of live pages on iPad, two live pages on iPhone, and four on an unfolded iPhone Duo.

Tabs make you choose. Waffle doesn't. Put websites next to each other and keep your mail, news, dashboards, and video in view together. No tab juggling. No app switching. Every page is a real, live browser.

ON iPAD
• Every cell in the grid is a full browser
• Tap a cell to select it: the address bar, back, forward, and reload control that cell
• Add or remove rows and columns anytime
• Drag a bookmark from the sidebar onto any cell to open it there
• Full hardware keyboard support, with shortcuts for navigation and grid control
• Works with Siri, Shortcuts, and Spotlight
• Hand off the page you're reading to your other devices

ON iPHONE
• Two live pages at once, stacked or side by side
• Drag the divider to give one page more room, or double-tap it to even things out
• Maximize a pane when it's time to focus
• Save a layout and bring both pages back with one tap

ON iPHONE DUO
• Unfold for up to four panes, edge to edge
• Controls and a vertical address bar run along the edge; tap the address to change it
• Half-fold for Desk Mode: pages on the upright half, controls on the flat half
• A reworked Settings page that splits across the unfolded display
• Fold it shut and Waffle works as a two-pane iPhone browser
• A third and fourth pane and Desk Mode need Syrup

ON EVERY DEVICE
• Block ads, trackers, and cookie banners, with a separate setting for each page
• Auto-refresh any page on a timer
• Bookmarks and saved layouts sync with iCloud
• No ads and no account

FREE, AND SYRUP WHEN YOU WANT MORE
Free, always:
• iPad grids up to 2x2
• Two panes on iPhone and on a folded iPhone Duo
• One saved layout on iPhone
• Bookmarks, content blocking, auto-refresh, and iCloud sync

Syrup adds:
• On iPad: grids up to 4x4, rearranging cells, pop-out windows, fullscreen cells, and saved presets
• On iPhone: unlimited saved layouts
• On iPhone Duo: a third and fourth pane on the unfolded display, plus Desk Mode

Syrup is a one-time purchase, with no subscription. One purchase covers iPhone and iPad, and Family Sharing is included.

PERFECT FOR
• Students juggling research, notes, and lectures
• Traders and analysts watching live data
• Streamers tracking chat, feeds, and tools
• Sports fans following every game at once
• Anyone who wants a tidy, efficient workspace

Waffle is available in English, Spanish, French (Canada), and Japanese.

Try Waffle free, and pour on the Syrup when you're ready.
````

**Why these changes**

- Title, subtitle and description unchanged: the subtitle already carries the two highest-intent phrases (live web grid, split screen) and the description matches the catalog and the 2.0.2 app. The live text has no first-person wording and no unverifiable claim.
- Keywords: dropped multi, fold, dual and four from the live field; added multiview, panes and refresh. "adblock", "trading" and "monitor" stay because the description names those use cases.
- Promotional text now states the whole device ladder in one line (iPhone, iPad, iPhone Duo) instead of only the Duo, since the 2.0 download-to-Syrup conversion drop suggests the Duo-only line under-explains the free product. Duo is named, not explained.

### Localized fields (machine-drafted, needs native review before use)

Keyword limit is 100 characters per locale; each locale has its own field. Titles and subtitles are 30 characters per locale. Counts are Python `len()` of the text.

#### es-ES

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Waffle Browser | Waffle Browser | 14 | 14 (ok, max 30) |
| Subtitle | Webs en vivo en cuadrícula | Webs en vivo en cuadrícula | 26 | 26 (ok, max 30) |
| Keywords | `multitarea,pantalla,dividida,ventanas,pestañas,monitor,iPad,Duo,plegable,deportes,investigar` | `multitarea,pantalla,dividida,ventanas,pestañas,monitor,plegable,duo,actualizar,bloqueador,deportes` | 92 | 98 (ok, max 100) |
| Promotional text | Mira cuatro webs una junto a otra en un iPhone Duo desplegado. Ciérralo y siguen abiertas. Dos a la vez son gratis; una compra única desbloquea las cuatro. | Dos webs en el iPhone, una cuadrícula en el iPad y cuatro en un iPhone Duo desplegado. Bloquea anuncios y rastreadores, actualiza solo y sincroniza con iCloud. Gratis. | 155 | 167 (ok, max 170) |

#### fr-CA

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Waffle Browser | Waffle Browser | 14 | 14 (ok, max 30) |
| Subtitle | Pages web en direct en grille | Pages web en direct en grille | 29 | 29 (ok, max 30) |
| Keywords | `multitâche,écran,divisé,fenêtres,onglets,moniteur,iPad,Duo,pliable,bourse,sports,recherche` | `multitâche,écran,divisé,fenêtres,onglets,moniteur,pliable,duo,actualisation,bloqueur,publicités` | 90 | 95 (ok, max 100) |
| Promotional text | Affiche quatre sites Web côte à côte sur un iPhone Duo déplié. Referme-le : ils restent ouverts. Deux à la fois, c’est gratuit; un achat unique débloque les quatre. | Deux pages en direct sur iPhone, une grille sur iPad, quatre sur un iPhone Duo déplié. Bloquez pubs et traqueurs, actualisation auto, synchro iCloud. Gratuit. | 164 | 158 (ok, max 170) |

#### ja

| Field | Live | Proposed | Live chars | Proposed chars |
|---|---|---|---|---|
| Title | Waffle Browser | Waffle Browser | 14 | 14 (ok, max 30) |
| Subtitle | 複数サイトを並べて見るブラウザ | 複数サイトを並べて見るブラウザ | 15 | 15 (ok, max 30) |
| Keywords | `画面分割,マルチタスク,ダッシュボード,ウェブサイト,タブ,折りたたみ,Duo` | `画面分割,マルチタスク,ダッシュボード,ウェブ,タブ,折りたたみ,Duo,広告ブロック,自動更新,株,スポーツ` | 39 | 55 (ok, max 100) |
| Promotional text | 展開したiPhone Duoで、4つのウェブサイトを並べて表示。折りたたんでも、ページは開いたまま。同時に2つまでは無料。買い切りで4つすべて使えます。 | iPhoneでは2ページ、iPadではグリッド、展開したiPhone Duoでは4ページをライブ表示。広告とトラッカーをブロックし、自動更新、iCloud同期にも対応。無料で使えます。 | 76 | 92 (ok, max 170) |

## SetDeck

App Store Connect id 6484503374. Read on 17 Dec 2026 (GET only). Live versions: iOS 3.0.1 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | SetDeck: Workout Tracker | 24 |
| Subtitle | Plan lifts. Log every set. | 26 |
| Keywords | `strength,gym,weightlifting,exercise,hydration,water,reminder,watch,muscle,heatmap,routine,rep,health` | 100 |
| Promotional text | Free, no ads, no account, no subscription. New in 3.0: iPhone Duo layouts, a redesigned routine editor and water reminders with a daily goal. | 141 |
| Description | opens: "Plan your week. Log every set. See your progress. SetDeck is a strength training tracker b..." | 3158 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | SetDeck: Workout Tracker | 24 | 30 (ok) |
| Subtitle | Plan lifts. Log every set. | 26 | 30 (ok) |
| US keywords | `strength,gym,weightlifting,exercise,routine,rep,rpe,muscle,heatmap,hydration,water,calories,records` | 99 | 100 (ok) |
| Promotional text | Plan your training week, log every set and watch progress build in volume charts, a muscle heatmap and personal records. Free, no ads, no account, no subscription. | 163 | 170 (ok) |
| Description | see below | 3117 | 4000 (ok) |

**Proposed description** (3117 chars):

````text
Plan your week. Log every set. See your progress.
SetDeck is a strength training tracker built around the way lifters actually train: a routine for each day of the week, the exercises in it, and the sets inside each exercise.
Your data syncs privately through iCloud, and your Apple Watch is ready at the rack.

PLAN YOUR WEEK
• A routine for each day, Sunday through Saturday, shown as a deck of exercise cards
• Visual exercise cards with muscle-group colors and icons
• Four set types: reps, AMAP (as many as possible), timed duration and freeform
• Mark exercises as warm-ups, reorder them, and set targets for weight, reps and time
• On supported devices, muscle groups can be suggested for you, on-device

LOG IN A TAP
• Mark sets complete as you go and rate effort with RPE
• Every completed set is saved to your history
• Switch between pounds and kilograms

SEE WHAT'S WORKING
• Training volume over time, with 30-day, 90-day and all-time views
• A muscle heatmap, front and back, showing what you trained this week
• Muscle distribution, balance analysis and intensity (RPE) charts
• Personal records with estimated one-rep max, plus progress for each exercise
• 19 achievements across consistency, volume, routine, variety and strength, celebrated with confetti

APPLE HEALTH, WATER AND ENERGY
• Record strength training workouts to Apple Health
• A Live Activity on your Lock Screen and Dynamic Island shows your workout time
• Log water and calories, and review hydration and energy charts
• Water and energy widgets for your Home Screen
• A Control Center control to start and stop your workout
• Share a summary of a finished workout

WATER REMINDERS
• Optional reminders you switch on yourself, off by default
• Choose active hours, how often you'd like a nudge and your daily goal
• Reminders stop for the day once you reach your goal
• Tap "Log a Glass" right from the notification

BUILT FOR iPHONE DUO
• Unfold and the routine deck sits beside your week at a glance
• Stats become a two-column dashboard
• Settings split into a list and a detail pane
• Everything still works beautifully on a standard iPhone and on iPad

REDESIGNED ROUTINE EDITOR
• See your whole day at a glance
• Rich exercise cards with muscle-group color and icon
• Set types and targets readable without opening each row
• Clear controls to add, reorder and delete

APPLE WATCH
• See today's routine and log sets from your wrist
• A guided rest timer between sets
• Start and stop workouts from your watch
• A complication for today's workout
• Log your next set with Double Tap or the Action Button

SIRI, SHORTCUTS AND SPOTLIGHT
• Ask "What's my workout today?" or about any day of the week
• Start and stop a workout, check your status, add water or calories
• Your exercises are searchable in Spotlight

YOUR DATA
• Your routines and history stay in your private iCloud
• Health data is read and written only with your permission
• No analytics or tracking

Available in English, Spanish, French (Canadian) and Japanese.

SetDeck is made by Farside Software. Questions or ideas? Find help at farsidesoftware.com/support.
````

**Why these changes**

- The App Store name is "SetDeck: Workout Tracker"; catalog.mjs lists the storeName as plain "SetDeck". Update catalog.mjs (or the listing) so the site and the store agree.
- Title and subtitle unchanged ("Plan lifts. Log every set." is exactly the product). Keywords add rpe, records, progress and calories (all in the live description's feature list) and drop reminder, health and watch.
- Description: removed the stale "(NEW)" tags from 3.0, changed "PRIVATE BY DESIGN" to "YOUR DATA" (the bullets under it are specific and stay), and removed "contact us" from the last line, the one first-person slip in all eight live descriptions.
- SetDeck is outside the localization ask; the live es-ES, fr-CA and ja localizations exist and were not changed.

### Ready-to-paste snippet: SetDeck closing line

Live in 3.0.1 (read from App Store Connect today, last line):

````text
SetDeck is made by Farside Software. Questions or ideas? Find help and contact us at farsidesoftware.com/support.
````

Replace with:

````text
SetDeck is made by Farside Software. Questions or ideas? Find help at farsidesoftware.com/support.
````

Also change the heading "PRIVATE BY DESIGN" to "YOUR DATA" and delete the leftover "(NEW)" tags, as in the full proposed description above (3117 chars, limit 4000). SetDeck is READY_FOR_SALE with no open version, so this needs a new version (and a review) first.

## Backstamp

App Store Connect id 6836913352. Read on 17 Dec 2026 (GET only). Live versions: macOS 1.0.1 (READY_FOR_SALE).

### Live today (en-US)

| Field | Live value | Chars |
|---|---|---|
| Title | Backstamp: Photo Date Fixer | 27 |
| Subtitle | Fix dates, merge duplicates | 27 |
| Keywords | `exif,metadata,timeline,timestamp,import,scan,library,organize,wrong,missing,creation,icloud,video` | 97 |
| Promotional text | Imports and shared photos that land on today's date scramble your timeline. Backstamp finds the real date from the evidence, shows it, and puts it back. Free to try. | 165 |
| Description | opens: "Photos that arrive with the wrong date end up in the wrong place. A scan, an import, or a ..." | 2110 |

### Proposed (en-US)

| Field | Proposed | Chars | Limit |
|---|---|---|---|
| Title | Backstamp: Photo Date Fixer | 27 | 30 (ok) |
| Subtitle | Fix dates, merge duplicates | 27 | 30 (ok) |
| US keywords | `exif,metadata,timeline,timestamp,import,scanned,library,wrong,missing,creation,video,dedupe,undo` | 96 | 100 (ok) |
| Promotional text | Photos from scans, imports and messages land on the wrong date. Backstamp shows the evidence for the right one and changes nothing until you click Apply. Free to try. | 166 | 170 (ok) |
| Description | see below | 2114 | 4000 (ok) |

**Proposed description** (2114 chars):

````text
Photos that arrive with the wrong date end up in the wrong place. A scan, an import, or a photo sent to you in a message lands on today's date, or on the day it was added, and your Photos timeline stops making sense. Backstamp finds the date each photo should have and puts it back.

HOW IT FINDS THE RIGHT DATE
Backstamp looks for evidence, ranks it, and shows you every source and how sure it is:
• Metadata inside the file: EXIF, XMP and QuickTime dates, including video
• Filenames that carry a date, such as IMG_20150312 or Screenshot 2016-03-12
• Near-identical copies elsewhere in your library that already have a good date
• Phone file-number sequences, so IMG_0467 lands between IMG_0464 and IMG_0470
• Version clues that camera and messaging apps leave in a photo's metadata

Each suggestion names its source and its confidence. Accept the confident ones in one step, review the rest, or set a date by hand.

DUPLICATES
Find duplicate photos and videos and merge them. The copy you pick stays, and it keeps your favorites, the earliest date, the location and its albums. The rest go to Recently Deleted.

IMPORT CHECK
Before you import a folder, check it against your library. Backstamp sorts every file into new, already in Photos, or duplicate in the folder, and can move the extras aside or copy only the new ones.

SAFE BY DESIGN
• Scanning and reading never change your library
• Nothing changes until you click Apply, and the confirmation says how many items it affects
• Every change is written to an undo journal first, and you can revert it from History
• Merged copies sit in Recently Deleted for 30 days

ON YOUR MAC
Everything runs on your Mac, in a native Mac app that works with iCloud Photos (macOS 26 or later). There is no account, no analytics and nothing collected. The only network use is Apple's own iCloud Photos downloads when a file has to be read.

PRICING
Download, scan and review for free, with every suggestion and its evidence. You get 25 free fixes. Backstamp Unlimited is a one-time $4.99 purchase with Family Sharing and no subscription. Undo and History are always free.
````

**Why these changes**

- Marketed modestly, as a small Mac utility (Nick, 25 Nov): no new framing, no campaign language, no extra claims. Title and subtitle unchanged.
- Keywords: dropped "icloud" (Apple mark), "scan" and "organize", and added scanned, dedupe and undo; "scanned" comes from the use case in the launch post (scanned prints and old backups landing on the import date).
- Description: only the heading "PRIVATE" becomes "ON YOUR MAC"; the specific statements under it (no account, no analytics, the only network use is Apple's own iCloud Photos downloads) are the live text and stay.
- The in-app 25 free fixes and the one-time unlock price are the live text (catalog.mjs agrees).

## Screenshot caption upgrades

Current captions come from each app's committed screenshot sources (named below), not from a view of the live App Store pages, so check the live listing before cutting new art. Replacements are **drafts**: per the studio's rule, every customer-facing line is read by two or three cold readers (with "no line" as an option) before it goes into an asset. None of these replacements has been read yet except where a row says a line was tested. Each caption is two lines (a short first line, a second line in the accent colour); the longest line in each proposal is under 20 characters so the type size does not shrink.

### Maestro

Source: `Apps/Maestro/Marketing/Maestro 2.2.0/store-screenshots/README.md` and `source/make-220.py` (2.2.0 set, built 12 Dec; first line white, second amber). The live 2.2.0 set uses the lines below. Line 1 of shot 1 was cold-read by 12 readers; the rest of the replacements are drafts.

| # | Current | Proposed | Why |
|---|---|---|---|
| 1 | Any song. / Every Tesla. | Keep | Tested, names the audience and the promise. Only change: make the subtitle repeat it (see the Maestro block). |
| 2 | Add a song. / Get a show. | Lights that follow / the song. | Names the benefit (lights land on the sounds you hear; quiet passages stay calm) instead of the steps. |
| 3 | Walk around / every Tesla. | See your show / in 3-D first. | Leads with the reason to care (preview before the car) in the wording cold readers accepted for the 3-D update ("See your Tesla light show in 3D"). |
| 4 | One car. / Or the fleet. | Put a whole / fleet on stage. | States the capability (up to 15 of each model) rather than a contrast. |
| 5 | Too busy? / Roll again. | Don't like a part? / Redo just that. | "Roll again" is jargon; the feature is calmer, busier or reroll one section and keep the rest. |
| 6 | Made for / the feed. | Save a video / to share. | Says what it does: video renders including a vertical cut for TikTok, Reels and Shorts. |
| 7 | Your shows, / everywhere. | Start on iPhone. / Finish on Mac. | Concrete version of iCloud library sync plus the Mac Sequence Editor. |
| Mac 3 | Edit every / single light. | Edit every light / on a timeline. | Adds the how (the Sequence Editor timeline) and drops the filler word. |

### Opalite

Source: `Apps/Opalite/Marketing/Opalite 2.0/store-screenshots/source/affinity/jobs20.py` (CAP table, the 2.0 set; first line white, one phrase in a swatch colour). Order below is the iPhone set order in `jobs20.py` (10 shots). The same lines run on iPad and Duo; Mac, TV, Vision and Watch have their own lines (kept; see the end).

| # | Current | Proposed | Why |
|---|---|---|---|
| 1 | Every color, / in one place | Palettes from / any photo | Move the strongest search-intent hook to shot 1; "Every color, in one place" describes a library, not a reason to install. |
| 2 | Palettes from / any photo | Every color, / on every device | Swaps with shot 1: the library line becomes the sync promise (iCloud across iPhone, iPad, Mac, Watch, TV and Vision Pro). |
| 3 | Check contrast / in one glance | Is your text / easy to read? | Plain question first; WCAG and APCA are the proof inside the image, not the headline. |
| 4 | Every format, / one tap | Every code, / one tap to copy | "Format" is vague; the product copies hex, RGB, HSL and OKLCH codes. |
| 5 | Export to / your tools | Export for design / and code | Names both audiences (designers and developers) without naming other companies' products. |
| 6 | Test for / color blindness | Keep | Already plain and specific (protanopia, deuteranopia, tritanopia, achromatopsia simulation); no benefit-first rewrite tested better. |
| 7 | Find colors that / go together | Colors that / work together | Shorter; same meaning (harmonies, tints, shades). |
| 8 | Six ways / to pick a color | Pick a color / six ways | Same facts, verb first. |
| 9 | Draw with / your palette | Sketch in / your own palette | Clarifies that the canvas inks come from your palettes (swatch strip). |
| 10 | Every palette / on one board | See every palette / at once | Plainer; the board is the Duo and iPad layout. |

### Mygra

Source: `Apps/Mygra/Marketing/Mygra 3.0/store-screenshots/README.md` (8 captions, uploaded for 3.0.0; first line ink, second line Mygra purple). The 3.0.0 set; the 3.0.1 listing reuses it. Mygra is a journal, not a medical device: no caption may promise diagnosis or treatment.

| # | Current | Proposed | Why |
|---|---|---|---|
| 1 | Your migraines, / at a glance. | Log an attack / in seconds. | Lead with the action a visitor will do first; the dashboard becomes shot 2. |
| 2 | Log an attack / in seconds. | Your migraines, / at a glance. | Swap with 1 (see above). |
| 3 | See the pattern / take shape. | Spot your triggers / and patterns. | Names the thing patients want to find (triggers analysis, most-logged triggers, time of day). |
| 4 | Every attack, / in detail. | Everything about / an attack, saved. | Clearer object; the entry holds pain, stress, triggers, medications, foods and notes. |
| 5 | Weather and cycle, / side by side. | See if weather or / cycle lines up. | Question form states the benefit (weather alerts and Cycle Insights are Plus). |
| 6 | Track it from / your Lock Screen. | Adjust pain without / opening the app. | Specific, verified (Live Activity with - and + and End). |
| 7 | Ask about / your history. | Ask your history. / It stays on-device. | States the benefit and the reason to trust it; the Migraine Assistant runs on Apple Intelligence on the device (Plus). |
| 8 | A clear report / for your doctor. | Keep (move to shot 3) | Strongest benefit in the set and the one that explains why to keep logging; move it up so it shows in the first three thumbnails. |

### Bad Artist

Source: `Marketing/Duo Scribble launch/screenshot-headlines.md` and `store-screenshots/README.md` (Night Table set, 27 and 28 Nov; the live set could differ, so compare with App Store Connect before re-cutting). Headlines are at most 5 words and sublines at most 8, with no prices, nothing seasonal, no other game named, and iPhone Duo never explained.

| # | Current | Proposed | Why |
|---|---|---|---|
| 1 | Bad drawings, big laughs. / Pass one phone. Everyone shouts guesses. | Keep | Read by 12 cold readers (all three candidates), picked for naming the joke and the sound of the room. |
| 2 | Put it on the TV / By AirPlay or cable. Mistakes included. | Keep | "Mistakes included" was the funniest line for three of four readers. |
| 3 | Draw inside. Show outside. / On iPhone Duo, the outside shows the drawing. | Everyone sees the drawing. / On iPhone Duo, the outer screen shows it. | Non-owners read "Draw inside. Show outside." as a riddle (20-year-old, parent, grandparent). Benefit first, device second; this is the weakest shot for non-owners and stays at position 3. |
| 4 | Four words. Pick one. / Easy to hard. Good luck. | Keep | Tested; "Good luck" reads as a dry dare. |
| 5 | Four ways to play / Rush: race the clock. Streak: one miss ends it. | Four ways to play. / No setup, no accounts. | The Rush and Streak subline is the longest and still explains little at thumbnail size; the free-and-simple benefit is a stronger first read. Rush and Streak stay in the description. |
| 6 | Race the other team / Two to four teams. Steal if they miss. | Keep | Reads competitive but not mean. |
| 7 | Replay every drawing / Save the funniest to Photos. | Keep | Gallery shot was the favourite of all four readers. |
| 8 | Over 4,000 things to draw / Eleven packs free. Pro adds ten more. | Keep | Counts stay true: 21 packs, eleven free, ten Pro (live description). Re-check "Over 4,000" before any word-list cut. |

### Backstamp

Source: `Apps/Backstamp/Marketing/Backstamp 1.0/store-screenshots/README.md` (6 Mac shots, 2880 x 1800; line 1 bone, line 2 amber). Backstamp is a small Mac utility; the captions stay plain and literal. Only shot 1 changes.

| # | Current | Proposed | Why |
|---|---|---|---|
| 1 | Every photo gets / its date back | Fix photos stuck / on the wrong date | Names the problem a searcher has (a scan or import dated today) instead of a promise that sounds like every photo changes. |
| 2 | See the evidence / behind every date | Keep | The differentiator; plain. |
| 3 | Merge duplicates, / keep the best | Keep | Matches the feature (the keeper keeps favorites, earliest date, location, albums). |
| 4 | Check a folder / before you import | Keep | Plain and specific (Import Check). |
| 5 | Nothing changes / until you Apply | Keep | The trust line; true (Scanning never changes the library; the Apply confirmation names the count). |
| 6 | Undo anything / from History | Keep | True (undo journal, History is always free). |

Other Opalite sets (Mac, TV, Vision Pro, Watch, Duo inner) keep their current lines ("Discover colors from the community", "Your palettes on the big screen", "Your palettes, all around you", "Colors on your wrist" and so on); they already lead with the benefit of that device. The iPad and Duo outer sets follow the iPhone changes above.

## Open questions for Nick

1. **Aggressive or conservative keywords (Maestro and Opalite).** The conservative sets are the main proposal. The aggressive sets keep xLights, Cybertruck, Model 3, Model Y, Juniper, Toybox (Maestro) and Procreate, Adobe (Opalite) and carry guideline 2.3.7 risk. Pick one per app.
2. **Maestro's title.** Left as "Maestro - Light Show Studio" so "Tesla" stays out of the App Name. Say if "Tesla" should move into the title.
3. **When to create new versions.** Only Bad Artist has a version open. The other seven need a new version before any name, subtitle, keyword or description edit, and a new version means a review.
4. **Translations.** All 18 localized blocks are machine-drafted. Who reviews (a native speaker, or leave the live fields as they are)?
5. **Mygra weather and location wording.** The line "Weather conditions come from Apple's weather service" is true to the code import; nobody traced exactly how location is sent to WeatherKit.
6. **Cold-reading.** None of the new screenshot lines or subtitles has been tested on fresh readers.

