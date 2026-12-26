import type { IslandQuest } from "../island-quest-rules.js";

/**
 * Frost Isle's Quest, for Year 2: tonight is the Northern Lights Frost
 * Fair, but a blizzard has frozen everything up. Its questions come from
 * the Year 2 National Curriculum.
 */
export const frostIsleQuest: IslandQuest = {
  islandId: "frost-isle",
  title: "The Northern Lights Frost Fair",
  story:
    "Tonight is the Frost Fair, when everyone on Frost Isle gathers to watch the northern lights dance across the sky. But last night a great blizzard blew in and froze everything up! The ski lift is stuck, the cuckoo clock has stopped and the huskies are hungry. Pick up the things you find, talk to the people of Frost Isle, and use what is in your rucksack to get the fair ready before the lights come out.",
  trophyName: "Northern Lights Hero",
  lyingFindIds: [
    "frost-isle.ice-pick",
    "frost-isle.rock-salt",
    "frost-isle.snow-shovel",
    "frost-isle.small-hammer",
    "frost-isle.crunchy-carrot",
    "frost-isle.workshop-key",
    "frost-isle.empty-basket",
    "frost-isle.climbing-rope",
    "frost-isle.spare-battery",
    "frost-isle.empty-bottle",
  ],
  finds: [
    {
      id: "frost-isle.ice-pick",
      name: "Ice Pick",
      about: "A little pick with a sharp point, just right for chipping ice.",
      look: { shape: "pickaxe", colour: "#94a3b8", trim: "#7c3f1d" },
    },
    {
      id: "frost-isle.police-badge",
      name: "Police Badge",
      about: "A shiny silver badge with a blue star in the middle.",
      look: { shape: "badge", colour: "#cbd5e1", trim: "#1e3a8a" },
    },
    {
      id: "frost-isle.police-torch",
      name: "Police Torch",
      about: "A strong torch that shines a long, bright beam.",
      look: { shape: "torch", colour: "#1e293b", trim: "#fde047" },
    },
    {
      id: "frost-isle.rock-salt",
      name: "Bag of Rock Salt",
      about: "A bag of salty grit. Sprinkle it on ice and the ice melts.",
      look: { shape: "seed-bag", colour: "#e2e8f0", trim: "#64748b" },
    },
    {
      id: "frost-isle.fire-bell",
      name: "Fire Bell",
      about:
        "A big brass bell that clangs loudly when the fire engine sets off.",
      look: { shape: "bell", colour: "#d4a017", trim: "#dc2626" },
    },
    {
      id: "frost-isle.rubber-hose",
      name: "Rubber Hose",
      about: "A long, stretchy red hose for carrying water.",
      look: { shape: "rope", colour: "#dc2626", trim: "#7f1d1d" },
    },
    {
      id: "frost-isle.snow-shovel",
      name: "Snow Shovel",
      about: "A wide blue shovel for digging through deep snow.",
      look: { shape: "shovel", colour: "#2563eb", trim: "#78350f" },
    },
    {
      id: "frost-isle.musher-whistle",
      name: "Musher's Whistle",
      about: "A wooden whistle. Huskies come running when they hear it.",
      look: { shape: "whistle", colour: "#a16207", trim: "#0f766e" },
    },
    {
      id: "frost-isle.husky-food",
      name: "Bucket of Husky Food",
      about: "A bucket of tasty food, enough for a whole team of huskies.",
      look: { shape: "bucket", colour: "#0f766e", trim: "#a16207" },
    },
    {
      id: "frost-isle.small-hammer",
      name: "Small Hammer",
      about: "A little hammer for tap-tap-tapping.",
      look: { shape: "hammer", colour: "#9ca3af", trim: "#b45309" },
    },
    {
      id: "frost-isle.fishing-rod",
      name: "Grandpa Ole's Fishing Rod",
      about: "A bendy fishing rod with a bright red float.",
      look: { shape: "fishing-rod", colour: "#78350f", trim: "#ef4444" },
    },
    {
      id: "frost-isle.silver-fish",
      name: "Silver Fish",
      about: "A fresh, wriggly fish from under the ice.",
      look: { shape: "fish", colour: "#cbd5e1", trim: "#38bdf8" },
    },
    {
      id: "frost-isle.crunchy-carrot",
      name: "Crunchy Carrot",
      about: "A long orange carrot. It would make a perfect nose!",
      look: { shape: "carrot", colour: "#f97316", trim: "#22c55e" },
    },
    {
      id: "frost-isle.stopwatch",
      name: "Stopwatch",
      about: "A round stopwatch for timing races, right down to the second.",
      look: { shape: "clock", colour: "#db2777", trim: "#f8fafc" },
    },
    {
      id: "frost-isle.ski-lift-key",
      name: "Ski Lift Key",
      about: "A chunky key with a little snowflake on the handle.",
      look: { shape: "key", colour: "#38bdf8", trim: "#f8fafc" },
    },
    {
      id: "frost-isle.workshop-key",
      name: "Workshop Key",
      about: "An iron key with a tiny sleigh on its handle.",
      look: { shape: "key", colour: "#475569", trim: "#b91c1c" },
    },
    {
      id: "frost-isle.magnifying-glass",
      name: "Magnifying Glass",
      about: "It makes tiny things look big. Perfect for fiddly work!",
      look: { shape: "magnifier", colour: "#b8860b", trim: "#bae6fd" },
    },
    {
      id: "frost-isle.golden-cog",
      name: "Golden Cog",
      about: "A shiny cog with lots of little teeth around the edge.",
      look: { shape: "gear", colour: "#facc15", trim: "#b45309" },
    },
    {
      id: "frost-isle.empty-basket",
      name: "Empty Basket",
      about: "A woven basket with nothing inside.",
      look: { shape: "basket", colour: "#c08a4a", trim: "#7a5230" },
    },
    {
      id: "frost-isle.basket-of-snowberries",
      name: "Basket of Snowberries",
      about: "A basket full of round white berries that taste like sugar.",
      look: { shape: "basket", colour: "#c08a4a", trim: "#f8fafc" },
    },
    {
      id: "frost-isle.snowberry-cake",
      name: "Snowberry Cake",
      about: "A tall, round cake with snowberries all over the top.",
      look: { shape: "cake", colour: "#fdf2f8", trim: "#f472b6" },
    },
    {
      id: "frost-isle.climbing-rope",
      name: "Climbing Rope",
      about: "A long, strong rope for crossing tricky places.",
      look: { shape: "rope", colour: "#f59e0b", trim: "#1e3a8a" },
    },
    {
      id: "frost-isle.explorer-compass",
      name: "Explorer's Compass",
      about: "An old brass compass. Its needle always points North.",
      look: { shape: "compass", colour: "#b8860b", trim: "#dc2626" },
    },
    {
      id: "frost-isle.explorer-medal",
      name: "Explorer's Medal",
      about: "A gold medal with a polar star on the front.",
      look: { shape: "medal", colour: "#facc15", trim: "#2563eb" },
    },
    {
      id: "frost-isle.spare-battery",
      name: "Spare Battery",
      about: "A fat battery, full of power.",
      look: { shape: "battery", colour: "#16a34a", trim: "#111827" },
    },
    {
      id: "frost-isle.weather-report",
      name: "Weather Report",
      about: "A long paper roll covered in snowflake symbols and numbers.",
      look: { shape: "scroll", colour: "#f8fafc", trim: "#0ea5e9" },
    },
    {
      id: "frost-isle.robot-chip",
      name: "Robot Chip",
      about: "A little green chip with the Snow Robot's instructions on it.",
      look: { shape: "chip", colour: "#16a34a", trim: "#facc15" },
    },
    {
      id: "frost-isle.empty-bottle",
      name: "Empty Bottle",
      about: "A soft rubber bottle with a screw-on lid.",
      look: { shape: "bottle", colour: "#a78bfa", trim: "#e2e8f0" },
    },
    {
      id: "frost-isle.hot-water-bottle",
      name: "Hot Water Bottle",
      about: "A bottle full of warm water, lovely and snuggly to hold.",
      look: { shape: "bottle", colour: "#ef4444", trim: "#fde68a" },
    },
    {
      id: "frost-isle.thank-you-letter",
      name: "Thank-You Letter",
      about: "A letter from Dr Kaur, ready to post.",
      look: { shape: "letter", colour: "#fef3c7", trim: "#7c3aed" },
    },
  ],
  islanders: [
    {
      id: "frost-isle.officer-lindqvist",
      name: "Officer Lindqvist",
      role: "Police Officer",
      look: {
        skin: "#5a3825",
        hair: "#111111",
        hairStyle: "short",
        hasBeard: true,
        outfit: "uniform",
        top: "#1e3a8a",
        legs: "#0f172a",
        hat: "police-helmet",
        hatColour: "#0f172a",
        held: "none",
      },
      greeting:
        "Hello there! I'm Officer Lindqvist. I keep Frost Isle safe and help everyone cross the icy roads.",
      thanks:
        "Everyone can get to the fair safely now. You'd make a super police officer!",
    },
    {
      id: "frost-isle.firefighter-sanchez",
      name: "Firefighter Sanchez",
      role: "Firefighter",
      look: {
        skin: "#c99a6e",
        hair: "#2b1b12",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "coat",
        top: "#b45309",
        legs: "#1f2937",
        hat: "fire-helmet",
        hatColour: "#dc2626",
        held: "hose",
      },
      greeting:
        "Hi! I'm Firefighter Sanchez. I put out fires, and I help when people get stuck in the snow.",
      thanks:
        "The fire station is ready and the ice rink is smooth. Remember: never play near fires!",
    },
    {
      id: "frost-isle.dr-kaur",
      name: "Dr Kaur",
      role: "Doctor",
      look: {
        skin: "#a0694a",
        hair: "#1a1a1a",
        hairStyle: "long",
        hasBeard: false,
        outfit: "coat",
        top: "#f8fafc",
        legs: "#1e3a8a",
        hat: "headscarf",
        hatColour: "#7c3aed",
        held: "stethoscope",
      },
      greeting:
        "Hello! I'm Dr Kaur. I help people get better when they're poorly, and I keep everyone warm and well.",
      thanks:
        "My patient is warm and smiling again. Wrap up snugly and drink plenty of water!",
    },
    {
      id: "frost-isle.professor-nilsson",
      name: "Professor Nilsson",
      role: "Polar Scientist",
      look: {
        skin: "#f5d0b5",
        hair: "#e5e7eb",
        hairStyle: "curly",
        hasBeard: false,
        outfit: "coat",
        top: "#f97316",
        legs: "#334155",
        hat: "none",
        hatColour: "#000000",
        held: "clipboard",
      },
      greeting:
        "Greetings! I'm Professor Nilsson. I study snow, ice and the weather, and I can tell you when the northern lights will shine.",
      thanks:
        "My weather machine works and the Snow Robot is busy. You think like a real scientist!",
    },
    {
      id: "frost-isle.explorer-aki",
      name: "Explorer Aki",
      role: "Polar Explorer",
      look: {
        skin: "#e8c39e",
        hair: "#111827",
        hairStyle: "short",
        hasBeard: false,
        outfit: "coat",
        top: "#dc2626",
        legs: "#1f2937",
        hat: "explorer-hat",
        hatColour: "#a16207",
        held: "telescope",
      },
      greeting:
        "Hello, fellow adventurer! I'm Explorer Aki. I've trekked across the ice to the far ends of the Earth.",
      thanks:
        "You crossed the ice like a true explorer. One day you'll go on a great expedition of your own!",
    },
    {
      id: "frost-isle.grandpa-ole",
      name: "Grandpa Ole",
      role: "Ice Fisher",
      look: {
        skin: "#f2c6a0",
        hair: "#d1d5db",
        hairStyle: "bald",
        hasBeard: true,
        outfit: "coat",
        top: "#166534",
        legs: "#78350f",
        hat: "bobble-hat",
        hatColour: "#dc2626",
        held: "fishing-rod",
      },
      greeting:
        "Well, hello! I'm Grandpa Ole. I make a little hole in the ice and catch fish from the water underneath.",
      thanks:
        "The penguins are fed and my rod is back. You're a fine fisher, young one!",
    },
    {
      id: "frost-isle.coach-freya",
      name: "Coach Freya",
      role: "Ski Instructor",
      look: {
        skin: "#f7d9c4",
        hair: "#facc15",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "coat",
        top: "#db2777",
        legs: "#1e293b",
        hat: "beanie",
        hatColour: "#38bdf8",
        held: "whistle",
      },
      greeting:
        "Hey there! I'm Coach Freya. I teach everyone to ski, from tiny tots to grannies!",
      thanks:
        "The ski lift is running and the race can begin. Bend your knees and off you go!",
    },
    {
      id: "frost-isle.musher-kit",
      name: "Musher Kit",
      role: "Husky Musher",
      look: {
        skin: "#8d5524",
        hair: "#3b2a1e",
        hairStyle: "curly",
        hasBeard: false,
        outfit: "overalls",
        top: "#0f766e",
        legs: "#0f766e",
        hat: "cap",
        hatColour: "#f59e0b",
        held: "staff",
      },
      greeting:
        "Hiya! I'm Musher Kit. My team of huskies pulls my sled across the snow. Mush, mush!",
      thanks:
        "My huskies are full and happy, and their tails are wagging. Thank you, friend!",
    },
    {
      id: "frost-isle.chef-bianca",
      name: "Chef Bianca",
      role: "Chef",
      look: {
        skin: "#d8a47f",
        hair: "#7c2d12",
        hairStyle: "bun",
        hasBeard: false,
        outfit: "apron",
        top: "#f8fafc",
        legs: "#6b21a8",
        hat: "chef-hat",
        hatColour: "#ffffff",
        held: "none",
      },
      greeting:
        "Ciao! I'm Chef Bianca. I run the hot chocolate hut, and I bake the yummiest cakes on Frost Isle.",
      thanks:
        "The cake stall is full and the hot chocolate is bubbling. Have a marshmallow, you've earned it!",
    },
    {
      id: "frost-isle.mr-tock",
      name: "Mr Tock",
      role: "Clockmaker",
      look: {
        skin: "#3d2618",
        hair: "#9ca3af",
        hairStyle: "bald",
        hasBeard: true,
        outfit: "tunic",
        top: "#7c2d12",
        legs: "#1f2937",
        hat: "top-hat",
        hatColour: "#111827",
        held: "spanner",
      },
      greeting:
        "Tick-tock, hello! I'm Mr Tock. I mend clocks, big and small, in my little chalet.",
      thanks:
        "Cuckoo! The clock is ticking again, right on time. You have a clockmaker's careful fingers!",
    },
  ],
  things: [
    {
      id: "frost-isle.frozen-waterfall",
      name: "Frozen Waterfall",
      shape: "ice-block",
      colour: "#bae6fd",
      trim: "#e0f2fe",
    },
    {
      id: "frost-isle.ice-cave-door",
      name: "Ice Cave Door",
      shape: "door",
      colour: "#7dd3fc",
      trim: "#1e3a8a",
    },
    {
      id: "frost-isle.fire-station-door",
      name: "Frozen Fire Station Door",
      shape: "door",
      colour: "#dc2626",
      trim: "#e0f2fe",
    },
    {
      id: "frost-isle.ice-rink-tank",
      name: "Ice Rink Water Tank",
      shape: "well",
      colour: "#64748b",
      trim: "#38bdf8",
    },
    {
      id: "frost-isle.buried-dog-sled",
      name: "Buried Dog Sled",
      shape: "cart",
      colour: "#78350f",
      trim: "#f8fafc",
    },
    {
      id: "frost-isle.husky-pen",
      name: "Husky Pen",
      shape: "cage",
      colour: "#a16207",
      trim: "#0f766e",
    },
    {
      id: "frost-isle.fishing-hole",
      name: "Iced-Over Fishing Hole",
      shape: "ice-block",
      colour: "#93c5fd",
      trim: "#1e40af",
    },
    {
      id: "frost-isle.penguin-rock",
      name: "Penguin Rock",
      shape: "boulder",
      colour: "#475569",
      trim: "#f8fafc",
    },
    {
      id: "frost-isle.noseless-snowman",
      name: "Noseless Snowman",
      shape: "snowman",
      colour: "#f8fafc",
      trim: "#111827",
    },
    {
      id: "frost-isle.ski-lift",
      name: "Ski Lift",
      shape: "machine",
      colour: "#db2777",
      trim: "#cbd5e1",
    },
    {
      id: "frost-isle.workshop-chest",
      name: "Sleigh Workshop Chest",
      shape: "chest",
      colour: "#7c2d12",
      trim: "#475569",
    },
    {
      id: "frost-isle.cuckoo-clock-chalet",
      name: "Cuckoo Clock Chalet",
      shape: "clock-tower",
      colour: "#92400e",
      trim: "#facc15",
    },
    {
      id: "frost-isle.snowberry-bush",
      name: "Snowberry Bush",
      shape: "garden-bed",
      colour: "#14532d",
      trim: "#f8fafc",
    },
    {
      id: "frost-isle.cake-stall",
      name: "Frost Fair Cake Stall",
      shape: "cart",
      colour: "#f472b6",
      trim: "#f8fafc",
    },
    {
      id: "frost-isle.broken-ice-bridge",
      name: "Broken Ice Bridge",
      shape: "broken-bridge",
      colour: "#bfdbfe",
      trim: "#78350f",
    },
    {
      id: "frost-isle.explorers-statue",
      name: "Explorers' Statue",
      shape: "statue",
      colour: "#d6d3d1",
      trim: "#facc15",
    },
    {
      id: "frost-isle.weather-station",
      name: "Weather Station",
      shape: "machine",
      colour: "#f97316",
      trim: "#0ea5e9",
    },
    {
      id: "frost-isle.snow-robot",
      name: "Snow Robot",
      shape: "robot",
      colour: "#cbd5e1",
      trim: "#16a34a",
    },
    {
      id: "frost-isle.hot-spring",
      name: "Steaming Hot Spring",
      shape: "fountain",
      colour: "#94a3b8",
      trim: "#5eead4",
    },
    {
      id: "frost-isle.snowy-postbox",
      name: "Snowy Postbox",
      shape: "mailbox",
      colour: "#b91c1c",
      trim: "#f8fafc",
    },
  ],
  puzzles: [
    {
      id: "frost-isle.chip-the-waterfall",
      title: "Chip at the frozen waterfall",
      at: { kind: "thing", id: "frost-isle.frozen-waterfall" },
      needs: "frost-isle.ice-pick",
      gives: "frost-isle.police-badge",
      ask: "The waterfall has frozen into a giant wall of ice. Something silver is stuck inside it.",
      hintBy: "frost-isle.explorer-aki",
      hint: "You can't melt a whole waterfall, but you could chip away at it. Keep a look out for an ice pick!",
      solved:
        "Chip, chip, crack! A chunk of ice falls away, and out drops a shiny police badge.",
    },
    {
      id: "frost-isle.badge-for-officer-lindqvist",
      title: "Help Officer Lindqvist",
      at: { kind: "islander", id: "frost-isle.officer-lindqvist" },
      needs: "frost-isle.police-badge",
      gives: "frost-isle.police-torch",
      ask: "I slipped on the ice and my badge went flying! Without it, nobody knows I'm here to help them cross the icy roads.",
      hintBy: "frost-isle.officer-lindqvist",
      hint: "I was by the waterfall when I slipped. I think my badge got frozen into the ice!",
      solved:
        '"My badge! Thank you! Please take my torch. The ice cave is very dark, and you\'ll need it in there."',
    },
    {
      id: "frost-isle.light-the-ice-cave",
      title: "Light up the ice cave",
      at: { kind: "thing", id: "frost-isle.ice-cave-door" },
      needs: "frost-isle.police-torch",
      ask: "The door of an ice cave. Inside it's pitch black, and a sign says: FROST FAIR LANTERNS STORED HERE.",
      hintBy: "frost-isle.professor-nilsson",
      hint: "Nobody can find the fair's lanterns in that dark cave. Officer Lindqvist carries a bright torch.",
      solved:
        "You shine the torch inside and the icy walls sparkle like diamonds. There are the fair's lanterns!",
      question: {
        prompt:
          "Frost Isle is icy cold, like the lands near the North Pole. Where are the coldest places on Earth?",
        choices: [
          "Near the North and South Poles",
          "Near the Equator",
          "In a hot, sandy desert",
        ],
        answer: 0,
        whyRight:
          "The Poles are at the very top and bottom of the Earth. The Sun's rays are weak there, so it stays icy cold.",
        whyNot:
          "The Equator is the line around the middle of the Earth, where it is hot. A hot, sandy desert gets lots of strong sunshine.",
        curriculumLink:
          "Year 2 Geography: identify the location of hot and cold areas of the world in relation to the Equator and the North and South Poles",
      },
    },
    {
      id: "frost-isle.melt-the-fire-station-door",
      title: "Unfreeze the fire station door",
      at: { kind: "thing", id: "frost-isle.fire-station-door" },
      needs: "frost-isle.rock-salt",
      gives: "frost-isle.fire-bell",
      ask: "The big red fire station door is frozen shut. Thick ice covers the handle.",
      hintBy: "frost-isle.grandpa-ole",
      hint: "When my path gets icy, I sprinkle rock salt on it. Salt makes ice melt away!",
      solved:
        "You sprinkle the salt and the ice melts, drip, drip, drip. The door swings open, and there is the brass fire bell.",
    },
    {
      id: "frost-isle.bell-for-firefighter-sanchez",
      title: "Help Firefighter Sanchez",
      at: { kind: "islander", id: "frost-isle.firefighter-sanchez" },
      needs: "frost-isle.fire-bell",
      gives: "frost-isle.rubber-hose",
      ask: "My fire bell is stuck inside the fire station, and the door is frozen solid! I ring it so everyone knows the fire engine is coming.",
      hintBy: "frost-isle.firefighter-sanchez",
      hint: "The fire station door is covered in ice. Something salty would melt it.",
      solved:
        "Clang, clang! \"That's my bell! Here, take this spare rubber hose. The ice rink's water tank needs a new one.\"",
    },
    {
      id: "frost-isle.mend-the-rink-tank",
      title: "Mend the ice rink's water tank",
      at: { kind: "thing", id: "frost-isle.ice-rink-tank" },
      needs: "frost-isle.rubber-hose",
      ask: "This tank floods the ice rink to make it smooth for skating. But its old hose has split.",
      hintBy: "frost-isle.chef-bianca",
      hint: "The ice rink is all bumpy! The tank needs a new hose. Firefighter Sanchez always has spare hoses.",
      solved:
        "You stretch the rubber hose over the pipe. Whoosh! Water spreads out and freezes into a smooth, shiny rink.",
      question: {
        prompt:
          "The rubber hose stretches to fit over the pipe. Which of these can you stretch?",
        choices: ["A rubber band", "A glass jar", "A stone"],
        answer: 0,
        whyRight:
          "Rubber is a stretchy material. You can pull a rubber band longer, and it springs back when you let go.",
        whyNot:
          "Glass is hard and stiff, so a jar would break if you bent it. A stone is hard too, and pulling it does not change its shape.",
        curriculumLink:
          "Year 2 Science: find out how the shapes of solid objects made from some materials can be changed by squashing, bending, twisting and stretching",
      },
    },
    {
      id: "frost-isle.dig-out-the-sled",
      title: "Dig out the buried dog sled",
      at: { kind: "thing", id: "frost-isle.buried-dog-sled" },
      needs: "frost-isle.snow-shovel",
      gives: "frost-isle.musher-whistle",
      ask: "Only the very tip of a dog sled is poking out of a huge snowdrift.",
      hintBy: "frost-isle.coach-freya",
      hint: "That sled is buried under a mountain of snow. You'll need a shovel to dig it out!",
      solved:
        "Dig, dig, dig! Out comes the sled, and tied to its handle is a wooden musher's whistle.",
    },
    {
      id: "frost-isle.whistle-for-musher-kit",
      title: "Help Musher Kit",
      at: { kind: "islander", id: "frost-isle.musher-kit" },
      needs: "frost-isle.musher-whistle",
      gives: "frost-isle.husky-food",
      ask: "My huskies ran off in the blizzard! They always come home when I blow my whistle, but it's lost with my sled.",
      hintBy: "frost-isle.musher-kit",
      hint: "My whistle is tied to my sled, and the sled is buried in a snowdrift. Find a shovel!",
      solved:
        'Peep! The huskies come bounding home. "Hooray! Please take this bucket of food to their pen. They\'re starving!"',
    },
    {
      id: "frost-isle.feed-the-huskies",
      title: "Feed the hungry huskies",
      at: { kind: "thing", id: "frost-isle.husky-pen" },
      needs: "frost-isle.husky-food",
      ask: "A pen full of fluffy huskies. Their bowls are empty and they're howling for their dinner.",
      hintBy: "frost-isle.dr-kaur",
      hint: "Those poor huskies need their dinner. Musher Kit keeps their food.",
      solved:
        "You fill every bowl. The huskies gobble it up, lap up their water and roll in the snow.",
      question: {
        prompt:
          "Which three things do all animals, including humans, need to stay alive?",
        choices: [
          "Water, food and air",
          "Toys, hats and books",
          "Sweets, snow and music",
        ],
        answer: 0,
        whyRight:
          "All animals must drink, eat and breathe. Without water, food and air, their bodies would stop working.",
        whyNot:
          "Toys, hats, books and music are nice to have, but we can live without them. Sweets and snow are not things every animal needs.",
        curriculumLink:
          "Year 2 Science: find out about and describe the basic needs of animals, including humans, for survival (water, food and air)",
      },
    },
    {
      id: "frost-isle.crack-the-fishing-hole",
      title: "Crack open the fishing hole",
      at: { kind: "thing", id: "frost-isle.fishing-hole" },
      needs: "frost-isle.small-hammer",
      gives: "frost-isle.fishing-rod",
      ask: "A fishing hole in the ice has frozen over. A fishing rod is stuck fast in it.",
      hintBy: "frost-isle.musher-kit",
      hint: "The ice over that fishing hole is thin. A few taps with a little hammer would crack it.",
      solved:
        "Tap, tap, crack! The thin ice breaks and you pull out a fishing rod with a red float.",
    },
    {
      id: "frost-isle.rod-for-grandpa-ole",
      title: "Help Grandpa Ole",
      at: { kind: "islander", id: "frost-isle.grandpa-ole" },
      needs: "frost-isle.fishing-rod",
      gives: "frost-isle.silver-fish",
      ask: "I left my fishing rod in the ice hole overnight, and now it's frozen in! I promised the penguins a fish supper.",
      hintBy: "frost-isle.grandpa-ole",
      hint: "My rod is stuck in my frozen fishing hole. The ice is thin, so a little hammer would free it.",
      solved:
        'Grandpa Ole casts his line and, plop, catches a fish straight away. "Take it to the penguins, would you?"',
    },
    {
      id: "frost-isle.fish-for-the-penguins",
      title: "Give the penguins their supper",
      at: { kind: "thing", id: "frost-isle.penguin-rock" },
      needs: "frost-isle.silver-fish",
      ask: "A big rock covered in penguins. They flap their flippers and squawk hungrily.",
      hintBy: "frost-isle.explorer-aki",
      hint: "Penguins love to eat fish. Grandpa Ole will catch one, if he can get his fishing rod back.",
      solved:
        "The penguins waddle over and share the fish. Then they slide down the rock on their tummies. Wheee!",
      question: {
        prompt:
          "Penguins are suited to living in cold, icy places. Which of these animals also lives in a cold, icy habitat?",
        choices: ["A polar bear", "A camel", "A parrot"],
        answer: 0,
        whyRight:
          "A habitat is the place where an animal lives. Polar bears live in the icy Arctic, and their thick fur and fat keep them warm.",
        whyNot:
          "A camel is suited to hot, dry deserts. Most parrots live in warm places, such as rainforests.",
        curriculumLink:
          "Year 2 Science: identify that most living things live in habitats to which they are suited and describe how different habitats provide for the basic needs of different kinds of animals and plants",
      },
    },
    {
      id: "frost-isle.nose-for-the-snowman",
      title: "Give the snowman a nose",
      at: { kind: "thing", id: "frost-isle.noseless-snowman" },
      needs: "frost-isle.crunchy-carrot",
      gives: "frost-isle.stopwatch",
      ask: "A snowman with coal eyes and a big smile, but no nose. Something pink is tucked in its twiggy hand.",
      hintBy: "frost-isle.chef-bianca",
      hint: "Every snowman needs a nose, and a carrot makes the best one!",
      solved:
        "You push the carrot in for a nose. The snowman seems to wink, and drops a pink stopwatch into your hand.",
    },
    {
      id: "frost-isle.stopwatch-for-coach-freya",
      title: "Help Coach Freya",
      at: { kind: "islander", id: "frost-isle.coach-freya" },
      needs: "frost-isle.stopwatch",
      gives: "frost-isle.ski-lift-key",
      ask: "I can't start the Frost Fair ski race without my stopwatch! The children built a snowman this morning. Did it walk off with it?",
      hintBy: "frost-isle.coach-freya",
      hint: "I think the snowman is holding my stopwatch. It might give it back if you finish its face!",
      solved:
        "\"My stopwatch! Ready, steady, ski! Here's the key to the ski lift. Let's get everyone up the slope.\"",
    },
    {
      id: "frost-isle.start-the-ski-lift",
      title: "Start the ski lift",
      at: { kind: "thing", id: "frost-isle.ski-lift" },
      needs: "frost-isle.ski-lift-key",
      ask: "A line of pink chairs hanging from a cable, all still. The keyhole on the control box is empty.",
      hintBy: "frost-isle.mr-tock",
      hint: "The ski lift won't start without its key. Coach Freya looks after it.",
      solved:
        "You turn the key, the motor hums, and the chairs swing up the snowy slope one after another.",
      question: {
        prompt:
          "Each chair on the ski lift holds 5 people. How many people can ride on 3 chairs?",
        choices: ["15", "8", "10"],
        answer: 0,
        whyRight:
          "There are 3 chairs with 5 people on each. Count in fives: 5, 10, 15. So 3 times 5 is 15.",
        whyNot:
          "8 is what you get if you add 3 and 5. 10 people would fill only 2 chairs, so one chair was missed out.",
        curriculumLink:
          "Year 2 Maths: recall and use multiplication and division facts for the 2, 5 and 10 multiplication tables",
      },
    },
    {
      id: "frost-isle.open-the-workshop-chest",
      title: "Open the sleigh workshop chest",
      at: { kind: "thing", id: "frost-isle.workshop-chest" },
      needs: "frost-isle.workshop-key",
      gives: "frost-isle.magnifying-glass",
      ask: "A heavy wooden chest from the sleigh workshop. Its iron lock has a little sleigh on it.",
      hintBy: "frost-isle.officer-lindqvist",
      hint: "That chest is full of tools. It opens with the workshop key, which has a sleigh on its handle.",
      solved:
        "Click! The lid creaks open. Among the tools and paint pots is a brass magnifying glass.",
    },
    {
      id: "frost-isle.glass-for-mr-tock",
      title: "Help Mr Tock the clockmaker",
      at: { kind: "islander", id: "frost-isle.mr-tock" },
      needs: "frost-isle.magnifying-glass",
      gives: "frost-isle.golden-cog",
      ask: "Oh, tick-tock trouble! I lent my magnifying glass to the sleigh workshop, and now it's locked away. I can't see the tiny cogs without it!",
      hintBy: "frost-isle.mr-tock",
      hint: "My magnifying glass is locked in the sleigh workshop's chest. You'll need the workshop key.",
      solved:
        'Mr Tock peers through the glass and fixes a cog in a jiffy. "Done! Take this golden cog to the cuckoo clock."',
    },
    {
      id: "frost-isle.mend-the-cuckoo-clock",
      title: "Mend the cuckoo clock",
      at: { kind: "thing", id: "frost-isle.cuckoo-clock-chalet" },
      needs: "frost-isle.golden-cog",
      ask: "A wooden chalet with a giant clock on the front. Its hands have stopped and the cuckoo is silent.",
      hintBy: "frost-isle.coach-freya",
      hint: "The cuckoo clock is missing a golden cog. Mr Tock the clockmaker makes them.",
      solved:
        "You slot in the cog. Tick, tock, tick... the hands move again, and out pops the cuckoo. Cuckoo!",
      question: {
        prompt:
          "The short hand is just past 3 and the long hand points to 4. What time does the cuckoo clock show?",
        choices: ["Twenty past 3", "Four o'clock", "Quarter to 4"],
        answer: 0,
        whyRight:
          "Each number on the clock is 5 minutes for the long hand. At 4 it shows 5, 10, 15, 20 minutes past. The short hand is just past 3, so it is twenty past 3.",
        whyNot:
          "At four o'clock, the short hand points to 4 and the long hand to 12. At quarter to 4, the long hand points to 9.",
        curriculumLink:
          "Year 2 Maths: tell and write the time to five minutes, including quarter past/to the hour and draw the hands on a clock face to show these times",
      },
    },
    {
      id: "frost-isle.pick-the-snowberries",
      title: "Pick snowberries from the bush",
      at: { kind: "thing", id: "frost-isle.snowberry-bush" },
      needs: "frost-isle.empty-basket",
      gives: "frost-isle.basket-of-snowberries",
      ask: "A frosty green bush, heavy with round white berries.",
      hintBy: "frost-isle.dr-kaur",
      hint: "Snowberries are delicious, but there are far too many to carry in your hands. Find a basket!",
      solved:
        "You pick and pick until the basket is full to the top with sweet snowberries.",
    },
    {
      id: "frost-isle.berries-for-chef-bianca",
      title: "Help Chef Bianca",
      at: { kind: "islander", id: "frost-isle.chef-bianca" },
      needs: "frost-isle.basket-of-snowberries",
      gives: "frost-isle.snowberry-cake",
      ask: "Mamma mia! I'm baking my famous snowberry cake for the fair, but I haven't got a single snowberry!",
      hintBy: "frost-isle.chef-bianca",
      hint: "Snowberries grow on a frosty bush. Bring me a whole basketful, please!",
      solved:
        'Chef Bianca mixes, bakes and decorates. "Bellissimo! Please take my cake to the cake stall."',
    },
    {
      id: "frost-isle.fill-the-cake-stall",
      title: "Fill the cake stall",
      at: { kind: "thing", id: "frost-isle.cake-stall" },
      needs: "frost-isle.snowberry-cake",
      ask: "A pink cake stall with a sign saying FROST FAIR CAKES. The plates are all empty.",
      hintBy: "frost-isle.firefighter-sanchez",
      hint: "A Frost Fair without cake? No way! Chef Bianca can bake one, if she has some snowberries.",
      solved:
        "You put the cake on the stall and cut it into 4 equal pieces. Everyone cheers!",
      question: {
        prompt:
          "The cake is cut into 4 equal pieces. What fraction of the cake is one piece?",
        choices: ["One quarter (1/4)", "One half (1/2)", "One third (1/3)"],
        answer: 0,
        whyRight:
          "The cake has 4 equal pieces and you are looking at 1 of them. One out of 4 equal parts is called a quarter.",
        whyNot:
          "One half is 1 of 2 equal parts, so it would be a bigger piece. One third is 1 of 3 equal parts.",
        curriculumLink:
          "Year 2 Maths: recognise, find, name and write fractions 1/3, 1/4, 2/4 and 3/4 of a length, shape, set of objects or quantity",
      },
    },
    {
      id: "frost-isle.mend-the-ice-bridge",
      title: "Mend the broken ice bridge",
      at: { kind: "thing", id: "frost-isle.broken-ice-bridge" },
      needs: "frost-isle.climbing-rope",
      gives: "frost-isle.explorer-compass",
      ask: "An ice bridge with a big gap in the middle. On the other side, something brass glints in the snow.",
      hintBy: "frost-isle.professor-nilsson",
      hint: "Explorers cross gaps in the ice with a strong rope. Look out for one!",
      solved:
        "You tie the rope tight across the gap and carefully cross. In the snow lies an old brass compass.",
    },
    {
      id: "frost-isle.compass-for-explorer-aki",
      title: "Help Explorer Aki",
      at: { kind: "islander", id: "frost-isle.explorer-aki" },
      needs: "frost-isle.explorer-compass",
      gives: "frost-isle.explorer-medal",
      ask: "I dropped my compass when the ice bridge cracked! An explorer is lost without a compass.",
      hintBy: "frost-isle.explorer-aki",
      hint: "My compass is on the far side of the broken ice bridge. Mend the gap with a rope to reach it.",
      solved:
        '"My trusty compass! Take this medal. It belongs on the Explorers\' Statue, so everyone remembers the brave explorers."',
    },
    {
      id: "frost-isle.medal-for-the-statue",
      title: "Put the medal on the statue",
      at: { kind: "thing", id: "frost-isle.explorers-statue" },
      needs: "frost-isle.explorer-medal",
      ask: "A stone statue of an explorer in a fur hood. There's an empty space on its coat for a medal.",
      hintBy: "frost-isle.officer-lindqvist",
      hint: "The statue's medal went missing years ago. Explorer Aki looks after it now.",
      solved:
        "You pin the medal on the statue's coat. It shines in the snowy light. Hip, hip, hooray!",
      question: {
        prompt:
          "The statue is of Matthew Henson, a brave explorer. In 1909 he was one of the first people to reach which place?",
        choices: ["The North Pole", "The Moon", "The top of a volcano"],
        answer: 0,
        whyRight:
          "Matthew Henson explored the icy Arctic with Robert Peary. In 1909 their team travelled by sledge to reach the North Pole.",
        whyNot:
          "Nobody walked on the Moon until 1969, which was 60 years later. Henson was famous for exploring ice and snow, not for climbing volcanoes.",
        curriculumLink:
          "Year 2 History: the lives of significant individuals in the past who have contributed to national and international achievements, such as the polar explorer Matthew Henson",
      },
    },
    {
      id: "frost-isle.power-the-weather-station",
      title: "Power up the weather station",
      at: { kind: "thing", id: "frost-isle.weather-station" },
      needs: "frost-isle.spare-battery",
      gives: "frost-isle.weather-report",
      ask: "A weather station with spinning cups and a paper printer. Its battery box is empty.",
      hintBy: "frost-isle.firefighter-sanchez",
      hint: "The weather station has gone flat. Find a spare battery to give it some power.",
      solved:
        "You click the battery in. The station beeps, whirrs and prints out a long weather report.",
    },
    {
      id: "frost-isle.report-for-professor-nilsson",
      title: "Help Professor Nilsson",
      at: { kind: "islander", id: "frost-isle.professor-nilsson" },
      needs: "frost-isle.weather-report",
      gives: "frost-isle.robot-chip",
      ask: "I need to know if the sky will be clear tonight for the northern lights, but my weather station has run out of power!",
      hintBy: "frost-isle.professor-nilsson",
      hint: "My weather station needs a battery. Once it has power, it will print a weather report.",
      solved:
        '"Clear skies tonight! The lights will shine! Take this chip. It tells my Snow Robot how to clear the paths."',
    },
    {
      id: "frost-isle.program-the-snow-robot",
      title: "Program the Snow Robot",
      at: { kind: "thing", id: "frost-isle.snow-robot" },
      needs: "frost-isle.robot-chip",
      ask: "A friendly robot with a snowplough on the front. Its screen says: NO INSTRUCTIONS. PLEASE INSERT CHIP.",
      hintBy: "frost-isle.musher-kit",
      hint: "The Snow Robot doesn't know what to do. Professor Nilsson writes its instructions on a chip.",
      solved:
        "You slot the chip in. The robot reads its steps one by one and clears every path for the fair. Beep boop!",
      question: {
        prompt:
          "The Snow Robot follows an algorithm to clear the paths. What is an algorithm?",
        choices: [
          "A set of clear steps to follow in order",
          "A kind of snowflake",
          "A noise a robot makes",
        ],
        answer: 0,
        whyRight:
          "An algorithm is a list of clear steps in the right order. The robot follows each step to get its job done.",
        whyNot:
          "A snowflake is a tiny piece of ice that falls from the sky. A robot may beep, but a noise does not tell it what steps to follow.",
        curriculumLink:
          "Year 2 Computing: understand what algorithms are, how they are implemented as programs on digital devices, and that programs execute by following precise and unambiguous instructions",
      },
    },
    {
      id: "frost-isle.fill-the-bottle",
      title: "Fill the bottle at the hot spring",
      at: { kind: "thing", id: "frost-isle.hot-spring" },
      needs: "frost-isle.empty-bottle",
      gives: "frost-isle.hot-water-bottle",
      ask: "A pool of warm water, bubbling and steaming in the snow.",
      hintBy: "frost-isle.mr-tock",
      hint: "The hot spring stays warm even in a blizzard. Bring an empty bottle and fill it up!",
      solved:
        "You fill the bottle with warm water and screw the lid on tight. Now it's a cosy hot water bottle!",
    },
    {
      id: "frost-isle.bottle-for-dr-kaur",
      title: "Help Dr Kaur",
      at: { kind: "islander", id: "frost-isle.dr-kaur" },
      needs: "frost-isle.hot-water-bottle",
      gives: "frost-isle.thank-you-letter",
      ask: "My patient got caught in the blizzard and is shivering all over. They need something warm to cuddle, quickly!",
      hintBy: "frost-isle.dr-kaur",
      hint: "A hot water bottle would warm my patient up. The hot spring is lovely and warm.",
      solved:
        'Soon the patient is warm and smiling. "Thank you! I\'ve written a letter to say so. Could you post it for me?"',
    },
    {
      id: "frost-isle.post-the-letter",
      title: "Post Dr Kaur's letter",
      at: { kind: "thing", id: "frost-isle.snowy-postbox" },
      needs: "frost-isle.thank-you-letter",
      ask: "A red postbox wearing a hat of snow. Its slot is waiting for a letter.",
      hintBy: "frost-isle.grandpa-ole",
      hint: "Dr Kaur has written a thank-you letter. Help her patient and she'll ask you to post it.",
      solved:
        'You pop the letter in the postbox. Before it drops, you read the last line: "Thank you for being so kind!"',
      question: {
        prompt: "Add the suffix -ful to the word help. Which word do you make?",
        choices: ["helpful", "helpless", "helping"],
        answer: 0,
        whyRight:
          "A suffix is a group of letters added to the end of a word. Put help and -ful together and you get helpful, which means giving help.",
        whyNot:
          "Helpless ends with the suffix -less, which means without. Helping ends with the suffix -ing.",
        curriculumLink:
          "Year 2 English: add suffixes to spell longer words, including -ment, -ness, -ful, -less and -ly",
      },
    },
  ],
};
