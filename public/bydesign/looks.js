// Looks: each is a whole visual world modelled on the Harvest 26 boards.
// Palettes: bg (collage background), bgPaper (scrapbook background), papers for cards, dark and accent strips,
// light and ink for text, line for line art, leaf for botanicals, tape for masking tape.
window.LOOKS = {
  harvest: {
    name: "Old Money", feel: "Espresso, cream and quiet wealth",
    palettes: [
      { name: "Espresso", bg: "#4a3527", bgPaper: "#e8e0d5", cream: "#efe6d8", taupe: "#c9baa5", grey: "#d9d5cf", white: "#f8f5ef", sticky: "#efe2c8", dark: "#3a281e", accent: "#8e4630", light: "#f7efe4", ink: "#2b211b", line: "#3b3029", leaf: "#8a9474", tape: "#e6d8bc" },
      { name: "Latte", bg: "#e6ddd1", bgPaper: "#f1ebe2", cream: "#f3ece1", taupe: "#cdbca6", grey: "#d6d1ca", white: "#fbf8f3", sticky: "#eadcc2", dark: "#3d2b21", accent: "#9a5236", light: "#f7efe4", ink: "#2d231d", line: "#3b3029", leaf: "#7f8c6b", tape: "#ddd0b6" },
      { name: "Cocoa", bg: "#5b4335", bgPaper: "#d9c6ae", cream: "#f1e9dc", taupe: "#bfae97", grey: "#d4cfc8", white: "#f7f3ec", sticky: "#ead9bd", dark: "#2f221b", accent: "#7c3f2c", light: "#f6ede1", ink: "#281f19", line: "#3b3029", leaf: "#8c9576", tape: "#e3d4b7" }
    ],
    grade: { warm: 0.16, bwShare: 0.28, desat: 0.22, fade: 0.05 },
    comps: ["collage", "scrapbook", "cover", "booth", "arches"], compWeights: [4, 3, 3, 2, 2],
    cards: ["taupeCaps", "greyType", "lined", "whiteCond", "greyCond", "creamSerif"],
    strips: ["darkSerif", "accentCaps", "accentItalic", "tornBold", "tape", "whiteSerif"],
    titles: ["harvest", "script"], frames: { white: 0.32, polaroid: 0.1 }, pins: 0.35, tape: 0.3, art: 1
  },
  softlife: {
    name: "Soft Life Era", feel: "Blush, pearls and slow mornings",
    palettes: [
      { name: "Blush", bg: "#e8d3cb", bgPaper: "#f3e8e3", cream: "#fbf4ef", taupe: "#e6cdc2", grey: "#ece4e0", white: "#fffaf7", sticky: "#f8dde2", dark: "#5c3d42", accent: "#b97480", light: "#fff6f4", ink: "#4a3035", line: "#8a6168", leaf: "#c79aa2", tape: "#f3d9d9" },
      { name: "Pearl", bg: "#f1e4dc", bgPaper: "#fbf6f2", cream: "#fffaf6", taupe: "#ead6cb", grey: "#efe7e2", white: "#ffffff", sticky: "#fbe3e6", dark: "#6b4148", accent: "#c98390", light: "#fff7f5", ink: "#4d3237", line: "#9a6f76", leaf: "#b9a08f", tape: "#f6dfe0" },
      { name: "Rosewood", bg: "#b98b86", bgPaper: "#e7d0c8", cream: "#f9f0ea", taupe: "#e2c4b8", grey: "#e9dfda", white: "#fff9f6", sticky: "#f5d6dc", dark: "#553539", accent: "#a8636f", light: "#fff4f1", ink: "#45292e", line: "#7d5359", leaf: "#c4979d", tape: "#efd4d4" }
    ],
    grade: { warm: 0.1, rosy: 0.12, bwShare: 0.15, fade: 0.08, desat: 0.08 },
    comps: ["scrapbook", "arches", "collage", "cover"], compWeights: [4, 3, 2, 2],
    cards: ["sticky", "scriptCard", "greyType", "taupeCaps", "creamSerif"],
    strips: ["accentItalic", "tornBold", "whiteSerif", "label", "script"],
    titles: ["script", "harvest"], frames: { white: 0.35, polaroid: 0.25 }, pins: 0.2, tape: 0.5, art: 1
  },
  midnight: {
    name: "Black Card", feel: "Black, gold and after-dark glamour",
    palettes: [
      { name: "Onyx", bg: "#141212", bgPaper: "#1b1817", cream: "#efe8dc", taupe: "#cbbfae", grey: "#c4bfb8", white: "#f6f3ee", sticky: "#e8d9b5", dark: "#0c0b0b", accent: "#b8975a", light: "#f3ead8", ink: "#1a1715", line: "#b8975a", leaf: "#6f6a5f", tape: "#d9cba8" },
      { name: "Champagne", bg: "#2a2520", bgPaper: "#efe6d6", cream: "#f2ece2", taupe: "#bdb19f", grey: "#bab5ae", white: "#f7f5f1", sticky: "#e4d4ad", dark: "#0e0d0c", accent: "#c9a96a", light: "#f5edde", ink: "#1b1816", line: "#c9a96a", leaf: "#6b675c", tape: "#d6c7a2" }
    ],
    grade: { bwShare: 0.6, contrast: 0.12, desat: 0.2, dark: 0.05 },
    comps: ["cover", "masonry", "collage", "booth"], compWeights: [3, 3, 3, 2],
    cards: ["darkItalic", "greyCond", "whiteCond", "taupeCaps", "greyType"],
    strips: ["accentCaps", "darkSerif", "whiteSerif", "label", "accentItalic"],
    titles: ["editorial", "script"], frames: { white: 0.25, polaroid: 0 }, pins: 0, tape: 0.1, art: 0.6
  },
  garden: {
    name: "In Full Bloom", feel: "Sage, linen and growing things",
    palettes: [
      { name: "Sage", bg: "#dfe3d3", bgPaper: "#eef0e5", cream: "#f6f3e8", taupe: "#d2d7c1", grey: "#e0e1d9", white: "#fbfbf6", sticky: "#e9edcf", dark: "#3d4a35", accent: "#6f7f52", light: "#f6f6ee", ink: "#2f3a2a", line: "#55644a", leaf: "#7f9566", tape: "#e3e2cc" },
      { name: "Linen", bg: "#e9e4d6", bgPaper: "#f3efe4", cream: "#f8f5eb", taupe: "#d6d4bd", grey: "#e3e1d8", white: "#fdfcf7", sticky: "#edebd0", dark: "#33402e", accent: "#8a6e4b", light: "#f8f6ee", ink: "#2c3527", line: "#4f5d44", leaf: "#86996b", tape: "#e5ddc4" }
    ],
    grade: { warm: 0.1, green: 0.06, bwShare: 0.15, fade: 0.06, desat: 0.12 },
    comps: ["arches", "scrapbook", "collage", "booth"], compWeights: [3, 3, 2, 2],
    cards: ["greyType", "creamSerif", "sticky", "lined", "taupeCaps"],
    strips: ["tape", "accentItalic", "tornBold", "darkSerif", "script"],
    titles: ["script", "harvest"], frames: { white: 0.4, polaroid: 0.3 }, pins: 0.2, tape: 0.5, art: 1.3
  },
  gallery: {
    name: "Corner Office", feel: "Crisp white, black ink, clean lines",
    palettes: [
      { name: "Gallery white", bg: "#f2f0ec", bgPaper: "#f2f0ec", cream: "#ffffff", taupe: "#e8e4dd", grey: "#dedcd8", white: "#ffffff", sticky: "#f1ede6", dark: "#161616", accent: "#161616", light: "#ffffff", ink: "#161616", line: "#161616", leaf: "#a3a39a", tape: "#e9e6df" },
      { name: "Stone", bg: "#d8d3cb", bgPaper: "#e6e1d9", cream: "#fbfaf8", taupe: "#dcd6cc", grey: "#d6d3ce", white: "#ffffff", sticky: "#efeae2", dark: "#1d1b19", accent: "#8b6f52", light: "#ffffff", ink: "#1d1b19", line: "#1d1b19", leaf: "#9d9c92", tape: "#e3dfd7" }
    ],
    grade: { bwShare: 0.45, desat: 0.15, contrast: 0.05 },
    comps: ["masonry", "arches", "cover"], compWeights: [3, 3, 2],
    cards: ["whiteCond", "taupeCaps", "greyType", "darkItalic"],
    strips: ["label", "darkSerif", "whiteSerif", "accentCaps"],
    titles: ["editorial", "harvest"], frames: { white: 0.2, polaroid: 0 }, pins: 0, tape: 0, art: 0.5
  },
  lagospop: {
    name: "Owambe", feel: "Bold colour, big joy, Lagos energy",
    palettes: [
      { name: "Sunshine", bg: "#f2e4cf", bgPaper: "#f5eadb", cream: "#fff7ea", taupe: "#f1c99f", grey: "#e9dfd0", white: "#fffdf8", sticky: "#ffd36b", dark: "#1d3b8f", accent: "#d9532b", light: "#fff8ec", ink: "#1d1b18", line: "#1d3b8f", leaf: "#3f8a5b", tape: "#f4d58d" },
      { name: "Cobalt", bg: "#1d3b8f", bgPaper: "#f3e6d2", cream: "#fff7ea", taupe: "#f6c7a0", grey: "#ece2d3", white: "#fffdf8", sticky: "#ffd36b", dark: "#16295f", accent: "#e0662f", light: "#fff8ec", ink: "#1b1916", line: "#1d3b8f", leaf: "#3f8a5b", tape: "#f4d58d" }
    ],
    grade: { warm: 0.08, sat: 0.08, bwShare: 0.1 },
    comps: ["collage", "booth", "cover", "scrapbook"], compWeights: [3, 3, 2, 2],
    cards: ["whiteCond", "sticky", "creamSerif", "greyCond", "lined"],
    strips: ["accentCaps", "label", "darkSerif", "tape", "tornBold"],
    titles: ["poster", "harvest"], frames: { white: 0.35, polaroid: 0.1 }, pins: 0.3, tape: 0.4, art: 0.8
  }
};

window.AREAS = {
  style: { label: "Style & glow", short: "Style", parent: "her" },
  boss: { label: "Boss & the office", short: "The office", parent: "career" },
  stage: { label: "On stage", short: "The stage", parent: "career" },
  wins: { label: "Wins & big deals", short: "Wins", parent: "career" },
  wealth: { label: "Wealth & investing", short: "Wealth", parent: "money" },
  car: { label: "Dream car", short: "Dream car", parent: "money" },
  love: { label: "Love & romance", short: "Love", parent: "love" },
  wedding: { label: "Wedding", short: "Wedding", parent: "love" },
  family: { label: "Family & motherhood", short: "Family", parent: "family" },
  home: { label: "Dream home", short: "Home", parent: "home" },
  travel: { label: "Travel", short: "Travel", parent: "travel" },
  jetset: { label: "First class living", short: "First class", parent: "travel" },
  fitness: { label: "Fitness", short: "Fitness", parent: "health" },
  eating: { label: "Eating well", short: "Nourish", parent: "health" },
  rest: { label: "Rest & self-care", short: "Rest", parent: "peace" },
  metime: { label: "Me-time & boundaries", short: "Me-time", parent: "peace" },
  friends: { label: "Sisterhood", short: "Sisterhood", parent: "friends" },
  faith: { label: "Faith", short: "Faith", parent: "faith" },
  learning: { label: "Learning & growth", short: "Growth", parent: "learning" },
  mine: { label: "My photos", short: "Mine", parent: "her" }
};

// Backgrounds she can choose. "look" keeps the look's own colour.
window.BACKGROUNDS = [
  { key: "look", name: "Match my look" },
  { key: "espresso", name: "Espresso", color: "#4a3527", texture: "paper" },
  { key: "cream", name: "Cream paper", color: "#ece4d8", texture: "paper" },
  { key: "kraft", name: "Kraft", color: "#b8987a", texture: "kraft" },
  { key: "linen", name: "Linen", color: "#e9e3d8", texture: "linen" },
  { key: "blush", name: "Blush", color: "#ecd3cc", texture: "paper" },
  { key: "sage", name: "Sage", color: "#dce2d0", texture: "linen" },
  { key: "grid", name: "Grid paper", color: "#f4f1ea", texture: "grid" },
  { key: "dots", name: "Dotted journal", color: "#f3efe8", texture: "dots" },
  { key: "wash", name: "Watercolour", color: "#f1e9df", texture: "wash" },
  { key: "terracotta", name: "Terracotta", color: "#a85d43", texture: "paper" },
  { key: "navy", name: "Midnight blue", color: "#1d2840", texture: "paper" },
  { key: "black", name: "Black", color: "#151313", texture: "paper" },
  { key: "photo", name: "One of my photos", texture: "photo" }
];

// Words and affirmations by category, so every woman sees ones that fit what she chose.
window.THEMES = {
  style: { f: ["Radiant", "Magnetic", "Elegant", "Poised", "Polished", "Glowing", "Unbothered", "Effortless", "Striking", "Classy"], a: ["I am becoming her", "I move with grace and quiet confidence", "I dress for the life I am walking into", "My presence is felt before I speak", "I take up space and I belong there", "Elegance is my everyday"] },
  boss: { f: ["Leadership", "Ambitious", "Focused", "Promoted", "Respected", "Decisive", "Executive", "Unstoppable", "Sharp"], a: ["I am paid well for my brilliance", "I lead with clarity and courage", "My work speaks for me in rooms I am not in", "I am the one they call", "Promotion finds me ready", "Big rooms are my rooms"] },
  stage: { f: ["Visibility", "Voice", "Momentum", "Bold", "Heard", "Commanding", "Seen", "Fearless"], a: ["My voice changes rooms", "I speak and people listen", "I am seen for what I bring", "The stage is mine", "Every room I enter gets better"] },
  wins: { f: ["Momentum", "Winning", "Funded", "Awarded", "Breakthrough", "Victory", "Signed", "Celebrated"], a: ["Doors open for me", "Yes comes to me easily", "I win and I keep winning", "My ideas get funded", "Every no makes room for a bigger yes"] },
  wealth: { f: ["Abundant", "Affluent", "Secure", "Prosperous", "Investor", "Generous", "Rich", "Owner", "Liquid"], a: ["Money comes to me easily and often", "Everything I touch prospers", "My income keeps growing", "I am building wealth that outlives me", "I am a good steward of great wealth", "I can afford the life I want"] },
  car: { f: ["Keys", "Drive", "Luxury", "Arrived", "Comfort", "Upgrade", "Mine"], a: ["I drive the car I prayed for", "My keys, my name, my choice", "I arrive in style", "Upgrades come to me easily"] },
  love: { f: ["Loved", "Cherished", "Adored", "Safe", "Chosen", "Romance", "Tender", "Desired"], a: ["I am loved out loud", "Love finds me ready", "I give and receive love freely", "I am chosen every day", "I am safe in love"] },
  wedding: { f: ["Forever", "Covenant", "Bride", "Union", "Wife", "Blessed", "Celebrated", "Chosen"], a: ["My love story is soft and steady", "I am marrying my best friend", "Our union is blessed", "I am celebrated and adored", "Love that stays finds me"] },
  family: { f: ["Grateful", "Nurtured", "Present", "Blessed", "Legacy", "Warmth", "Patient", "Laughter"], a: ["My home is full of peace and love", "I am raising a legacy", "There is enough of me to go round", "My family is my soft place", "We are growing together"] },
  home: { f: ["Sanctuary", "Grounded", "Settled", "Cosy", "Beauty", "Order", "Keys", "Rooted", "Nested"], a: ["My home is my sanctuary", "I live in the home I prayed for", "I hold the keys to my own space", "Everything in my space brings me peace"] },
  travel: { f: ["Expansive", "Adventure", "Wanderlust", "Curious", "Alive", "Explorer", "Sunlit", "Passport", "Worldly"], a: ["The world is my playground", "I see the world on my own terms", "New places find me wide awake", "My passport stays busy", "I collect sunsets and stories"] },
  jetset: { f: ["First class", "Jet-set", "Elevated", "Effortless", "Luxury", "Seamless", "Unhurried"], a: ["I travel in comfort and style", "First class is my standard", "I go where I want, how I want", "Ease follows me everywhere"] },
  fitness: { f: ["Strong", "Fit", "Energised", "Disciplined", "Vital", "Toned", "Powerful", "Consistent"], a: ["I am healthy, strong and glowing", "I move my body with love", "My body is my home and I honour it", "I show up for myself every day", "Strong is my standard"] },
  eating: { f: ["Nourished", "Healthy", "Vital", "Glowing", "Light", "Balanced", "Fresh", "Whole"], a: ["I nourish myself well", "Good food is self-respect", "My body thanks me every day", "I fuel the woman I am becoming"] },
  rest: { f: ["Rested", "Calm", "Still", "Soft", "Unhurried", "Restored", "Gentle", "Ease"], a: ["Rest is part of my success", "I am allowed to slow down", "Ease is my new normal", "I sleep deeply and wake rested", "Peace is my priority"] },
  metime: { f: ["Boundaries", "Peace", "Present", "Protected", "Whole", "Quiet", "Free", "Unbothered"], a: ["I protect my peace", "No is a full sentence", "I release what I cannot control", "Time with me is never wasted", "I choose myself without guilt"] },
  friends: { f: ["Sisterhood", "Celebrated", "Belonging", "Laughter", "Loyal", "Community", "Fun", "Delight", "Kindred"], a: ["My circle is rich in love and ambition", "I am surrounded by women who win", "I am celebrated, not tolerated", "I attract good people everywhere I go", "We rise together"] },
  faith: { f: ["Favoured", "Grace", "Blessed", "Faithful", "Anchored", "Trust", "Light", "Covered", "Hopeful"], a: ["I am covered by grace", "What is meant for me will find me", "My steps are ordered", "I walk by faith"], christian: ["I am fearfully and wonderfully made", "God's favour surrounds me"], muslim: ["Alhamdulillah for every season", "What is written for me will reach me"] },
  learning: { f: ["Growth", "Curious", "Wise", "Disciplined", "Capable", "Evolving", "Scholar", "Skilled", "Bright", "Graduate"], a: ["I keep my promises to myself", "I learn fast and I use it", "Every skill I build pays me back", "I am always becoming better", "My mind is my best asset"] },
};
window.THEMES.mine = window.THEMES.style;
// "More" lists are every category's words together
window.FEELINGS = []; window.AFFIRMATIONS = [];
Object.values(window.THEMES).forEach((t) => { t.f.forEach((w) => { if (!window.FEELINGS.includes(w)) window.FEELINGS.push(w); }); t.a.concat(t.christian || [], t.muslim || []).forEach((w) => { if (!window.AFFIRMATIONS.includes(w)) window.AFFIRMATIONS.push(w); }); });
// which category each word belongs to, so the board can place it beside matching photos
window.WORD_HOME = {}; Object.entries(window.THEMES).forEach(([k, t]) => { if (k === 'mine') return; t.f.concat(t.a, t.christian || [], t.muslim || []).forEach((w) => { if (!window.WORD_HOME[w]) window.WORD_HOME[w] = k; }); });
// Related themes lend photos when she picks only one or two, so her board is never thin.
window.RELATED = { style: ["jetset", "rest", "wealth"], boss: ["stage", "wins", "style"], stage: ["boss", "wins", "style"], wins: ["boss", "stage", "wealth"], wealth: ["car", "home", "jetset"], car: ["wealth", "style", "home"], love: ["wedding", "family", "style"], wedding: ["love", "family", "friends"], family: ["home", "love", "rest"], home: ["rest", "family", "style"], travel: ["jetset", "style", "metime"], jetset: ["travel", "wealth", "style"], fitness: ["eating", "rest", "style"], eating: ["fitness", "rest", "home"], rest: ["metime", "home", "style"], metime: ["rest", "travel", "style"], friends: ["style", "travel", "love"], faith: ["rest", "family", "metime"], learning: ["boss", "style", "rest"], mine: ["style", "rest", "travel"] };
