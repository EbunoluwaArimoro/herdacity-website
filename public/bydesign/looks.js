// Looks: each is a whole visual world modelled on the Harvest 26 boards.
// Palettes: bg (collage background), bgPaper (scrapbook background), papers for cards, dark and accent strips,
// light and ink for text, line for line art, leaf for botanicals, tape for masking tape.
window.LOOKS = {
  pink: {
    name: "Pink", feel: "Hot pink, black and white",
    palettes: [{ name: "Hot pink", bg: "#e5126b", bgPaper: "#e5126b", cream: "#fff4f8", taupe: "#ffd1e3", grey: "#f3e8ec", white: "#ffffff", sticky: "#ffe066", dark: "#161616", accent: "#161616", light: "#ffffff", ink: "#161616", line: "#ffffff", leaf: "#ffc2da", tape: "#ffd1e3" }],
    grade: { bwShare: 0.55, contrast: 0.08, desat: 0.1 },
    doodle: ["#ffffff"], comps: ["collage"], compWeights: [1],
    cards: ["whiteCond", "creamSerif", "darkItalic", "taupeCaps"], strips: ["darkSerif", "label", "whiteSerif", "accentCaps"],
    titles: ["poster", "editorial"], frames: { white: 0.45, polaroid: 0.1 }, pins: 0.2, tape: 0.3, art: 0.8
  },
  cobalt: {
    name: "Cobalt", feel: "Cobalt blue and sunshine",
    palettes: [{ name: "Cobalt", bg: "#1f3fbf", bgPaper: "#1f3fbf", cream: "#f7f3ea", taupe: "#dfe6ff", grey: "#eef0f7", white: "#ffffff", sticky: "#ffcc33", dark: "#0d1a4f", accent: "#ffcc33", light: "#ffffff", ink: "#111111", line: "#ffffff", leaf: "#9db4ff", tape: "#f2e6c9" }],
    grade: { bwShare: 0.35, contrast: 0.06 },
    doodle: ["#ffffff"], comps: ["booth"], compWeights: [1],
    cards: ["sticky", "creamSerif", "whiteCond", "greyType"], strips: ["accentCaps", "label", "whiteSerif", "tornBold"],
    titles: ["script"], frames: { white: 0.4, polaroid: 0.2 }, pins: 0.2, tape: 0.4, art: 0.8
  },
  emerald: {
    name: "Emerald", feel: "Deep green, cream and gold",
    palettes: [{ name: "Emerald", bg: "#0f5c45", bgPaper: "#0f5c45", cream: "#f6f0e2", taupe: "#e6dcc3", grey: "#ece7dc", white: "#fbf8f1", sticky: "#efe2c2", dark: "#08342a", accent: "#d9b45b", light: "#f6f0e2", ink: "#1b1b1b", line: "#d9b45b", leaf: "#7fb39a", tape: "#efe2c2" }],
    grade: { warm: 0.08, bwShare: 0.2, desat: 0.08 },
    doodle: ["#f6f0e2"], comps: ["arches"], compWeights: [1],
    cards: ["creamSerif", "taupeCaps", "greyType", "scriptCard"], strips: ["accentItalic", "whiteSerif", "tornBold"],
    titles: ["editorial"], frames: { white: 0.3, polaroid: 0 }, pins: 0, tape: 0.2, art: 1
  },
  cherry: {
    name: "Cherry", feel: "Cherry red and cream",
    palettes: [{ name: "Cherry", bg: "#b3122e", bgPaper: "#b3122e", cream: "#fff5ee", taupe: "#f5d9c9", grey: "#f1e6e2", white: "#ffffff", sticky: "#ffd6dc", dark: "#2a0a10", accent: "#2a0a10", light: "#fff5ee", ink: "#1c1414", line: "#fff5ee", leaf: "#ff9aa9", tape: "#f5d9c9" }],
    grade: { bwShare: 0.45, contrast: 0.06, warm: 0.05 },
    doodle: ["#fff5ee"], comps: ["scrapbook"], compWeights: [1],
    cards: ["creamSerif", "lined", "whiteCond", "greyType"], strips: ["darkSerif", "whiteSerif", "label", "tape"],
    titles: ["script"], frames: { white: 0.5, polaroid: 0.4 }, pins: 0.2, tape: 0.5, art: 1
  },
  sunshine: {
    name: "Sunshine", feel: "Sunny yellow and bold black",
    palettes: [{ name: "Sunshine", bg: "#f7c531", bgPaper: "#f7c531", cream: "#fffaf0", taupe: "#fde9a8", grey: "#f4efe2", white: "#ffffff", sticky: "#ffffff", dark: "#1d1d1d", accent: "#d9532b", light: "#ffffff", ink: "#1d1d1d", line: "#1d1d1d", leaf: "#5e8c4a", tape: "#fff3c4" }],
    grade: { warm: 0.08, sat: 0.05, bwShare: 0.25 },
    doodle: ["#1d1d1d"], comps: ["collage"], compWeights: [1],
    cards: ["whiteCond", "creamSerif", "sticky", "darkItalic"], strips: ["darkSerif", "accentCaps", "label", "tornBold"],
    titles: ["poster", "harvest"], frames: { white: 0.4, polaroid: 0.1 }, pins: 0.3, tape: 0.3, art: 0.8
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
  { key: "pink-agenda", name: "Pink Agenda", feel: "Hot pink with black and white", look: "pink", comp: "collage", pal: 0 },
  { key: "cover-girl", name: "Cover Girl", feel: "Your own magazine cover", look: "midnight", comp: "cover", pal: 0 },
  { key: "cobalt-club", name: "Cobalt Club", feel: "Photo strips on cobalt blue", look: "cobalt", comp: "booth", pal: 0 },
  { key: "emerald-city", name: "Emerald City", feel: "Arches on deep green and gold", look: "emerald", comp: "arches", pal: 0 },
  { key: "cherry-on-top", name: "Cherry on Top", feel: "Polaroids on cherry red", look: "cherry", comp: "scrapbook", pal: 0 },
  { key: "golden-hour", name: "Golden Hour", feel: "Sunny yellow, bold black type", look: "sunshine", comp: "collage", pal: 0 },
  { key: "black-card", name: "Black Card", feel: "Black, gold and after-dark glamour", look: "midnight", comp: "collage", pal: 0 },
  { key: "soft-life", name: "Soft Life Era", feel: "Blush, cream and slow mornings", look: "softlife", comp: "scrapbook", pal: 0 },
  { key: "corner-office", name: "Corner Office", feel: "Crisp white, black ink, clean lines", look: "gallery", comp: "masonry", pal: 0 },
  { key: "owambe", name: "Owambe", feel: "Terracotta, cobalt and big joy", look: "lagospop", comp: "booth", pal: 0 },
  { key: "front-page", name: "Front Page", feel: "Bold headline, big colour photo", look: "gallery", comp: "cover", pal: 1 },
  { key: "kraft-journal", name: "Kraft Journal", feel: "Brown paper, tape and typewriter", look: "harvest", comp: "scrapbook", pal: 2, bg: "kraft" }
];

// Backgrounds she can choose. "look" keeps the look's own colour.
window.BACKGROUNDS = [
  { key: "look", name: "Match my look" },
  { key: "espresso", name: "Espresso", color: "#4a3527", texture: "paper" },
  { key: "cream", name: "Cream paper", color: "#ece4d8", texture: "paper" },
  { key: "kraft", name: "Kraft", color: "#b8987a", texture: "kraft" },
  { key: "linen", name: "Linen", color: "#e9e3d8", texture: "linen" },
  { key: "stripes", name: "Striped paper", color: "#e6ddd1", texture: "stripes" },
  { key: "hotpink", name: "Hot pink", color: "#e5126b", texture: "paper" },
  { key: "cobalt", name: "Cobalt", color: "#1f3fbf", texture: "paper" },
  { key: "emerald", name: "Emerald", color: "#0f5c45", texture: "paper" },
  { key: "cherry", name: "Cherry", color: "#b3122e", texture: "paper" },
  { key: "sunshine", name: "Sunshine", color: "#f7c531", texture: "paper" },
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
