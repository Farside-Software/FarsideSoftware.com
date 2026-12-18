// New Mygra guide, written from the Mygra source on main (3.0.1, 17 December 2026).
// No prices belong in this file.

export default [
  {
    slug: 'mygra-prepare-a-migraine-log-for-your-neurologist',
    app: 'mygra',
    og: '/og/mygra.png',
    short: 'How to prepare a migraine log for your neurologist',
    title: 'How to Prepare a Migraine Log for Your Neurologist (Without Sharing Your Data)',
    h1: 'How to prepare a migraine log for your neurologist, without sharing more than you choose',
    description:
      'Build a clinical PDF from your Mygra migraine log: pick 1, 3 or 6 months, choose which personal details to print, add MIDAS and HIT-6, then share it only where you decide.',
    summary: 'What the Mygra clinical PDF contains, and how you control what leaves the app.',
    intro: [
      'A good migraine log answers the questions a clinic asks: how often, how long, how bad, what you took, and what came before. Mygra can turn your journal into a clinical PDF so you do not have to read entries aloud in the appointment.',
      'This guide covers what the PDF contains, how to build it, which details you can leave out, and what Mygra does and does not do with the file. It describes the app only. It is not medical advice, and Mygra is a journal, not a medical device. Your clinic decides what it needs.',
    ],
    sections: [
      {
        h2: 'What you need first',
        body: [
          'The PDF is built from your entries, so it is only as useful as the log behind it. If you have not started, see [how to log a migraine in Mygra](/guides/mygra-log-a-migraine). For severe attacks, [Attack Mode](/guides/mygra-start-attack-mode) lets you start with one tap and add triggers and notes afterward.',
          'Logging, history, and the dashboard are free. The PDF report is part of Mygra Plus. Without Plus, the Export Migraines as PDF row in Settings shows a Plus badge, and tapping it opens the paywall instead of the report setup.',
          'Apple Health is optional, but if you connect it, each entry can carry values such as sleep and water, and those appear in the report. [Connecting Apple Health](/guides/mygra-connect-apple-health) is covered in its own guide.',
        ],
      },
      {
        h2: 'What the clinical PDF contains',
        body: [
          'The report is titled Mygra Clinical Report. It states the period it covers and the date it was exported, then runs through these sections in order:',
          {
            ul: [
              'Patient: only the details you switch on (see below).',
              'Headache and Migraine Days: a table by month, with a total and an average per 30 days, plus the number of attacks and the average peak pain out of 10.',
              'Acute Medication Days: for each class of medication you logged, the number of days with at least one dose in each month and in the last 30 days, next to the limit the report uses. A warning mark flags a month or the last 30 days at or past the limit.',
              'Questionnaires: your latest MIDAS and HIT-6 results, or “not completed”.',
              'Trigger Frequency and Tag Frequency: the most common ones across the attacks in the period, with a count and a percentage.',
              'Menstrual Cycle Pattern: only if Cycle Insights is turned on and has a result. It reads cycle days from Apple Health.',
              'Intensity Over Time: one small pain chart per attack.',
              'Attack Detail: every attack in the period, newest first.',
            ],
          },
          'The report prints its own definitions. A headache day is any calendar day touched by an attack. A migraine day is a headache day with an attack that peaked at pain 4 or higher or lasted 4 hours or more. A closing note says the report is informational, is not a diagnosis, and is not medical advice.',
          'Each entry under Attack Detail lists the time range and duration (or Ongoing), pain and stress levels, medications with their class and time, triggers, custom triggers, foods, and your note. If weather was captured, it adds condition, temperature, humidity, pressure, and a place name. If Health data was attached, it adds a Health line with the values Mygra had.',
        ],
      },
      {
        h2: 'Choose the period and the details',
        body: [
          'Tapping Export Migraines as PDF in the Data section of Settings opens a sheet titled Clinical Report. It has three parts.',
          'Report Period is a selector with three choices: 1 month, 3 months, or 6 months. The window runs from that many months ago, from the start of that day, up to now. An attack is included if it overlaps the window.',
          'Patient Details has three switches, and the footer says everything there is optional:',
          {
            ul: [
              'Name is on by default.',
              'Birthday is off by default.',
              'Health profile (sex, height, weight, sleep, conditions) is on by default. In the printed report this covers biological sex, height, weight, average sleep, average caffeine, chronic conditions, and dietary restrictions, as you entered them in your profile.',
            ],
          },
          'Switch all three off and the Patient section is left out. The footer calls this an anonymous report, with one caution below.',
          'Questionnaires has rows for MIDAS and HIT-6. Each opens a short form. Mygra says in the footer that both are screening aids, not a diagnosis, and that completed answers are printed in the report. MIDAS asks about lost days over 3 months, and HIT-6 asks about the impact of headaches over 4 weeks. Mygra saves your latest answers on the device, so you can reuse them next time.',
        ],
      },
      {
        h2: 'Where the file goes',
        body: [
          'Tap Create PDF and Mygra builds the report on your device from the entries already stored there. It draws the pages itself as a US Letter PDF and writes a file named like Mygra_Migraines with a date and time into the device’s temporary folder. The code does not upload the file anywhere.',
          'A sheet titled PDF Report Ready appears with two buttons. Share opens the standard iOS share sheet, where you pick Messages, Mail, AirDrop, or another destination yourself. Save to Files opens the document picker so you can keep a copy where you choose. When you close the sheet, Mygra deletes its temporary copy. Anything you shared or saved is yours, and Mygra does not control it from there.',
          'That is the practical meaning of sharing less. The report goes only where you send it, and you decide how much personal detail it carries before it exists.',
        ],
      },
      {
        h2: 'What is included even with details off',
        body: [
          'The three switches control the Patient section only. Attack Detail still prints whatever you wrote in each entry. If a note names a person, a workplace, or a medication brand you would rather not show, edit the entry first or review the PDF before you send it.',
          'The weather line can include a place name such as a city, because Mygra stores a short location description with the weather it captures. Open a few entries in the report and check what they say.',
          'The report also prints the date and time of every attack. For most clinic visits that is the point, but it is worth knowing if you plan to share the file more widely.',
        ],
      },
      {
        h2: 'Where your data lives while you prepare it',
        body: [
          'Mygra stores your journal with SwiftData. The app is set up to use your private iCloud database through its own iCloud container, so your entries sync across your devices. If that container is unavailable, the code falls back to a store on the device. Onboarding says entries are stored on your device and in your own iCloud, and that Mygra does not send your health data to third parties.',
          'Weather is the one lookup to know about. When Mygra captures conditions, it sends your location to Apple’s weather service and uses Apple’s geocoder to turn the position into a place name. Farside’s [privacy policy](/privacy) describes this and says the location is used for that request only. The PDF itself needs no network, because it is built from what is already saved.',
          'Settings also has a Backup & Sync section that shows the iCloud status and a Sync Now button. If you delete all migraines, the app warns that they are removed from every iCloud-enabled device and requires an internet connection.',
        ],
      },
      {
        h2: 'A simple routine before an appointment',
        body: [
          {
            ul: [
              'Finish any open entries so every attack has an end time, notes, and triggers.',
              'Fill in MIDAS and HIT-6 if your clinic uses them, so the report carries current scores.',
              'Pick a period that matches what the clinic asked for, then decide which Patient Details to print.',
              'Create the PDF, scroll through it once, and share it only to the destination you choose.',
              'If you also want the raw rows, Export Migraines as CSV is another Mygra Plus feature that writes every migraine to a spreadsheet file.',
            ],
          },
        ],
      },
    ],
    steps: [
      { name: 'Finish your entries', text: 'Open any ongoing or unfinished migraines and add the end time, triggers, and notes.' },
      { name: 'Open the report setup', text: 'In the Settings tab, under Data, tap Export Migraines as PDF. Without Mygra Plus this opens the paywall.' },
      { name: 'Pick the period', text: 'Under Report Period, choose 1 month, 3 months, or 6 months.' },
      { name: 'Choose the details', text: 'Under Patient Details, turn Name, Birthday, and Health profile on or off.' },
      { name: 'Add questionnaires', text: 'Open MIDAS and HIT-6 and answer them if you want the scores printed.' },
      { name: 'Create and share', text: 'Tap Create PDF, then Share or Save to Files on the PDF Report Ready sheet.' },
    ],
    howTo: { name: 'How to prepare a migraine log for your neurologist in Mygra' },
    faq: [
      {
        q: 'Do I need Mygra Plus for the PDF?',
        a: 'Yes. The clinical PDF and the CSV export are Mygra Plus features. Logging, the dashboard, and your history are free.',
      },
      {
        q: 'Can I make a report without my name?',
        a: 'Yes. Turn off Name, Birthday, and Health profile under Patient Details and the Patient section is left out. Your notes and place names in Attack Detail are still printed, so check them first.',
      },
      {
        q: 'Does Mygra send the PDF to my doctor?',
        a: 'No. Mygra builds the file on your device and hands it to the iOS share sheet or the Files picker. You choose where it goes.',
      },
      {
        q: 'Is the report a diagnosis?',
        a: 'No. The report says it is informational, not a diagnosis, and not medical advice. The MIDAS and HIT-6 scores are described as screening aids.',
      },
    ],
    related: ['mygra-log-a-migraine', 'mygra-start-attack-mode', 'mygra-connect-apple-health'],
    checked: 'Mygra 3.0.1 source (main)',
    checkedOn: 'December 17, 2026',
    checkedIso: '2026-12-17',
  },
];
