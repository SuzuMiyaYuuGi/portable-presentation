// Curated palette alternates per style. Each keeps the template's light/dark polarity
// so hard-coded contrast assumptions in the style CSS stay valid.
// Keys: a1 accent, a2 secondary, a3 tertiary, bg0 page, bg1 surface, ink text, muted secondary text.
export const paletteCatalog = {
  consulting: {
    "navy-orange": { a1: "#1d4f91", a2: "#e3621a", a3: "#102a4c", bg0: "#f5f6f8", bg1: "#ffffff", ink: "#13263f", muted: "#4a5a6e" },
    "graphite-coral": { a1: "#2f5d73", a2: "#d1495b", a3: "#1f2a33", bg0: "#f6f5f2", bg1: "#ffffff", ink: "#1d262d", muted: "#4f5a61" },
    "plum-gold": { a1: "#6a2c7d", a2: "#c08a1e", a3: "#2c1838", bg0: "#f7f5f8", bg1: "#ffffff", ink: "#24172b", muted: "#5a4e60" },
  },
  modern: {
    emerald: { a1: "#0f8a5f", a2: "#0f2a22", a3: "#f4a261", bg0: "#f1f4ef", bg1: "#ffffff", ink: "#10201a", muted: "#4f6259" },
    crimson: { a1: "#c1121f", a2: "#1a1a1a", a3: "#f5b700", bg0: "#f5f1ec", bg1: "#ffffff", ink: "#1a1a1a", muted: "#5c5650" },
    graphite: { a1: "#ff6b35", a2: "#22252b", a3: "#2e86de", bg0: "#ecedef", bg1: "#ffffff", ink: "#1d2025", muted: "#5a5f68" },
  },
  classic: {
    "navy-gold": { a1: "#13233f", a2: "#9b2335", a3: "#b48a3a", bg0: "#eee7d8", bg1: "#f8f3e8", ink: "#172139", muted: "#625d55" },
    "forest-brass": { a1: "#2f5d3a", a2: "#3a2a1c", a3: "#b08d3c", bg0: "#ede8da", bg1: "#f8f4ea", ink: "#1f2a1f", muted: "#5d5c4e" },
    "plum-ivory": { a1: "#5b2a4a", a2: "#1f2b3f", a3: "#a88a4d", bg0: "#efe9df", bg1: "#f9f5ee", ink: "#241b2a", muted: "#625a60" },
  },
  fantasy: {
    twilight: { a1: "#c9a5ff", a2: "#5fb4d8", a3: "#f2c14e", bg0: "#120b24", bg1: "#1d1436", ink: "#f3ecff", muted: "#bdb3d3" },
    ember: { a1: "#ff9d3b", a2: "#d84a5a", a3: "#f2e28a", bg0: "#1d0d0a", bg1: "#2e1712", ink: "#fbeadb", muted: "#d2b5a4" },
    frost: { a1: "#9fe3ff", a2: "#d8b75b", a3: "#ffffff", bg0: "#08131f", bg1: "#102233", ink: "#eef8ff", muted: "#b6c8d6" },
  },
  futuristic: {
    "magenta-grid": { a1: "#ff3ea5", a2: "#49d6ff", a3: "#ffe9f6", bg0: "#07030c", bg1: "#120a1c", ink: "#f7e9ff", muted: "#b39bc4" },
    acid: { a1: "#b8ff3c", a2: "#ff8a00", a3: "#f2fff0", bg0: "#05090a", bg1: "#0c1413", ink: "#ecfbe9", muted: "#98ad9a" },
    ice: { a1: "#7ad7ff", a2: "#ffffff", a3: "#c7f0ff", bg0: "#0a1220", bg1: "#111c2e", ink: "#eaf3ff", muted: "#93a6c0" },
  },
  editorial: {
    "ink-blue": { a1: "#1d4ed8", a2: "#111111", a3: "#777777", bg0: "#f6f7fa", bg1: "#ffffff", ink: "#111111", muted: "#565656" },
    olive: { a1: "#5c6b1f", a2: "#1b1b14", a3: "#8a8a7a", bg0: "#f7f6ef", bg1: "#ffffff", ink: "#171712", muted: "#55564a" },
    burgundy: { a1: "#7a1e2e", a2: "#1a1416", a3: "#857a7c", bg0: "#f9f5f3", bg1: "#ffffff", ink: "#1a1416", muted: "#5a5052" },
  },
  brutalist: {
    "blood-white": { a1: "#e32b22", a2: "#111111", a3: "#1557ff", bg0: "#f4f4f0", bg1: "#f4f4f0", ink: "#111111", muted: "#292929" },
    "cyan-shock": { a1: "#111111", a2: "#e32b22", a3: "#ff2f92", bg0: "#38e0ff", bg1: "#38e0ff", ink: "#111111", muted: "#1c2a2d" },
    "lime-riot": { a1: "#6a1bff", a2: "#111111", a3: "#ff3d00", bg0: "#c8ff2f", bg1: "#c8ff2f", ink: "#111111", muted: "#2a3010" },
  },
  cartoon: {
    "aqua-pop": { a1: "#00b4d8", a2: "#ff6b00", a3: "#ffe600", bg0: "#e8fbff", bg1: "#ffffff", ink: "#111827", muted: "#384152" },
    "grape-soda": { a1: "#8a2be2", a2: "#ff3d71", a3: "#3ddc97", bg0: "#f6efff", bg1: "#ffffff", ink: "#1c1233", muted: "#463a5c" },
    "hero-red": { a1: "#e3170a", a2: "#1649ff", a3: "#ffd52a", bg0: "#fff1ef", bg1: "#ffffff", ink: "#111827", muted: "#384152" },
  },
  anime: {
    "sakura-night": { a1: "#ff8fb1", a2: "#4b3bff", a3: "#ffd166", bg0: "#f2f0ff", bg1: "#ffffff", ink: "#171533", muted: "#4f4c6e" },
    "cyber-mint": { a1: "#19d3a2", a2: "#ff5f87", a3: "#7ad3ff", bg0: "#eefcf7", bg1: "#ffffff", ink: "#10262a", muted: "#3f5f63" },
    "sunset-run": { a1: "#ff7a1a", a2: "#6a2cff", a3: "#ffd23f", bg0: "#fff4ec", bg1: "#ffffff", ink: "#241a33", muted: "#57506b" },
  },
  retro: {
    "mint-diner": { a1: "#2a9d8f", a2: "#e76f51", a3: "#f4a261", bg0: "#e9f0dc", bg1: "#f4f7e8", ink: "#2b3a2a", muted: "#5a6b56" },
    "mustard-teal": { a1: "#d9a400", a2: "#1d5c63", a3: "#c8472e", bg0: "#f2e3b8", bg1: "#f8ecc9", ink: "#3a2d1a", muted: "#6b5a3f" },
    seventies: { a1: "#b5451b", a2: "#5b3a29", a3: "#d8a03b", bg0: "#e5c79a", bg1: "#f0dbb2", ink: "#3a2416", muted: "#6b4a35" },
  },
  formal: {
    "charcoal-gold": { a1: "#2b2f38", a2: "#7a1c2c", a3: "#b28b45", bg0: "#f4f4f4", bg1: "#ffffff", ink: "#1c1f26", muted: "#565a63" },
    "forest-executive": { a1: "#1f4d3a", a2: "#7a2e2e", a3: "#a68b4e", bg0: "#f3f5f2", bg1: "#ffffff", ink: "#182420", muted: "#4f5c56" },
    "midnight-silver": { a1: "#0f1f3a", a2: "#4a5568", a3: "#8c9bb0", bg0: "#f2f4f8", bg1: "#ffffff", ink: "#121a2b", muted: "#4c5566" },
  },
  civic: {
    "state-green": { a1: "#1f5a3d", a2: "#8b1e2d", a3: "#c5a15a", bg0: "#ede9dc", bg1: "#faf8ef", ink: "#1b2a22", muted: "#5b6459" },
    "federal-slate": { a1: "#2f4a68", a2: "#a8352e", a3: "#b89b62", bg0: "#ecebe6", bg1: "#f9f8f4", ink: "#1e2733", muted: "#59616c" },
    "royal-maroon": { a1: "#6b1f2b", a2: "#1f3f72", a3: "#c5a15a", bg0: "#f0e9e0", bg1: "#fbf7f1", ink: "#2a1c1f", muted: "#665458" },
  },
  playful: {
    citrus: { a1: "#ff8c1a", a2: "#16a34a", a3: "#0ea5e9", bg0: "#fffbe6", bg1: "#ffffff", ink: "#27233f", muted: "#5d5873" },
    bubblegum: { a1: "#ff4fa3", a2: "#5b5bff", a3: "#ffd400", bg0: "#fff0f7", bg1: "#ffffff", ink: "#2a1f3a", muted: "#5f5473" },
    "ocean-party": { a1: "#0891b2", a2: "#f97316", a3: "#a3e635", bg0: "#eefbff", bg1: "#ffffff", ink: "#1e2a3a", muted: "#526375" },
  },
  ancient: {
    terracotta: { a1: "#a3432b", a2: "#2f4550", a3: "#c79b3b", bg0: "#d9c4a2", bg1: "#e6d5b3", ink: "#2e2418", muted: "#5f4d38" },
    lapis: { a1: "#24518f", a2: "#8a5a1e", a3: "#b4762d", bg0: "#d2c6a6", bg1: "#e2d8bd", ink: "#262a33", muted: "#545a66" },
    basalt: { a1: "#6b6b63", a2: "#8c3a2c", a3: "#b89a52", bg0: "#c9c3b3", bg1: "#d9d4c5", ink: "#262521", muted: "#55524a" },
  },
  heritage: {
    "oxblood-sage": { a1: "#6e2b2b", a2: "#4f5f4b", a3: "#9a743e", bg0: "#dccdb0", bg1: "#ece2cd", ink: "#2f2a24", muted: "#645a4d" },
    "navy-ledger": { a1: "#2b3d5c", a2: "#7d3948", a3: "#8f7a4c", bg0: "#d7d0bd", bg1: "#e9e4d5", ink: "#262b34", muted: "#5b5e66" },
    "bottle-green": { a1: "#2f4a3a", a2: "#7a3b2f", a3: "#a5884a", bg0: "#d8cdae", bg1: "#e9dfc6", ink: "#2b2f27", muted: "#5f6255" },
  },
  deepsea: {
    kelp: { a1: "#7de38a", a2: "#2fb5c9", a3: "#eafff0", bg0: "#03130f", bg1: "#072520", ink: "#e8fff2", muted: "#9fc8b4" },
    "magma-vent": { a1: "#ff7a45", a2: "#43e6d8", a3: "#ffe3c9", bg0: "#0a0912", bg1: "#161426", ink: "#fff3ea", muted: "#c3b3ad" },
    moonlit: { a1: "#9fb8ff", a2: "#e3e8ff", a3: "#6fd6ff", bg0: "#050a1c", bg1: "#0d1a3a", ink: "#ecf1ff", muted: "#a4b0cf" },
  },
  forest: {
    autumn: { a1: "#f2a33a", a2: "#7a2f1c", a3: "#e8d27a", bg0: "#2b1a10", bg1: "#3c2617", ink: "#f7ecdc", muted: "#cdb9a5" },
    "pine-mist": { a1: "#8fd3c4", a2: "#1f4d42", a3: "#d9e2b5", bg0: "#0f2a26", bg1: "#163a34", ink: "#eef7f2", muted: "#b5c9c1" },
    wildflower: { a1: "#e07ab0", a2: "#2c5a3c", a3: "#f2d16b", bg0: "#142a1e", bg1: "#1d3a29", ink: "#f5f0e6", muted: "#c3c4ad" },
  },
  urban: {
    "safety-yellow": { a1: "#ffcc00", a2: "#1b1d1f", a3: "#ff5a1f", bg0: "#c9cbc8", bg1: "#e6e7e2", ink: "#161719", muted: "#45494b" },
    "transit-blue": { a1: "#0057ff", a2: "#1b1d1f", a3: "#ff3b3b", bg0: "#c5c8cc", bg1: "#e3e5e8", ink: "#15171a", muted: "#454a50" },
    "magenta-tag": { a1: "#e6007e", a2: "#1b1d1f", a3: "#00d1b2", bg0: "#c2c4c4", bg1: "#e1e2df", ink: "#161719", muted: "#45494b" },
  },
  sky: {
    dawn: { a1: "#f47558", a2: "#1769e0", a3: "#f6bf45", bg0: "#ffe9dd", bg1: "#fff8f4", ink: "#3a2a2a", muted: "#7a5f5a" },
    storm: { a1: "#3b5b8c", a2: "#f2a541", a3: "#9fb8d6", bg0: "#dfe6ef", bg1: "#f5f8fb", ink: "#1c2836", muted: "#566476" },
    "high-noon": { a1: "#0ea5e9", a2: "#f59e0b", a3: "#ffffff", bg0: "#e0f4ff", bg1: "#ffffff", ink: "#0f2a3a", muted: "#4a6a7a" },
  },
  hightech: {
    "signal-red": { a1: "#e11d48", a2: "#0f172a", a3: "#f59e0b", bg0: "#f1f3f6", bg1: "#ffffff", ink: "#111725", muted: "#566074" },
    "circuit-green": { a1: "#0d9488", a2: "#1e3a8a", a3: "#f97316", bg0: "#eef3f1", bg1: "#ffffff", ink: "#10201f", muted: "#4f6462" },
    "lab-blue": { a1: "#2563eb", a2: "#111827", a3: "#22d3ee", bg0: "#edf1f8", bg1: "#ffffff", ink: "#111725", muted: "#566074" },
  },
  mist: {
    lagoon: { a1: "#0e7c86", a2: "#0f1f24", a3: "#7cd6c8", bg0: "#f6fafa", bg1: "#ffffff", ink: "#0f1f24", muted: "#45585c" },
    sunrise: { a1: "#d9480f", a2: "#1f1410", a3: "#ffb37a", bg0: "#fdf8f5", bg1: "#ffffff", ink: "#1f1410", muted: "#5c4b44" },
    lilac: { a1: "#7048e8", a2: "#17122b", a3: "#e599f7", bg0: "#f9f8fd", bg1: "#ffffff", ink: "#17122b", muted: "#544e66" },
  },
  megatype: {
    midnight: { a1: "#ffd23f", a2: "#e8eefc", a3: "#ff6b6b", bg0: "#0b1530", bg1: "#14204a", ink: "#f2f5ff", muted: "#c9d2ea" },
    "black-red": { a1: "#ff4d3d", a2: "#f2f2f2", a3: "#ffd23f", bg0: "#0d0d0d", bg1: "#1a1a1a", ink: "#f5f5f5", muted: "#cfcfcf" },
    "forest-lime": { a1: "#c6f36b", a2: "#eef5e6", a3: "#ffb547", bg0: "#10291d", bg1: "#183826", ink: "#f2f8ee", muted: "#c8d8c4" },
  },
  blush: {
    sage: { a1: "#55704f", a2: "#2c3329", a3: "#b9a36f", bg0: "#e9ede4", bg1: "#f6f8f2", ink: "#2c3329", muted: "#4d5849" },
    sand: { a1: "#8a5a2b", a2: "#3a2c20", a3: "#c9a46c", bg0: "#f1e8dc", bg1: "#faf5ee", ink: "#3a2c20", muted: "#6a5a4b" },
    lavender: { a1: "#6c4f8f", a2: "#2e2638", a3: "#b8a0c8", bg0: "#ece6f2", bg1: "#f8f5fb", ink: "#2e2638", muted: "#5f566b" },
  },
  geometric: {
    navy: { a1: "#1d3fbf", a2: "#d62839", a3: "#a9b8ec", bg0: "#ffffff", bg1: "#f3f4f7", ink: "#0b1f3a", muted: "#3d4759" },
    teal: { a1: "#0b7a75", a2: "#14213d", a3: "#9fd8d3", bg0: "#ffffff", bg1: "#f2f6f6", ink: "#14213d", muted: "#4a5568" },
    orange: { a1: "#d9560b", a2: "#1c1c28", a3: "#f7b98f", bg0: "#ffffff", bg1: "#f6f4f2", ink: "#1c1c28", muted: "#55535e" },
  },
  acid: {
    "hot-pink": { a1: "#c2185b", a2: "#111111", a3: "#6c2bd9", bg0: "#ffd6ec", bg1: "#fff0f8", ink: "#111111", muted: "#3a1d2b" },
    "aqua-grape": { a1: "#5b21b6", a2: "#111111", a3: "#ff5fa2", bg0: "#7df0e0", bg1: "#e3fffb", ink: "#111111", muted: "#16312d" },
    "orange-blue": { a1: "#1d3fd6", a2: "#111111", a3: "#ff5fa2", bg0: "#ffb547", bg1: "#fff1d9", ink: "#111111", muted: "#3a2a10" },
  },
  bento: {
    graphite: { a1: "#3f3f46", a2: "#18181b", a3: "#f97316", bg0: "#e9e9eb", bg1: "#ffffff", ink: "#18181b", muted: "#52525b" },
    mint: { a1: "#0f7b5f", a2: "#14201b", a3: "#f59e0b", bg0: "#e8eeea", bg1: "#ffffff", ink: "#14201b", muted: "#4d5c55" },
    coral: { a1: "#d9480f", a2: "#1f1a17", a3: "#2f5bea", bg0: "#efebe6", bg1: "#ffffff", ink: "#1f1a17", muted: "#59514b" },
  },
  frontier: {
    "mint-signal": { a1: "#00ffa2", a2: "#191919", a3: "#ff1aac", bg0: "#e8e8e4", bg1: "#f6f6f3", ink: "#191919", muted: "#46474c" },
    "hazard-orange": { a1: "#ff9a1f", a2: "#1b1b1d", a3: "#1f8fd6", bg0: "#ebe8e3", bg1: "#f8f6f2", ink: "#1b1b1d", muted: "#4a4742" },
    "cold-steel": { a1: "#7fe3ff", a2: "#15202b", a3: "#e0c800", bg0: "#e3e7ea", bg1: "#f4f6f7", ink: "#15202b", muted: "#47525c" },
  },
};
