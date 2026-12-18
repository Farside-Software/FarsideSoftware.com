// Curated starter word list for /tools/drawing-word-generator.
// 208 everyday words sampled from the free packs of Bad Artist (release 1.0.3), checked against the
// pack files: each word below appears in the named free pack at the same difficulty.
// Difficulty: 1 easy, 2 medium, 3 hard. Words only; no pack is reproduced in full.

export const WORD_CATEGORIES = [
  {
    id: 'animals',
    name: 'Animals',
    words: [
      ["Bear", 1], ["Cat", 1], ["Elephant", 1], ["Frog", 1], ["Giraffe", 1], ["Kangaroo", 1], ["Octopus", 1], ["Penguin", 1], ["Snake", 1], ["Turtle", 1],
      ["Armadillo", 2], ["Goldfish", 2], ["Guinea pig", 2], ["Hummingbird", 2], ["Llama", 2], ["Ostrich", 2], ["Platypus", 2], ["Porcupine", 2], ["Scorpion", 2], ["Tarantula", 2],
      ["Beehive", 3], ["Fish tank", 3], ["Hamster wheel", 3], ["Spider web", 3], ["Rattlesnake", 3], ["Snake charmer", 3],
    ],
  },
  {
    id: 'food-drink',
    name: 'Food and drink',
    words: [
      ["Banana", 1], ["Cheeseburger", 1], ["Donut", 1], ["Hot dog", 1], ["Ice cream", 1], ["Pancake", 1], ["Pizza", 1], ["Popcorn", 1], ["Spaghetti", 1], ["Watermelon", 1],
      ["Cheesecake", 2], ["Cinnamon roll", 2], ["French toast", 2], ["Lasagna", 2], ["Pickle", 2], ["Popsicle", 2], ["Ramen", 2], ["Teapot", 2], ["Wedding cake", 2], ["Whipped cream", 2],
      ["Brain freeze", 3], ["Corn dog", 3], ["Food truck", 3], ["Gingerbread house", 3], ["Grilled cheese", 3], ["Ice cream truck", 3],
    ],
  },
  {
    id: 'around-the-house',
    name: 'Around the house',
    words: [
      ["Bathtub", 1], ["Bed", 1], ["Chimney", 1], ["Doorbell", 1], ["Fridge", 1], ["Ladder", 1], ["Mailbox", 1], ["Toaster", 1], ["Toothbrush", 1], ["Washing machine", 1],
      ["Alarm clock", 2], ["Ceiling fan", 2], ["Garden hose", 2], ["Hair dryer", 2], ["Lawn mower", 2], ["Lava lamp", 2], ["Rocking chair", 2], ["Smoke alarm", 2], ["Vacuum cleaner", 2], ["Watering can", 2],
      ["Blanket fort", 3], ["Dollhouse", 3], ["Garage sale", 3], ["Junk mail", 3], ["Leaky faucet", 3], ["Revolving door", 3],
    ],
  },
  {
    id: 'sports-games',
    name: 'Sports and games',
    words: [
      ["Basketball", 1], ["Bowling", 1], ["Chess", 1], ["Golf", 1], ["Hopscotch", 1], ["Jump rope", 1], ["Skiing", 1], ["Soccer", 1], ["Surfing", 1], ["Trampoline", 1],
      ["Air hockey", 2], ["Claw machine", 2], ["Fencing", 2], ["Figure skating", 2], ["Foosball", 2], ["Hide and seek", 2], ["Musical chairs", 2], ["Pinball", 2], ["Rock climbing", 2], ["Sumo wrestling", 2],
      ["Bungee jumping", 3], ["Capture the flag", 3], ["Dodgeball", 3], ["Escape room", 3], ["Juggling", 3], ["Three-legged race", 3],
    ],
  },
  {
    id: 'jobs',
    name: 'Jobs',
    words: [
      ["Chef", 1], ["Dentist", 1], ["Farmer", 1], ["Firefighter", 1], ["Magician", 1], ["Mechanic", 1], ["Pilot", 1], ["Plumber", 1], ["Photographer", 1], ["Zookeeper", 1],
      ["Archaeologist", 2], ["Barista", 2], ["Blacksmith", 2], ["Chimney sweep", 2], ["Electrician", 2], ["Lighthouse keeper", 2], ["Lion tamer", 2], ["Orchestra conductor", 2], ["Park ranger", 2], ["Window washer", 2],
      ["Court jester", 3], ["Face painter", 3], ["Food critic", 3], ["Pet groomer", 3], ["Rodeo clown", 3], ["Wedding planner", 3],
    ],
  },
  {
    id: 'nature-weather',
    name: 'Nature and weather',
    words: [
      ["Campfire", 1], ["Cactus", 1], ["Iceberg", 1], ["Lightning", 1], ["Palm tree", 1], ["Pinecone", 1], ["Snowflake", 1], ["Sunflower", 1], ["Sunset", 1], ["Tornado", 1],
      ["Avalanche", 2], ["Hurricane", 2], ["Honeycomb", 2], ["Northern lights", 2], ["Quicksand", 2], ["Tsunami", 2], ["Tumbleweed", 2], ["Whirlpool", 2], ["Four-leaf clover", 2], ["Weeping willow", 2],
      ["Double rainbow", 3], ["Forest fire", 3], ["Melting snowman", 3], ["Sandstorm", 3], ["Snow day", 3], ["Weather vane", 3],
    ],
  },
  {
    id: 'actions',
    name: 'Actions',
    words: [
      ["Brushing teeth", 1], ["Climbing", 1], ["Dancing", 1], ["Digging", 1], ["Handstand", 1], ["High five", 1], ["Riding a bike", 1], ["Sneezing", 1], ["Washing hands", 1], ["Yawning", 1],
      ["Braiding hair", 2], ["Building a snowman", 2], ["Horseback riding", 2], ["Moonwalking", 2], ["Playing guitar", 2], ["Roasting marshmallows", 2], ["Skydiving", 2], ["Taking a selfie", 2], ["Walking the dog", 2], ["Wrapping a gift", 2],
      ["Conga line", 3], ["Doing the worm", 3], ["Eavesdropping", 3], ["Herding cats", 3], ["Photobombing", 3], ["Spinning plates", 3],
    ],
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    words: [
      ["Ambulance", 1], ["Bulldozer", 1], ["Helicopter", 1], ["Hot air balloon", 1], ["Motorcycle", 1], ["Rocket", 1], ["Sailboat", 1], ["Submarine", 1], ["Tractor", 1], ["Unicycle", 1],
      ["Blimp", 2], ["Bullet train", 2], ["Gondola", 2], ["Hovercraft", 2], ["Monster truck", 2], ["Paddle boat", 2], ["Rickshaw", 2], ["Space shuttle", 2], ["Steam train", 2], ["Tugboat", 2],
      ["Bumper cars", 3], ["Demolition derby", 3], ["Flat tire", 3], ["Road trip", 3], ["Speed bump", 3], ["Traffic jam", 3],
    ],
  },
];

export const WORD_COUNT = WORD_CATEGORIES.reduce((n, c) => n + c.words.length, 0);

/** Twists written for this tool. They are simple drawing rules, not Bad Artist's in-app twists. */
export const TWISTS = [
  { id: 'weak-hand', name: 'Wrong hand', rule: 'Draw with your non-writing hand.' },
  { id: 'eyes-closed', name: 'Eyes shut', rule: 'Close your eyes the whole time you draw.' },
  { id: 'one-line', name: 'Unbroken line', rule: 'Never lift the pen. The whole drawing is one unbroken line.' },
  { id: 'shapes-only', name: 'Shapes only', rule: 'Use only circles, squares and triangles.' },
  { id: 'no-curves', name: 'No curves', rule: 'Straight lines only. Nothing may curve.' },
  { id: 'two-hands', name: 'Two hands', rule: 'Hold the pen with both hands at once.' },
  { id: 'pass-pen', name: 'Pass the pen', rule: 'Halfway through, hand the pen to the person on your left to finish.' },
  { id: 'tiny', name: 'Coin-sized', rule: 'Keep the whole drawing smaller than a coin.' },
  { id: 'giant', name: 'Giant', rule: 'Use the whole page. One piece of the drawing must touch every edge.' },
  { id: 'no-peeking', name: 'No peeking', rule: 'Draw without looking at the page. Look at the ceiling instead.' },
  { id: 'elbow', name: 'Elbow rule', rule: 'Keep your elbow lifted off the table the whole time.' },
  { id: 'silent', name: 'Silent artist', rule: 'No sounds, no gestures, and no pointing at your drawing.' },
];

/** Countdown lengths in seconds. */
export const TIMER_CHOICES = [30, 60, 90];
