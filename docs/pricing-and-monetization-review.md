# Pricing and monetization review (17 December 2026)

Source-based review of the eight live apps. Read-only: nothing was built, edited or committed in any app repository. Paths are relative to `Apps/<App>/`; `P:` means `Packages/<App>/Sources/`. Bad Artist was read from the worktree `Apps/BadArtist/.claude/worktrees/v1.0.3` (live 1.0.3). Inktape is not covered.

## Sources and what is verified

- **Gates:** read from code (paths below).
- **Products, family sharing, state, USD price, trial:** read from the App Store Connect API (GET only) on 17 Dec 2026. The local `.storekit` files are used only where noted, because they can disagree with the store.
- **Catalog prices:** `Websites/FarsideSoftware/src/data/catalog.mjs`. Every USD price in the catalog matches the store (checked for all seven paid products; no scheduled price change exists on any).
- **Competitive positioning:** general category observations from the studio's own notes and common knowledge, not from a market study. Treat every market-price statement as unverified until checked against live store listings. No competitor is named.
- **Sales:** only Nick can schedule a price change or sale in App Store Connect. Social posts carry no prices (studio rule). Nothing in this document has been scheduled.

## Where each app stands

| App | Price (catalog, matches store) | Free vs paid gate (code) | StoreKit product | Family Sharing (store) |
|---|---|---|---|---|
| Maestro | Free to try, $12.99 one-time | Two exported shows free; Sequence Editor and turning off the "Made with Maestro" video mark are paid (`P:MaestroCore/Domain/AppRules.swift:39-44`, `P:MaestroFeatureShared/Stores/EntitlementGate.swift:71-90`, `P:MaestroFeatureSettings/VideoCreditSection.swift:16`) | `com.molargiksoftware.maestro.unlimited`, non-consumable | On. Local `Configuration.storekit` says off (mismatch). Not mentioned in app or site |
| Opalite | Free, Onyx $9.99 one-time | 5 palettes, 1 canvas, no Community saves, free exports limited to `.opalite`, image, palette PDF (`P:OpaliteCore/Enumerations/OnyxSubscription.swift:34-55`, `P:OpaliteCore/Domain/ExportFormat.swift:81,150`) | `onyx_lifetime_20`, non-consumable. Legacy annual subscription removed from sale; still grants Onyx to existing subscribers | On. Not mentioned |
| Mygra | Free; Plus $2.99/mo, $14.99/yr with 7-day trial, or $29.99 once | Six Plus features: Assistant, Quick Bits, weather alerts, cycle insights, PDF, CSV (`P:MygraCore/Domain/PlusEntitlement.swift:16-70`). Pre-2.0 paid buyers grandfathered (build < 200) | Subscription group with monthly and yearly, plus lifetime non-consumable | On for all three. Paywall says so (`P:MygraFeatureShared/PaywallView.swift:253`). Trial is on yearly only |
| Bad Artist | Free, Pro $4.99 one-time | 11 of 21 packs free; Pro unlocks 10 packs, custom lists, future packs (`P:BadArtistCore/Words.swift:51-52`, `P:BadArtistFeatureShared/AppModel.swift:271,296,305`). Modes, twists, audience display free | `com.farsidesoftware.badartist.pro`, non-consumable | On. Paywall and site say so |
| Stork | Free, Pro $4.99 one-time | Nine Pro features (share cards, PDF, CSV, insight cards, heat map, weather, two widget kinds, jar sharing) and five dashboard cards (`P:StorkCore/Domain/ProFeature.swift:12-21,64-69`). Pre-3.0 paid buyers grandfathered (build < 300) | `com.nickmolargik.stork.pro.lifetime`, non-consumable. Two legacy subscriptions removed from sale | On. Paywall says so |
| Waffle | Free, Syrup $4.99 one-time | Free 2x2 grid, one saved layout; Syrup gives 4x4, rearrange, pop-out, fullscreen, presets, unlimited layouts, Duo panes 3 and 4 and Desk Mode (`P:WaffleCore/Domain/AppConfiguration.swift:14-23`, `P:WaffleCore/Domain/PaneLayout.swift:131`, `P:WaffleComposition/SessionController.swift:145-160`) | `syrup_2_99`, non-consumable (the id predates the $4.99 price). No local `.storekit` file | On. Paywall says so |
| Backstamp | Free, Unlimited $4.99 one-time | 25 free fixes, then paid. Scan, review, Import Check, History and undo always free (`Backstamp/Store/FixQuota.swift:7`) | `com.molargiksoftware.Backstamp.unlimited`, non-consumable | On. Paywall says so |
| SetDeck | Free | None | None. No `.storekit` file, no entitlement code | Not applicable |

Notes that matter for pricing:

1. **Seven of eight apps are one-time purchases**, which is the studio's stance. Mygra is the exception: subscription is the default pick in the paywall (`SubscriptionStoreView`, `P:MygraFeatureShared/PaywallView.swift:107`), with lifetime as a secondary button (line 222). That was a 6 Nov 2026 decision by Nick; this review treats it as a hypothesis to measure, not a mistake.
2. **Price points are a ladder:** $4.99 (Bad Artist, Stork, Waffle, Backstamp), $9.99 (Opalite), $12.99 (Maestro), $29.99 lifetime (Mygra). The four $4.99 apps serve very different audiences.
3. **Free allowance is generous where the audience is broad and tight where the output has value:** Maestro gives two finished exports, Backstamp gives 25 fixes, Waffle gives the whole app at 2x2.
4. **Maestro's sale machinery is dated in code.** `SaleWindow.holiday2026` ended 22 Nov 2026 (`P:MaestroCore/Support/UnlockOffer.swift:19`) and is the default in `UnlockOffer.make` (line 113). Outside the window the app shows the live price and nothing sale-related, even if the price in App Store Connect is lower. The sale headline and the nudge toast also say "holiday" (`EntitlementGate.swift:129,183`). A 2027 Maestro sale therefore needs either a new build with a new window and neutral wording, or the owner accepting a quiet price drop with no sale dress.
5. **Other apps have no sale UI at all.** A price change in App Store Connect is the whole sale; the app shows whatever StoreKit returns (Waffle, for instance, says "Only $X. One time." live, `P:WaffleFeatureSyrup/SyrupView.swift:109`).
6. **Mygra paid-era and Stork paid-era buyers keep their features** through `GrandfatherRule` / `GrandfatherPolicy`. Any price experiment is safe for them. Opalite's legacy annual subscribers stay entitled.

## Competitive positioning (general category terms)

Unverified general observations. Check live listings before relying on any of them.

- **Light-show maker (Maestro).** Tools in this category are mostly desktop sequencers aimed at hobbyists who build shows by hand, and one-off converters. A phone, tablet and Mac app that analyses a song and exports Tesla-ready files in a few taps sits in a different tier: convenience, not capability. The $12.99 one-time price fits a gift-sized impulse purchase. Nothing in the app is metered per song beyond the two free exports.
- **Colour tool (Opalite).** The category splits between free, ad-supported pickers and designer tools sold by subscription. A generous free tier plus a $9.99 one-time unlock is unusual and a real differentiator. Its weakness is that most free users never hit a wall: five palettes and one canvas are enough for casual use.
- **Migraine journal (Mygra).** Health trackers in this space lean on subscriptions with a short trial; doctor-ready reports are the usual paid hook, which is Mygra's too. A lifetime option at $29.99 is a differentiator for people who distrust recurring charges, and a risk to long-term revenue per user.
- **Delivery log for L&D staff (Stork).** A tiny niche with few dedicated apps; most people use paper notes or spreadsheets. Price sensitivity is low relative to the audience's income and the purchase is personal, not employer-paid (unverified).
- **Multi-pane browser (Waffle).** A niche with little direct overlap in the App Store. The audience is power users, which usually tolerates a one-time purchase but resists a paywall on the headline feature. The conversion drop after 2.0 suggests the headline feature (bigger grids) is where people decide.
- **Photo date fixer for Mac (Backstamp).** Mac utilities that repair or de-duplicate photo libraries are commonly sold at higher one-time prices or by subscription, usually without a free scan of this depth. A free scan with evidence plus $4.99 is the low-price end. Unverified.
- **Drawing party game (Bad Artist).** The category is crowded with free, ad-supported games and a few premium one-time titles. No ads and one-time Pro is a clear stance, and Family Sharing is a good fit for a household game.
- **Workout tracker (SetDeck).** The category is dominated by subscriptions. A fully free app with no accounts is a strong story, and a poor revenue source.

## Recommended pricing experiments

Rules for all experiments:

- **How to run:** App Store Connect lets Nick schedule a price (with start and end date) per product, in the Pricing and Availability section of each in-app purchase; the API shows the same schedule. Only one price runs at a time, so tests are sequential, not simultaneous. Keep each window at least four weeks and avoid weeks with a known seasonal spike unless the test is the seasonal sale.
- **What to read:** App Analytics for product page views, downloads and conversion rate; Sales and Trends for in-app purchase units and proceeds by day; the Subscriptions report and the Trials report for Mygra. The key ratios are paid units divided by new downloads, and proceeds per 1,000 downloads. Compare against the previous four weeks and the same weeks of the prior year where available.
- **Risks to every test:** price changes apply to all storefronts via Apple's price points; Apple may email subscribers about increases (subscriptions only); screenshots and copy that name a price go stale (the studio already avoids prices in posts, and the site's `catalog.mjs` strings must be updated by hand); review-bombing is rare for one-time purchases but real for price rises; a sale trains buyers to wait.
- **Do not combine** a price test with a copy or paywall change in the same window.
- Where an experiment needs code, it says so; nothing may ship without Nick's word.

### 1. Maestro: price ladder, then a quiet sale (priority 1)

- **What:** hold $12.99 through Q1 2027 as a baseline. Then test $14.99 for four weeks. Separately, run one dated sale (see calendar) at $7.99 to $9.99.
- **Why:** the audience buys for a specific, emotional use (a show for their own car), has a high willingness to pay relative to the effort saved, and the product has no recurring cost. The per-export free allowance already proves value before the buy. The December sale showed the app already has the sale UI; a higher regular price makes the sale feel bigger.
- **Measure:** unlock units per 1,000 first-time downloads; proceeds per 1,000; the share of unlocks that follow the export-limit paywall versus the editor paywall (not visible in App Store Connect; would need a local log, which the app deliberately does not send).
- **Risk:** lowest on the high side because buyers are not price-compared. The sale needs a code change first (dated window, neutral wording) or it will show no sale dress (`UnlockOffer.swift:19,113`). A rise could dent conversion in markets where $12.99 already maps to a high local price point. Apple raises or lowers per-storefront prices automatically from the US price point; spot check Norway, Germany and Japan.
- **Free:** advertise Family Sharing (on in the store, absent from copy). No test needed.

### 2. Opalite: test the wall, not the price

- **What:** keep $9.99. Test one of: free palettes 5 to 3 (code change, `P:OpaliteCore/Enumerations/OnyxSubscription.swift:35`), or free palettes unchanged but add a second free canvas. Measure which moves conversion.
- **Why:** most free users never see the paywall: five palettes is plenty for casual use. The strongest unlock hook (about fourteen pro export formats) is only seen at export time and the paywall copy undersells it (`P:OpaliteFeatureSettings/SettingsSupport.swift:299-300`).
- **Measure:** Onyx units per 1,000 downloads and the ratio of downloads to day-7 retained (App Analytics retention). Compare four-week windows.
- **Risk:** reducing a free allowance upsets existing free users who already have more than three palettes (they would be capped from creating more). Grandfather by count: the gate already works by current count (`canCreatePalette`, line 40-42), so existing palettes are not removed.
- **Optional price test:** $7.99 or $12.99 for four weeks. The id `onyx_lifetime_20` shows an earlier $19.99; the history suggests $9.99 was chosen to convert more, so test a rise only after the paywall copy is fixed.

### 3. Mygra: lifetime versus subscription mix

- **What:** three controlled changes, one at a time: (a) lifetime $29.99 to $24.99 for four weeks, (b) lifetime to $39.99 for four weeks, (c) show lifetime more prominently (code, `PaywallView.swift:107,222`). Do not change the yearly trial.
- **Why:** lifetime equals 10 months of monthly or 2 years of yearly. People tracking a chronic condition tend to keep an app for years; a lifetime price near two years of yearly may leave money on the table, and one that is too high pushes buyers to the monthly. The studio's ethos favours one-time, so the data should decide how far the app leans on subscriptions.
- **Measure:** Subscriptions report (active subscribers, trial starts, trial-to-paid conversion, churn), IAP units for lifetime, and proceeds per 1,000 downloads. Trial conversion on yearly is the key number; compare with monthly with no trial.
- **Risk:** existing subscribers are unaffected by a lifetime price change; lifetime buyers at a lower price may feel cheated if it rises later (so avoid up-and-down changes). Test (a) first.

### 4. Stork: price for a professional audience

- **What:** raise Pro from $4.99 to $6.99 for four weeks, outside Nurses Week. If conversion holds, test $9.99.
- **Why:** the buyer is a working clinician logging a career; $4.99 is a coffee. The features sold (PDF and CSV export, share cards, insight cards) have professional value for portfolios and reviews. The audience is small, so volume cannot be bought with a lower price.
- **Measure:** Pro units per 1,000 downloads and proceeds per 1,000; minimum sample about 1,000 downloads per window, so a four-week window may be too short. Extend to eight weeks if downloads are low.
- **Risk:** small sample makes the result noisy; fix the "alternate icons" copy first (it is listed as a Pro feature on the site but removed in 4.0; see the audit). Pre-3.0 buyers are grandfathered and unaffected.

### 5. Waffle: conversion test (not a price test)

- **What:** the status notes record conversion falling from 49 percent to 13 percent after 2.0. Test a "taste" before changing price: let free users try a bigger grid for a limited time or increase the free cap one step. Code touchpoints: `P:WaffleCore/Domain/AppConfiguration.swift:14-23`, `P:WaffleComposition/SessionController.swift:145-160`.
- **Why:** 2.0 moved Syrup from one decision to many small ones, and a person who has never seen four panes cannot value them. A taste lets the product sell itself, consistent with no ads and no nagging.
- **Measure:** Syrup units per 1,000 downloads before and after; "iPad and Duo" versus "iPhone" separately, since the gates differ. Fix the Restore and Ask to Buy defects first (see the audit) so the baseline is honest.
- **Risk:** a generous taste can cannibalise purchases if the free tier becomes enough. Keep the taste time-boxed. Price stays $4.99.

### 6. Bad Artist: which packs are free

- **What:** keep $4.99. Test the free set rather than the price: for example make one Pro pack free for a season (Spooky for October, Holidays is already free by design, `Words.swift:46-51`). This needs a build (`freeOrder` is a constant), so only plan it with a release.
- **Why:** the first and best proof of a pack is playing it; a seasonal free pack drives game-night sessions and shows what Pro adds. The family sharing benefit is already in the paywall.
- **Measure:** Pro units per 1,000 downloads in the weeks after the window versus the weeks before; the rating prompt after the eighth drawing (`HomeView.swift:142`) stays as is.
- **Risk:** free packs become expectation. Announce the window in the pack's description, not in a store listing price.

### 7. Backstamp: free-fix allowance

- **What:** test 25 versus 10 free fixes, and $4.99 versus $7.99. Both need a build for the allowance (`Backstamp/Store/FixQuota.swift:7`); price alone is an App Store Connect change.
- **Why:** a person fixing a few photos is satisfied at 25; a person with a messy library blows through 25 in one batch and meets the paywall mid-task with the free remainder offered (`Store/PaywallView.swift:60`). That moment is the sale. A Mac utility with evidence-based fixes is closer to a one-off job than a daily tool, so price per job matters.
- **Measure:** Unlimited units per 1,000 downloads; the units cluster after large batches. No instrumentation in the app, so compare windows.
- **Risk:** low volume (a small Mac utility); a test result needs eight weeks or more. Do not frame it as a flagship.

### 8. SetDeck: do not experiment with price; see monetization paths below.

## 2027 seasonal sale calendar

All dates are proposals. **Nothing is scheduled.** Nick must create each price schedule in App Store Connect (and decide the price). Posts and the site never state a price (studio rule); copy says "on sale" or "limited-time" at most, and listing text is untouched. Where an app has no sale dress in code, the sale is a price change only. Dates for external events (awards, tournaments, holidays) were computed or recalled for 2027; confirm exact dates before scheduling.

| Window | App | Hook | Notes |
|---|---|---|---|
| 1 to 15 Jan | SetDeck | New Year training resolutions | Free; a promotional push, not a sale. Also Backstamp ("organise the photo library") |
| 10 to 14 Feb | Bad Artist | Valentine's and couples game night (14 Feb is a Sunday) | Optional low-key; keep to one pack-themed post |
| 14 Feb | Waffle | Super Bowl weekend (confirm date) | Multi-game viewing; sale or no sale, decide on Syrup conversion data |
| Mid-Mar to early Apr | Waffle | March tournament season, many simultaneous games | Four-week window is natural for a sale |
| 28 Mar | Bad Artist | Easter weekend (Sunday 28 March) | Family gatherings |
| 31 Mar | Backstamp | World Backup Day | Pair with a short sale on Unlimited |
| 5 to 12 May | Stork | International Day of the Midwife (5 May) and Nurses Week (6 to 12 May; International Nurses Day is 12 May) | The one sale to build the year around; Mother's Day is 9 May |
| 1 to 30 Jun | Mygra | Migraine and Headache Awareness Month | Sale on lifetime or a longer trial window; no medical claims. Subscription trial changes need a new offer in App Store Connect |
| Mid-Jun | Maestro | Father's Day (20 Jun) | Gift framing; Maestro is a car owner's purchase |
| 1 Jul | Stork | New residents and nurses start | Light seasonal post, no sale |
| 3 to 5 Jul | Bad Artist, Maestro | Independence Day weekend (4 Jul is a Monday) | Family and road-trip travel; optional |
| Early to mid Aug | Opalite, Waffle, Backstamp | Back to school | Opalite sale for students and designers; Waffle for students; Backstamp for new-semester laptops |
| Sept | Opalite | New OS season | Update-driven, no sale unless a release lands |
| 1 to 31 Oct | Bad Artist | Halloween | Optional Spooky-pack window (needs a build, see experiment 6) |
| 25 to 29 Nov | Maestro, Opalite, Mygra (lifetime), others | Thanksgiving (25 Nov), Black Friday (26 Nov), Cyber Monday (29 Nov) | The main commercial window for every paid app; schedule once, same dates, end Monday night |
| Early Dec to 2 Jan | Maestro, Bad Artist | Holiday season: Tesla holiday software update (historically early to mid December; confirm), the in-app "Holiday Light Show Season" event, holiday game nights | Maestro's biggest demand; Bad Artist's holiday banner exists in code for 18 Dec to 1 Jan (`P:BadArtistFeatureHome/HolidayBanner.swift`) |
| 26 Dec to 2 Jan | All | Post-holiday gift cards and new devices | A short, low sale on the audiences who receive new devices |

Rules for the calendar:

1. **One sale per app per quarter at most.** More trains buyers to wait.
2. **Deepest discount only for Maestro in Q4 and Stork in May.** Elsewhere, 20 to 40 percent.
3. **Maestro's gold sale dress needs a build** with a dated window and neutral wording (`P:MaestroCore/Support/UnlockOffer.swift:19,113`, `EntitlementGate.swift:129,183`). Without it, a price change is quiet.
4. **App Store Connect prices only come in Apple's price points,** so the discount is whatever point is nearest; pick the point first, then write copy that avoids a number.
5. **After each sale,** restore the price on the scheduled end date and record units, proceeds and downloads for the window and the four weeks after (post-sale slump is the real cost).
6. **No competitor comparisons** in sale copy.

## SetDeck: optional monetization paths

SetDeck is free, with every feature, and the site says so: "Every feature is free. No accounts, no ads, no upsell." (`catalog.mjs`) and "completely free with no accounts, ads, or in-app purchases" (`Websites/FarsideSoftware/src/pages/Support.tsx:99`). It is in maintenance mode, with 3.0.1 live. There is no StoreKit code, product, or `.storekit` file.

Principles for any path: no ads, no subscription as the first answer, one-time purchase, Family Sharing on, **never take away a feature people already have**. Anyone who installed before the unlock ships must keep what they have. The studio already has a tested pattern for that: `GrandfatherPolicy` / `GrandfatherRule` (`Apps/Stork/Packages/Stork/Sources/StorkCore/Domain/GrandfatherPolicy.swift:19-47`, `Apps/Mygra/Packages/Mygra/Sources/MygraCore/Domain/PlusEntitlement.swift:94-115`) compares `AppTransaction.originalAppVersion` with the first build of the new model, in production only. A fresh StoreKit manager can follow `Apps/Waffle/Packages/Waffle/Sources/WaffleServices/StoreManager.swift` (single product, no subscriptions) or Stork's (product plus grandfather). Any of these needs a release (Nick's word), CloudKit schema check (none needed unless data models change), updated App Privacy answers, and edits to the site's "free, no in-app purchases" claims.

### Path A: Supporter one-time purchase (no features gated)

- **What:** a non-consumable "SetDeck Supporter" with a thank-you, a supporter badge on the achievements screen, and nothing locked.
- **Where it would gate:** nothing is gated; a row in the About section next to Rate and Share, `P:SetDeckFeatureSettings/SettingsView.swift:60-104`; a badge in `P:SetDeckFeatureSettings/AchievementsView.swift` and `P:SetDeckCore/Domain/AchievementEvaluator.swift`.
- **Ethos fit:** the best. Keeps "every feature is free" true.
- **Expect:** very small revenue (a fraction of a percent of downloads). Good for goodwill and the reviews it brings.
- **Risk:** low. Needs a new product and about one small build.

### Path B: SetDeck Plus for export and deeper analysis (new, not existing, features)

- **What:** a one-time unlock, about $4.99, for features that do not exist yet: CSV and PDF export of workout history and routines (`grep` shows no export code in the app today), and optionally a yearly training summary.
- **Where it would gate:** a new export action in `P:SetDeckFeatureHealth/WorkoutHistorySectionView.swift` and `P:SetDeckFeatureStats/StatsView.swift`, modelled on Stork's export (`Apps/Stork/Packages/Stork/Sources/StorkFeatureExport/`) and Mygra's (`Apps/Mygra/Packages/Mygra/Sources/MygraFeatureSettings/ExportSheet.swift`).
- **Ethos fit:** good, because existing behaviour is untouched; only new capability is paid. Same one-time, Family Sharing on model as Stork Pro and Mygra Plus.
- **Expect:** modest revenue; export is a feature a small share of lifters want.
- **Risk:** medium. New feature work in a maintenance-mode app; paywall copy, restore UX, accessibility and localisation to four languages (English, Spanish, French (Canada), Japanese).

### Path C: Advanced stats pack (gate deeper cards)

- **What:** keep the core stats free and move the heavier cards into a paid tier for new installs only: `BalanceAnalysisCardView`, `MuscleHeatmapCardView`, `IntensityDistributionCardView`, `ExerciseDetailCardView`, `VolumeTrendCardView` in `P:SetDeckFeatureStats/Sections/`.
- **Where it would gate:** `P:SetDeckFeatureStats/StatsView.swift` and its view model, with a locked teaser like Stork's (`Apps/Stork/Packages/Stork/Sources/StorkFeatureDashboard/DashboardView.swift:160`, `StorkCore/Domain/ProFeature.swift:64-69`).
- **Ethos fit:** acceptable only with grandfathering of every existing install via `originalAppVersion`; otherwise it takes away something people have. This is the path most likely to upset existing users.
- **Expect:** the highest revenue of the four, as the stats are the draw of a training log.
- **Risk:** high. Requires the grandfather rule to be right; test with an install from a build before the cutoff. Existing 3.x users could otherwise lose cards. The site and listing would need rewriting.

### Path D: Tip jar through a consumable

- **What:** small consumable tips ("Buy a coffee") shown in Settings, no feature tie.
- **Where it would gate:** nothing; a row in `SettingsView.swift:60-104` after Share.
- **Ethos fit:** good, but Family Sharing does not apply to consumables and a recurring ask can read as nagging. Never prompt automatically.
- **Expect:** tiny.
- **Risk:** low code risk; some review-guideline sensitivity about presenting a donation as something that unlocks nothing. Say plainly what it is. Check the current App Review guidance before building (unverified).

Not recommended: ads, a subscription, alternate-icon packs (Stork removed its alternate icons in 4.0, so the studio has already decided against them for that app), and gating the Apple Watch app, widgets or Health logging (the draw of the free app and the main reason for 5-star reviews).

**Suggested order:** A first (lowest risk, keeps the promise), then B only if there is appetite for new feature work. Revisit C only with real install and retention data. Whatever is chosen, change the site's SetDeck copy in the same release.

## Open items for the owner

1. Decide whether Maestro's sale machinery should move to a dated config (see `UnlockOffer.swift:19,113`) before any 2027 Maestro sale.
2. Schedule every sale and price test in App Store Connect yourself; none is set.
3. Choose whether to say "Family Sharing" on Maestro and Opalite (store flags are already on).
4. Choose whether SetDeck gets any paid path. Paths A to D are options, not recommendations to ship.
5. Confirm the external event dates in the calendar before scheduling anything.
6. Several statements here rest on general market knowledge and are labelled unverified. They carry no weight beyond ordering the experiments.

## Not verified

- Live store listings, ratings, downloads, conversion or revenue (App Analytics and Sales and Trends were not read).
- Per-storefront price points beyond USD.
- Mygra's monthly and yearly USD prices were read from the store; lifetime from the store; no price in territories other than the US was checked.
- Current App Review wording on tip jars and donations.
- Tesla's 2027 software update timing and the dates of non-fixed events.
- Maestro's Mac and iOS entitlement parity in StoreKit sandbox (not run).
