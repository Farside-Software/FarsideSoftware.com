// Bad Artist how-to guides (/guides/<slug>).
//
// Every label, step, and limit below was read from the Bad Artist app source
// (version 1.0, the Swift package under Packages/BadArtist: BadArtistFeatureHome,
// BadArtistFeatureSetup, BadArtistFeatureGame, BadArtistFeatureOnline,
// BadArtistFeatureShared, BadArtistCore). Buttons with only an icon are named by
// the label VoiceOver reads, and the guides say so. A detail that could not be
// confirmed in code was left out. No prices belong in this file.
//
// Body blocks: a string is a paragraph, { ul: [...] } a bullet list, and
// { ol: [...] } a numbered list. Inline links use [label](/path) and are only
// for internal paths.

export const hub = {
  title: 'Bad Artist',
  blurb: 'Play a first game, set up iPhone Duo, pick a mode, play online, and show it on a TV.',
};

export const app = {
  slug: 'badartist',
  heading: 'Want a game where nobody can draw?',
  blurb: 'Bad Artist is a drawing and guessing party game for iPhone, iPad, and iPhone Duo. Free to play, no account.',
  button: 'See Bad Artist',
  notice: 'Bad Artist is an independent app from Farside Software.',
  checked: 'Bad Artist 1.0 source (build 18)',
  checkedOn: 'November 29, 2026',
  checkedIso: '2026-11-29',
};

export default [
  // ---------------------------------------------------------------- 1
  {
    slug: 'badartist-play-your-first-game',
    app: 'badartist',
    og: '/og/badartist.png',
    short: 'How to play your first game of Bad Artist',
    title: 'How to Play Bad Artist: Your First Game Around the Table',
    h1: 'How to play your first game of Bad Artist',
    description:
      'Start a game of Bad Artist, pick one of four word cards, draw it, tap Got It when someone guesses, and pass the phone to the next artist.',
    summary: 'Tap Play, pick a card, draw, tap Got It, and pass the phone.',
    intro: [
      'Bad Artist needs one phone and a few people in the same room. One person draws a secret word. Everyone else shouts guesses out loud. Nobody has to draw well.',
      'This guide walks through one full game with the default setup, which is Free Play: players take turns, with no scores.',
    ],
    sections: [
      {
        h2: 'Start a game',
        body: [
          'Open Bad Artist. The first time, a welcome page ends with a Let’s Go button, and How to play explains the rules. On the Home screen, tap Play. The game starts with whatever setup you used last.',
          'To change the setup first, tap Setup instead. Its Game tab has a Players field where you can type names separated by commas (it is optional). With names, the hand-over says who draws next. Tap Done to go back.',
        ],
      },
      {
        h2: 'Hand over the phone',
        body: [
          'On the first turn the heading says Pick the first word (Start the first word in Rush). On later turns it says Pass to, followed by a name, or Pass to the next artist if you did not type names. The artist takes the phone and keeps the screen turned away from everyone else.',
          'The artist taps Show my words. Four word cards turn over, and a line under them says “Tap a card to (try to) draw it”. Tap the word you want to draw.',
          'If all four cards are hopeless, the small deck beside them, labelled Deal again, deals four new words. It can be used once per turn.',
        ],
      },
      {
        h2: 'Draw it',
        body: [
          'A short Go! countdown runs, and then the clock starts. The artist draws with a finger or an Apple Pencil. The word is hidden on screen: tap the bar that says Tap to see your word to look at it. It hides the word again after about five seconds, or when you tap it a second time.',
          {
            ul: [
              'Colour: 24 marker colours.',
              'Brush size: five sizes.',
              'Icon buttons for Eraser, Undo, Redo, and Clear canvas. Those are the names VoiceOver reads.',
              'A paint bucket button (VoiceOver reads Fill canvas) fills the whole canvas with the colour you picked. Undo takes the fill back. It is not offered under the One Line and One Colour twists, two optional rules you can switch on in Setup.',
              'The Pause button stops the clock.',
            ],
          },
        ],
      },
      {
        h2: 'Guess, score, and move on',
        body: [
          'Everyone else shouts guesses. When someone gets it, the artist taps Got It. If the drawing is hopeless, tap Skip. If time runs out, the screen says Time’s up!',
          'The result screen shows the drawing and how long the guess took. Tap Replay to watch it being drawn again, Save to keep it, or Next to hand the phone to the next artist.',
          'Finished drawings are pinned to the wall on Home, which keeps your latest ones.',
        ],
      },
      {
        h2: 'End the game',
        body: [
          'Free Play has no end. To stop, tap Pause, then End game, and confirm with End game (or Keep playing to carry on). On the Game over screen, tap Play again for another game or Home to go back.',
        ],
      },
    ],
    steps: [
      { name: 'Tap Play', text: 'On the Home screen, tap Play. Tap Setup first to type player names.' },
      { name: 'Show the words', text: 'The artist takes the phone and taps Show my words.' },
      { name: 'Pick a card', text: 'Tap the one of four word cards that is easiest to draw.' },
      { name: 'Draw', text: 'Draw the word after the Go! countdown while everyone else shouts guesses.' },
      { name: 'Tap Got It', text: 'When someone guesses it, tap Got It. Tap Skip if the word is hopeless.' },
      { name: 'Pass the phone', text: 'Tap Next and hand the phone to the next artist.' },
    ],
    howTo: { name: 'How to play your first game of Bad Artist' },
    faq: [
      { q: 'Do players need their own devices?', a: 'No. Local play uses one phone or tablet that is passed around. For play on separate devices, see the online guide.' },
      { q: 'Does the artist have to use the whole time?', a: 'No. Tap Got It as soon as someone guesses, and the turn ends.' },
      { q: 'Does Bad Artist need an account?', a: 'No. Local play needs no sign-in and no setup.' },
    ],
    related: ['badartist-modes-and-twists', 'badartist-put-it-on-a-tv'],
  },

  // ---------------------------------------------------------------- 2
  {
    slug: 'badartist-iphone-duo-laptop-mode',
    app: 'badartist',
    og: '/og/badartist.png',
    short: 'How to set up iPhone Duo in laptop mode for Bad Artist',
    title: 'How to Set Up iPhone Duo in Laptop Mode for Bad Artist',
    h1: 'How to set up iPhone Duo in laptop mode for Bad Artist',
    description:
      'Stand an iPhone Duo half open like a laptop so the artist draws on the inside while the drawing shows live on the outer screen facing the room.',
    summary: 'Turn on two-screen play, stand the Duo up, and the room watches the outer screen.',
    intro: [
      'On an iPhone Duo, Bad Artist can use both screens. The artist draws on the inside, with the controls on the upright half and the canvas on the flat half. The drawing shows live on the outer screen, which faces everyone else.',
      'Bad Artist also plays on a single screen on any iPhone or iPad. This guide is only for the Duo.',
    ],
    sections: [
      {
        h2: 'Turn on two-screen play',
        body: [
          'The first time a game starts on a Duo, Bad Artist asks with a page titled Play on both screens. It says: Draw on the inside. Everyone else watches the outer screen. Tap Turn On, then allow camera access when the system asks. Tap Not Now to stay on one screen.',
          'The camera stays on during a game so the outer screen can show the drawing. Clips are only recorded while someone draws.',
          'You can change your answer later. Open Setup, then the Extras tab. Under Guessers’ view, the Two-screen play switch is on the Duo only. If camera access is off, a Camera access is off note appears with an Open Settings button.',
        ],
      },
      {
        h2: 'Stand it up like a laptop',
        body: [
          'Tap Play. If the Duo is not in the laptop pose yet, a screen titled Stand it up like a laptop appears. Open the Duo halfway and set it down. Draw on the flat half, and everyone else watches the outer screen.',
          'There is nothing to tap. The screen says “No tap needed. It starts by itself.” When the pose is detected, it changes to “That’s it. Here it goes.” and the game begins.',
          'Prefer one screen for this game? Tap Or play on one screen.',
        ],
      },
      {
        h2: 'Play',
        body: [
          'The artist draws on the inside while the Duo stands on the table with the outer screen facing the room. Guessers see the drawing build up live on the outer screen. The words stay on the inside.',
          'If the outer screen is facing down, a hint says “The outer screen is facing down. Turn the phone around.”',
          'Between turns, a hint under the cards says “Guessers are watching on the second screen.” If the Duo is out of the laptop pose, it says “Stand it up like a laptop for two-screen play.” instead.',
        ],
      },
      {
        h2: 'Reaction clips are your choice',
        body: [
          'In two-screen play, the outer camera can record the guessers’ reactions while someone draws. Setup has a Save reaction clips switch, on by default, which offers each turn’s clip on the result screen.',
          'A clip is only saved to Photos if you tap the video button on the result screen (VoiceOver reads it as Save reaction video). Otherwise it stays on the iPhone. Turn the Save reaction clips switch off to stop clips being offered. Bad Artist records video only, with no microphone.',
        ],
      },
      {
        h2: 'If the outer screen is upside down',
        body: ['In Setup, on the Extras tab under Guessers’ view, turn on Flip the audience view. It turns the guessers’ view around.'],
      },
    ],
    steps: [
      { name: 'Turn on two-screen play', text: 'Tap Turn On on the Play on both screens page, or switch on Two-screen play in Setup, on the Extras tab.' },
      { name: 'Tap Play', text: 'On Home, tap Play.' },
      { name: 'Stand it up', text: 'Open the Duo halfway and set it down like a laptop. The game starts by itself.' },
      { name: 'Draw on the flat half', text: 'The artist draws on the inside while the room watches the outer screen.' },
    ],
    howTo: { name: 'How to set up iPhone Duo in laptop mode for Bad Artist' },
    faq: [
      { q: 'Do guessers see the word?', a: 'No. The words stay on the inside screen. The outer screen shows the drawing and the game status.' },
      { q: 'Does Bad Artist record sound?', a: 'No. It records video only, with no microphone.' },
      { q: 'Can I play on one screen with a Duo?', a: 'Yes. Tap Not Now on the first question, switch off Two-screen play in Setup, or tap Or play on one screen when the laptop prompt appears.' },
    ],
    related: ['badartist-play-your-first-game', 'badartist-put-it-on-a-tv'],
  },

  // ---------------------------------------------------------------- 3
  {
    slug: 'badartist-modes-and-twists',
    app: 'badartist',
    og: '/og/badartist.png',
    short: 'Bad Artist modes and twists, explained',
    title: 'Bad Artist Modes and Twists: Free Play, Teams, Rush, and Streak',
    h1: 'Bad Artist modes and twists',
    description:
      'Pick Free Play, Teams with the steal, Rush, or Streak in Bad Artist Setup, set the timer and game length, and switch on twists like One Line or Vanishing Ink.',
    summary: 'What each mode does, how the steal works, and the five twists.',
    intro: [
      'Bad Artist has four modes and five twists, all free. You choose them in Setup before you tap Play.',
    ],
    sections: [
      {
        h2: 'Pick a mode',
        body: [
          'On Home, tap Setup. The Game tab starts with a Mode row. Tap Change and choose a mode.',
          {
            ul: [
              'Free Play: take turns drawing. No scores, no end.',
              'Teams: teams take turns, with one point per word. You can have two to four teams. Use Add team, give each team a name, and optionally list its players.',
              'Rush: as many words as you can before time is up. Words keep coming. Every Got It adds 5 seconds and loads the next word, and each turn allows 2 skips. A Score by switch picks Player or Team.',
              'Streak: everyone is on one side against the clock. Each correct guess takes 3 seconds off the next turn’s timer, and the first miss ends the game. Streak keeps your best streak.',
            ],
          },
        ],
      },
      {
        h2: 'The steal in Teams',
        body: [
          'In Teams, a Steal switch sits under the teams. When it is on and time runs out, the screen asks “Did another team guess it?” and lists each other team as a button such as Cousins got it. Tap Nobody if nobody did. Steal needs a turn timer, so it is dimmed when the timer is off.',
        ],
      },
      {
        h2: 'Game length, timer, and difficulty',
        body: [
          {
            ul: [
              'Game length (Teams and Rush): a Rounds or First to switch. Rounds counts turns for every team, and First to ends when a team reaches the target score.',
              'Turn timer: a slider from 20 to 120 seconds, or No timer.',
              'Difficulty: a slider with Easy, Mixed, Medium, and Hard. Easy is simple, everyday things. Hard is abstract and quirky.',
            ],
          },
          'Streak starts from the Turn timer value and shrinks from there. If the timer is off, Streak uses 60 seconds.',
        ],
      },
      {
        h2: 'Switch on a twist',
        body: [
          'Scroll to Twists, which says Optional rules that change how each drawing is made. Switch on any of these:',
          {
            ul: [
              'One Line: lift your finger and the canvas locks.',
              'Vanishing Ink: strokes fade out four seconds after they are drawn.',
              'Tiny Canvas: the canvas shrinks to a third of the size.',
              'One Colour: black only, and no eraser.',
              'Blindfold: the artist’s canvas shows no ink. Only the audience sees it, so it is offered only when a second display is connected, such as a TV or an iPhone Duo outer screen.',
            ],
          },
          'Tap Done when you finish. The summary line at the top of Setup shows your mode, game length, timer, words, and twist.',
        ],
      },
    ],
    steps: [
      { name: 'Open Setup', text: 'On Home, tap Setup. The Game tab is first.' },
      { name: 'Choose a mode', text: 'On the Mode row, tap Change and pick Free Play, Teams, Rush, or Streak.' },
      { name: 'Set the rules', text: 'Set the Turn timer, the game length, and the Difficulty.' },
      { name: 'Add a twist', text: 'Under Twists, switch on One Line, Vanishing Ink, Tiny Canvas, One Colour, or Blindfold.' },
      { name: 'Tap Done, then Play', text: 'Tap Done, then Play on Home.' },
    ],
    howTo: { name: 'How to pick a mode and twists in Bad Artist' },
    faq: [
      { q: 'Are the modes free?', a: 'Yes. All four modes and all five twists are free. Bad Artist Pro adds more word packs and custom lists.' },
      { q: 'What is Rush?', a: 'Rush is as many words as you can draw before the clock runs out. Each correct guess adds 5 seconds and loads the next word, and each turn allows two skips.' },
      { q: 'What is Streak?', a: 'Streak is everyone against one shared clock. Each correct word takes 3 seconds off the next turn’s timer, and the first miss ends it.' },
      { q: 'Why is Blindfold missing?', a: 'Blindfold appears when a second display is connected, because only the audience can see the drawing. Connect a TV or use an iPhone Duo with two-screen play.' },
    ],
    related: ['badartist-play-your-first-game', 'badartist-play-online-with-friends'],
  },

  // ---------------------------------------------------------------- 4
  {
    slug: 'badartist-play-online-with-friends',
    app: 'badartist',
    og: '/og/badartist.png',
    short: 'How to play Bad Artist online with friends',
    title: 'How to Play Bad Artist Online with Friends',
    h1: 'How to play Bad Artist online with friends',
    description:
      'Play Bad Artist with friends who are not in the room: send a SharePlay invitation through Messages, or start for everyone on a FaceTime call. Quick play finds other players.',
    summary: 'Play with friends over SharePlay, from Messages or a FaceTime call, or try Quick play.',
    intro: [
      'Online play lets people on different devices draw and guess together. Friends play over SharePlay, the Apple feature for sharing an app through Messages or FaceTime. Quick play uses Game Center to match you with strangers. There is no free-text chat, and Bad Artist runs no server of its own.',
    ],
    sections: [
      {
        h2: 'Open Play online',
        body: [
          'On Home, tap Play online, directly under Play. Quick play needs Game Center, so the screen shows Signing in to Game Center for a moment, and a Try Game Center again button if sign-in fails. Playing with friends does not need Game Center. Local play keeps working either way.',
        ],
      },
      {
        h2: 'Play with friends',
        body: [
          {
            ol: [
              'Tap Play with friends. The first time, Bad Artist asks for a name to show to friends. If you are signed in to Game Center, your Game Center name is used instead. You can change the name later in Setup, on the Extras tab, under Name in friend rooms.',
              'The screen says Invite your friends. Tap Invite friends to send an invitation through Messages. A friend taps the invitation to join.',
              'Everyone arrives in the Waiting room. Under Players you see who has joined. Under Rules the host picks the mode (Free Play, Teams, Rush, or Streak), Rounds, and the Turn timer. In Teams, the host also sets the number of teams.',
              'The host taps Start. It says Waiting for a second player until at least two people are in.',
            ],
          },
          'There are no room codes. Anyone in the invited Messages conversation or FaceTime call can join at any point, even in the middle of a game. A friend who leaves can come back by accepting the invitation again, and the game carries on if the host (the person who started it) leaves.',
        ],
      },
      {
        h2: 'Start from a FaceTime call',
        body: [
          'If you are already on a FaceTime call, the button reads Play with this FaceTime call. It starts the game for everyone on the call, and everyone gets an invitation. To bring in someone who was not on the call, or who missed it, tap Invite the FaceTime call in the Waiting room.',
        ],
      },
      {
        h2: 'Quick play with other players',
        body: [
          'Tap Quick play to draw and guess with players from anywhere: three rounds, 80 seconds a turn, no chat. The screen says Finding a game while it looks for other players. Tap Cancel to stop.',
        ],
      },
      {
        h2: 'Staying comfortable',
        body: [
          'In the room, tap the question mark button, labelled Playing together, for the house rules. A player’s options menu has Report player, and the host also has Remove from room. Blocked players are listed in Setup.',
          'To leave, tap the close button (named Leave the room) and confirm with Leave, or tap Stay.',
        ],
      },
    ],
    steps: [
      { name: 'Tap Play online', text: 'On Home, tap Play online.' },
      { name: 'Tap Play with friends', text: 'Tap Play with friends, or Play with this FaceTime call if you are on a call.' },
      { name: 'Invite friends', text: 'Tap Invite friends to send the invitation through Messages. Friends tap it to join, at any time.' },
      { name: 'Set the rules', text: 'In the Waiting room, the host picks the mode, Rounds, and Turn timer.' },
      { name: 'Tap Start', text: 'The host taps Start once a second player has joined.' },
    ],
    howTo: { name: 'How to play Bad Artist online with friends' },
    faq: [
      { q: 'Do I need a Game Center account?', a: 'Not to play with friends. Game Center is Apple’s built-in gaming account, and you only need to be signed in to it for Quick play. Friends are named by their Game Center name if they are signed in, and otherwise by a name they choose once. Quick play does need Game Center. Local play needs no account at all.' },
      { q: 'Is there a room code?', a: 'No. Friends join through the SharePlay invitation in Messages, or from the FaceTime call.' },
      { q: 'Can someone join after the game has started?', a: 'Yes. Anyone in the invited Messages conversation or FaceTime call can join at any point, and can leave and come back.' },
      { q: 'What happens if the host leaves?', a: 'The game carries on with the people still in the room.' },
      { q: 'Is there chat?', a: 'No. Online play has no free-text chat. Players can send quick reaction stamps, and can report and block other players.' },
      { q: 'Can we pick Teams online?', a: 'Yes, in a room for friends. The host chooses Free Play, Teams, Rush, or Streak. Quick play uses a fixed three rounds of 80 seconds.' },
    ],
    related: ['badartist-modes-and-twists', 'badartist-play-your-first-game'],
  },

  // ---------------------------------------------------------------- 5
  {
    slug: 'badartist-put-it-on-a-tv',
    app: 'badartist',
    og: '/og/badartist.png',
    short: 'How to put Bad Artist on a TV',
    title: 'How to Put Bad Artist on a TV',
    h1: 'How to put Bad Artist on a TV',
    description:
      'Show the drawing from Bad Artist on a TV with AirPlay or an HDMI cable, so the whole room can guess while the artist holds the phone.',
    summary: 'AirPlay or a cable, and what the TV shows.',
    intro: [
      'A bigger screen makes a bad drawing funnier. When a TV is connected, the guessers’ view appears there automatically, and the artist keeps the words on the phone.',
    ],
    sections: [
      {
        h2: 'Open Play on a TV',
        body: [
          'On Home, tap On TV. A page titled Play on a TV shows whether a display is Connected or Not connected, and gives the steps below. You can also find it in Setup, on the Extras tab, under Guessers’ view.',
        ],
      },
      {
        h2: 'With AirPlay',
        body: [
          {
            ol: [
              'Open Control Center and tap Screen Mirroring.',
              'Pick the Apple TV, AirPlay-ready TV or Mac.',
            ],
          },
          'An app cannot start mirroring for you, so it takes those two taps.',
        ],
      },
      {
        h2: 'With a cable',
        body: [
          {
            ol: [
              'Plug an HDMI adapter into the device and into the TV.',
              'Pick the TV’s HDMI input. The game appears by itself.',
            ],
          },
        ],
      },
      {
        h2: 'What the TV shows',
        body: [
          'The TV shows the title, who is up, the drawing, and the scores. The words stay on the device. When a TV is connected, Blindfold also appears under Twists, because only the TV can show the drawing.',
          'Under Guessers’ view in Setup you can switch on Letter hint, so the TV shows one blank per letter, and Flip the audience view, if the picture shows upside down.',
          'Tap Start a game on the Play on a TV page when you are ready, and tap Done to close it.',
        ],
      },
    ],
    steps: [
      { name: 'Open Play on a TV', text: 'On Home, tap On TV.' },
      { name: 'Connect', text: 'Use Screen Mirroring in Control Center, or plug in an HDMI adapter and pick the HDMI input.' },
      { name: 'Check the status', text: 'The page says Connected once the TV is ready.' },
      { name: 'Start a game', text: 'Tap Start a game. Everyone watches the TV while the artist draws on the phone.' },
    ],
    howTo: { name: 'How to put Bad Artist on a TV' },
    faq: [
      { q: 'Can guessers see the word on the TV?', a: 'No. The TV shows the drawing, the title, who is up, and the scores. The words stay on the device.' },
      { q: 'The picture is upside down. What do I do?', a: 'In Setup, on the Extras tab under Guessers’ view, turn on Flip the audience view.' },
    ],
    related: ['badartist-iphone-duo-laptop-mode', 'badartist-play-your-first-game'],
  },
];
