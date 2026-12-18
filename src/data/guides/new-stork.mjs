// Stork guide: how L&D nurses and midwives keep a private delivery log.
// Read from the Stork 4.0.1 source (Packages/Stork modules, the Stork app target,
// the watch app, and Stork/Configuration.storekit). No prices, no compliance
// claims, and nothing clinical.

export default [
  {
    slug: 'stork-track-deliveries-privately',
    app: 'stork',
    og: '/og/stork.png',
    short: 'How L&D nurses and midwives track deliveries privately',
    title: 'How L&D Nurses and Midwives Track Deliveries Privately',
    h1: 'How L&D nurses and midwives track deliveries privately',
    description:
      'What a Stork delivery record holds and what it leaves out, where the log is stored, what syncs through iCloud, what the weather option sends to Apple, and what the PDF and CSV exports contain.',
    summary: 'What Stork stores, what it never asks for, where it lives, and what leaves the device.',
    intro: [
      'A career log has to be safe to keep for years. For a labor and delivery nurse, a midwife or an OB-GYN, that means a log with no patient in it. Stork records your part in each birth and leaves out who the patient was.',
      'This guide covers what a delivery record holds, where it is stored, what syncs and what each export contains. It is not legal advice, and it does not claim that any rule or standard is met. Your employer’s policies come first.',
    ],
    sections: [
      {
        h2: 'What a delivery record holds',
        body: [
          'Every field in a Stork entry is about the delivery or about you. There is no field for a patient or baby name, a record number, a date of birth, a hospital or a unit. The data model has exactly these parts:',
          {
            ul: [
              'The delivery: Date, Delivery Method (Vaginal, C-Section, or VBAC), Epidural Used, and My Role.',
              'Each baby: Sex (Male, Female, or Loss), Weight, Height, NICU Stay, and Nurse Catch.',
              'Your own organizing: Tags you create, and one free-text Notes field.',
              'Optional, with Stork Pro: a weather snapshot, stored as a temperature, a condition, and an icon.',
            ],
          },
          'Only the Notes field and your tag names accept free text, so those are the two places an identifier could get in.',
          'Stork’s privacy screen draws the same line. In Settings, under Privacy, tap Why This Is Safe to Keep. It lists what Stork never asks for: “No patient or baby names, medical record numbers, dates of birth, hospital or unit, and no account or sign-in.”',
        ],
      },
      {
        h2: 'What the app tells you about patient details',
        body: [
          'Stork tells you more than once to keep patient information out. The Notes footer reads, “Private notes for memorable deliveries. No PHI - just personal memories like "twins on Christmas!"” The Tags footer says, “Do not include patient information.” The first-run Your Privacy page lists No Patient Data and No Hospital Data, which explains that where deliveries occur is not stored.',
          'Stork also checks the Notes field as you type, on the device. If the text looks like a record number, a date of birth, a name field, a person’s name, or contact details, an orange warning appears above the field: “This note may include something that identifies a patient. Stork works best without it, so consider removing it. You can still save.” A smaller line under it says which kind it looks like, such as “Looks like a date of birth.”',
          'The check is a set of text patterns. It misses some things, sometimes flags harmless text and never blocks saving. It is a nudge, not a guarantee. It runs only on notes, not on tag names, so keep tags to labels like “Night Shift”.',
          'The same rule applies to imports. When you bring births in from a spreadsheet through Past Births & Import, Stork drops columns whose headers look like identifiers, such as name, MRN, or date of birth, and drops notes that look like them. It tells you which columns it ignored.',
          'If your workplace limits what you may keep on a personal device, follow those rules. The app cannot know what you typed.',
        ],
      },
      {
        h2: 'Where your log is stored',
        body: [
          'Stork stores your log on the device with SwiftData. There is no account and no sign-in screen. The privacy screen says, “There are no Stork servers, no analytics about your births and no advertising.”',
          'The source backs that up. The project has no third-party packages, so no analytics or advertising library is linked. The only web addresses in the app code are links that open in your browser: a review page, a profile link in About, Apple’s weather attribution and Apple’s standard terms of use. Stork makes no network requests of its own for your records. The system frameworks it uses are CloudKit through SwiftData, WeatherKit, and StoreKit for the Stork Pro purchase.',
          'The iPhone and iPad app and the Apple Watch app use the same store design, and the Home Screen and Lock Screen widgets read counts from it. Stork also runs on iPhone Duo. On a Mac or Apple Vision Pro, it runs as the iPad app.',
          'There is an optional lock, free for everyone. In Settings, under Privacy, turn on Require Face ID. Stork then asks for Face ID, Touch ID or Optic ID, depending on the device, with your passcode as the fallback. Lock After sets how long the app can sit in the background before it asks again.',
          'Siri and Spotlight see less than the app does. The Delivery entity they use carries only the date, the number of babies, the method and whether an epidural was used. Never notes or tags.',
        ],
      },
      {
        h2: 'What syncs through iCloud',
        body: [
          'Stork syncs through iCloud. The store uses the private CloudKit database of the container iCloud.com.molargiksoftware.Stork, so the synced copy lives in your own iCloud account. Farside Software cannot see it.',
          'Everything in the data model syncs: deliveries, babies, tags, notes and weather snapshots. Backup & Sync in Settings shows the state of iCloud, with a Sync button to trigger a sync yourself. If you are not signed in to iCloud, it says so, and the footer reads “Sign in to iCloud in Settings to enable sync.” Without iCloud, the log stays on the device.',
          'Two things do not sync through the delivery log. Settings such as Metric Units are device preferences. The step counter reads from Apple Health on that device and is not part of the log.',
          'Delete All Deliveries sits at the bottom of Settings. It asks first, and the message says it will permanently delete all delivery records and their associated baby data, and that it cannot be undone.',
        ],
      },
      {
        h2: 'What the weather option sends off the device',
        body: [
          'Weather is the one feature that reaches outside the app. It is off until you use it, and it needs Stork Pro. In a delivery form, under Weather, tap Add Weather Snapshot. Stork asks for your location once, only at that moment, and sends the coordinates to Apple’s weather service, WeatherKit, to get current conditions.',
          'Only three things are saved: the temperature, the condition and an icon. The footer says Stork uses your location once, only when you tap, and stores nothing about where you work. The location permission text adds that your location is never stored.',
          'Because the snapshot uses current conditions, it is available for deliveries dated within the last 24 hours. Stork does not fetch weather at launch, in the background, or during onboarding. It is also limited to about one lookup an hour.',
          'The step counter is separate. Stork can show your daily steps from Apple Health once you allow it. It is not tied to any delivery, and it is hidden on Mac and Vision.',
        ],
      },
      {
        h2: 'What the dashboard and calendar show',
        body: [
          'The dashboard is computed on the device from your own entries. The [marble jar and stat cards](/guides/stork-dashboard-and-delivery-jar) count babies, methods, epidurals and roles. The Pro insight cards add Baby Measurements, Time of Day, Day of Week, Year Over Year, and Personal Bests.',
          'The Calendar tab shows a dot for each delivery day. With Stork Pro, the Heat Map switch shades each day by how many deliveries it holds, so busy stretches stand out.',
          'The Apple Watch app is for speed. Quick Entry has steppers for Boys, Girls, and Loss, a Method picker, and a Save button. Everything else says “Edit details on your iPhone”, so no note is ever typed on the wrist. The [full entry form](/guides/stork-log-a-delivery) stays on the phone.',
        ],
      },
      {
        h2: 'What the PDF and CSV exports contain',
        body: [
          'Both exports are Stork Pro features and are made on the device. You choose where they go from the share sheet. The [export guide](/guides/stork-export-pdf-csv) covers the screens. Here is what is inside the files.',
          'The PDF is titled Delivery Report. It holds a summary with Total Deliveries, Total Babies, and Epidural Usage, then sections for Delivery Methods, Baby Sex Distribution, and My Role. The footer reads “Generated by Stork on” and the date. It has no notes, no tags, and no individual entries.',
          'The CSV has one of two layouts. One Row per Delivery has these columns: delivery_id, date, delivery_method, epidural_used, baby_count, and role. One Row per Baby has these: delivery_id, delivery_date, delivery_method, epidural_used, baby_id, baby_birthday, sex, weight, weight_unit, height, height_unit, nurse_catch, nicu_stay, and role.',
          'The CSV contains no notes, no tags, and no weather. The ids are random identifiers that Stork generates for its own records. They are not patient numbers. The dates are the delivery date and each baby’s birthday as logged, so treat the file as personal data and share it with care.',
          'Open any export or share card and look before you send it.',
        ],
      },
      {
        h2: 'A privacy routine you can keep',
        body: [
          {
            ul: [
              'Log only what is about the delivery or about you: date, method, role, and the baby fields.',
              'Keep notes to memories, such as “first solo, night shift”, and leave out anything that names a person.',
              'Keep tag names generic. Stork’s suggested tags are examples to copy.',
              'Turn on Require Face ID if the device is shared or often left unlocked.',
              'Check what the weather option and an export will include before you use them.',
            ],
          },
          'Stork is a personal career log, not a medical record, and nothing here is clinical advice. For Stork Pro features and platforms, see the [Stork page](/stork).',
        ],
      },
    ],
    faq: [
      {
        q: 'Does Stork have a field for a patient’s name or record number?',
        a: 'No. A Stork entry stores the delivery date, method, epidural, your role, each baby’s sex, weight, height, NICU stay, and nurse catch, plus your own tags and notes. Notes are checked on the device, and an orange warning appears if one looks like it contains an identifier.',
      },
      {
        q: 'Where is my Stork log stored?',
        a: 'On your device, and in your own private iCloud database if you are signed in to iCloud. Stork has no account or sign-in, and links no third-party analytics or advertising packages.',
      },
      {
        q: 'What does the weather snapshot send out of the app?',
        a: 'Only when a Stork Pro user taps Add Weather Snapshot, Stork uses the device location once and asks Apple’s weather service for current conditions. It saves the temperature, condition, and icon, not the location.',
      },
      {
        q: 'Do the PDF and CSV exports include my notes?',
        a: 'No. The PDF is a summary report and the CSV is built from delivery and baby fields. Neither contains notes, tags, or weather.',
      },
    ],
    related: ['stork-log-a-delivery', 'stork-export-pdf-csv', 'stork-dashboard-and-delivery-jar'],
    checked: 'Stork 4.0.1 source',
    checkedOn: 'December 17, 2026',
    checkedIso: '2026-12-17',
  },
];
