/* ==========================================================================
   PORTFOLIO CONFIG — edit this file to update your site.
   No build step needed: just save and refresh the page.
   ========================================================================== */

window.SITE = {
  name: "Rupesh Bal",
  role: "Senior HTML5 Game Developer",
  location: "Jaipur, Rajasthan",
  tagline:
    "5+ years building casino and real-time multiplayer games with Phaser 3, Cocos Creator, PixiJS and Construct: " +
    "scalable architecture, smooth Spine animation and solid real-time integration.",
  about:
    "I'm a Senior HTML5 Game Developer with 5+ years of experience developing casino and real-time multiplayer games. " +
    "I have strong hands-on expertise in Phaser 3, Cocos Creator with TypeScript, PixiJS, Construct and CreateJS. " +
    "I care about scalable game architecture, SOLID principles, real-time communication, SDK/API integration and " +
    "advanced animation workflows using Spine and spritesheets, always focused on performance, maintainability, " +
    "responsive gameplay and cross-platform delivery.",
  stats: [
    { value: "5+", label: "Years experience" },
    { value: "3", label: "Studios" },
    { value: "5", label: "Game engines" },
  ],
  skills: [
    { group: "Game Engines / Frameworks", items: ["Phaser 3", "Cocos Creator", "PixiJS", "Construct", "CreateJS"] },
    { group: "Languages / Web", items: ["JavaScript", "TypeScript", "HTML5", "CSS3"] },
    { group: "Game Systems", items: ["Scene Management", "Event Handling", "System Design", "SOLID Principles"] },
    { group: "State Machines", items: ["Animation State Machines", "Finite State Machines"] },
    { group: "Real-Time / Integration", items: ["SignalR", "Sockets", "API Integration", "iframe", "JavaScript Bridge", "SDK Integration"] },
    { group: "Animation", items: ["Spine", "Spritesheets"] },
    { group: "Other", items: ["Git", "Analytics Tracking"] },
  ],
  currentProject: {
    title: "Slot Game Engine Architecture",
    points: [
      "Building a modular slot game engine supporting Fixed Reel, Tumble and Cascading game configurations.",
      "Designing reusable engine components for reel/grid behavior, game flow, outcome presentation, win evaluation and cascade/tumble sequences.",
      "Implementing Animation State Machines and Finite State Machines to manage reel, game, animation, win and cascade states.",
      "Separating game logic, outcome data, reel/grid state, animation and presentation layers for reusable slot-game architecture.",
    ],
  },
  experience: [
    {
      company: "BR Softech Pvt. Ltd.",
      role: "Senior HTML5 Game Developer",
      period: "Apr 2025 – Present",
      location: "",
      points: [
        "Develop casino-style HTML5 games, including poker and card-based games, with a strong UI/UX focus.",
        "Implement Spine and spritesheet animation workflows for smooth, responsive visuals.",
        "Apply SOLID principles and system-design practices for scalable, maintainable game architecture.",
        "Integrated SignalR, sockets and APIs for real-time game communication.",
        "Built Animation State Machines and Finite State Machines to manage animation and game states.",
        "Handle SDK integrations for game-event detection and user interaction.",
        "Work across Phaser, Cocos Creator, PixiJS and Construct.",
      ],
    },
    {
      company: "Red Apple Technologies Pvt. Ltd.",
      role: "HTML5 Game Developer",
      period: "Apr 2023 – Jun 2025",
      location: "Kolkata",
      points: [
        "Developed interactive HTML5 games using Phaser 3 and Cocos Creator with TypeScript.",
        "Built scalable game modules with structured scene management and event handling.",
        "Implemented API, iframe, JavaScript bridge and SDK integrations for live game data flow.",
        "Developed casino games, including slot and table games, with attention to performance and timing.",
        "Integrated Spine animations, spritesheets and real-time socket communication.",
        "Added analytics tracking to monitor user behavior and improve gameplay performance.",
      ],
    },
    {
      company: "Mobzway Technologies LLP",
      role: "HTML5 Game Developer",
      period: "Jan 2022 – Mar 2023",
      location: "Jaipur",
      points: [
        "Worked on Poker, Rummy and Ludo casino table games.",
        "Implemented socket programming, API integration and in-game chat systems.",
      ],
    },
  ],
  education: "B.Tech (ECE), Arya College of Engineering, Jaipur",
  // Leave "" to hide a link
  links: {
    email: "rkrupesh1998@gmail.com",
    phone: "7877034329",
    resume: "resume.pdf",
    github: "",         // e.g. "https://github.com/yourname"
    linkedin: "",       // e.g. "https://linkedin.com/in/yourname"
  },
};

/* ==========================================================================
   GAMES — add one entry per game.

   To upload a game:
     1. Build your game (for Vite projects set `base: './'` in vite.config.js,
        then run `npm run build`).
     2. Copy the build output (the `dist` folder contents) into
        games/<your-game-folder>/   — it must contain an index.html.
     3. Put a logo image at games/<your-game-folder>/thumb.webp (portrait 676x952, same style as the others).
     4. Add an entry below with `url: "games/<your-game-folder>/index.html"`.

   Fields:
     title        (required) Game name
     genre        Used for the filter buttons (e.g. "Slot", "Hyper Casual")
     engine       Engine / framework shown on the card
     description  One or two sentences
     tags         Tech / feature chips
     thumbnail    Path or URL to a logo image (optional; a generated cover is used if empty)
     icon         Emoji shown on the generated cover when there is no thumbnail
     url          Path or URL to the playable game (empty = shows "Coming soon")
     external     true = opens the game in a new tab instead of the in-page player
                  (needed for sites that refuse to be embedded)
     source       Optional link to source code
     featured     true = shown first with a highlight
     template     true = customized purchased template (badge on the card, counted separately)
   ========================================================================== */

window.GAMES = [
  // ---------- Slot games ----------
  {
    title: "Elephant Kingdom",
    genre: "Slot",
    engine: "PixiJS",
    description: "A jungle-themed video slot with Spine-animated symbols, big-win celebrations and a free-spins feature.",
    tags: ["PixiJS", "Spine", "GSAP"],
    thumbnail: "games/elephant-kingdom/thumb.webp",
    // Auto-deployed from github.com/Rupesh-dev07/Elephant_Kingdom on every push to main
    url: "https://rupesh-dev07.github.io/Elephant_Kingdom/",
    featured: true,
  },
  {
    title: "Mayan Quest",
    genre: "Slot",
    engine: "PixiJS",
    description: "An ancient-temple adventure slot with expanding wilds and a treasure bonus round.",
    tags: ["PixiJS", "Spine", "GSAP"],
    thumbnail: "games/mayan-quest/thumb.webp",
    url: "",                             // e.g. "games/mayan-quest/index.html"
    featured: true,
  },
  {
    title: "The Grand Library",
    genre: "Slot",
    engine: "PixiJS",
    description: "A mystical library slot with book-scatter symbols and a page-turning bonus feature.",
    tags: ["PixiJS", "Spine", "GSAP"],
    thumbnail: "games/the-grand-library/thumb.webp",
    // Auto-deployed from github.com/Rupesh-dev07/TheGrandLibrary on every push to main
    url: "https://rupesh-dev07.github.io/TheGrandLibrary/",
    featured: true,
  },

  // ---------- Hyper casual games ----------
  {
    title: "Connect The Ball",
    genre: "Hyper Casual",
    engine: "Phaser 3",
    icon: "🔴",
    description: "Link matching balls across the board in this quick-thinking puzzle game.",
    tags: ["Phaser 3"],
    url: "https://www.playzhub.com/game/Connect-The-Ball",
    external: true,
  },
  {
    title: "Copter Ride",
    genre: "Hyper Casual",
    engine: "Phaser 3",
    icon: "🚁",
    description: "Tap to fly your copter past the obstacles and see how far you can go.",
    tags: ["Phaser 3"],
    url: "https://www.playzhub.com/game/Copter-Ride",
    external: true,
  },
  {
    title: "Word Search",
    genre: "Hyper Casual",
    engine: "Phaser 3",
    icon: "🔤",
    description: "Find the hidden words in the letter grid.",
    tags: ["Phaser 3"],
    url: "https://www.playzhub.com/game/Word-Search",
    external: true,
  },
  {
    title: "Merge The Block",
    genre: "Hyper Casual",
    engine: "Construct 3",
    icon: "🧱",
    description: "Slide and merge number blocks to reach the highest tile.",
    tags: ["Construct 3"],
    url: "https://www.playzhub.com/game/2048",
    external: true,
  },
  {
    title: "Candies Stripes",
    genre: "Hyper Casual",
    engine: "Construct 3",
    icon: "🍬",
    description: "A sweet, colorful candy game built for quick mobile play sessions.",
    tags: ["Construct 3"],
    url: "https://www.playzhub.com/game/Candies-Stripes",
    external: true,
  },
  {
    title: "Basketball",
    genre: "Hyper Casual",
    engine: "PixiJS",
    icon: "🏀",
    description: "Line up your shots and sink as many baskets as you can.",
    tags: ["PixiJS"],
    url: "https://basketball-pixi.netlify.app/",
  },

  // ---------- Construct games (builds in games/<slug>/) ----------
  // template: true = purchased template I customized; shown with a badge, not counted in "Games built"
  {
    title: "Angry Heroes",
    genre: "Arcade",
    engine: "Construct",
    description: "Slingshot heroes at alien invaders across 20 levels, with special powers and boss fights.",
    tags: ["Construct", "Physics"],
    thumbnail: "games/angry-heroes/thumb.webp",
    url: "games/angry-heroes/index.html",
    template: true,
  },
  {
    title: "Boat Rush",
    genre: "Arcade",
    engine: "Construct",
    description: "Race a speedboat down the river, dodging mines, shooting enemies and buying upgrades in the shop.",
    tags: ["Construct", "Endless runner"],
    thumbnail: "games/boat-rush/thumb.webp",
    url: "games/boat-rush/index.html",
    template: true,
  },
  {
    title: "Bubble Pet Saga",
    genre: "Puzzle",
    engine: "Construct",
    description: "Aim the cannon and match colored bubbles to clear the board in this classic bubble shooter.",
    tags: ["Construct", "Bubble shooter"],
    thumbnail: "games/bubble-pet-saga/thumb.webp",
    url: "games/bubble-pet-saga/index.html",
    template: true,
  },
  {
    title: "Candy Match Saga 2",
    genre: "Puzzle",
    engine: "Construct 3",
    description: "A match-3 puzzle with 120 levels, power-ups, combos and a lives system.",
    tags: ["Construct 3", "Match-3"],
    thumbnail: "games/candy-match-saga-2/thumb.webp",
    url: "games/candy-match-saga-2/index.html",
    template: true,
  },
  {
    title: "Geometry Rash",
    genre: "Arcade",
    engine: "Construct",
    description: "Jump and fly over spikes in time with the music, then unlock new skins in the shop.",
    tags: ["Construct", "Rhythm runner"],
    thumbnail: "games/geometry-rash/thumb.webp",
    url: "games/geometry-rash/index.html",
    template: true,
  },
  {
    title: "Head Soccer 2022",
    genre: "Arcade",
    engine: "Construct",
    description: "One-on-one big-head football against the CPU, with jumps, power kicks and a crowd that reacts.",
    tags: ["Construct", "Sports"],
    thumbnail: "games/head-soccer-2022/thumb.webp",
    url: "games/head-soccer-2022/index.html",
    template: true,
  },
  {
    title: "Mine Rusher",
    genre: "Hyper Casual",
    engine: "Construct",
    description: "Tap to jump between platforms deep in the mine and grab diamonds for a high score.",
    tags: ["Construct"],
    thumbnail: "games/mine-rusher/thumb.webp",
    url: "games/mine-rusher/index.html",
    template: true,
  },
  {
    title: "Monster Rush",
    genre: "Arcade",
    engine: "Construct",
    description: "Throw monsters, collect coins and spend them on upgrades in a fast arcade game.",
    tags: ["Construct"],
    thumbnail: "games/monster-rush/thumb.webp",
    url: "games/monster-rush/index.html",
    template: true,
  },
  {
    title: "Sling Tomb",
    genre: "Arcade",
    engine: "Construct",
    description: "Sling your way up a trap-filled tomb, dodging arrows and blades and unlocking new skins.",
    tags: ["Construct", "Physics"],
    thumbnail: "games/sling-tomb/thumb.webp",
    url: "games/sling-tomb/index.html",
    template: true,
  },
  {
    title: "The Rescue Rocket",
    genre: "Hyper Casual",
    engine: "Construct",
    description: "Pilot a rocket through tight caverns to rescue stranded people without crashing.",
    tags: ["Construct"],
    thumbnail: "games/the-rescue-rocket/thumb.webp",
    url: "games/the-rescue-rocket/index.html",
    template: true,
  },
];
