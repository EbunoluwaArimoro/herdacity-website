// Looks: each is a whole visual world modelled on the Harvest 26 boards.
// Palettes: bg (collage background), bgPaper (scrapbook background), papers for cards, dark and accent strips,
// light and ink for text, line for line art, leaf for botanicals, tape for masking tape.
window.LOOKS = {
  pink: {
    name: "Blush", feel: "Soft blush, cream and black ink",
    palettes: [{ name: "Blush", bg: "#ead2d3", bgPaper: "#efdcdc", cream: "#fffaf7", taupe: "#e3c3c4", grey: "#f1e8e6", white: "#ffffff", sticky: "#f7e4e2", dark: "#2a1f20", accent: "#9c5a63", light: "#fffaf7", ink: "#2a1f20", line: "#5e3f43", leaf: "#c9a0a4", tape: "#f3e1dc" }],
    grade: { bwShare: 0.45, contrast: 0.05, desat: 0.08, warm: 0.03 },
    doodle: ["#5e3f43"], comps: ["collage"], compWeights: [1],
    cards: ["whiteCond", "creamSerif", "darkItalic", "taupeCaps"], strips: ["darkSerif", "label", "whiteSerif", "tornBold"],
    titles: ["editorial", "harvest"], frames: { white: 0.45, polaroid: 0.1 }, pins: 0.1, tape: 0.3, art: 0.8
  },

  cobalt: {
    name: "Cool Blue", feel: "Icy blue, navy and white",
    palettes: [{ name: "Cool blue", bg: "#d6e3ec", bgPaper: "#dde8ef", cream: "#f8fafb", taupe: "#c3d3df", grey: "#e7edf1", white: "#ffffff", sticky: "#eef3f6", dark: "#1f3046", accent: "#1f3046", light: "#ffffff", ink: "#17212d", line: "#1f3046", leaf: "#9fb3c4", tape: "#e9eef1" }],
    grade: { bwShare: 0.4, contrast: 0.05, desat: 0.06 },
    doodle: ["#1f3046"], comps: ["booth"], compWeights: [1],
    cards: ["whiteCond", "creamSerif", "greyType", "darkItalic"], strips: ["darkSerif", "label", "whiteSerif", "tornBold"],
    titles: ["script"], frames: { white: 0.4, polaroid: 0.2 }, pins: 0.1, tape: 0.4, art: 0.8
  },

  emerald: {
    name: "Olive", feel: "Olive, cream and gold",
    palettes: [{ name: "Olive", bg: "#5b6146", bgPaper: "#5b6146", cream: "#f4efe2", taupe: "#ddd4bd", grey: "#e7e3d8", white: "#fbf8f1", sticky: "#efe6cc", dark: "#30331f", accent: "#c8a862", light: "#f4efe2", ink: "#1f2116", line: "#e3d3a6", leaf: "#a9b08a", tape: "#ece2c6" }],
    grade: { warm: 0.06, bwShare: 0.25, desat: 0.08 },
    doodle: ["#f4efe2"], comps: ["arches"], compWeights: [1],
    cards: ["creamSerif", "taupeCaps", "greyType", "scriptCard"], strips: ["whiteSerif", "tornBold", "label"],
    titles: ["editorial"], frames: { white: 0.3, polaroid: 0 }, pins: 0, tape: 0.2, art: 1
  },

  cherry: {
    name: "Plum Noir", feel: "Deep plum, cream and rose gold",
    palettes: [{ name: "Plum noir", bg: "#3b2531", bgPaper: "#3b2531", cream: "#f6eee8", taupe: "#e2cfc6", grey: "#ece4df", white: "#fffaf6", sticky: "#f1ddd8", dark: "#1f141a", accent: "#c79a8e", light: "#f6eee8", ink: "#24171d", line: "#e6cfc4", leaf: "#a7838a", tape: "#eadbd0" }],
    grade: { bwShare: 0.45, contrast: 0.05, warm: 0.04 },
    doodle: ["#f6eee8"], comps: ["scrapbook"], compWeights: [1],
    cards: ["creamSerif", "lined", "whiteCond", "greyType"], strips: ["whiteSerif", "tornBold", "label", "tape"],
    titles: ["script"], frames: { white: 0.5, polaroid: 0.4 }, pins: 0.1, tape: 0.5, art: 1
  },

  sunshine: {
    name: "Black & White", feel: "White paper, black ink, every photo in black and white",
    palettes: [{ name: "White", bg: "#f5f4f1", bgPaper: "#f5f4f1", cream: "#ffffff", taupe: "#e6e4e0", grey: "#dcdad6", white: "#ffffff", sticky: "#efede9", dark: "#141414", accent: "#141414", light: "#ffffff", ink: "#141414", line: "#141414", leaf: "#9a9994", tape: "#e7e5e0" }],
    grade: { bwShare: 1, contrast: 0.08 },
    doodle: ["#141414"], comps: ["collage"], compWeights: [1],
    cards: ["whiteCond", "creamSerif", "darkItalic", "greyType"], strips: ["darkSerif", "label", "whiteSerif", "tornBold"],
    titles: ["editorial", "harvest"], frames: { white: 0.4, polaroid: 0.1 }, pins: 0, tape: 0.3, art: 0.7
  },

  edit: {
    name: "The Edit", feel: "Crisp white or black, black and white photos, sharp lines",
    palettes: [
      { name: "White", bg: "#ffffff", bgPaper: "#ffffff", cream: "#ffffff", taupe: "#e9e9e9", grey: "#e2e2e2", white: "#ffffff", sticky: "#f2f2f2", dark: "#0b0b0b", accent: "#0b0b0b", light: "#ffffff", ink: "#0b0b0b", line: "#0b0b0b", leaf: "#8f8f8f", tape: "#ececec" },
      { name: "Black", bg: "#0b0b0b", bgPaper: "#0b0b0b", cream: "#161616", taupe: "#2a2a2a", grey: "#222222", white: "#ffffff", sticky: "#1c1c1c", dark: "#000000", accent: "#ffffff", light: "#ffffff", ink: "#0b0b0b", line: "#ffffff", leaf: "#8f8f8f", tape: "#2a2a2a" }
    ],
    grade: { bwShare: 1, contrast: 0.12 },
    doodle: ["#0b0b0b"], comps: ["edit"], compWeights: [1],
    cards: ["whiteCond", "creamSerif", "darkItalic", "greyType"], strips: ["darkSerif", "label", "whiteSerif", "tornBold"],
    titles: ["editorial"], frames: { white: 0, polaroid: 0 }, pins: 0, tape: 0, art: 0
  },

  harvest: {
    name: "Old Money", feel: "Espresso, cream and quiet wealth",
    palettes: [
      { name: "Espresso", bg: "#4a3527", bgPaper: "#e8e0d5", cream: "#efe6d8", taupe: "#c9baa5", grey: "#d9d5cf", white: "#f8f5ef", sticky: "#efe2c8", dark: "#3a281e", accent: "#8e4630", light: "#f7efe4", ink: "#2b211b", line: "#3b3029", leaf: "#8a9474", tape: "#e6d8bc" },
      { name: "Latte", bg: "#e6ddd1", bgPaper: "#f1ebe2", cream: "#f3ece1", taupe: "#cdbca6", grey: "#d6d1ca", white: "#fbf8f3", sticky: "#eadcc2", dark: "#3d2b21", accent: "#9a5236", light: "#f7efe4", ink: "#2d231d", line: "#3b3029", leaf: "#7f8c6b", tape: "#ddd0b6" },
      { name: "Cocoa", bg: "#5b4335", bgPaper: "#d9c6ae", cream: "#f1e9dc", taupe: "#bfae97", grey: "#d4cfc8", white: "#f7f3ec", sticky: "#ead9bd", dark: "#2f221b", accent: "#7c3f2c", light: "#f6ede1", ink: "#281f19", line: "#3b3029", leaf: "#8c9576", tape: "#e3d4b7" }
    ],
    grade: { warm: 0.16, bwShare: 0.28, desat: 0.22, fade: 0.05 },
    doodle: ["#c0563f", "#e9a3a8", "#8a9474", "#d8b36a", "#f3e6d4"], comps: ["collage", "scrapbook", "cover", "booth", "arches"], compWeights: [4, 3, 3, 2, 2],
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
    doodle: ["#d98b9b", "#f2b8c6", "#c9a86a", "#ffffff", "#b97480"], comps: ["scrapbook", "arches", "collage", "cover"], compWeights: [4, 3, 2, 2],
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
    doodle: ["#c9a96a", "#f3ead8", "#d98b9b", "#c9a96a"], comps: ["cover", "masonry", "collage", "booth"], compWeights: [3, 3, 3, 2],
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
    doodle: ["#e79aa8", "#7f9566", "#e8c46a", "#c97a5a", "#ffffff"], comps: ["arches", "scrapbook", "collage", "booth"], compWeights: [3, 3, 2, 2],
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
    doodle: ["#161616", "#d23b3b", "#161616", "#e9a3a8"], comps: ["masonry", "arches", "cover"], compWeights: [3, 3, 2],
    cards: ["whiteCond", "taupeCaps", "greyType", "darkItalic"],
    strips: ["label", "darkSerif", "whiteSerif", "accentCaps"],
    titles: ["editorial", "harvest"], frames: { white: 0.2, polaroid: 0 }, pins: 0, tape: 0, art: 0.5
  },
  lagospop: {
    name: "Owambe", feel: "Bold colour, big joy, Lagos energy",
    palettes: [
      { name: "Terracotta", bg: "#c4552f", bgPaper: "#c4552f", cream: "#fff8ec", taupe: "#f1c99f", grey: "#e9dfd0", white: "#fffdf8", sticky: "#ffd36b", dark: "#1d3b8f", accent: "#1d3b8f", light: "#fff8ec", ink: "#1d1b18", line: "#fff8ec", leaf: "#f6c08f", tape: "#f4d58d" },
      { name: "Sand", bg: "#f2e4cf", bgPaper: "#f5eadb", cream: "#fff7ea", taupe: "#f1c99f", grey: "#e9dfd0", white: "#fffdf8", sticky: "#ffd36b", dark: "#1d3b8f", accent: "#d9532b", light: "#fff8ec", ink: "#1d1b18", line: "#1d3b8f", leaf: "#3f8a5b", tape: "#f4d58d" },
      { name: "Cobalt", bg: "#1d3b8f", bgPaper: "#f3e6d2", cream: "#fff7ea", taupe: "#f6c7a0", grey: "#ece2d3", white: "#fffdf8", sticky: "#ffd36b", dark: "#16295f", accent: "#e0662f", light: "#fff8ec", ink: "#1b1916", line: "#1d3b8f", leaf: "#3f8a5b", tape: "#f4d58d" }
    ],
    grade: { warm: 0.08, sat: 0.08, bwShare: 0.1 },
    doodle: ["#ff4f8b", "#1d3b8f", "#ffc53d", "#3f8a5b", "#d9532b"], comps: ["collage", "booth", "cover", "scrapbook"], compWeights: [3, 3, 2, 2],
    cards: ["whiteCond", "sticky", "creamSerif", "greyCond", "lined"],
    strips: ["accentCaps", "label", "darkSerif", "tape", "tornBold"],
    titles: ["poster", "harvest"], frames: { white: 0.35, polaroid: 0.1 }, pins: 0.3, tape: 0.4, art: 0.8
  }
};

window.AREAS = {
  her: { label: "Style & glow up", short: "Style", parent: "her" },
  career: { label: "Career & work", short: "Career", parent: "career" },
  money: { label: "Money & investment", short: "Wealth", parent: "money" },
  love: { label: "Love & marriage", short: "Love", parent: "love" },
  family: { label: "Family & motherhood", short: "Family", parent: "family" },
  home: { label: "Home", short: "Home", parent: "home" },
  travel: { label: "Travel", short: "Travel", parent: "travel" },
  health: { label: "Health & fitness", short: "Health", parent: "health" },
  peace: { label: "Peace & me-time", short: "Rest", parent: "peace" },
  friends: { label: "Friends & sisterhood", short: "Sisterhood", parent: "friends" },
  faith: { label: "Faith & purpose", short: "Faith", parent: "faith" },
  learning: { label: "Learning & growth", short: "Growth", parent: "learning" },
  mine: { label: "My photos", short: "Mine", parent: "her" }
};

// The styles she chooses from: each is a look, a design and a colour set, named so the choice is obvious.
window.STYLES = [
  { key: "old-money", name: "Old Money", feel: "Espresso, cream and quiet wealth", look: "harvest", comp: "collage", pal: 0 },
  { key: "dear-diary", name: "Dear Diary", feel: "Striped paper, polaroids and line drawings", look: "harvest", comp: "scrapbook", pal: 1, bg: "stripes" },
  { key: "black-white", name: "Black & White", feel: "White paper, black ink, black and white photos", look: "sunshine", comp: "collage", pal: 0 },
  { key: "cover-girl", name: "Cover Girl", feel: "Your own magazine cover", look: "midnight", comp: "cover", pal: 0 },
  { key: "soft-life", name: "Soft Life Era", feel: "Blush, cream and slow mornings", look: "softlife", comp: "scrapbook", pal: 0 },
  { key: "corner-office", name: "Corner Office", feel: "Crisp white, black ink, clean lines", look: "gallery", comp: "masonry", pal: 0 },
  { key: "blush-hour", name: "Blush Hour", feel: "Soft blush with black ink", look: "pink", comp: "collage", pal: 0 },
  { key: "black-card", name: "Black Card", feel: "Black, gold and after-dark glamour", look: "midnight", comp: "collage", pal: 0 },
  { key: "cool-blue", name: "Cool Blue", feel: "Photo strips on icy blue and navy", look: "cobalt", comp: "booth", pal: 0 },
  { key: "kraft-journal", name: "Kraft Journal", feel: "Brown paper, tape and typewriter", look: "harvest", comp: "scrapbook", pal: 2, bg: "kraft" },
  { key: "olive-branch", name: "Olive Branch", feel: "Arches on olive, cream and gold", look: "emerald", comp: "arches", pal: 0 },
  { key: "the-edit", name: "The Edit", feel: "Black and white, sharp lines, nothing extra", look: "edit", comp: "edit", pal: 0 },
  { key: "plum-noir", name: "Plum Noir", feel: "Polaroids on deep plum", look: "cherry", comp: "scrapbook", pal: 0 },
  { key: "latte", name: "Latte", feel: "Photo strips on warm latte", look: "harvest", comp: "booth", pal: 1 }
];

// Backgrounds she can choose. "look" keeps the look's own colour.
window.BACKGROUNDS = [
  { key: "look", name: "Match my look" },
  { key: "cream", name: "Cream paper", color: "#ece4d8", texture: "paper" },
  { key: "white", name: "White", color: "#f5f4f1", texture: "paper" },
  { key: "linen", name: "Linen", color: "#e9e3d8", texture: "linen" },
  { key: "stripes", name: "Striped paper", color: "#e6ddd1", texture: "stripes" },
  { key: "kraft", name: "Kraft", color: "#b8987a", texture: "kraft" },
  { key: "latte", name: "Latte", color: "#d6c3ad", texture: "paper" },
  { key: "espresso", name: "Espresso", color: "#4a3527", texture: "paper" },
  { key: "grey", name: "Soft grey", color: "#dcdad6", texture: "linen" },
  { key: "black", name: "Black", color: "#151313", texture: "paper" },
  { key: "blush", name: "Blush", color: "#ecd3cc", texture: "paper" },
  { key: "coolblue", name: "Cool blue", color: "#d6e3ec", texture: "paper" },
  { key: "sage", name: "Sage", color: "#dce2d0", texture: "linen" },
  { key: "olive", name: "Olive", color: "#5b6146", texture: "paper" },
  { key: "plum", name: "Plum noir", color: "#3b2531", texture: "paper" },
  { key: "grid", name: "Grid paper", color: "#f4f1ea", texture: "grid" },
  { key: "dots", name: "Dotted journal", color: "#f3efe8", texture: "dots" },
  { key: "wash", name: "Watercolour", color: "#f1e9df", texture: "wash" },
  { key: "photo", name: "One of my photos", texture: "photo" }
];

// Words and affirmations by category, so every woman sees ones that fit what she chose.
window.THEMES = {
  her: { f: ["Radiant", "Magnetic", "Elegant", "Poised", "Polished", "Glowing", "Unbothered", "Effortless", "Striking", "Classy"], a: ["I am becoming her", "I move with grace and quiet confidence", "I dress for the life I am walking into", "My presence is felt before I speak", "I take up space and I belong there", "Elegance is my everyday"] },
  career: { f: ["Leadership", "Visibility", "Momentum", "Ambitious", "Voice", "Winning", "Focused", "Funded", "Promoted", "Bold", "Awarded", "Respected", "Heard", "Breakthrough", "Decisive", "Commanding", "Victory", "Executive", "Seen", "Signed", "Unstoppable", "Fearless", "Celebrated", "Sharp"], a: ["I am paid well for my brilliance", "My voice changes rooms", "Doors open for me", "I lead with clarity and courage", "I speak and people listen", "Yes comes to me easily", "My work speaks for me in rooms I am not in", "I am seen for what I bring", "I win and I keep winning", "I am the one they call", "The stage is mine", "My ideas get funded", "Promotion finds me ready", "Every room I enter gets better", "Every no makes room for a bigger yes", "Big rooms are my rooms"] },
  money: { f: ["Abundant", "Keys", "Affluent", "Drive", "Secure", "Luxury", "Prosperous", "Arrived", "Investor", "Comfort", "Generous", "Upgrade", "Rich", "Mine", "Owner", "Liquid"], a: ["Money comes to me easily and often", "I drive the car I prayed for", "Everything I touch prospers", "My keys, my name, my choice", "My income keeps growing", "I arrive in style", "I am building wealth that outlives me", "Upgrades come to me easily", "I am a good steward of great wealth", "I can afford the life I want"] },
  love: { f: ["Loved", "Forever", "Cherished", "Covenant", "Adored", "Bride", "Safe", "Union", "Chosen", "Wife", "Romance", "Blessed", "Tender", "Celebrated", "Desired"], a: ["I am loved out loud", "My love story is soft and steady", "Love finds me ready", "I am marrying my best friend", "I give and receive love freely", "Our union is blessed", "I am chosen every day", "I am celebrated and adored", "I am safe in love", "Love that stays finds me"] },
  family: { f: ["Grateful", "Nurtured", "Present", "Blessed", "Legacy", "Warmth", "Patient", "Laughter"], a: ["My home is full of peace and love", "I am raising a legacy", "There is enough of me to go round", "My family is my soft place", "We are growing together"] },
  home: { f: ["Sanctuary", "Grounded", "Settled", "Cosy", "Beauty", "Order", "Keys", "Rooted", "Nested"], a: ["My home is my sanctuary", "I live in the home I prayed for", "I hold the keys to my own space", "Everything in my space brings me peace"] },
  travel: { f: ["Expansive", "First class", "Adventure", "Jet-set", "Wanderlust", "Elevated", "Curious", "Effortless", "Alive", "Luxury", "Explorer", "Seamless", "Sunlit", "Unhurried", "Passport", "Worldly"], a: ["The world is my playground", "I travel in comfort and style", "I see the world on my own terms", "First class is my standard", "New places find me wide awake", "I go where I want, how I want", "My passport stays busy", "Ease follows me everywhere", "I collect sunsets and stories"] },
  health: { f: ["Strong", "Nourished", "Fit", "Healthy", "Energised", "Vital", "Disciplined", "Glowing", "Light", "Toned", "Balanced", "Powerful", "Fresh", "Consistent", "Whole"], a: ["I am healthy, strong and glowing", "I nourish myself well", "I move my body with love", "Good food is self-respect", "My body is my home and I honour it", "My body thanks me every day", "I show up for myself every day", "I fuel the woman I am becoming", "Strong is my standard"] },
  peace: { f: ["Rested", "Boundaries", "Calm", "Peace", "Still", "Present", "Soft", "Protected", "Unhurried", "Whole", "Restored", "Quiet", "Gentle", "Free", "Ease", "Unbothered"], a: ["Rest is part of my success", "I protect my peace", "I am allowed to slow down", "No is a full sentence", "Ease is my new normal", "I release what I cannot control", "I sleep deeply and wake rested", "Time with me is never wasted", "Peace is my priority", "I choose myself without guilt"] },
  friends: { f: ["Sisterhood", "Celebrated", "Belonging", "Laughter", "Loyal", "Community", "Fun", "Delight", "Kindred"], a: ["My circle is rich in love and ambition", "I am surrounded by women who win", "I am celebrated, not tolerated", "I attract good people everywhere I go", "We rise together"] },
  faith: { f: ["Favoured", "Grace", "Blessed", "Faithful", "Anchored", "Trust", "Light", "Covered", "Hopeful"], a: ["I am covered by grace", "What is meant for me will find me", "My steps are ordered", "I walk by faith"], christian: ["I am fearfully and wonderfully made", "God's favour surrounds me"], muslim: ["Alhamdulillah for every season", "What is written for me will reach me"]  },
  learning: { f: ["Growth", "Curious", "Wise", "Disciplined", "Capable", "Evolving", "Scholar", "Skilled", "Bright", "Graduate"], a: ["I keep my promises to myself", "I learn fast and I use it", "Every skill I build pays me back", "I am always becoming better", "My mind is my best asset"] },
};
window.THEMES.mine = window.THEMES.her;
// "More" lists are every category's words together
window.FEELINGS = []; window.AFFIRMATIONS = [];
Object.values(window.THEMES).forEach((t) => { t.f.forEach((w) => { if (!window.FEELINGS.includes(w)) window.FEELINGS.push(w); }); t.a.concat(t.christian || [], t.muslim || []).forEach((w) => { if (!window.AFFIRMATIONS.includes(w)) window.AFFIRMATIONS.push(w); }); });
// which category each word belongs to, so the board can place it beside matching photos
window.WORD_HOME = {}; Object.entries(window.THEMES).forEach(([k, t]) => { if (k === 'mine') return; t.f.concat(t.a, t.christian || [], t.muslim || []).forEach((w) => { if (!window.WORD_HOME[w]) window.WORD_HOME[w] = k; }); });
// Related themes lend photos when she picks only one or two, so her board is never thin.
window.RELATED = { her: ["travel", "peace", "money"], career: ["her", "money", "learning"], money: ["home", "travel", "her"], love: ["family", "her", "peace"], family: ["love", "home", "her"], home: ["peace", "family", "her"], travel: ["her", "peace", "money"], health: ["peace", "her", "travel"], peace: ["her", "health", "travel"], friends: ["her", "love", "travel"], faith: ["peace", "her", "family"], learning: ["career", "her", "peace"], mine: ["her", "peace", "travel"] };
