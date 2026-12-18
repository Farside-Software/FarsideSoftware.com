// Two more Maestro guides (checked against the Maestro 2.2.0 source, main).
// Sources: App/Shared/Localizable.xcstrings, MaestroCore/Generation/ColorPresets.swift,
// MaestroCore/Audio/AudioImport.swift, MaestroCore/Show/DriveDoctor.swift,
// MaestroFeatureExport/USBInstallSheet.swift and ExportConfirmationModel.swift,
// MaestroFeatureShared/Views/GenerationControls.swift and NewShowChoice.swift,
// MaestroFeatureShow/Views/SectionsTab.swift. No prices belong in this file.

const CHECKED = { checked: 'Maestro 2.2.0 source', checkedOn: 'December 17, 2026', checkedIso: '2026-12-17' };

export default [
  {
    slug: 'maestro-holiday-tesla-light-show',
    app: 'maestro',
    og: '/og/maestro.png',
    short: 'How to make a holiday Tesla light show on iPhone, iPad, or Mac',
    title: 'How to Make a Custom Tesla Holiday Light Show (iPhone, iPad & Mac)',
    h1: 'How to make a custom Tesla holiday light show',
    description:
      'Pick a holiday song, set the colors, shape the show, and export it for the car with Maestro on iPhone, iPad, or Mac. Works for every Tesla that supports light shows.',
    summary: 'Song, colors, shape, export: a holiday show from start to finish.',
    ...CHECKED,
    intro: [
      'A holiday light show is a regular Tesla light show with a song and a color scheme that suit the season. The car plays a .fseq sequence and an audio file from a USB drive, and the music comes out of the cabin speakers. The steps below use Maestro on iPhone, iPad, or Mac, and the result works on every Tesla that supports light shows.',
      'Maestro has no special holiday mode. What it does have is occasion color presets, including Christmas and New Year’s Eve, and a set of controls for how busy and how bright a show feels. This guide walks through them in the order you will use them.',
    ],
    sections: [
      {
        h2: 'Step 1: choose the song',
        body: [
          'Any song can become a show, so pick one that people in the driveway will recognise. Quiet carols and big, loud arrangements both work, but they feel different: Maestro measures the beat, the builds, the drops, and the solos, then choreographs around them. A song with clear sections gives the show more to play with.',
          'On iPhone and iPad, tap New Show and choose where the song comes from:',
          {
            ul: [
              'Song or Video File opens Files. Maestro accepts WAV, MP3, M4A, AAC, AIFF, FLAC, and also video files in MP4 or MOV.',
              'Song from Music picks from your Music library. Songs bought from the iTunes Store or synced from a computer work. Songs from an Apple Music subscription are copy-protected and cannot be used, and a song that is not downloaded to the device has to be downloaded in the Music app first.',
              'Video from Photos uses the sound of a video. A video with no sound cannot make a show.',
            ],
          },
          'On the Mac, New Show opens a file panel, and you can also drop a song onto the app. Songs can be up to 15 minutes long. Maestro converts whatever you pick into the 44.1 kHz WAV that the car needs, so you do not have to prepare the audio first. If the file is copy-protected or damaged, Maestro says so and offers to let you choose another song.',
          'Maestro analyses the song on your device. It does not use a generative model, and nothing is uploaded. Seasonal songs often start with a long quiet intro, so listen for where the first real beat lands. The analysis marks the sections, drops, and solos it finds along the timeline, and you can see them before you export anything.',
        ],
      },
      {
        h2: 'Step 2: set the colors and the energy',
        body: [
          'Open the Look tab in the show workspace. It sits beside Sections and Lineup. Four controls matter for a holiday show:',
          {
            ul: [
              'Intensity is a slider for how hard the choreography hits. Lower settings leave more room between effects.',
              'Closures is a choice of Off, Subtle, Full, or Max. It decides how much the mirrors, windows, and doors move. Subtle is the default. Max runs past Tesla’s guidance of about 30 seconds of dancing per show, so closures may pause to cool mid-show.',
              'Interior RGB switches the cabin’s ambient lighting and the center display on or off as part of the show.',
              'RGB Colors is All Colors or Manual Colors. All Colors roams the whole spectrum. Manual Colors stays on the swatches you choose.',
            ],
          },
          'For a seasonal palette, choose Manual Colors and open the Preset menu. Under Occasions you will find Christmas, New Year’s Eve, Valentine’s Day, Halloween, Fourth of July, and Birthday, and under Moods you will find Romantic, Spooky, and Party. Choosing Christmas fills the swatches with red, green, white, and gold, and New Year’s Eve uses gold, white, and blue. A preset also moves the intensity slider to a level that suits it. You can still change any swatch or the slider afterwards.',
          'One honest limit: colors light the cabin and the screen only. Tesla’s exterior lamps have fixed colors, so the swatches do not change the headlights or tail lights. Exterior lights still flash and chase to the music. Settings apply the next time you generate or reroll a show.',
        ],
      },
      {
        h2: 'Step 3: preview it on the 3-D stage',
        body: [
          'The show plays on a 3-D stage with each Tesla modelled inside and out, and you can turn and zoom the view. Use the transport controls to play, pause, and scrub. Open the Lineup tab to choose which cars stand on the stage: you can place from 0 to 15 cars per model and body, and pick an arrangement. The Lineup is only for your preview and for videos. It does not change the file the car plays.',
          'If a show flashes more than you like on screen, Settings has a Reduce Flashing choice that limits the preview to three flashes a second, or follows the system setting for Dim Flashing Lights and Reduce Motion. It affects the preview only. Exported shows are not changed, and light shows can contain bright flashes.',
        ],
      },
      {
        h2: 'Step 4: reshape the parts you do not like',
        body: [
          'You rarely have to start over. The Sections tab lists the parts of the song, and each one has its own controls:',
          {
            ul: [
              'Calmer and Busier regenerate only that section with fewer, gentler effects or with more.',
              'The lock keeps a section you like safe. Locked sections are skipped by Reroll Unlocked.',
              'Reroll Unlocked gives every unlocked section a new take.',
              'Replace Moment regenerates about two bars around the playhead and blends the edges. Pause on the part you dislike, then use it.',
              'Undo steps back through your edits.',
            ],
          },
          'For a holiday show, the quiet verse and the big chorus are good places to try Calmer and Busier. The Regenerate button on the Look tab makes a whole new show with a fresh seed instead. Editing needs a show that Maestro generated. The sample show and imported shows are read-only, so duplicate the sample first if you want to experiment.',
        ],
      },
      {
        h2: 'Step 5: export it for the car',
        body: [
          'On iPhone and iPad, tap Export. The share sheet lets you choose where each file goes, and the confirmation says where they went: Files, AirDrop, or a USB drive. The two files are a .fseq and a .wav with the same base name. Maestro names both for you.',
          'On the Mac, Export writes the files into a folder you choose, ideally the LightShow folder on your USB drive. The Mac also has Install to USB, which checks the drive before it writes anything. The [drive check guide](/guides/maestro-usb-drive-check-explained) explains each message it can show.',
          'Either way, the files must sit inside a top-level folder named LightShow, with a capital L and a capital S. The [USB drive guide](/guides/tesla-light-show-usb-drive) covers the drive format and the car side. When the drive is in, open Toybox, choose Light Show, and tap Schedule Show.',
          'Maestro includes a sample show and two exported shows free. A single purchase unlocks unlimited shows and exports on iPhone, iPad, and Mac, with no subscription. A show is not tied to one model, so the same files run on any supported Tesla, and each car plays the lights it has. The [lights by model guide](/guides/tesla-light-show-lights-by-model) explains what that means in practice.',
        ],
      },
      {
        h2: 'Holiday tips',
        body: [
          {
            ul: [
              'Pick the show’s mood first. Use a lower intensity and the Romantic or Christmas colors for a gentle tune, and a higher one for a party song.',
              'Try two or three takes. Regenerate uses a fresh seed each time, so every take is different, and you can keep the one you like best.',
              'Keep closures modest if the show is long. Doors, windows, and mirrors have their own limits, as the [troubleshooting checklist](/guides/tesla-light-show-not-working) explains.',
              'Running several cars? On the Mac, [multi-car export](/guides/tesla-light-show-multiple-cars) builds a folder for each car.',
              'Test the drive at home before you invite anyone over. The popup should say Custom Light Show.',
            ],
          },
        ],
      },
    ],
    faq: [
      { q: 'Does Maestro have a holiday mode?', a: 'No separate mode. It has occasion color presets, including Christmas and New Year’s Eve, that fill the manual swatches. Those colors apply to the interior ambient lighting and the center display.' },
      { q: 'Can I use a song from Apple Music?', a: 'Songs from an Apple Music subscription are copy-protected and cannot be used. Songs you bought from the iTunes Store, songs synced from a computer, and your own audio files work.' },
      { q: 'Does the holiday color preset change the headlights?', a: 'No. Tesla’s exterior lamps have fixed colors. The swatches only change the cabin’s ambient lighting and the center display.' },
      { q: 'How many shows can I export for free?', a: 'Two exported shows are free. One purchase unlocks unlimited shows and exports on every device, with no subscription.' },
    ],
    related: ['how-to-make-a-tesla-light-show', 'tesla-light-show-usb-drive', 'tesla-light-show-lights-by-model'],
  },

  {
    slug: 'maestro-usb-drive-check-explained',
    app: 'maestro',
    og: '/og/maestro.png',
    short: 'Tesla light show USB drive check: what each Maestro message means',
    title: 'Tesla Light Show USB Drive Check and Troubleshooting Guide (2026)',
    h1: 'Tesla light show USB drive check: what each Maestro message means',
    description:
      'Maestro’s drive check on the Mac reads a USB drive the way the car will and flags format, folder, TeslaCam, audio rate, and name problems. What each finding means and how to fix it.',
    summary: 'Every finding Maestro’s Mac drive check can show, and the fix for each.',
    ...CHECKED,
    intro: [
      'Most light shows that fail to appear in a Tesla fail because of the drive, not the show. The [USB drive guide](/guides/tesla-light-show-usb-drive) lists Tesla’s rules, and the [troubleshooting checklist](/guides/tesla-light-show-not-working) works through symptoms. This guide is a companion: it explains what Maestro’s drive check on the Mac looks at, what each message means, and how to clear it.',
      'The check is a Mac feature. On iPhone and iPad, Maestro exports the files through the share sheet and does not inspect a drive. The rules in this guide still apply to any drive, whichever tool made the show.',
    ],
    sections: [
      {
        h2: 'Where the drive check appears',
        body: [
          'On the Mac, open a show and choose File, then Install to USB. The sheet lists the drives it can see, with each drive’s format and size, for example exFAT and a capacity. Plug the stick in, and use Rescan if it does not appear. Each row carries a verdict: Looks good, Has a warning, or Has a problem.',
          'Select a drive and the Drive doctor panel lists every finding for it, worst first. The sheet checks the stick before it writes anything, and it counts the show you are about to install, so it can warn about free space and name clashes.',
        ],
      },
      {
        h2: 'Findings that stop the install',
        body: [
          'Four findings block the Install button until you fix them:',
          {
            ul: [
              'The drive is not a format the car reads. Maestro accepts exFAT and FAT32. Reformat the drive as exFAT or FAT32 in Disk Utility, which erases everything on it, so copy off anything you want to keep first. NTFS and Mac formats such as APFS and Mac OS Extended are flagged.',
              'The drive is read-only. Check the drive’s lock switch. macOS also mounts some formats, such as NTFS, read-only.',
              'The folder is named something other than LightShow. The check compares the name letter for letter and reports the name it found, for example Lightshow. The car only finds a folder named exactly LightShow, so rename it in Finder and rescan.',
              'Not enough free space. The message shows how much the show needs and how much the drive has. The estimate is based on a 44.1 kHz 16-bit stereo WAV, which is roughly 10 MB for each minute of the song, plus the sequence file.',
            ],
          },
          'A drive with no LightShow folder yet is not a problem. Maestro creates the folder at the top level of the drive when it installs.',
        ],
      },
      {
        h2: 'Problems and warnings about files already on the drive',
        body: [
          'Maestro also reads what is already inside the LightShow folder, because an old file can break a drive that is otherwise correct:',
          {
            ul: [
              'A .fseq has no matching audio file. The car needs a sequence and an audio file with exactly the same name, for example Song.fseq with Song.wav. If Maestro finds an audio file whose name differs only by capitalization, it points that out, because the car matches names letter for letter. Rename one so they are identical.',
              'Audio has no matching .fseq. This is a warning. Audio without a sequence does nothing, so delete it or add its .fseq.',
              'The audio is not 44.1 kHz. The message shows the rate it found. Tesla expects 44.1 kHz, and other rates play out of sync or not at all. Maestro offers a button, Convert that audio to 44.1 kHz WAV, that re-encodes the flagged files in place. It touches only the WAV files the check flagged.',
              'The audio is not a WAV. This is a warning. Tesla accepts MP3 as well, but Maestro recommends a 44.1 kHz WAV and always writes one itself.',
              'Two shows share one name. FAT and exFAT ignore letter case, so these overwrite each other. Rename one of them.',
              'Unusual characters in a file name. This is a warning. Stick to plain letters, numbers, spaces, dashes, and underscores so every car and drive can read the names. It is a safe habit rather than a rule Tesla publishes.',
            ],
          },
          'If a drive carries several shows, Maestro shows an informational note with the count. Each show is its own .fseq and audio pair with a unique name. Tesla says more than one show on a drive needs vehicle software 2023.44.25 or newer.',
        ],
      },
      {
        h2: 'The TeslaCam warning',
        body: [
          'If there is a TeslaCam folder on the drive, the check warns you. Maestro’s message is to use one stick for TeslaCam and a second one just for light shows, because with both on one drive the car may treat it as a dashcam drive and not list your shows. Tesla’s own guide says the drive must not contain a top-level TeslaCam folder.',
          'This is the one finding that is easy to miss, because everything else on the drive can look perfect. A dedicated light show stick avoids it for good.',
          'Maestro only reads the top level of the drive for this, and it ignores hidden entries whose names start with a dot. Case does not matter for this check, so TeslaCam, teslacam, and any other capitalization all trigger the warning.',
        ],
      },
      {
        h2: 'What Install does, step by step',
        body: [
          {
            ol: [
              'Choose the drive. Fix anything marked Has a problem, and read anything marked Has a warning.',
              'If a show on the drive has the same name, decide whether to turn on the toggle that replaces it. Left off, Maestro gives the new show a numbered name, such as “Show 2”, instead of overwriting.',
              'Tap Install. Maestro writes the .fseq and a 44.1 kHz 16-bit WAV into the LightShow folder, with matching names.',
              'It removes the hidden sidecar files that start with ._ which exFAT and FAT drives pick up from a Mac copy, because the car has no use for them.',
              'It reads the files back the way the car will, checking that the sequence is valid and that the audio is 44.1 kHz. The sheet confirms with “Read back and verified”.',
            ],
          },
          'Install counts toward your exported shows like any other export. The first two exported shows are free.',
        ],
      },
      {
        h2: 'How to read the traffic light',
        body: [
          'The icon beside each finding follows the verdict on the drive row. A check means the finding is fine. An informational note, such as several shows on one drive, also reads as fine. A triangle means a warning: the show may still install, but the car could misbehave, so read it. A red octagon means a problem. The worst finding sets the verdict for the drive, so one bad file name is enough to turn a whole row from Looks good to Has a warning.',
          'Run the check again after every fix. Tap Rescan, and the list is rebuilt from what is on the drive now, not from what it held a minute ago.',
        ],
      },
      {
        h2: 'After the install',
        body: [
          'Eject the drive in Finder before you unplug it. A drive pulled out mid-write is a common cause of a file the car cannot read. Then plug the drive into a front USB or USB-C port, or the glovebox port, wait a few seconds, and open Toybox, Light Show, Schedule Show.',
          'If the show is still not listed, Maestro’s own advice is a soft reset: hold both scroll wheels on the steering wheel until the screen restarts, then try again. Check the popup title too. Custom Light Show means the car found valid files, and plain Light Show means the drive, folder, or files still fall short.',
        ],
      },
      {
        h2: 'If you used the share sheet on iPhone or iPad',
        body: [
          'The share sheet lets you choose where each file goes, so the drive check does not run. The export confirmation reminds you that the files must sit inside a top-level folder named LightShow, capital L and capital S. Create that folder yourself, put both files inside, and give the drive the same checks described above. If you also have a Mac, you can plug the finished drive in and run Install to USB to see how the doctor rates it. The [overview guide](/guides/how-to-make-a-tesla-light-show) covers the whole path from song to car.',
        ],
      },
    ],
    faq: [
      { q: 'Does the drive check work on iPhone and iPad?', a: 'No. Install to USB and the drive check are Mac features. On iPhone and iPad, Maestro exports through the share sheet, and the export screen reminds you to place both files inside a top-level LightShow folder.' },
      { q: 'Which drive formats does Maestro accept?', a: 'exFAT and FAT32. Other formats, including NTFS, are flagged as not a format the car reads.' },
      { q: 'Why does Maestro warn about a TeslaCam folder?', a: 'With a TeslaCam folder on the same drive, the car may treat it as a dashcam drive and not list your shows. Maestro suggests using one stick for TeslaCam and a second one just for light shows.' },
      { q: 'Can Maestro fix 48 kHz audio?', a: 'Yes. The drive check flags a WAV that is not 44.1 kHz and offers a button that converts the flagged audio to 44.1 kHz WAV in place.' },
    ],
    related: ['tesla-light-show-usb-drive', 'tesla-light-show-not-working', 'tesla-light-show-multiple-cars'],
  },
];
