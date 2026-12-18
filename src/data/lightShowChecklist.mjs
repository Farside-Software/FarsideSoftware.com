// Content for /tools/tesla-light-show-checklist. Every fact here comes from the
// site's Maestro guides (src/data/guides.mjs: tesla-light-show-usb-drive,
// tesla-light-show-not-working, tesla-light-show-multiple-cars; and
// src/data/guides/new-maestro.mjs: maestro-usb-drive-check-explained), which in
// turn cite Tesla's published light show guide and Maestro's DriveDoctor rules.
// Source tags: USB = usb-drive guide, NW = not-working guide, MC = multiple-cars
// guide, DC = drive-check guide.

/** Order as shown. */
export const MODELS = [
  { id: 'model-s', name: 'Model S', note: 'Supported on Model S from 2021 onward. [NW]' },
  { id: 'model-3', name: 'Model 3', note: 'The Model 3 Standard Range Plus has no front fog lights and no aux park lights, so those never turn on. A car does not swap in another light for one it lacks. [NW]' },
  { id: 'model-x', name: 'Model X', note: 'Supported on Model X from 2021 onward. Moving the windows while the doors are moving can cause false pinch detections, which stop the show. [NW]' },
  { id: 'model-y', name: 'Model Y', note: 'Supported. Tesla says a show is not model-specific, so the same files run on any supported model. [NW, MC]' },
  { id: 'cybertruck', name: 'Cybertruck', note: 'Supported. The same files run on any supported model, and each car plays the lights it has. [NW, MC]' },
];

/** Sections in order. `when` names a switch that must be on for the item to show. */
export const SECTIONS = [
  {
    id: 'car',
    title: 'The car',
    items: [
      { id: 'car-model', text: 'The car is supported', detail: 'Model S (2021 or later), Model 3, Model X (2021 or later), Model Y, or Cybertruck. [NW]' },
      { id: 'car-software', text: 'Software is v11.0 (2021.44.25) or newer', detail: 'That is the minimum for custom light shows. [NW]' },
      { id: 'car-multishow', when: 'multiShow', text: 'Software is 2023.44.25 or newer', detail: 'Needed for more than one show on the same drive. [USB]' },
    ],
  },
  {
    id: 'drive',
    title: 'The drive',
    items: [
      { id: 'drive-format', text: 'Formatted as exFAT or FAT32', detail: 'Tesla also accepts ext3 and ext4. NTFS is not supported. On a Mac, FAT32 is called MS-DOS FAT in Disk Utility. Formatting erases everything on the drive. [USB]' },
      { id: 'drive-writable', text: 'The drive is not read-only', detail: 'Check the drive’s lock switch. macOS also mounts some formats, such as NTFS, read-only. [DC]' },
      { id: 'drive-clean', text: 'No TeslaCam folder, and no map or firmware update files, at the top level', detail: 'Tesla says the drive must not contain them. If the stick also records dashcam or Sentry footage, use a second drive for light shows. [USB]' },
      { id: 'drive-space', text: 'There is room for the show', detail: 'A 44.1 kHz 16-bit stereo WAV is roughly 10 MB for each minute of the song, plus the sequence file. [DC]' },
    ],
  },
  {
    id: 'folder',
    title: 'The folder',
    items: [
      { id: 'folder-name', text: 'A folder named LightShow at the top level of the drive', detail: 'Capital L and capital S. Tesla says the name is case sensitive: Lightshow and lightshow will not work. [USB]' },
      { id: 'folder-inside', text: 'The show files are inside LightShow, not loose on the drive', detail: 'Files beside the folder, at the top level, do not count. [USB, NW]' },
    ],
  },
  {
    id: 'files',
    title: 'The files',
    items: [
      { id: 'files-pair', text: 'Each show is a .fseq file plus an audio file, .wav or .mp3', detail: 'Tesla recommends WAV. [USB]' },
      { id: 'files-names', text: 'The two names match exactly, capitals included', detail: 'show1.fseq goes with show1.wav or show1.mp3. A name that differs only by capitalization is a problem. [USB, DC]' },
      { id: 'files-rate', text: 'The audio is 44.1 kHz', detail: 'Tesla says less common 48 kHz files will not sync properly with the lights. Maestro writes 44.1 kHz 16-bit WAV. [USB, NW]' },
      { id: 'files-plain', text: 'File names are simple', detail: 'Plain letters, numbers, spaces, dashes and underscores survive every USB filesystem and the car’s file picker. This is a safe habit, not a rule Tesla publishes. [USB, DC]' },
      { id: 'files-unique', when: 'multiShow', text: 'No two shows share a name', detail: 'FAT and exFAT ignore letter case, so two names that differ only by capitals overwrite each other. [DC]' },
      { id: 'files-xlights', when: 'xlights', text: 'In xLights, FSEQ Version is V2 Uncompressed', detail: 'Set it in File, Preferences, Sequences, as Tesla instructs. [NW]' },
    ],
  },
  {
    id: 'car-steps',
    title: 'In the car',
    items: [
      { id: 'car-plug', text: 'Plug the drive into a front USB or USB-C port, or the glovebox USB port, and wait a few seconds', detail: '[USB, NW]' },
      { id: 'car-toybox', text: 'On the touchscreen, open Toybox, select Light Show, then tap Schedule Show', detail: '[USB]' },
      { id: 'car-title', text: 'The popup title says Custom Light Show', detail: 'If it says only Light Show, the drive formatting, the folder, or the files do not meet the requirements. Work through the fixes below. [USB, NW]' },
      { id: 'car-start', text: 'Pick the show from the drop-down and start it', detail: '[USB]' },
    ],
  },
  {
    id: 'multi',
    title: 'More than one car',
    when: 'multiCar',
    items: [
      { id: 'multi-drive', text: 'One drive per car', detail: 'Every car reads its own USB drive. Copy the same two files onto each drive for an identical show. [MC]' },
      { id: 'multi-label', text: 'Label each drive with its car', detail: '[MC]' },
      { id: 'multi-test', text: 'Test each drive in its own car beforehand', detail: 'The popup should say Custom Light Show. [MC]' },
      { id: 'multi-time', text: 'Leave time for the cars to read the drives after you plug them in', detail: '[MC]' },
      { id: 'multi-pick', text: 'Pick the show on every car', detail: 'Toybox, Light Show, Schedule Show, on each car. [MC]' },
      { id: 'multi-cue', text: 'Agree a start cue, with someone at each car', detail: 'For example a count from three. Tesla’s published light show guide does not describe a synchronized start, so starting is manual and a small offset between cars is normal. [MC]' },
      { id: 'multi-mixed', text: 'Mixed models are fine', detail: 'A show is not model-specific. Each car plays the lights it has. [MC]' },
    ],
  },
];

/** Symptom, then what to check, in order. */
export const FIXES = [
  {
    id: 'popup',
    symptom: 'The popup says Light Show, not Custom Light Show',
    steps: [
      'Tesla says this means the drive does not meet the requirements for formatting, the LightShow folder, or the files.',
      'Check the format: exFAT, FAT32, ext3 and ext4 work, NTFS does not.',
      'Check the folder name and its capitals: LightShow, at the top level.',
      'Check that the .fseq and audio names match, and that no TeslaCam folder is on the drive.',
    ],
    source: 'NW, USB',
  },
  {
    id: 'not-listed',
    symptom: 'The car does not list my show',
    steps: [
      'Check the car and software: a supported model on v11.0 (2021.44.25) or newer.',
      'Check the format.',
      'Check the folder name, and that the files are inside it.',
      'Check that the .fseq and audio names are identical apart from the extension, including capitals.',
      'Look for a TeslaCam folder, or map or firmware update files, at the top level.',
      'Use a front USB or USB-C port or the glovebox port, and give the car a few seconds.',
      'Several shows on one drive need software 2023.44.25 or newer.',
    ],
    source: 'NW',
  },
  {
    id: 'sync',
    symptom: 'The audio is out of sync with the lights',
    steps: [
      'Check the sample rate. Tesla says audio must be 44.1 kHz, and that 48 kHz files will not sync properly.',
      'Re-export the audio at 44.1 kHz and keep the same name as the .fseq.',
      'If you built the show in xLights, confirm FSEQ Version is V2 Uncompressed in File, Preferences, Sequences.',
    ],
    source: 'NW',
  },
  {
    id: 'sequence-error',
    symptom: 'The car shows an error about the sequence',
    steps: [
      'The error points at the .fseq. Tesla provides a validator, validator.py, that checks a sequence file without a car.',
      'On macOS run: python3 validator.py yourshow.fseq. On other systems run: python validator.py yourshow.fseq.',
      'It prints the frame count, step time and total duration, and reports problems it finds. It checks the sequence only, not your drive layout.',
    ],
    source: 'NW',
  },
  {
    id: 'closures',
    symptom: 'Doors or windows misbehave, or the show stops partway',
    steps: [
      'Closures such as doors, windows, mirrors and the charge port have command limits per show. Only Open, Close and Dance count toward them, and commands spaced very close together use them up quickly.',
      'Closures can only dance for a limited time before reaching thermal limits, then stop until they cool. Tesla recommends dancing for about 30 seconds or less per show.',
      'Moving the windows while Model X doors are moving can cause false pinch detections, which stop the show.',
      'The charge port door closes automatically 2 minutes after it opens, whatever the show says.',
    ],
    source: 'NW',
  },
  {
    id: 'lights',
    symptom: 'Some lights never turn on',
    steps: [
      'Not every car has every light, and a car does not substitute another light for one it lacks.',
      'Front fog lights and aux park lights are not installed on the Model 3 Standard Range Plus. Side markers are only installed in North America.',
    ],
    source: 'NW',
  },
  {
    id: 'stuck',
    symptom: 'Still stuck',
    steps: [
      'Try the drive in a second front port or the glovebox port, and try a different drive if you have one.',
      'Tesla points to r/TeslaLightShow on Reddit as a community for light show questions.',
    ],
    source: 'NW',
  },
];
