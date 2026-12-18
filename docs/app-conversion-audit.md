# App conversion audit (17 December 2026)

Read-only audit of the eight live apps, from source. Nothing was built, run, switched, edited or committed in any app repository.

## How this was done

- Source read from each app's checkout on `main`, except Bad Artist. Its checkout (`Apps/BadArtist`) sits on an unrelated branch, so Bad Artist was read from the worktree `Apps/BadArtist/.claude/worktrees/v1.0.3` (branch `claude/1.0.3`, commit `1f08f69`, the live 1.0.3 build 22).
- The `*-review-wt` worktrees (branch `marketing/review-prompts`) were read only to say what is already in flight. Their changes are not audited here.
- Product facts (family sharing, type, state, USD price, trial) were read from the App Store Connect API with the read-only GET helper, because the local `.storekit` files can disagree with the store. Where they disagree, the store wins and the mismatch is listed.
- Paths below are relative to `Apps/<App>/`. Library code lives in `Packages/<App>/Sources/<Module>/`; to keep lines short that prefix is written as `P:` (for example `P:MaestroFeaturePro/PaywallView.swift:134`).
- Anything not checked is marked "unverified".
- Inktape is not covered.

## Cross-app findings first

1. **No analytics, ad or tracking SDK in any of the eight repos.** A grep for the usual SDK imports and for MetricKit found nothing. The only third-party package is DeviceKit in Opalite (`Packages/Opalite/Package.swift:45`). The site line "No analytics SDKs, no ad networks" (`Websites/FarsideSoftware/src/pages/Home.tsx:36`) holds for source. Network use is listed per app below.
2. **Only Bad Artist ships a privacy manifest.** `BadArtist/PrivacyInfo.xcprivacy` exists (tracking off, no collected data, UserDefaults reason CA92.1, boot time 35F9.1). No `*.xcprivacy` file exists in the other seven repos (searched outside `build/` and `.build/`). Most of them use `UserDefaults`. Unverified: whether Xcode generates one at build time or App Store Connect flags it. Worth a check before the next release of each.
3. **Store facts that the apps and site do not fully reflect:**
   - Maestro's unlock is Family Sharing enabled in App Store Connect, but `Configuration.storekit` says `familyShareable: false`, and neither the paywall, the site, nor the catalog mention Family Sharing.
   - Opalite's unlock is Family Sharing enabled too, and no copy mentions it either.
   - The legacy Opalite annual subscription (`onyx_1yr_4.99`) and both legacy Stork subscriptions are "removed from sale" in App Store Connect and not family shareable. The code still honours Opalite's annual as an Onyx entitlement (`P:OpaliteCore/Enumerations/OnyxSubscription.swift:11,27`).
4. **Restore Purchases is inconsistent.** Five apps give clear feedback, two fail silently in one place, and one closes the sheet when nothing was restored. Details per app; summary in the table at the end.
5. **Rate and Share.** Settings has a Rate row in Maestro, Opalite, Stork, Waffle and SetDeck, and a tracked Share row in Opalite, Mygra, Stork, Waffle and SetDeck. Maestro has no Share row (the only tracked link is the video credit, `P:MaestroCore/Support/VideoCredit.swift:15`). Mygra has no Rate row. Backstamp and Bad Artist have neither. Maestro, Mygra, Opalite, Stork and Waffle already carry `marketing/review-prompts` commits; Bad Artist and Backstamp carry Rate/Share rows there. This is context, not a finding.

---

## Maestro

Branch `main` at `c8b1d0c`. Universal purchase: iPhone, iPad, Mac, one product.

**Onboarding.** No pager. The "no show selected" screen is the onboarding: `P:MaestroFeatureLibrary/WelcomeView.swift`. Hero (line 72), three steps (lines 129-140: pick a song or video, Maestro choreographs, export to USB), a collapsible "What the USB drive needs" card with Tesla's exact drive rules (lines ~96-117), an unlock banner slot (line 51), and pinned New Show / Import buttons on iOS (line 104). The sample show and `FreeTier.exportLimit = 2` (`P:MaestroCore/Support/UnlockOffer.swift:137`) are the free taste.

**Empty states.** The same welcome screen. Library toolbar and `LibraryView.swift` carry the rest (not read line by line; unverified).

**Free vs paid (code).** Gates are only these:
- Export: two distinct non-sample shows, then paywall (`P:MaestroCore/Domain/AppRules.swift:39-44`, `P:MaestroFeatureShared/Stores/ExportCoordinator.swift:127,232,241`). A show that already used a credit re-exports forever. The sample show always exports. DEBUG builds never gate (`AppRules.swift:25-30`).
- Sequence Editor: `requireEditorUnlock()` (`P:MaestroFeatureShared/Stores/SequenceEditSession.swift:50`, `EntitlementGate.swift:86`).
- Video credit: unlocked owners can turn off "Made with Maestro" on exported video (`P:MaestroFeatureSettings/VideoCreditSection.swift:16-17`).
- Nothing else. Vehicles, regeneration, rerolls and show creation are not gated.

**Paywall.** `P:MaestroFeaturePro/PaywallView.swift` (247 lines), a sheet with pinned Purchase and Restore buttons (lines 57-79). Headline and pitch vary by trigger: editor, export, general (`P:MaestroFeaturePro/ProCopy.swift:8-24`). Benefit list at lines 163-186. "One purchase for iPhone, iPad and Mac. No account." at line 134. Failure state with "Try Again" at line 205. Other entry points: Settings card `P:MaestroFeaturePro/UnlimitedCard.swift`, welcome banner `UnlockBanner.swift`, and a one-time toast after the first successful export (`EntitlementGate.swift:176-188`).

**StoreKit.** Local `Configuration.storekit`: `com.molargiksoftware.maestro.unlimited`, NonConsumable, 12.99, `familyShareable: false`, no intro offer. App Store Connect: same product id, approved, **familySharable true**, USD 12.99, no scheduled price change. Name in ASC: "Unlimited".

**Restore UX.** Paywall: button with hint, result handled through `purchaseError` alert (`PaywallView.swift:37-43`). Settings: `UnlimitedCard.swift:33` calls `gate.restore()` with no feedback. The "No previous purchase was found" message (`P:MaestroServices/PurchaseManager.swift:166`) only shows if the paywall alert is on screen. Success is visible because the card flips to "Unlimited is unlocked."

**Settings.** Sections in order: header card (Unlimited), generation defaults, Reduce Flashing, iCloud, video credit, about (`P:MaestroFeatureSettings/SettingsRows.swift:9-47`). About rows: version, What's New, model credits, Rate, website, privacy. No Share row.

**Data and network (verified in code).**
- Audio analysis and show generation are on device.
- iCloud: shows mirror to an iCloud Drive ubiquity container `iCloud.com.molargiksoftware.maestro` (`P:MaestroCore/Show/CloudLibrary.swift:15,29`), default on (`P:MaestroData/CloudSync.swift:44-45`, key `maestro.iCloudSync`). Settings warns a show with audio is roughly 50 MB (`P:MaestroFeatureSettings/CloudSyncViews.swift:89`). This is iCloud Drive, not a CloudKit database; the site's Privacy page says "private iCloud database", which is imprecise.
- Export counter: on every export in Release, an empty POST to `https://api.molargiksoftware.com/maestro/exported` (`P:MaestroServices/SystemServices.swift:82-93`). Disclosed on the site's Privacy page. Uses the old company domain.
- Tesla channel-map drift check: once a day, a GET to `https://api.github.com/repos/teslamotors/light-show/commits?path=...` (`P:MaestroCore/Support/ChannelMapDrift.swift:21-40,69-71`), ephemeral session, no user data, wired at `P:MaestroComposition/SessionController.swift:104`. **Not disclosed on the site's Privacy page** (`Websites/FarsideSoftware/src/pages/Privacy.tsx`, Maestro entry), although GitHub sees the device IP.
- No account, no analytics.

**Claims vs code.**
- Paywall benefit "Every vehicle: Model S, 3, X, Y and Cybertruck, old and new bodies" (`PaywallView.swift:164`) and "Regenerate endlessly until a take feels right" (line 165) read as things the purchase adds. No code gates vehicles or regeneration. The paywall also leaves out the real third gate, the video credit switch.
- "Unlimited shows and exports" (lines 163, 238) is accurate for exports. Show creation was never limited.
- Site and catalog "first two exports are free" matches the code.
- "Nothing is uploaded" (catalog) is true of audio and shows with respect to Farside; the default iCloud mirror does put shows in the user's own iCloud Drive.

---

## Opalite

Branch `main` at `0fcb840`. iPhone, iPad, Mac (Catalyst), Watch, TV, Vision, Duo. One product id across platforms.

**Onboarding.** Five-page pager, `P:OpaliteFeatureOnboarding/OnboardingContent.swift`: Welcome, Portfolio, Canvas, Community, then a display-name form ("how you are credited when you publish", about line 87). Each feature row can carry an Onyx badge (`requiresOnyx`). Onyx rows: Export anywhere (line ~82), Palettes (Five palettes free, line ~96), Unlimited canvases, Save to your portfolio.

**Empty states.** `EmptyStateView` (design-system wrapper over `ContentUnavailableView`) in Portfolio (`P:OpaliteFeaturePortfolio/PortfolioView.swift:203`), canvas list (`P:OpaliteFeatureCanvas/List/CanvasListView.swift:133`), search (`P:OpaliteFeatureSearch/SearchView.swift:169`), archived palettes and canvases (`P:OpaliteFeaturePortfolio/Sheets.swift:207,420`), swatch bar (`P:OpaliteFeatureSwatchBar/SwatchBarView.swift:132`).

**Free vs paid (code).** `P:OpaliteCore/Enumerations/OnyxSubscription.swift:34-55`: five palettes (`freePaletteLimit`), one canvas, and free users may open only the oldest canvas. Community browse is free, saving from the Community is Onyx. Exports: free formats are `.opalite` and image for colours; `.opalite`, image **and PDF** for palettes (`P:OpaliteCore/Domain/ExportFormat.swift:81,150`). Everything else (ASE, Procreate, GPL, CSS, SwiftUI, Tailwind, DTCG, asset catalog, Android, Flutter, SCSS, JSON, Figma) is Onyx, enforced in `P:OpaliteFeatureSharing/ExportLogic.swift:19-20` and shown locked in `ExportSheet.swift:97,234`.

**Paywall.** `P:OpaliteFeatureSettings/PaywallView.swift` (375 lines): dark sheet, Onyx mark, "One-time purchase. No subscription." (line 119), a context pill saying what the user tried to do, feature list, single lifetime plan, pinned purchase bar with Restore (lines ~273), legal links to the standard Apple EULA and the privacy page (`SettingsSupport.swift:354-355`). Feature list text in `P:OpaliteFeatureSettings/SettingsSupport.swift:268-310`.

**StoreKit.** Local config: iOS `onyx_lifetime_20` NonConsumable 9.99, family true; plus legacy `onyx_1yr_4.99` subscription 4.99, family false. The tvOS config file lists the same product at 19.99. App Store Connect: `onyx_lifetime_20` approved, **familySharable true**, USD 9.99; the annual subscription is `DEVELOPER_REMOVED_FROM_SALE`. The `_20` in the id is a leftover of an earlier price. No intro offer.

**Restore UX.** Good. Paywall and the Onyx settings page both compute an outcome (`restored`, `alreadyActive`, none found) and toast it (`SettingsSupport.swift:321-323`, `PaywallView.swift:313-315`, `OnyxSettingsView.swift:131-133`).

**Settings.** `P:OpaliteFeatureSettings/SettingsView.swift`: profile, Onyx card with footer "One-time purchase unlocks Onyx on every device signed in with your Apple Account." (line 154), iCloud, Backups, Preferences, Watch, SwatchBar, Agent Access, About. About has Rate and Share (`SettingsSupport.swift:361,363`). Developer link points to a personal LinkedIn profile (`SettingsSupport.swift:356`).

**Data and network.**
- Private CloudKit sync of the library via SwiftData with a silent fallback to local-only (`P:OpaliteData/OpaliteStore.swift:52-70`).
- Community uses the **public** CloudKit database (`P:OpaliteServices/CloudKitCommunityService.swift:21`): published colours and palettes and the chosen display name are readable by all users. The site's Privacy page discloses this accurately. Reading the user record id (line 25) is used for authorship and moderation.
- "Colour from website" fetches the page the user types, ephemeral session, no cookies (`P:OpaliteServices/WebsitePaletteService.swift:173-180`). User initiated.
- Mac only: a local MCP server for AI agents, off by default (`P:OpaliteFeatureSettings/AgentAccessSettingsView.swift:30`). Its network exposure (loopback or LAN) is unverified.
- No analytics.

**Claims vs code.**
- **PDF palette export is free** in code (`ExportFormat.swift:150`), but the Onyx feature row says "Procreate, Adobe ASE, GIMP, SwiftUI, CSS, and PDF" (`SettingsSupport.swift:299-300`), the onboarding row claims the same, and the site sells "PDF portfolios" under Onyx (`Websites/FarsideSoftware/src/pages/Opalite.tsx:160-162`). Either gate it or fix the copy.
- The paywall list names six formats; the code gates about fourteen. The copy under-sells Tailwind, design tokens, asset catalog, Android, Flutter, SCSS, JSON and Figma.

---

## Mygra

Branch `main` at `452719a`. iPhone, iPad, Watch, Vision, Duo.

**Onboarding.** `P:MygraFeatureOnboarding/`: a pager with permission steps (Location, Health, Notifications), a privacy page, an optional "About you" form, and a final "Here is what Mygra does" page (`OnboardingPermissions.swift:74-103`, `OnboardingPages.swift:57-83`). No paywall inside onboarding.

**Empty states.** `P:MygraFeatureMigraines/List/MigraineListView.swift:385-388` ("No Migraines Yet. Tap New Migraine to add your first."), filtered empty at line 392, calendar `P:MygraFeatureCalendar/MigraineCalendarView.swift:156`, tags `P:MygraFeatureSettings/TagManagementView.swift:25`.

**Free vs paid (code).** `P:MygraCore/Domain/PlusEntitlement.swift:16-70`: Plus unlocks six features: Migraine Assistant, Quick Bits and trigger analysis, weather-risk alerts, cycle insights, PDF reports, CSV export. One flag unlocks all (`PlusGate.unlocks`, line 79). Stored data is never locked. Anyone who bought while the app was paid up front keeps Plus: original build below 200 in production (`GrandfatherRule`, lines 94-115), checked once and cached.

**Paywall.** `P:MygraFeatureShared/PaywallView.swift` (338 lines): Apple's `SubscriptionStoreView` for the two subscriptions (line 107, prominent picker, restore button visible, cancellation hidden), then a separate "Lifetime — price once" button (line 222), legal line "Subscriptions renew automatically until cancelled in Settings. Family Sharing included." (line 253), and Terms/Privacy links. It opens with a reason line for the feature the user tapped (`PlusFeature.paywallReason`, `PlusEntitlement.swift:60-69`). Triggers: dashboard locked cards (`P:MygraFeatureDashboard/DashboardView.swift:178`), Assistant, Settings export rows, cycle insights, deep link (`P:MygraComposition/MainView.swift:182,260`).

**StoreKit.** Local config and App Store Connect agree: lifetime `com.molargiksoftware.Mygra.plus.lifetime` NonConsumable 29.99; subscription group "Mygra Plus": monthly 2.99, yearly 14.99. All three **family sharable true** in App Store Connect. App Store Connect has a **7-day free trial introductory offer on the yearly plan only** (week-long, per territory, started 6 Nov 2026); the monthly has none. The local config also shows the trial on yearly.

**Restore UX.** Good. Settings row with spinner and a status toast: error, "Mygra Plus restored", or "No previous purchase was found." (`P:MygraFeatureSettings/SettingsView.swift:211,567-580`). The store sheet has its own restore button.

**Settings.** `P:MygraFeatureSettings/SettingsView.swift`: profile, Plus (Get Mygra Plus and Restore when free; Manage Subscription when subscribed, line 168-215), iCloud with Sync Now, preferences, dashboard, tags, data (export and delete), about, debug. Share row exists (line 440, tracked link line 450). **No Rate row.** The system rating prompt is requested from `P:MygraFeatureShared/MigraineDataModel.swift:254-257`.

**Data and network.**
- SwiftData with private CloudKit and local fallback (`P:MygraData/MygraStore.swift:41-48`).
- WeatherKit: when logging, one-shot location goes to Apple Weather (`P:MygraServices/WeatherManager.swift:224`). Disclosed on the site's Privacy page. Needs location permission.
- HealthKit read and write on device.
- Migraine Assistant: `FoundationModels`, Apple's on-device model (`P:MygraServices/IntelligenceService.swift:18,70`). Whether any request can leave the device is up to the OS; unverified.
- No analytics.

**Claims vs code.**
- Onboarding "No outside servers" (`P:MygraFeatureOnboarding/OnboardingPages.swift:65`) is stronger than the code. Weather requests go to Apple's WeatherKit and the journal goes to iCloud. The detail line ("doesn't send your health data to third parties") is fine; the headline is not.
- "Only you / Nobody else can open your journal" (line 63) overstates for a journal in iCloud on shared or unlocked devices. Mygra has no app lock (unverified: grep for LocalAuthentication was not run on Mygra).
- Site "Mygra has no accounts, no servers, and no tracking" (`Mygra.tsx:68`) is accurate for Farside-run servers. Site and Support list the Plus features as assistant, trends, weather alerts, cycle insights and PDF; CSV export is also Plus and rarely mentioned.

---

## Bad Artist

Read from `claude/1.0.3` (live 1.0.3, build 22). iPhone, iPad, Duo.

**Onboarding.** `P:BadArtistFeatureHome/WelcomeView.swift`: animated entrance, rotating tagline (lines 275-279), "Let's Go" (line 311). Shown once, `persistence.hasSeenWelcome` (`P:BadArtistFeatureShared/AppModel.swift:210`). A How to Play sheet (`HowToPlayView.swift`) and, on Duo only, a one-time two-screen question after Home settles (`P:BadArtistFeatureHome/HomeView.swift:115`).

**Empty states.** Few. Results screen: "No drawings finished this game" (`P:BadArtistFeatureOnline/ResultViews.swift:469`); setup: "No word packs found. A built-in set is used." (`P:BadArtistFeatureSetup/SetupView.swift`, near line 570). The Wall of past drawings (`WallView.swift`) was not checked for its empty state (unverified).

**Free vs paid (code).** Eleven of the 21 packs are free (`P:BadArtistCore/Words.swift:51-52`, 21 JSON files in `P:BadArtistData/Resources/Packs/en/`). Pro unlocks the other ten, custom word lists, and future packs (`P:BadArtistFeatureShared/AppModel.swift:271,279,296,305`). All four modes, all twists and the audience display are free. The Holidays & Celebrations pack was made free for launch (`Words.swift:46-49`).

**Paywall.** `P:BadArtistFeaturePro/PaywallView.swift`: "One purchase. Yours for good, shared with your family." (line 63), "All four game modes, every twist and the two-screen view are free, always." (line 86), Buy for price, Restore (lines 105-117). Entry points: Setup's Pro banner between free and Pro packs (`SetupView.swift:577`), locked pack taps, custom lists, a Pro section in setup (`SetupView.swift:763-780`). On `marketing/review-prompts` the paywall also says "no subscription" (commit `7ab69c4`; not audited).

**StoreKit.** `BadArtist.storekit` and App Store Connect agree: `com.farsidesoftware.badartist.pro` NonConsumable, 4.99, family sharable, no intro offer.

**Restore UX.** Paywall: shows `lastError` ("No Bad Artist Pro purchase was found for this Apple Account.", `P:BadArtistServices/Store/ProStore.swift:98`). Setup's "Restore" button (`SetupView.swift:775`) calls the same restore but `lastError` is only rendered in the paywall (`PaywallView.swift:119,163`), so a failed restore from Setup is silent.

**Settings.** There is no separate Settings screen; Setup carries everything: toggles, Pro section, friend name, blocked players, then Help and About (`P:BadArtistFeatureSetup/SupportSections.swift:25-105`: how to play, version, contact support, copy address, Farside link) and a TestFlight-only diagnostics block. No Rate or Share row on 1.0.3. The automatic rating request fires once after the eighth drawing (`HomeView.swift:142`), in the app's own window only (`P:BadArtistServices/Review/ReviewRequesting.swift`).

**Data and network.**
- Settings, custom lists and the last finished drawings stay on device (UserDefaults and files). No CloudKit, no iCloud entitlement.
- Online play: Game Center via GameKit (`P:BadArtistServices/Online/GameKitTransport.swift:12`) and SharePlay via GroupActivities (`P:BadArtistServices/GroupPlay/`). Strokes and answers go to the other players through Apple's services during online play.
- Camera: Duo two-screen play and optional reaction clips.
- No analytics, no servers. Privacy manifest present.

**Claims vs code.** Nothing found. Site "No ads, no analytics, and no tracking" matches. Site "drawings stay on your device" is true at rest; during online play strokes are sent to the other players, which the Privacy page covers through Game Center and SharePlay. Minor: UserDefaults key `ds.lastKnownPro` (`ProStore.swift:28`) is a leftover prefix.

---

## Stork

Branch `main` at `eecc6d7`. iPhone, iPad, Watch; Mac and Vision as iPad app.

**Onboarding.** `P:StorkFeatureOnboarding/OnboardingPages.swift`: Privacy page (lines 79-120), Health connect (85-96), done page with "what you can do" (100-134). Privacy rows (lines 112-120): On-Device Storage, No Patient Data, No Hospital Data, No Tracking, HIPAA-Conscious. Also a second long-form screen, `P:StorkFeatureSettings/PrivacyTrustView.swift` ("Why This Is Safe to Keep").

**Empty states.** `P:StorkFeatureDeliveries/List/DeliveryListView.swift:116-162` (`EmptyState` struct at line 125, filtered, search). Dashboard shows a locked teaser for Pro insight cards (`P:StorkFeatureDashboard/DashboardView.swift:160`).

**Free vs paid (code).** `P:StorkCore/Domain/ProFeature.swift:12-21`: milestone share cards, PDF export, CSV export, insight cards, calendar heat map, weather at delivery, Lock Screen widgets, interactive widgets, jar sharing. Dashboard cards: babyMeasurements, timeOfDay, dayOfWeek, yearOverYear, personalBests are Pro (`ProFeature.swift:64-69`). Everything else is free forever. Anyone who bought before 3.0 keeps Pro: original build below 300 in production (`P:StorkCore/Domain/GrandfatherPolicy.swift:22`).

**Paywall.** `P:StorkFeaturePro/StorkProPaywallView.swift` (204 lines): "Go further with Stork Pro" (line 88), "price — one time. No subscription." (line 134), Unlock and Restore (lines 141-164), "Family Sharing included. Bought Stork before it went free? Pro is already yours — tap Restore Purchases if it isn't showing." (line 181), Privacy and Terms links. Entry points: Settings Pro row (`P:StorkFeatureSettings/SettingsView.swift:77-105`) with footer for early buyers, `ProUpsellRow` on locked cards and the export screen (`P:StorkFeatureExport/ExportView.swift:26`).

**StoreKit.** Local config and App Store Connect agree: `com.nickmolargik.stork.pro.lifetime` NonConsumable 4.99, family sharable, no intro offer. Two legacy subscriptions in group "Stork Monthly Access" are removed from sale. The product id still carries the owner's personal name prefix; it cannot change after creation, only matters if anyone reads receipts.

**Restore UX.** Good. Returns true only when Pro is unlocked, otherwise sets "No Stork Pro purchase was found for this Apple Account." and shows it in red under the buttons (`P:StorkServices/StoreManager.swift:131-147`, `StorkProPaywallView.swift:171-176`). The Settings footer even tells early buyers where to tap.

**Settings.** `P:StorkFeatureSettings/SettingsView.swift:37-48`: Pro, Preferences, Roles, Sync, Data, Privacy (line 225), Danger Zone, About (Rate link at line 378), Attributions (Apple Weather). Share row exists (SettingsView.swift, tracked link on the Stork review branch; on `main` the share target is unverified).

**Data and network.**
- SwiftData with private CloudKit (`P:StorkData/StorkStore.swift:31,34`).
- WeatherKit with one-shot location, only when the user adds a weather snapshot. Only temperature, condition and symbol are stored; coordinates are not (`P:StorkCore/Models/DeliveryWeather.swift:13-26`). So "location ... is never stored" (onboarding line 118) is accurate.
- Face ID lock exists (`P:StorkServices/Seams/BiometricAuthenticating.swift`) and a warning for notes that look like record numbers, dates of birth or names (`P:StorkFeatureDeliveries/Entry/DeliveryEntryView.swift:378-380`), both claimed on the site.
- No analytics.

**Claims vs code.**
- **Alternate app icons are listed as a Pro feature on the site** (`Websites/FarsideSoftware/src/data/catalog.mjs:141`, `src/pages/Stork.tsx:154`, `src/pages/Support.tsx:131`). Stork 4.0 removed alternate icons (`P:StorkComposition/AlternateIconReset.swift:5`) and `ProFeature` has no such case. The App Store description may say the same; unverified.
- The site and catalog do not mention jar sharing or interactive widgets in the catalog line (the Stork page does list interactive widgets).
- Onboarding "HIPAA-Conscious" (line 120) is softer than "compliant", and the Support page answers the compliance question honestly. The studio rule for Stork is not to claim compliance; "conscious" is borderline in a hospital audience. Suggest reading it cold.
- Customer-facing app copy uses "we": "We'll show your daily step count" (`OnboardingPages.swift:86`) and "We don't store where deliveries occur" (line 116). Studio rule: name the app.

---

## Waffle

Branch `main` at `037f128`. iPhone, iPad, Duo.

**Onboarding.** `P:WaffleFeatureOnboarding/`: splash "Browse the web in a grid, not in tabs." with Get Started (`OnboardingSplash.swift:54,80`), then tours per device (iPad, iPhone, Duo; `OnboardingContent.swift:14-21`). The iPad tour has four pages: your pages side by side, shape your grid ("Free up to 2x2"), your library, "Pour on the Syrup" (line 114, last page, lists larger grids, rearrange, pop-out, presets).

**Empty states.** `EmptyCellView` for a cell with no address (`P:WaffleFeatureGrid/FullScreenCellView.swift:44`, `DetachedWaffleCellView.swift:57`).

**Free vs paid (code).** Free grid is 2x2, Syrup is 4x4 (`P:WaffleCore/Domain/AppConfiguration.swift:14-23`); rearrange, pop-out, fullscreen and presets need Syrup (`P:WaffleComposition/SessionController.swift:145-160`); one saved layout free (`P:WaffleCore/Domain/PaneLayout.swift:131`); on Duo, third and fourth pane and Desk Mode (`SessionController.swift:226`, `PhoneMainView.swift:286,963`). Content blocking, auto-refresh, bookmarks and iCloud sync are free.

**Paywall.** `P:WaffleFeatureSyrup/SyrupView.swift` (353 lines), separate iPad and phone/Duo sheets with the trigger leading the pitch (`SyrupTrigger`). "Syrup is a one-time purchase. Use Family Sharing to share Syrup with family." (line 82), price line "Only price. One time. No subscription!" (line 109), Buy and Restore pinned (lines 141-160).

**StoreKit.** No `.storekit` file in the repo (nothing local to test with). App Store Connect: `syrup_2_99` NonConsumable, approved, family sharable, USD 4.99. The product id says 2.99; the price was changed later. No intro offer.

**Restore UX.** **Defect.** `StoreManager.restore()` returns `true` whenever `AppStore.sync()` does not throw, whether or not Syrup was found (`P:WaffleServices/StoreManager.swift:83-96`). `SyrupView.swift:151-153` then calls `onPurchased?()` on `true`, and the three call sites dismiss the sheet (`P:WaffleComposition/MainView.swift:142`, `PhoneMainView.swift:424,436`). A person with no purchase taps Restore and the paywall just closes. The Settings restore row on phone does it right: "Syrup restored. Thank you!" or "No earlier purchase was found" (`P:WaffleFeatureSettings/SettingsPages.swift:99-109`). `.pending` (Ask to Buy, which Family Sharing makes common) also returns false with no message (`StoreManager.swift:71-73`).

**Settings.** `P:WaffleFeatureSettings/SettingsPages.swift`, `SettingsView.swift`: search engine, content blocking, Syrup status with Restore (phone only, line 99), data actions, about with Rate Waffle (line 220), Share (tracked link `SettingsView.swift:187`), privacy policy link (line 256). On iPad the Restore button lives only inside the Syrup sheet.

**Data and network.** SwiftData with private CloudKit for Bookmark and Preset only (`P:WaffleData/WaffleStore.swift:21-36`), so browsing history is not synced. Filter lists are bundled and compiled with WebKit's rule list store (`P:WaffleFeatureGrid/ContentBlockingController.swift:177`); no URLSession in the package. Page loads are ordinary WebKit requests. No analytics.

**Claims vs code.** Nothing contradicted. Context from the status file: download-to-Syrup conversion fell from 49 percent to 13 percent after 2.0 (`Company/Grok knowledge pack/06 ...`); the code shows Syrup moved from a single gate to many (grid size, rearrange, pop-out, presets, layouts, Duo panes). A "taste of four panes" is noted there as a later idea, not started.

---

## Backstamp

Branch `main` at `3f82d26`. Mac only, macOS 26.

**Onboarding.** One permission screen: "Backstamp works with your Photos library" with the promise that scanning only reads and changes happen after confirmation, and a Continue button (never "Allow") (`Backstamp/App/AccessView.swift:11-23`). If access is denied, a path to System Settings (line 21-23). No tour.

**Empty states.** `ContentUnavailableView` in Dates (`Backstamp/Dates/DatesView.swift:10,244`), date inspector, Albums (`AlbumsView.swift:33,37`), Duplicates (`DuplicatesView.swift:16`), Import Check (`ImportCheckView.swift:23`), History (`HistoryView.swift:50`).

**Free vs paid (code).** 25 free fixes (`Backstamp/Store/FixQuota.swift:7`). A fix is one date change, one merged group or one album removal; only successful changes count; undo is never counted or blocked. Scan, review, evidence, Import Check, History and undo are always free.

**Paywall.** `Backstamp/Store/PaywallView.swift`, shown as a sheet at the moment a batch would exceed the quota: "Unlock Backstamp Unlimited", three benefits including "Shared with your family through Family Sharing." (line 45), Unlock, a secondary "first N for free" button (line 60), Restore, Not Now. This is the best-aimed paywall in the catalog: it appears in the middle of the task with the free remainder offered.

**StoreKit.** `Backstamp.storekit` and App Store Connect agree: `com.molargiksoftware.Backstamp.unlimited` NonConsumable 4.99, family sharable, no intro offer.

**Restore UX.** Good in both places. Sheet: closes only if restore returns true (`PurchaseStore.swift:147-156`). Settings: failure message in red, pending message in grey (`Backstamp/App/SettingsView.swift:111-119`).

**Settings.** `Backstamp/App/SettingsView.swift`: purchases, text size, duplicate strictness, date-suspect rules, scanning options (video metadata, full video downloads with size limits), accepting suggestions, saved results. No Rate or Share row on `main` (added on `marketing/review-prompts`, commit `6b5005a`). No Support or Privacy links in Settings (unverified in menus).

**Data and network.** Strongest claim in the catalog and it holds. The sandbox entitlements are app sandbox, user-selected files, and Photos library, with **no network client entitlement** (`Backstamp/Backstamp.entitlements`), and a grep found no URLSession, CloudKit or analytics in the source. Photos originals in iCloud Photos are downloaded by macOS on Backstamp's behalf, which the site's Privacy page states. The free-fix counter is in `UserDefaults` (`PurchaseStore.swift:9,31`), so a reinstall resets it. Everything else stays in the app's own folder (undo journal, cached scan results of fingerprints and filenames).

**Claims vs code.** Nothing contradicted.

---

## SetDeck

Branch `main` at `e3c8956`. iPhone, iPad, Watch, Vision (iPad app on Mac). Free, no StoreKit product, no `.storekit` file.

**Onboarding.** `P:SetDeckFeatureOnboarding/OnboardingContent.swift`: Privacy ("Your Privacy Matters", lines 56-57), Health connect (64-79), Build Your Routines with "Add at least one exercise to continue" (line 86-87), done page (93-94). The builder page forces at least one exercise before onboarding can finish.

**Empty states.** Day card: "No routine for today. Edit your routines or enjoy your day off!" (`P:SetDeckFeatureRoutine/EmptyDayCardView.swift:28`), Workouts: "Your Apple Health workouts will appear here when available." (`P:SetDeckFeatureHealth/WorkoutHistorySectionView.swift:38`).

**Free vs paid.** Nothing is gated. No IAP, no entitlement code. The only StoreKit use is the rating request after a completed workout (`P:SetDeckFeatureHealth/WorkoutCompletionHandler.swift:45,64`).

**Settings.** `P:SetDeckFeatureSettings/SettingsView.swift`: units and date format, About (version, developer link to a personal LinkedIn profile at line 70, publisher, Support, Privacy Policy, **Rate SetDeck** line 92, **Share SetDeck** line 98 with tracked link `ct=share_app` in `P:SetDeckCore/Domain/AppLinks.swift:14`), achievements, data (clear history, delete routines, reset achievements), debug (hidden in UI tests only; check `DebugLaunch` before assuming it is stripped in Release; unverified). Workout summary share also uses a tracked link (`AppLinks.swift:17`). SetDeck already has the pattern the other apps are getting.

**Data and network.** SwiftData with private CloudKit (`P:SetDeckData/SetDeckStore.swift:39`), HealthKit read and write, WatchConnectivity (`P:SetDeckServices/PhoneConnectivityManager.swift`), no URLSession, no analytics.

**Claims vs code.** Onboarding "Your health data stays solely in your possession" (`OnboardingContent.swift:107-108`) is a stretch: workouts, water and calories are written to Apple Health and routines sync through iCloud. It reads fine as marketing; "stays in Apple Health and your iCloud, never on a Farside server" is exact. Site "no ... in-app purchases" (`Support.tsx:99`) will need to change if any monetization ships.

---

## Prioritized improvements

Effort and impact are relative: Low effort means a copy or one-function change. "Path" is where to start.

### High (low effort, trust or revenue)

| # | App | Change | Path | Why |
|---|---|---|---|---|
| H1 | Waffle | Restore must report what happened: return `isPurchased`, keep the sheet open and show "No earlier purchase was found" (copy already exists) | `P:WaffleServices/StoreManager.swift:83-96`, `P:WaffleFeatureSyrup/SyrupView.swift:151-153`, `P:WaffleComposition/MainView.swift:142` | A shopper tapping Restore with no purchase now sees the paywall vanish. It reads as a crash on the screen that makes the money |
| H2 | Waffle | Show "Waiting for approval" on `.pending` | `P:WaffleServices/StoreManager.swift:71-73` | Family Sharing and Ask to Buy are on; Backstamp already shows the pattern (`Backstamp/Store/PaywallView.swift:96`) |
| H3 | Stork | Remove "alternate app icons" from Pro copy on site, catalog, support; check the App Store description | `Websites/FarsideSoftware/src/data/catalog.mjs:141`, `src/pages/Stork.tsx:154`, `src/pages/Support.tsx:131` | Feature was removed in 4.0 (`P:StorkComposition/AlternateIconReset.swift:5`); a paying user will look for it |
| H4 | Opalite | Decide on PDF: it is free for palettes in code. Either gate it or take it out of the Onyx lists | `P:OpaliteCore/Domain/ExportFormat.swift:150`, `P:OpaliteFeatureSettings/SettingsSupport.swift:299-300`, `Websites/FarsideSoftware/src/pages/Opalite.tsx:160-162` | Selling a free feature as paid, or the reverse, erodes the paywall's credibility |
| H5 | Maestro, Opalite | Say "Family Sharing" on the paywall and site; both products are family sharable in the store | `P:MaestroFeaturePro/PaywallView.swift:134`, `P:OpaliteFeatureSettings/PaywallView.swift:119`, `catalog.mjs` priceDetail | Five apps already say it, it is a proven reason to buy a one-time unlock, and it costs nothing. Fix Maestro's `Configuration.storekit` flag so local tests match the store |
| H6 | Maestro | Replace the unearned unlock benefits with the real ones: unlimited exports, Sequence Editor, switch off the video credit | `P:MaestroFeaturePro/PaywallView.swift:163-186`, `P:MaestroFeaturePro/UnlimitedCard.swift:55` | "Every vehicle" and "Regenerate endlessly" are not gated (`EntitlementGate.swift:71-90`); a free user already has them and may feel misled. The video credit is a real, visible reason to buy |
| H7 | Maestro | Make the sale window data, not a constant; 2027 sales need the gold dress, strikethrough and nudge | `P:MaestroCore/Support/UnlockOffer.swift:19,113`, `P:MaestroFeatureShared/Stores/EntitlementGate.swift:129,183` | `holiday2026` ended 22 Nov 2026. A lower price set in App Store Connect after that shows the live price with no sale dress. The copy is also hard-wired to "holiday". See the pricing doc |

### Medium

| # | App | Change | Path | Why |
|---|---|---|---|---|
| M1 | Maestro, Bad Artist | Give the Settings and Setup Restore buttons a result message | `P:MaestroFeaturePro/UnlimitedCard.swift:33`, `P:BadArtistFeatureSetup/SetupView.swift:775` | Errors only render inside the paywall (`PaywallView.swift:37` in Maestro, `:119,163` in Bad Artist), so a failed restore from Settings does nothing visible. Opalite, Mygra, Stork and Backstamp already show a toast or message |
| M2 | Mygra | Reword "No outside servers" and "Nobody else can open your journal" | `P:MygraFeatureOnboarding/OnboardingPages.swift:63-65` | Weather goes to Apple (`WeatherManager.swift:224`) and the journal to iCloud. "No servers of its own" is exact and safer for a medical audience |
| M3 | Maestro | Disclose the daily GitHub request on the Privacy page and move the counter ping off the old domain | `Websites/FarsideSoftware/src/pages/Privacy.tsx` (Maestro entry), `P:MaestroCore/Support/ChannelMapDrift.swift:69-71`, `P:MaestroServices/SystemServices.swift:83` | Policy lists one request, code makes two. The ping depends on `molargiksoftware.com` staying alive |
| M4 | Stork | Drop "we" from app copy; consider rewording "HIPAA-Conscious" | `P:StorkFeatureOnboarding/OnboardingPages.swift:86,116,120` | Studio rule is to name the app; the Stork guide says never claim compliance |
| M5 | Mygra | Add a Rate row next to the existing Share row | `P:MygraFeatureSettings/SettingsView.swift:440` | Every other app with a prompt has a manual path too |
| M6 | SetDeck | Offer a starter routine template in the builder instead of demanding at least one exercise from scratch | `P:SetDeckFeatureOnboarding/OnboardingContent.swift:86-87` | Free app, so the goal is retention and reviews; sample routines exist only as a debug action (`SettingsView.swift:184`) |
| M7 | Waffle | Prototype the "taste" for free users (for example one Syrup feature for a limited time, or a 2x3 free cap) | `P:WaffleCore/Domain/AppConfiguration.swift:14-23`, `P:WaffleComposition/SessionController.swift:145-160` | Conversion fell 49 to 13 percent after 2.0. See the pricing doc for how to measure |
| M8 | All but Bad Artist | Check privacy manifests | repo roots (no `*.xcprivacy` found) | Required-reason APIs such as UserDefaults need declarations. Unverified whether they are produced elsewhere |
| M9 | Mygra | Put the 7-day trial statement and the lifetime price beside each other on the paywall | `P:MygraFeatureShared/PaywallView.swift:107,222` | The trial exists only on the yearly plan in the store; Apple's store view shows it, the lifetime button sits below it with no mention |

### Low

| # | App | Change | Path | Why |
|---|---|---|---|---|
| L1 | Opalite, SetDeck | Point the "Developer" link at the Farside page rather than a personal profile | `P:OpaliteFeatureSettings/SettingsSupport.swift:356`, `P:SetDeckFeatureSettings/SettingsView.swift:70` | Brand consistency; LinkedIn company page exists |
| L2 | Backstamp | Count free fixes in a place that survives reinstall (iCloud key-value) or accept it | `Backstamp/Store/PurchaseStore.swift:9,31` | Local `UserDefaults` resets on reinstall; low abuse risk for a $4.99 utility |
| L3 | Website | Replace "our apps" with "the apps" | `Websites/FarsideSoftware/src/pages/Home.tsx:36` | Studio copy rule |
| L4 | Opalite | Delete or fix the tvOS `.storekit` price (19.99) and the legacy `_20` naming | `Opalite/OpaliteTV/Configuration.storekit:8` | Local test config disagrees with the store (9.99) |
| L5 | Bad Artist | Rename `ds.lastKnownPro` | `P:BadArtistServices/Store/ProStore.swift:28` | Harmless leftover; needs a migration if changed, so probably leave |

## What was not verified

- Live App Store descriptions and screenshots (only the site, catalog and code were compared).
- Whether the Maestro editor gate applies on iPhone and iPad as well as Mac (paywall copy says "on your Mac"; `ShowToolbar.swift:54` shows an Edit control; platform behaviour not traced).
- The network exposure of Opalite's Mac MCP server.
- Whether Mygra offers an app lock.
- Bad Artist's Wall empty state and the Maestro library's empty states beyond the welcome screen.
- All behaviour at runtime. Nothing was built or run.
