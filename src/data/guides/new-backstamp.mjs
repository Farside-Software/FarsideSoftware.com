// New Backstamp guide, written 2026-12-17 and checked against the Backstamp source
// (Backstamp 1.0.1, branch main): Library/SuspectRules.swift, Dates/MetadataReader.swift,
// Dates/DateParsing.swift, Dates/DateCandidate.swift, Dates/LibraryEvidence.swift,
// Dates/LibraryMatchRules.swift, Dates/SequenceRuns.swift, Dates/AppComment.swift,
// Dates/DatesView.swift, Dates/DateInspectorView.swift, App/AccessView.swift,
// App/SettingsView.swift, Store/FixQuota.swift, Backstamp.storekit.
// No prices belong in this file.

export default [
  {
    slug: 'backstamp-how-it-finds-the-right-date',
    app: 'backstamp',
    og: '/og/backstamp.png',
    short: 'How Backstamp works out the right date for a photo',
    title: 'Missing or Wrong Photo Dates in Apple Photos on Mac: How Backstamp Finds the Right Date',
    h1: 'Missing or wrong photo dates in Apple Photos on Mac: how Backstamp finds the right date',
    description:
      'A photo can lack a date or carry the wrong one. See how Backstamp flags suspects, which evidence it reads, how Confident, Likely and Rough differ, and what you review before Apply.',
    summary: 'Which photos get flagged, where each suggested date comes from, and what you check before Apply.',
    intro: [
      'Fixing a photo date is easy when you know the right date. The hard part is the photos where you do not. A scan with today’s date, a picture saved from a message, or a file copied from an old drive can all land in the wrong year with nothing to say what the right one is.',
      'Backstamp is a small Mac utility that looks for that missing information. This guide explains how it decides a date looks wrong, what evidence it reads, how to interpret the confidence badges, and what you review before anything changes. For the click-by-click scan, see [how to scan your library and fix photo dates in Backstamp](/guides/backstamp-fix-photo-dates).',
    ],
    sections: [
      {
        h2: 'Why a photo has no date or the wrong one',
        body: [
          'Photos files each item by the capture date it finds. A photo can arrive with no usable date, or with the date of the day it was imported. The usual causes are covered in the guide on [fixing wrong or missing photo dates in Apple Photos](/guides/fix-wrong-photo-dates-apple-photos-mac): scans of prints, photos saved from apps, files copied from drives, and cameras with an unset clock.',
          'Backstamp flags two kinds of problem. A photo with no creation date is always flagged, and its reason reads No date. A photo is also flagged when it was part of a bulk import and its date sits on the import day. The reason then reads like Imported with 40 others · dated on its import day.',
          'A bulk import means at least 25 items added within ten minutes of each other. A creation date within a day of the added date counts as the import day. A photo dated in the last 3 days is flagged only if it was part of a bulk import too. That guard keeps ordinary new iPhone photos out of the list.',
          'You can change these limits in Settings under Date suspects. Turn on Flag every recent photo if you want recent photos flagged without the bulk-import condition. Changes apply at the next scan.',
          'The flag is a prompt to look, not a verdict. Plenty of flagged photos turn out to be right, and Backstamp tells you so after it reads the original.',
        ],
      },
      {
        h2: 'Where Backstamp looks for the real date',
        body: [
          'Flagging is only the start. When you click Find Dates, Backstamp reads each suspect’s original file and compares it with the rest of your library. It keeps every candidate date it finds, sorted by how much it trusts the source. The most trusted one becomes the suggestion. The rest stay in the inspector under Date evidence.',
          'In order of trust, the evidence is:',
          {
            ol: [
              'Dates stored inside the file. For photos this includes EXIF DateTimeOriginal, XMP dates, EXIF DateTimeDigitized, a GPS date stamp, and a PNG Creation Time. For videos it includes the QuickTime creation date and the movie header’s creation time.',
              'A library match. A photo elsewhere in your library that looks the same or comes from the same moment, and that has a trustworthy date.',
              'A phone file-number sequence. An IMG_ file number that sits between library photos from the same phone.',
              'The file name, when it contains a date, such as IMG_20150312_143015 or a screenshot name.',
              'An app comment clue, where an app wrote an iOS version into the file.',
            ],
          },
          'Videos are read by streaming the start of the file. Backstamp stops as soon as it finds the date, so most videos download only a few megabytes. Some videos keep their dates at the end, and Settings has a Download full videos when needed switch and a limit for those.',
          'Backstamp ignores any candidate dated before 1990 or more than a day in the future. That removes the epoch-zero and unset-clock dates that cameras sometimes write.',
        ],
      },
      {
        h2: 'What each kind of evidence means',
        body: [
          'A date inside the file is the strongest evidence, because the camera or phone wrote it when the picture was taken. If the file’s time has no time zone attached, Backstamp assumes your Mac’s local zone and says so in the candidate’s detail line. GPS dates are read as UTC.',
          'A library match is the next best. Backstamp compares how photos look and calls it a duplicate or a same-moment photo when they are close enough. A same-moment match also needs a supporting clue: a matching file name, a nearby file number, or at least two more similar photos from the same two days. Photos whose names contain Grok, edited or Screenshot are ignored as references, and so are other suspects.',
          'A phone sequence works like this. If IMG_0464 has no date but IMG_0460 and IMG_0470 do, the date can fall between theirs. Several phones can share the same numbers, so Backstamp only offers a sequence date when something corroborates it, such as a similar photo from within 10 days or an iOS version in an app comment that fits.',
          'A file name is weaker. Many names carry only the day, so Backstamp sets the time to 12:00 and says so. App comments are the weakest: they give an iOS release window, and Backstamp suggests the middle of it, as a date only.',
        ],
      },
      {
        h2: 'Reading Confident, Likely and Rough',
        body: [
          'Every candidate carries a badge. Confident covers dates from inside the file, library matches, and corroborated phone sequences. Likely covers a date in a file name, an app comment, and the plain TIFF DateTime tag. Rough applies to album-position estimates, which come only from the Albums tool.',
          'The badge is a statement about the source, not a promise. Two Confident candidates can disagree, and the inspector shows both with their sources so you can pick. Click Use on the one you trust, or use Set date by hand to enter your own.',
          'Overview summarizes the result as counts of confident, likely and rough suggestions. Settings has a picker, “Accept All” uses suggestions that are at least, which controls how far the Accept All button reaches. The default is Confident.',
        ],
      },
      {
        h2: 'When Backstamp leaves a photo alone',
        body: [
          'If the best candidate agrees with the current date, the row shows Matches metadata with a checkmark and proposes nothing. Agreement means within 90 seconds, or the same moment written in another time zone. Accept All and Accept Suggestions skip those rows.',
          'Some rows end with no suggestion. They show None found, and the inspector says the file has no date. You can set a date by hand or leave the photo as it is. A read that fails shows Failed with a plain reason and a Retry button. A large video whose date is at the end of the file shows Skipped: large iCloud video, with Read Anyway in the inspector.',
        ],
      },
      {
        h2: 'What you review before Apply',
        body: [
          'Choosing a candidate only fills the New date column. Photos has not changed yet. Use the Pending filter to see everything waiting, and Clear to take a date back.',
          'When you click Apply, Backstamp shows a confirmation that names how many items change and lists the first few changes, old date next to new date. It says the new dates sync through iCloud Photos to your devices, and that each old and new date is saved to the journal first, so you can revert from History.',
          'Scanning only reads your library. The only writes go through Backstamp’s change step, after you confirm. Find Dates can download originals from iCloud, and the tooltips say so. Scanning, review, every suggestion and History are free, and Backstamp includes 25 free fixes.',
          'Backstamp is for the Mac and needs macOS 26 or later. Before the system asks for access to Photos, the window shows a Continue button and a short explanation. If access is denied, it offers Open Photos Privacy Settings. See [how to undo changes in History](/guides/backstamp-undo-changes-history) to reverse a batch, or read more on the [Backstamp page](/backstamp).',
        ],
      },
    ],
    faq: [
      {
        q: 'Why would Backstamp suggest a different date than the one Photos shows?',
        a: 'It found a source it trusts more, such as a date stored inside the original file or a matching photo elsewhere in your library. The inspector lists every candidate with its source, so you can see why and choose.',
      },
      {
        q: 'Can Backstamp find the date when a photo has no date inside it?',
        a: 'Sometimes. It can use a matching photo in your library, a phone file-number sequence, a date in the file name, or an app comment. If none apply, the row shows None found and you can set a date by hand.',
      },
      {
        q: 'Does Backstamp change anything while it scans or looks for evidence?',
        a: 'No. Scanning and Find Dates only read. Photos changes only after you click Apply and confirm. Find Dates can download originals from iCloud when they are not on your Mac.',
      },
      {
        q: 'How many photos can I fix for free?',
        a: 'Backstamp includes 25 free fixes. Scanning, review, every suggestion with its evidence, Import Check, History and undo are always free.',
      },
    ],
    related: ['backstamp-fix-photo-dates', 'backstamp-undo-changes-history', 'fix-wrong-photo-dates-apple-photos-mac'],
    checked: 'Backstamp 1.0.1 source',
    checkedOn: 'December 17, 2026',
    checkedIso: '2026-12-17',
  },
];
