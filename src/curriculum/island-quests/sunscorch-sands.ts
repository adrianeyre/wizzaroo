import type { IslandQuest } from "../island-quest-rules.js";

/**
 * Sunscorch Sands' Quest, for Year 3: a sandstorm has muddled the
 * Island and buried the way into Pharaoh Nefer-Ra's tomb, where the
 * golden Sun Crown lies hidden. Its questions come from the Year 3
 * National Curriculum.
 */
export const sunscorchSandsQuest: IslandQuest = {
  islandId: "sunscorch-sands",
  title: "The Secret of the Sun Crown",
  story:
    "Long ago, Pharaoh Nefer-Ra hid her golden Sun Crown deep inside a pyramid on Sunscorch Sands. Now a great sandstorm has blown the whole Island into a muddle! The oasis has dried up, the camels have wandered off and the way into the tomb is buried under sand. Pick up the things you find, help the people of Sunscorch Sands, and use what is in your rucksack to uncover the secret of the Sun Crown.",
  trophyName: "Sun Crown Explorer",
  lyingFindIds: [
    "sunscorch-sands.sturdy-shovel",
    "sunscorch-sands.digging-brush",
    "sunscorch-sands.pickaxe",
    "sunscorch-sands.brass-gear",
    "sunscorch-sands.bunch-of-carrots",
    "sunscorch-sands.empty-jar",
    "sunscorch-sands.coil-of-rope",
    "sunscorch-sands.spanner",
    "sunscorch-sands.magnifying-glass",
    "sunscorch-sands.flat-battery",
  ],
  finds: [
    {
      id: "sunscorch-sands.sturdy-shovel",
      name: "Sturdy Shovel",
      about: "A strong shovel with a wooden handle. Perfect for moving sand.",
      look: { shape: "shovel", colour: "#9ca3af", trim: "#8a5a2b" },
    },
    {
      id: "sunscorch-sands.tomb-map",
      name: "Map of the Tomb",
      about: "An old map showing the secret tunnels inside the pyramid.",
      look: { shape: "map", colour: "#e9d5a1", trim: "#b45309" },
    },
    {
      id: "sunscorch-sands.scarab-key",
      name: "Scarab Key",
      about: "A golden key shaped like a scarab beetle, with blue wings.",
      look: { shape: "key", colour: "#eab308", trim: "#1d4ed8" },
    },
    {
      id: "sunscorch-sands.digging-brush",
      name: "Digging Brush",
      about:
        "A soft brush that archaeologists use to sweep dust off old things.",
      look: { shape: "paintbrush", colour: "#a16207", trim: "#fef3c7" },
    },
    {
      id: "sunscorch-sands.ammonite-fossil",
      name: "Ammonite Fossil",
      about:
        "A curly stone shell. It was a sea creature millions of years ago!",
      look: { shape: "fossil", colour: "#a8a29e", trim: "#78716c" },
    },
    {
      id: "sunscorch-sands.case-key",
      name: "Display Case Key",
      about: "A small brass key with a tag that says MUSEUM.",
      look: { shape: "key", colour: "#d4a017", trim: "#166534" },
    },
    {
      id: "sunscorch-sands.pickaxe",
      name: "Pickaxe",
      about: "A heavy pickaxe for breaking up rocks.",
      look: { shape: "pickaxe", colour: "#6b7280", trim: "#92400e" },
    },
    {
      id: "sunscorch-sands.desert-rose",
      name: "Desert Rose Crystal",
      about: "A sandy crystal shaped just like the petals of a rose.",
      look: { shape: "crystal", colour: "#e7b98a", trim: "#fde4cf" },
    },
    {
      id: "sunscorch-sands.full-watering-can",
      name: "Full Watering Can",
      about: "A watering can brimming with cool water from the oasis.",
      look: { shape: "watering-can", colour: "#0d9488", trim: "#7dd3fc" },
    },
    {
      id: "sunscorch-sands.brass-gear",
      name: "Brass Gear",
      about: "A shiny cog with lots of little teeth around its edge.",
      look: { shape: "gear", colour: "#b8860b", trim: "#fde68a" },
    },
    {
      id: "sunscorch-sands.star-chart",
      name: "Star Chart",
      about: "A rolled-up chart of the night sky, dotted with silver stars.",
      look: { shape: "scroll", colour: "#1e1b4b", trim: "#e5e7eb" },
    },
    {
      id: "sunscorch-sands.sundial-plate",
      name: "Sundial Plate",
      about:
        "A round brass plate marked with the hours, with a pointer in the middle.",
      look: { shape: "clock", colour: "#ca8a04", trim: "#78350f" },
    },
    {
      id: "sunscorch-sands.bunch-of-carrots",
      name: "Bunch of Carrots",
      about: "Crunchy orange carrots with leafy green tops.",
      look: { shape: "carrot", colour: "#f97316", trim: "#22c55e" },
    },
    {
      id: "sunscorch-sands.camel-bell",
      name: "Camel Bell",
      about: "A big copper bell that the leading camel wears around its neck.",
      look: { shape: "bell", colour: "#b45309", trim: "#dc2626" },
    },
    {
      id: "sunscorch-sands.caravan-whistle",
      name: "Caravan Whistle",
      about: "A wooden whistle that tells the camels it is time to set off.",
      look: { shape: "whistle", colour: "#a16207", trim: "#facc15" },
    },
    {
      id: "sunscorch-sands.empty-jar",
      name: "Empty Jar",
      about: "A clean clay jar with a little lid.",
      look: { shape: "jar", colour: "#c2703d", trim: "#f5deb3" },
    },
    {
      id: "sunscorch-sands.jar-of-honey",
      name: "Jar of Desert Honey",
      about: "Golden honey made by bees in the date palms.",
      look: { shape: "jar", colour: "#f59e0b", trim: "#fde68a" },
    },
    {
      id: "sunscorch-sands.clock-tower-key",
      name: "Clock Tower Key",
      about: "A long iron key for winding up a big clock.",
      look: { shape: "key", colour: "#475569", trim: "#ea580c" },
    },
    {
      id: "sunscorch-sands.coil-of-rope",
      name: "Coil of Rope",
      about: "A long rope made of twisted palm fibres.",
      look: { shape: "rope", colour: "#c8a165", trim: "#8a6a3a" },
    },
    {
      id: "sunscorch-sands.brass-compass",
      name: "Brass Compass",
      about: "A compass with all eight points marked around its face.",
      look: { shape: "compass", colour: "#b8860b", trim: "#dc2626" },
    },
    {
      id: "sunscorch-sands.lamp-oil",
      name: "Bottle of Lamp Oil",
      about: "A glass bottle of oil to keep a lamp burning all night.",
      look: { shape: "bottle", colour: "#fbbf24", trim: "#78350f" },
    },
    {
      id: "sunscorch-sands.spanner",
      name: "Spanner",
      about: "A metal spanner for loosening stiff bolts.",
      look: { shape: "spanner", colour: "#9ca3af", trim: "#2563eb" },
    },
    {
      id: "sunscorch-sands.sun-cream",
      name: "Bottle of Sun Cream",
      about: "Thick white sun cream to stop skin getting burnt.",
      look: { shape: "potion", colour: "#fef9c3", trim: "#f97316" },
    },
    {
      id: "sunscorch-sands.dinosaur-bone",
      name: "Giant Dinosaur Bone",
      about: "An enormous leg bone, far too big to belong to a person!",
      look: { shape: "bone", colour: "#e7e5e4", trim: "#a8a29e" },
    },
    {
      id: "sunscorch-sands.magnifying-glass",
      name: "Magnifying Glass",
      about: "A round lens that makes tiny things look big.",
      look: { shape: "magnifier", colour: "#bae6fd", trim: "#1f2937" },
    },
    {
      id: "sunscorch-sands.riddle-scroll",
      name: "Sphinx's Riddle Scroll",
      about: "A papyrus scroll with a riddle written in tiny letters.",
      look: { shape: "scroll", colour: "#f5e6c4", trim: "#7c2d12" },
    },
    {
      id: "sunscorch-sands.gate-pass-badge",
      name: "Gate Pass Badge",
      about: "A police badge that says TRUSTED HELPER.",
      look: { shape: "badge", colour: "#1e3a8a", trim: "#facc15" },
    },
    {
      id: "sunscorch-sands.flat-battery",
      name: "Flat Battery",
      about: "A big battery with no power left in it at all.",
      look: { shape: "battery", colour: "#6b7280", trim: "#ef4444" },
    },
    {
      id: "sunscorch-sands.charged-battery",
      name: "Charged Battery",
      about: "A battery bursting with power from the Sun.",
      look: { shape: "battery", colour: "#16a34a", trim: "#fde047" },
    },
    {
      id: "sunscorch-sands.rescue-torch",
      name: "Rescue Torch",
      about: "A bright torch for seeing into dark places.",
      look: { shape: "torch", colour: "#dc2626", trim: "#fef08a" },
    },
  ],
  islanders: [
    {
      id: "sunscorch-sands.officer-farouk",
      name: "Officer Farouk",
      role: "Police Officer",
      look: {
        skin: "#5a3825",
        hair: "#111111",
        hairStyle: "short",
        hasBeard: false,
        outfit: "uniform",
        top: "#1e3a8a",
        legs: "#1e293b",
        hat: "police-helmet",
        hatColour: "#1e293b",
        held: "whistle",
      },
      greeting:
        "Hello there! I'm Officer Farouk. I keep Sunscorch Sands safe, and I love solving a good mystery.",
      thanks:
        "Mystery solved, and the Sphinx Gate is open again. You'd make a brilliant detective!",
    },
    {
      id: "sunscorch-sands.paramedic-ruiz",
      name: "Paramedic Ruiz",
      role: "Paramedic",
      look: {
        skin: "#c68a5e",
        hair: "#2b1b12",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "uniform",
        top: "#15803d",
        legs: "#14532d",
        hat: "cap",
        hatColour: "#15803d",
        held: "none",
      },
      greeting:
        "Hi! I'm Paramedic Ruiz. I drive the desert rescue buggy and help anyone who gets hurt or lost.",
      thanks:
        "The meerkat pup is safe and sound. Remember: in the desert, always drink plenty of water!",
    },
    {
      id: "sunscorch-sands.dr-osei",
      name: "Dr Osei",
      role: "Doctor",
      look: {
        skin: "#6b4430",
        hair: "#1a1a1a",
        hairStyle: "bald",
        hasBeard: true,
        outfit: "coat",
        top: "#f8fafc",
        legs: "#334155",
        hat: "none",
        hatColour: "#000000",
        held: "stethoscope",
      },
      greeting:
        "Good day! I'm Dr Osei. I run the little clinic by the oasis and help poorly people get better.",
      thanks:
        "Everyone is safe from sunburn now. Wear a hat, find some shade and keep your bones strong!",
    },
    {
      id: "sunscorch-sands.professor-khan",
      name: "Professor Khan",
      role: "Archaeologist",
      look: {
        skin: "#b07a52",
        hair: "#2b2b2b",
        hairStyle: "bun",
        hasBeard: false,
        outfit: "tunic",
        top: "#a3895b",
        legs: "#5c4a32",
        hat: "explorer-hat",
        hatColour: "#c2a36b",
        held: "spade",
      },
      greeting:
        "Ah, an explorer! I'm Professor Khan, the archaeologist. I dig up old things to learn how people lived long ago.",
      thanks:
        "The Sun Crown has seen daylight for the first time in thousands of years. What an adventure, partner!",
    },
    {
      id: "sunscorch-sands.yusuf",
      name: "Yusuf",
      role: "Camel Keeper",
      look: {
        skin: "#8a5a3c",
        hair: "#1f1a17",
        hairStyle: "short",
        hasBeard: true,
        outfit: "robe",
        top: "#f5f0e1",
        legs: "#d6cfc0",
        hat: "headscarf",
        hatColour: "#dc2626",
        held: "staff",
      },
      greeting:
        "Peace be with you, friend! I'm Yusuf. I look after the camels and lead the caravans across the sand.",
      thanks:
        "The caravan is on its way, and every camel is happy. You'd make a fine camel keeper!",
    },
    {
      id: "sunscorch-sands.zara",
      name: "Zara",
      role: "Spice Trader",
      look: {
        skin: "#d9a679",
        hair: "#3b2416",
        hairStyle: "long",
        hasBeard: false,
        outfit: "dress",
        top: "#ea580c",
        legs: "#9a3412",
        hat: "headscarf",
        hatColour: "#7c3aed",
        held: "basket",
      },
      greeting:
        "Welcome to my stall! I'm Zara. I sell cinnamon, cumin and saffron, the best spices on the Island.",
      thanks:
        "The market clock is ticking and my honey cakes are selling fast. Thank you, my clever friend!",
    },
    {
      id: "sunscorch-sands.mr-amari",
      name: "Mr Amari",
      role: "Museum Curator",
      look: {
        skin: "#e0b48c",
        hair: "#9ca3af",
        hairStyle: "short",
        hasBeard: true,
        outfit: "coat",
        top: "#166534",
        legs: "#1f2937",
        hat: "beret",
        hatColour: "#7f1d1d",
        held: "book",
      },
      greeting:
        "Hello, hello! I'm Mr Amari. I look after the Desert Museum and all the treasures inside it.",
      thanks:
        "The museum is full of wonders again. Do come back and visit whenever you like!",
    },
    {
      id: "sunscorch-sands.captain-nia",
      name: "Captain Nia",
      role: "Felucca Captain",
      look: {
        skin: "#3d2618",
        hair: "#111111",
        hairStyle: "curly",
        hasBeard: false,
        outfit: "coat",
        top: "#0e7490",
        legs: "#1f2937",
        hat: "captain-hat",
        hatColour: "#f8fafc",
        held: "lantern",
      },
      greeting:
        "Ahoy there! I'm Captain Nia. I sail my felucca up and down the great river with its big white sail.",
      thanks:
        "The river beacon shines and my felucca is safe. Fair winds to you, shipmate!",
    },
    {
      id: "sunscorch-sands.ms-rocha",
      name: "Ms Rocha",
      role: "Geologist",
      look: {
        skin: "#f2cfae",
        hair: "#b91c1c",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "overalls",
        top: "#ca8a04",
        legs: "#a16207",
        hat: "hard-hat",
        hatColour: "#f97316",
        held: "clipboard",
      },
      greeting:
        "Hiya! I'm Ms Rocha, the geologist. I study rocks, crystals and the soil under our feet.",
      thanks:
        "The oasis is flowing and the cactus garden is blooming. You rock!",
    },
    {
      id: "sunscorch-sands.kenji",
      name: "Kenji",
      role: "Astronomer",
      look: {
        skin: "#f0cfa6",
        hair: "#111111",
        hairStyle: "short",
        hasBeard: false,
        outfit: "robe",
        top: "#1e1b4b",
        legs: "#312e81",
        hat: "beanie",
        hatColour: "#4338ca",
        held: "telescope",
      },
      greeting:
        "Hello, star-spotter! I'm Kenji, the astronomer. I study the Sun, the Moon and the stars.",
      thanks:
        "The sundial tells the time again. Remember: never, ever look straight at the Sun. It can hurt your eyes!",
    },
  ],
  things: [
    {
      id: "sunscorch-sands.sand-drift",
      name: "Great Sand Drift",
      shape: "boulder",
      colour: "#e9c46a",
      trim: "#c08a3e",
    },
    {
      id: "sunscorch-sands.tomb-door",
      name: "Pyramid Tomb Door",
      shape: "door",
      colour: "#c9a66b",
      trim: "#eab308",
    },
    {
      id: "sunscorch-sands.fossil-rock",
      name: "Fossil Dig",
      shape: "boulder",
      colour: "#a8a29e",
      trim: "#d6b370",
    },
    {
      id: "sunscorch-sands.display-case",
      name: "Museum Display Case",
      shape: "pedestal",
      colour: "#f8fafc",
      trim: "#166534",
    },
    {
      id: "sunscorch-sands.oasis-spring",
      name: "Dried-up Oasis Spring",
      shape: "fountain",
      colour: "#b9a37e",
      trim: "#38bdf8",
    },
    {
      id: "sunscorch-sands.cactus-garden",
      name: "Cactus Garden",
      shape: "garden-bed",
      colour: "#d4a373",
      trim: "#4d7c0f",
    },
    {
      id: "sunscorch-sands.star-machine",
      name: "Rusty Star Machine",
      shape: "machine",
      colour: "#312e81",
      trim: "#b8860b",
    },
    {
      id: "sunscorch-sands.sundial",
      name: "Sundial Pedestal",
      shape: "pedestal",
      colour: "#d6c7a1",
      trim: "#ca8a04",
    },
    {
      id: "sunscorch-sands.camel-pen",
      name: "Camel Pen",
      shape: "cage",
      colour: "#a16207",
      trim: "#e9c46a",
    },
    {
      id: "sunscorch-sands.caravan-cart",
      name: "Caravan Cart",
      shape: "cart",
      colour: "#92400e",
      trim: "#dc2626",
    },
    {
      id: "sunscorch-sands.palm-beehive",
      name: "Date Palm Beehive",
      shape: "beehive",
      colour: "#f5d76e",
      trim: "#65a30d",
    },
    {
      id: "sunscorch-sands.market-clock",
      name: "Market Clock Tower",
      shape: "clock-tower",
      colour: "#e7c9a0",
      trim: "#7c3aed",
    },
    {
      id: "sunscorch-sands.felucca",
      name: "Drifting Felucca",
      shape: "boat",
      colour: "#8b5a2b",
      trim: "#f8fafc",
    },
    {
      id: "sunscorch-sands.river-beacon",
      name: "River Beacon",
      shape: "beacon",
      colour: "#0e7490",
      trim: "#fde047",
    },
    {
      id: "sunscorch-sands.clinic-cupboard",
      name: "Stuck Clinic Cupboard",
      shape: "safe",
      colour: "#e5e7eb",
      trim: "#dc2626",
    },
    {
      id: "sunscorch-sands.dinosaur-skeleton",
      name: "Dinosaur Skeleton",
      shape: "statue",
      colour: "#e7e5e4",
      trim: "#78716c",
    },
    {
      id: "sunscorch-sands.sphinx",
      name: "Great Sphinx",
      shape: "statue",
      colour: "#d9b779",
      trim: "#1d4ed8",
    },
    {
      id: "sunscorch-sands.sphinx-gate",
      name: "Sphinx Gate",
      shape: "gate",
      colour: "#b45309",
      trim: "#eab308",
    },
    {
      id: "sunscorch-sands.solar-panel",
      name: "Solar Farm Panel",
      shape: "machine",
      colour: "#1e40af",
      trim: "#93c5fd",
    },
    {
      id: "sunscorch-sands.meerkat-burrow",
      name: "Meerkat Burrow",
      shape: "well",
      colour: "#c08a3e",
      trim: "#5c4033",
    },
  ],
  puzzles: [
    {
      id: "sunscorch-sands.dig-the-sand-drift",
      title: "Dig through the sand drift",
      at: { kind: "thing", id: "sunscorch-sands.sand-drift" },
      needs: "sunscorch-sands.sturdy-shovel",
      gives: "sunscorch-sands.tomb-map",
      ask: "A huge heap of sand blown by the storm. The corner of an old map is poking out of the top.",
      hintBy: "sunscorch-sands.yusuf",
      hint: "The sandstorm piled sand up as high as a camel! You'll need a sturdy shovel to dig through it.",
      solved:
        "Scrape, scrape, swoosh! You dig and dig until the sand slides away. Underneath lies an old map of the tomb.",
    },
    {
      id: "sunscorch-sands.map-for-professor-khan",
      title: "Help Professor Khan",
      at: { kind: "islander", id: "sunscorch-sands.professor-khan" },
      needs: "sunscorch-sands.tomb-map",
      gives: "sunscorch-sands.scarab-key",
      ask: "Disaster! The sandstorm blew away my map of the pharaoh's tomb. Without it, I'll never find the Sun Crown!",
      hintBy: "sunscorch-sands.professor-khan",
      hint: "My map was snatched by the wind and buried. Somebody will need to dig for it.",
      solved:
        '"My map! Look, it shows the secret way in. Take this scarab key, partner. It opens the tomb door!"',
    },
    {
      id: "sunscorch-sands.open-the-tomb",
      title: "Open the pharaoh's tomb",
      at: { kind: "thing", id: "sunscorch-sands.tomb-door" },
      needs: "sunscorch-sands.scarab-key",
      ask: "A great stone door in the side of the pyramid. In the middle is a keyhole shaped like a beetle.",
      hintBy: "sunscorch-sands.mr-amari",
      hint: "The tomb door has a scarab-shaped lock. Professor Khan knows where the scarab key is, if she can find her map.",
      solved:
        "The scarab key clicks and the stone door rumbles open. There, glittering in the torchlight, is Pharaoh Nefer-Ra's golden Sun Crown!",
      question: {
        prompt:
          "Pharaoh Nefer-Ra's tomb is inside a pyramid. What were the great pyramids of Ancient Egypt built to be?",
        choices: [
          "Tombs for pharaohs",
          "Markets for selling spices",
          "Harbours for boats",
        ],
        answer: 0,
        whyRight:
          "The Ancient Egyptians believed in life after death. They buried pharaohs, their kings, in huge pyramids with treasures to use in the next life.",
        whyNot:
          "Spices were sold in busy markets in towns, not inside stone pyramids. Harbours are sheltered places by the water where boats can stop.",
        curriculumLink:
          "Year 3 History: the achievements of the earliest civilizations, with a depth study of Ancient Egypt",
      },
    },
    {
      id: "sunscorch-sands.brush-the-fossil-rock",
      title: "Uncover the fossil",
      at: { kind: "thing", id: "sunscorch-sands.fossil-rock" },
      needs: "sunscorch-sands.digging-brush",
      gives: "sunscorch-sands.ammonite-fossil",
      ask: "A dusty rock at the fossil dig. Something curly is hiding under the dust.",
      hintBy: "sunscorch-sands.ms-rocha",
      hint: "Fossils are delicate! Never bash them. Sweep the dust away gently with a soft digging brush.",
      solved:
        "Swish, swish! You brush away the dust, and out pops a beautiful curly ammonite fossil.",
    },
    {
      id: "sunscorch-sands.fossil-for-mr-amari",
      title: "Help Mr Amari",
      at: { kind: "islander", id: "sunscorch-sands.mr-amari" },
      needs: "sunscorch-sands.ammonite-fossil",
      gives: "sunscorch-sands.case-key",
      ask: "Oh dear, my new fossil display is empty! I was promised an ammonite fossil, but nobody has brought it yet.",
      hintBy: "sunscorch-sands.mr-amari",
      hint: "The ammonite is waiting at the fossil dig. A gentle brush will set it free.",
      solved:
        '"An ammonite! Marvellous! Here is the key to the display case. Would you do the honours?"',
    },
    {
      id: "sunscorch-sands.fill-the-display-case",
      title: "Fill the museum display case",
      at: { kind: "thing", id: "sunscorch-sands.display-case" },
      needs: "sunscorch-sands.case-key",
      ask: "A glass display case, locked and empty. The label says: AMMONITE, 200 MILLION YEARS OLD.",
      hintBy: "sunscorch-sands.dr-osei",
      hint: "That museum case is locked. Mr Amari keeps the key, and he's hoping someone brings him a fossil.",
      solved:
        "You unlock the case and set the ammonite inside. Visitors gather round to gasp at it!",
      question: {
        prompt: "How was the ammonite fossil made?",
        choices: [
          "A sea creature was buried, and over a very long time it turned to stone",
          "Somebody carved it out of a rock last week",
          "It hatched out of a stone egg",
        ],
        answer: 0,
        whyRight:
          "A fossil forms when a living thing is buried in mud or sand. Over millions of years, minerals replace the hard shell and it turns to rock.",
        whyNot:
          "A carving is made by a person, but a fossil comes from a real living thing. Ammonites were sea creatures, and no animal hatches from an egg made of stone.",
        curriculumLink:
          "Year 3 Science: describe in simple terms how fossils are formed when things that have lived are trapped within rock",
      },
    },
    {
      id: "sunscorch-sands.unblock-the-spring",
      title: "Unblock the oasis spring",
      at: { kind: "thing", id: "sunscorch-sands.oasis-spring" },
      needs: "sunscorch-sands.pickaxe",
      gives: "sunscorch-sands.desert-rose",
      ask: "The oasis spring has stopped flowing. A big lump of rock is jammed in the hole where the water should come out.",
      hintBy: "sunscorch-sands.zara",
      hint: "The storm wedged a rock in the oasis spring. Something strong like a pickaxe would break it up.",
      solved:
        "Clang, crack! The rock breaks apart and cool water gushes out. In the rubble you find a desert rose crystal.",
    },
    {
      id: "sunscorch-sands.crystal-for-ms-rocha",
      title: "Help Ms Rocha",
      at: { kind: "islander", id: "sunscorch-sands.ms-rocha" },
      needs: "sunscorch-sands.desert-rose",
      gives: "sunscorch-sands.full-watering-can",
      ask: "I'm searching for a desert rose crystal. They form underground where water once was. Have you seen one?",
      hintBy: "sunscorch-sands.ms-rocha",
      hint: "Desert roses grow near water. Try breaking open the rock that's blocking the oasis spring!",
      solved:
        '"A perfect desert rose! Thank you! I\'ve filled my watering can at the oasis. The cactus garden needs it most."',
    },
    {
      id: "sunscorch-sands.water-the-cactus-garden",
      title: "Water the cactus garden",
      at: { kind: "thing", id: "sunscorch-sands.cactus-garden" },
      needs: "sunscorch-sands.full-watering-can",
      ask: "Rows of prickly cactus plants, wrinkly and thirsty after the storm.",
      hintBy: "sunscorch-sands.kenji",
      hint: "Even a cactus needs a drink now and then. Ms Rocha has a watering can, once the oasis is flowing.",
      solved:
        "Glug, glug! The cactuses soak up the water, swell up plump and green, and burst into pink flowers.",
      question: {
        prompt: "Why can a cactus live in a hot, dry desert?",
        choices: [
          "It stores water in its thick stem",
          "It needs rain every single day",
          "It only grows in snow and ice",
        ],
        answer: 0,
        whyRight:
          "Deserts get very little rain. A cactus soaks up water when rain does fall and keeps it in its thick stem for the dry days.",
        whyNot:
          "A plant that needed rain every day would soon die in a desert. Snow and ice are found in cold places, and most cacti grow where it is hot and dry.",
        curriculumLink:
          "Year 3 Geography: describe and understand key aspects of physical geography, including climate zones, biomes and vegetation belts",
      },
    },
    {
      id: "sunscorch-sands.fix-the-star-machine",
      title: "Mend the star machine",
      at: { kind: "thing", id: "sunscorch-sands.star-machine" },
      needs: "sunscorch-sands.brass-gear",
      gives: "sunscorch-sands.star-chart",
      ask: "A machine of wheels and cogs that prints star charts. One gear is missing and nothing turns.",
      hintBy: "sunscorch-sands.captain-nia",
      hint: "That star machine has lost a cog. A brass gear would get its wheels turning again.",
      solved:
        "You slot the brass gear in place. Whirr, clunk, ding! Out rolls a brand new star chart.",
    },
    {
      id: "sunscorch-sands.chart-for-kenji",
      title: "Help Kenji",
      at: { kind: "islander", id: "sunscorch-sands.kenji" },
      needs: "sunscorch-sands.star-chart",
      gives: "sunscorch-sands.sundial-plate",
      ask: "The sandstorm broke my machine, so I have no star chart for tonight's sky. Can you help?",
      hintBy: "sunscorch-sands.kenji",
      hint: "My star machine is missing a brass gear. Mend it and it will print a fresh star chart.",
      solved:
        '"Wonderful! Now I can map the stars. Please take this sundial plate. The sundial can\'t tell the time without it."',
    },
    {
      id: "sunscorch-sands.mend-the-sundial",
      title: "Mend the sundial",
      at: { kind: "thing", id: "sunscorch-sands.sundial" },
      needs: "sunscorch-sands.sundial-plate",
      ask: "A stone pedestal in the bright sunshine. There's a round dip on top where something is missing.",
      hintBy: "sunscorch-sands.professor-khan",
      hint: "That sundial has lost its brass plate. Kenji the astronomer looks after the sundial.",
      solved:
        "You fit the plate on top. The Sun shines on its pointer and a dark shadow falls across the hours.",
      question: {
        prompt: "The sundial's pointer makes a shadow. How is a shadow made?",
        choices: [
          "An object blocks the light from the Sun",
          "Light shines straight through clear glass",
          "The ground gets colder in one spot",
        ],
        answer: 0,
        whyRight:
          "Sunlight cannot pass through the solid pointer. Something that blocks light is called opaque, and the dark patch behind it is its shadow.",
        whyNot:
          "Clear glass is transparent, so light goes through it and hardly any shadow is made. A shadow is about missing light, although the shaded ground may feel cooler afterwards.",
        curriculumLink:
          "Year 3 Science: recognise that shadows are formed when the light from a light source is blocked by an opaque object",
      },
    },
    {
      id: "sunscorch-sands.carrots-for-the-camel",
      title: "Make friends with the camel",
      at: { kind: "thing", id: "sunscorch-sands.camel-pen" },
      needs: "sunscorch-sands.bunch-of-carrots",
      gives: "sunscorch-sands.camel-bell",
      ask: "A grumpy camel sits in the pen, chewing on something. A copper bell is tangled in the hay beside her.",
      hintBy: "sunscorch-sands.paramedic-ruiz",
      hint: "That camel won't budge for anybody. Camels can't resist a bunch of crunchy carrots!",
      solved:
        "Munch, munch! The camel stands up happily, and you pull the copper camel bell out of the hay.",
    },
    {
      id: "sunscorch-sands.bell-for-yusuf",
      title: "Help Yusuf",
      at: { kind: "islander", id: "sunscorch-sands.yusuf" },
      needs: "sunscorch-sands.camel-bell",
      gives: "sunscorch-sands.caravan-whistle",
      ask: "My lead camel lost her bell in the storm. Without its ringing, the other camels won't follow her!",
      hintBy: "sunscorch-sands.yusuf",
      hint: "The bell is somewhere in her pen, but she is in a grumpy mood. A tasty snack might cheer her up.",
      solved:
        'Dong, dong! "That\'s the sound! Thank you, friend. Take my caravan whistle and send the caravan on its way."',
    },
    {
      id: "sunscorch-sands.send-off-the-caravan",
      title: "Send off the camel caravan",
      at: { kind: "thing", id: "sunscorch-sands.caravan-cart" },
      needs: "sunscorch-sands.caravan-whistle",
      ask: "A cart loaded for a long desert journey. A chalkboard says: 8 CAMELS, 4 WATER JARS EACH.",
      hintBy: "sunscorch-sands.officer-farouk",
      hint: "The caravan only sets off when it hears the caravan whistle. Yusuf the camel keeper has one.",
      solved:
        "Peeeep! The camels line up, their bells ring, and the caravan sways off across the dunes.",
      question: {
        prompt:
          "8 camels each carry 4 jars of water. How many jars is that altogether?",
        choices: ["32", "24", "36"],
        answer: 0,
        whyRight:
          "There are 8 camels with 4 jars each, so work out 8 × 4. Double 8 is 16, and double 16 is 32.",
        whyNot:
          "24 is 8 × 3, so each camel is one jar short. 36 is 9 × 4, which counts one camel too many.",
        curriculumLink:
          "Year 3 Maths: recall and use multiplication and division facts for the 3, 4 and 8 multiplication tables",
      },
    },
    {
      id: "sunscorch-sands.collect-the-honey",
      title: "Collect honey from the beehive",
      at: { kind: "thing", id: "sunscorch-sands.palm-beehive" },
      needs: "sunscorch-sands.empty-jar",
      gives: "sunscorch-sands.jar-of-honey",
      ask: "A buzzing beehive in the date palms. The bees have more golden honey than they can eat.",
      hintBy: "sunscorch-sands.kenji",
      hint: "The date palm bees are happy to share. Bring an empty jar to carry the honey.",
      solved:
        "The bees hum kindly as you fill your jar with sweet desert honey. Thank you, bees!",
    },
    {
      id: "sunscorch-sands.honey-for-zara",
      title: "Help Zara",
      at: { kind: "islander", id: "sunscorch-sands.zara" },
      needs: "sunscorch-sands.jar-of-honey",
      gives: "sunscorch-sands.clock-tower-key",
      ask: "I can't bake my famous honey and spice cakes without honey, and the market opens soon!",
      hintBy: "sunscorch-sands.zara",
      hint: "The bees in the date palms make the sweetest honey. You'll need an empty jar to carry it.",
      solved:
        '"Sweet as sunshine! Here, take the clock tower key. The market clock stopped in the storm, and nobody knows the time!"',
    },
    {
      id: "sunscorch-sands.wind-the-market-clock",
      title: "Start the market clock",
      at: { kind: "thing", id: "sunscorch-sands.market-clock" },
      needs: "sunscorch-sands.clock-tower-key",
      ask: "A tall clock tower above the spice market. Its face has Roman numerals, and its hands have stopped.",
      hintBy: "sunscorch-sands.captain-nia",
      hint: "That clock needs winding with the clock tower key. Zara the spice trader keeps it safe.",
      solved:
        "You wind the clock. Tick, tock, BONG! The hour hand points to IX, the minute hand to XII, and the market opens.",
      question: {
        prompt:
          "The hour hand points to IX and the minute hand points to XII. What time is it?",
        choices: ["9 o'clock", "11 o'clock", "4 o'clock"],
        answer: 0,
        whyRight:
          "In Roman numerals, IX means one less than ten, which is 9. The minute hand on XII shows that it is exactly o'clock.",
        whyNot:
          "11 is written XI, with the I after the X instead of before it. 4 is written IV, which is one less than five.",
        curriculumLink:
          "Year 3 Maths: tell and write the time from an analogue clock, including using Roman numerals from I to XII",
      },
    },
    {
      id: "sunscorch-sands.tie-up-the-felucca",
      title: "Tie up the drifting felucca",
      at: { kind: "thing", id: "sunscorch-sands.felucca" },
      needs: "sunscorch-sands.coil-of-rope",
      gives: "sunscorch-sands.brass-compass",
      ask: "A wooden felucca with a tall white sail, bobbing loose on the river. Something brass is sliding about on deck.",
      hintBy: "sunscorch-sands.officer-farouk",
      hint: "That felucca will float away down the river unless someone ties it up with a good long rope.",
      solved:
        "You tie the felucca up tight. On its deck you find a shiny brass compass!",
    },
    {
      id: "sunscorch-sands.compass-for-captain-nia",
      title: "Help Captain Nia",
      at: { kind: "islander", id: "sunscorch-sands.captain-nia" },
      needs: "sunscorch-sands.brass-compass",
      gives: "sunscorch-sands.lamp-oil",
      ask: "Blow me down! My felucca came untied in the storm, and my compass was still on board. I can't sail without it!",
      hintBy: "sunscorch-sands.captain-nia",
      hint: "My felucca is drifting loose on the river. Tie it up with some rope, and my compass will be on deck.",
      solved:
        '"My trusty compass! Take this lamp oil, shipmate. The river beacon has gone dark, and boats need it at night."',
    },
    {
      id: "sunscorch-sands.light-the-river-beacon",
      title: "Light the river beacon",
      at: { kind: "thing", id: "sunscorch-sands.river-beacon" },
      needs: "sunscorch-sands.lamp-oil",
      ask: "A beacon that guides boats along the river. Its lamp is dry and dark. A compass rose is painted on its base.",
      hintBy: "sunscorch-sands.yusuf",
      hint: "The river beacon has run out of oil. Captain Nia keeps a bottle on her felucca.",
      solved:
        "You pour in the oil and the beacon blazes. Its beam sweeps across the water. Every boat can see the way!",
      question: {
        prompt:
          "The compass rose has an arrow halfway between North and East. Which compass point is that?",
        choices: ["North-east", "South-west", "North-west"],
        answer: 0,
        whyRight:
          "A point halfway between two compass points takes both of their names. Between north and east is north-east, and north or south is always said first.",
        whyNot:
          "South-west is the exact opposite direction, between south and west. North-west is between north and west, on the other side of north.",
        curriculumLink:
          "Year 3 Geography: use the eight points of a compass to build their knowledge of the United Kingdom and the wider world",
      },
    },
    {
      id: "sunscorch-sands.open-the-clinic-cupboard",
      title: "Open the clinic cupboard",
      at: { kind: "thing", id: "sunscorch-sands.clinic-cupboard" },
      needs: "sunscorch-sands.spanner",
      gives: "sunscorch-sands.sun-cream",
      ask: "A white cupboard with a red cross on the door. Sand has jammed its bolt, and it won't open.",
      hintBy: "sunscorch-sands.paramedic-ruiz",
      hint: "Sand gets into everything here! A spanner would loosen that stiff cupboard bolt.",
      solved:
        "A few turns of the spanner and the door swings open. Inside is a big bottle of sun cream.",
    },
    {
      id: "sunscorch-sands.sun-cream-for-dr-osei",
      title: "Help Dr Osei",
      at: { kind: "islander", id: "sunscorch-sands.dr-osei" },
      needs: "sunscorch-sands.sun-cream",
      gives: "sunscorch-sands.dinosaur-bone",
      ask: "The explorers will get sunburnt without sun cream, but the sandstorm has jammed shut the place where I keep it!",
      hintBy: "sunscorch-sands.dr-osei",
      hint: "The cupboard bolt is jammed with sand. A spanner should loosen it.",
      solved:
        '"Thank you! Now nobody gets sunburnt. Oh, and a child brought me this giant bone, thinking it was broken! It belongs to the dinosaur skeleton."',
    },
    {
      id: "sunscorch-sands.mend-the-dinosaur",
      title: "Mend the dinosaur skeleton",
      at: { kind: "thing", id: "sunscorch-sands.dinosaur-skeleton" },
      needs: "sunscorch-sands.dinosaur-bone",
      ask: "A towering dinosaur skeleton, wobbling on three legs. One of its leg bones is missing!",
      hintBy: "sunscorch-sands.ms-rocha",
      hint: "That dinosaur is missing a leg bone. Dr Osei has been looking after it.",
      solved:
        "You slot the giant bone into place. The skeleton stands tall and steady again. ROAR!",
      question: {
        prompt:
          "The dinosaur's skeleton held its body up. What does your skeleton do for you?",
        choices: [
          "It supports your body, protects you and helps you move",
          "It digests the food you eat",
          "It helps you smell flowers",
        ],
        answer: 0,
        whyRight:
          "Your bones make a strong frame that holds you up. They protect soft parts, as your skull does for your brain, and muscles pull on them to make you move.",
        whyNot:
          "Your stomach and intestines digest food, not your bones. Your nose is the part that smells flowers.",
        curriculumLink:
          "Year 3 Science: identify that humans and some other animals have skeletons and muscles for support, protection and movement",
      },
    },
    {
      id: "sunscorch-sands.inspect-the-sphinx",
      title: "Search the Great Sphinx",
      at: { kind: "thing", id: "sunscorch-sands.sphinx" },
      needs: "sunscorch-sands.magnifying-glass",
      gives: "sunscorch-sands.riddle-scroll",
      ask: "A giant stone lion with a human face. There are tiny scratches and marks all over its paws.",
      hintBy: "sunscorch-sands.professor-khan",
      hint: "The Sphinx loves to hide things in plain sight. Look very closely with a magnifying glass.",
      solved:
        "Through the magnifying glass you spot a tiny crack in a paw. Tucked inside is a rolled-up riddle scroll!",
    },
    {
      id: "sunscorch-sands.scroll-for-officer-farouk",
      title: "Help Officer Farouk",
      at: { kind: "islander", id: "sunscorch-sands.officer-farouk" },
      needs: "sunscorch-sands.riddle-scroll",
      gives: "sunscorch-sands.gate-pass-badge",
      ask: "A mystery! The Sphinx's riddle scroll has vanished, and the Sphinx Gate won't open without someone solving it.",
      hintBy: "sunscorch-sands.officer-farouk",
      hint: "My clues say the scroll never left the Sphinx. Search it closely with a magnifying glass.",
      solved:
        '"Case closed! Here is a Gate Pass Badge. It shows you are a trusted helper. Now go and solve that riddle!"',
    },
    {
      id: "sunscorch-sands.open-the-sphinx-gate",
      title: "Solve the Sphinx Gate riddle",
      at: { kind: "thing", id: "sunscorch-sands.sphinx-gate" },
      needs: "sunscorch-sands.gate-pass-badge",
      ask: "A tall golden gate with a badge-shaped slot. Carved above it: SHOW YOUR PASS, THEN ANSWER ME AND I SHALL REOPEN.",
      hintBy: "sunscorch-sands.paramedic-ruiz",
      hint: "The Sphinx Gate only lets trusted helpers through. Officer Farouk gives out Gate Pass Badges.",
      solved:
        "You press the badge into the slot and answer the riddle. The gate creaks and swings wide open.",
      question: {
        prompt: "The prefix re- means 'again'. What does 'reopen' mean?",
        choices: ["To open again", "To open wrongly", "To never open"],
        answer: 0,
        whyRight:
          "A prefix is added to the start of a word to change its meaning. Re- means again, so re- and open together mean to open again.",
        whyNot:
          "Opening something wrongly would need a prefix like mis-, as in misread. Never opening something is not the same as opening it another time.",
        curriculumLink:
          "Year 3 English: use further prefixes and suffixes and understand how to add them, such as re- (meaning 'again')",
      },
    },
    {
      id: "sunscorch-sands.charge-the-battery",
      title: "Charge the battery at the solar farm",
      at: { kind: "thing", id: "sunscorch-sands.solar-panel" },
      needs: "sunscorch-sands.flat-battery",
      gives: "sunscorch-sands.charged-battery",
      ask: "A shiny blue solar panel soaking up the sunshine. It has a slot for charging batteries.",
      hintBy: "sunscorch-sands.mr-amari",
      hint: "The solar farm turns sunshine into electricity. It can fill a flat battery right up.",
      solved:
        "You slot in the flat battery. The panel hums and a light turns green. Now you have a charged battery!",
    },
    {
      id: "sunscorch-sands.battery-for-paramedic-ruiz",
      title: "Help Paramedic Ruiz",
      at: { kind: "islander", id: "sunscorch-sands.paramedic-ruiz" },
      needs: "sunscorch-sands.charged-battery",
      gives: "sunscorch-sands.rescue-torch",
      ask: "My rescue radio's battery is flat, and a meerkat pup is stuck in its burrow! I need to call for help.",
      hintBy: "sunscorch-sands.paramedic-ruiz",
      hint: "A flat battery can be charged with sunshine at the solar farm. We have plenty of sunshine here!",
      solved:
        'Crackle, beep! "The radio works! Take my rescue torch. That burrow is pitch dark, and you\'ll need light to see the pup."',
    },
    {
      id: "sunscorch-sands.rescue-the-meerkat-pup",
      title: "Rescue the meerkat pup",
      at: { kind: "thing", id: "sunscorch-sands.meerkat-burrow" },
      needs: "sunscorch-sands.rescue-torch",
      ask: "A sandy burrow. The meerkat family stands on tiptoe, peering in. A tiny squeak comes from deep in the dark.",
      hintBy: "sunscorch-sands.zara",
      hint: "That burrow is far too dark to see into. Paramedic Ruiz carries a rescue torch.",
      solved:
        "You shine the torch into the burrow. There's the pup! It scampers towards the light and into its family's arms.",
      question: {
        prompt:
          "Why couldn't you see the meerkat pup in the burrow without a torch?",
        choices: [
          "We need light to see, and dark is when there is no light",
          "Meerkats are invisible during the day",
          "Our eyes only work when we are outside",
        ],
        answer: 0,
        whyRight:
          "We see things when light bounces off them and into our eyes. No sunlight reached the deep burrow, so the torch had to bring the light.",
        whyNot:
          "Meerkats are never invisible, and you can see them easily in daylight. Our eyes work indoors and underground too, as long as there is some light.",
        curriculumLink:
          "Year 3 Science: recognise that they need light in order to see things and that dark is the absence of light",
      },
    },
  ],
};
