import type { IslandQuest } from "../island-quest-rules.js";

/**
 * Ember Isle's Quest, for Year 5: Old Grumbler the volcano is rumbling,
 * and the ancient Heart of Fire must be set back on the Fire Altar. Its
 * questions come from the Year 5 National Curriculum.
 */
export const emberIsleQuest: IslandQuest = {
  islandId: "ember-isle",
  title: "The Heart of Fire",
  story:
    "Old Grumbler the volcano is rumbling in its sleep! Long ago, the people of Ember Isle kept it calm with the Heart of Fire, a glowing stone that sat on the ancient Fire Altar. Now the stone is lost, the Olympic flame has gone out, the Viking hoard is locked away and the machines have ground to a halt. Gather clues, talk to the Islanders and use what's in your rucksack to find the Heart of Fire before Old Grumbler wakes up grumpy.",
  trophyName: "Keeper of the Flame",
  lyingFindIds: [
    "ember-isle.spare-battery",
    "ember-isle.coil-of-rope",
    "ember-isle.bag-of-charcoal",
    "ember-isle.fishing-net",
    "ember-isle.empty-bucket",
    "ember-isle.shepherds-flute",
    "ember-isle.spanner",
    "ember-isle.magnifying-glass",
    "ember-isle.empty-bottle",
    "ember-isle.pickaxe",
  ],
  finds: [
    {
      id: "ember-isle.spare-battery",
      name: "Spare Battery",
      about: "A chunky battery with a green stripe. Fully charged!",
      look: { shape: "battery", colour: "#1f2937", trim: "#22c55e" },
    },
    {
      id: "ember-isle.seismograph-reading",
      name: "Seismograph Reading",
      about: "A long strip of paper covered in wobbly zigzag lines.",
      look: { shape: "scroll", colour: "#f5f5f4", trim: "#dc2626" },
    },
    {
      id: "ember-isle.volcano-map",
      name: "Map of Old Grumbler",
      about:
        "A map of the tunnels inside the volcano, marked with a safe path.",
      look: { shape: "map", colour: "#fed7aa", trim: "#9a3412" },
    },
    {
      id: "ember-isle.coil-of-rope",
      name: "Coil of Rope",
      about: "A thick, tough rope that could hold down almost anything.",
      look: { shape: "rope", colour: "#a16207", trim: "#713f12" },
    },
    {
      id: "ember-isle.fire-engine-key",
      name: "Fire Engine Key",
      about: "A red key on a ring shaped like a tiny fire helmet.",
      look: { shape: "key", colour: "#dc2626", trim: "#facc15" },
    },
    {
      id: "ember-isle.fire-blanket",
      name: "Fire Blanket",
      about:
        "A folded blanket that smothers small flames by keeping the air out.",
      look: { shape: "scarf", colour: "#e5e7eb", trim: "#dc2626" },
    },
    {
      id: "ember-isle.bag-of-charcoal",
      name: "Bag of Charcoal",
      about: "A sack of black charcoal lumps. Perfect fuel for a forge.",
      look: { shape: "seed-bag", colour: "#292524", trim: "#a8a29e" },
    },
    {
      id: "ember-isle.blacksmiths-hammer",
      name: "Blacksmith's Hammer",
      about: "A heavy hammer with a handle worn smooth by years of work.",
      look: { shape: "hammer", colour: "#57534e", trim: "#92400e" },
    },
    {
      id: "ember-isle.iron-gear",
      name: "Iron Gear",
      about: "A brand-new gear wheel with forty sharp, shiny teeth.",
      look: { shape: "gear", colour: "#71717a", trim: "#f97316" },
    },
    {
      id: "ember-isle.fishing-net",
      name: "Fishing Net",
      about: "A sturdy net on a long pole, good for scooping things up.",
      look: { shape: "net", colour: "#78350f", trim: "#d6d3d1" },
    },
    {
      id: "ember-isle.sunstone",
      name: "Viking Sunstone",
      about:
        "A clear crystal that shows where the Sun is, even on a cloudy day.",
      look: { shape: "crystal", colour: "#e0f2fe", trim: "#fbbf24" },
    },
    {
      id: "ember-isle.longhouse-key",
      name: "Longhouse Key",
      about: "An iron key with a dragon's head carved on its handle.",
      look: { shape: "key", colour: "#6b7280", trim: "#b45309" },
    },
    {
      id: "ember-isle.empty-bucket",
      name: "Empty Bucket",
      about: "A wooden bucket with iron bands. Handy for bailing out water.",
      look: { shape: "bucket", colour: "#92400e", trim: "#52525b" },
    },
    {
      id: "ember-isle.brass-telescope",
      name: "Brass Telescope",
      about: "A coastguard's telescope for spotting boats far out at sea.",
      look: { shape: "telescope", colour: "#b8860b", trim: "#1e3a8a" },
    },
    {
      id: "ember-isle.book-of-planets",
      name: "Book of the Planets",
      about:
        "A star-spangled book showing how the planets travel round the Sun.",
      look: { shape: "book", colour: "#1e1b4b", trim: "#fde047" },
    },
    {
      id: "ember-isle.shepherds-flute",
      name: "Shepherd's Flute",
      about:
        "A wooden pipe from Ancient Greece that plays a sweet, breezy tune.",
      look: { shape: "flute", colour: "#d6a75c", trim: "#7c2d12" },
    },
    {
      id: "ember-isle.play-script",
      name: "Play Script",
      about: "The script for a Greek comedy called The Grumpy Volcano.",
      look: { shape: "scroll", colour: "#fef3c7", trim: "#2563eb" },
    },
    {
      id: "ember-isle.sun-mirror",
      name: "Sun Mirror",
      about:
        "A curved, shining mirror that gathers the Sun's rays into one hot spot.",
      look: { shape: "mirror", colour: "#fde68a", trim: "#ca8a04" },
    },
    {
      id: "ember-isle.spanner",
      name: "Spanner",
      about: "A big adjustable spanner, slightly sooty.",
      look: { shape: "spanner", colour: "#9ca3af", trim: "#2563eb" },
    },
    {
      id: "ember-isle.pulley-wheel",
      name: "Pulley Wheel",
      about: "A grooved wheel for a rope to run around.",
      look: { shape: "gear", colour: "#b45309", trim: "#fcd34d" },
    },
    {
      id: "ember-isle.lift-ticket",
      name: "Lift Ticket",
      about: "A brass ticket stamped PULLEY LIFT: ONE RIDE UP.",
      look: { shape: "ticket", colour: "#d4a017", trim: "#ea580c" },
    },
    {
      id: "ember-isle.magnifying-glass",
      name: "Magnifying Glass",
      about: "A glass for reading the tiniest scratches and squiggles.",
      look: { shape: "magnifier", colour: "#bae6fd", trim: "#78350f" },
    },
    {
      id: "ember-isle.rune-rubbing",
      name: "Rune Rubbing",
      about: "A sheet of paper with Viking runes rubbed onto it in charcoal.",
      look: { shape: "letter", colour: "#f5f5f4", trim: "#44403c" },
    },
    {
      id: "ember-isle.numeral-coin",
      name: "Numeral Coin",
      about: "A bronze coin stamped with Roman numerals on both sides.",
      look: { shape: "coin", colour: "#b45309", trim: "#fde68a" },
    },
    {
      id: "ember-isle.empty-bottle",
      name: "Empty Bottle",
      about: "A clean glass bottle with a cork.",
      look: { shape: "bottle", colour: "#bbf7d0", trim: "#a16207" },
    },
    {
      id: "ember-isle.bottle-of-spring-water",
      name: "Bottle of Spring Water",
      about: "Warm, fizzy water from the geyser, full of minerals.",
      look: { shape: "bottle", colour: "#7dd3fc", trim: "#a16207" },
    },
    {
      id: "ember-isle.soothing-potion",
      name: "Soothing Potion",
      about: "Warm honey and lemon, mixed to calm the sniffliest nose.",
      look: { shape: "potion", colour: "#fbbf24", trim: "#84cc16" },
    },
    {
      id: "ember-isle.pickaxe",
      name: "Pickaxe",
      about: "A sturdy pickaxe for chipping at rock.",
      look: { shape: "pickaxe", colour: "#78716c", trim: "#92400e" },
    },
    {
      id: "ember-isle.lifeguard-whistle",
      name: "Lifeguard Whistle",
      about: "A loud orange whistle on a red cord.",
      look: { shape: "whistle", colour: "#f97316", trim: "#dc2626" },
    },
    {
      id: "ember-isle.heart-of-fire",
      name: "Heart of Fire",
      about: "A warm, glowing red gem. It hums gently, like a sleepy cat.",
      look: { shape: "gem", colour: "#ef4444", trim: "#fb923c" },
    },
  ],
  islanders: [
    {
      id: "ember-isle.professor-okafor",
      name: "Professor Okafor",
      role: "Volcanologist",
      look: {
        skin: "#5a3825",
        hair: "#1a1a1a",
        hairStyle: "curly",
        hasBeard: false,
        outfit: "coat",
        top: "#d1d5db",
        legs: "#4b5563",
        hat: "explorer-hat",
        hatColour: "#a16207",
        held: "clipboard",
      },
      greeting:
        "Hello! I'm Professor Okafor. I study volcanoes, and I've been keeping a very close eye on Old Grumbler.",
      thanks:
        "Old Grumbler is snoring peacefully again. You'd make a first-class volcanologist!",
    },
    {
      id: "ember-isle.firefighter-malik",
      name: "Firefighter Malik",
      role: "Firefighter",
      look: {
        skin: "#8a5a3c",
        hair: "#1f1a17",
        hairStyle: "short",
        hasBeard: true,
        outfit: "coat",
        top: "#1f2937",
        legs: "#111827",
        hat: "fire-helmet",
        hatColour: "#dc2626",
        held: "hose",
      },
      greeting:
        "Hi! I'm Firefighter Malik. On an island full of lava, someone has to keep everybody safe!",
      thanks:
        "Every flame on Ember Isle is safe and under control. Remember: never play with fire, and always tell a grown-up!",
    },
    {
      id: "ember-isle.coastguard-morgan",
      name: "Coastguard Morgan",
      role: "Coastguard",
      look: {
        skin: "#f4d2b5",
        hair: "#b4532a",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "uniform",
        top: "#1e3a8a",
        legs: "#0f172a",
        hat: "captain-hat",
        hatColour: "#1e293b",
        held: "lantern",
      },
      greeting:
        "Ahoy! I'm Coastguard Morgan. I watch the sea around Ember Isle and help any sailors in trouble.",
      thanks:
        "My telescope's back and the planets are spinning. The seas are safe on my watch, thanks to you!",
    },
    {
      id: "ember-isle.dr-santos",
      name: "Dr Santos",
      role: "Doctor",
      look: {
        skin: "#c68a5e",
        hair: "#3b2a1e",
        hairStyle: "short",
        hasBeard: false,
        outfit: "coat",
        top: "#f8fafc",
        legs: "#1e3a8a",
        hat: "none",
        hatColour: "#000000",
        held: "stethoscope",
      },
      greeting:
        "Hello there! I'm Dr Santos, the Island's doctor. I help people, and today possibly a dragon, feel better.",
      thanks:
        "My first ever dragon patient is sleeping soundly. Drink plenty of water and get a good night's sleep yourself!",
    },
    {
      id: "ember-isle.ffion",
      name: "Ffion",
      role: "Blacksmith",
      look: {
        skin: "#f2cfb0",
        hair: "#2b2b2b",
        hairStyle: "short",
        hasBeard: false,
        outfit: "apron",
        top: "#57534e",
        legs: "#292524",
        hat: "headscarf",
        hatColour: "#b91c1c",
        held: "none",
      },
      greeting:
        "Shwmae! I'm Ffion, the blacksmith. I heat metal in my forge and hammer it into shape.",
      thanks:
        "The forge is roaring and the gears are turning. You've got the heart of a blacksmith!",
    },
    {
      id: "ember-isle.shipwright-sven",
      name: "Sven",
      role: "Viking Shipwright",
      look: {
        skin: "#f6d9c0",
        hair: "#e0b25a",
        hairStyle: "long",
        hasBeard: true,
        outfit: "tunic",
        top: "#4d7c0f",
        legs: "#78350f",
        hat: "horned-helmet",
        hatColour: "#9ca3af",
        held: "staff",
      },
      greeting:
        "Hail, young traveller! I'm Sven. I build longships, just as my Viking grandmothers and grandfathers did.",
      thanks:
        "The hoard is found and my sunstone is safe! Your deeds will go in the next saga, I promise.",
    },
    {
      id: "ember-isle.theo",
      name: "Theo",
      role: "Greek Actor",
      look: {
        skin: "#d9a77c",
        hair: "#2d1b10",
        hairStyle: "curly",
        hasBeard: false,
        outfit: "robe",
        top: "#f8fafc",
        legs: "#2563eb",
        hat: "flower-crown",
        hatColour: "#4ade80",
        held: "none",
      },
      greeting:
        "Greetings, friend! I'm Theo, star of the Ember Isle theatre. Comedy, tragedy, I do it all. Mostly comedy.",
      thanks:
        "The flame is lit and the play is a smash hit! Take a bow, you've earned it.",
    },
    {
      id: "ember-isle.engineer-adebayo",
      name: "Engineer Adebayo",
      role: "Engineer",
      look: {
        skin: "#b07a52",
        hair: "#111111",
        hairStyle: "long",
        hasBeard: false,
        outfit: "overalls",
        top: "#ea580c",
        legs: "#ea580c",
        hat: "hard-hat",
        hatColour: "#facc15",
        held: "clipboard",
      },
      greeting:
        "Hiya! I'm Engineer Adebayo. I design and fix machines: engines, lifts, anything with a cog or a pulley.",
      thanks:
        "Every machine on the Island is whirring like new. Fancy an apprenticeship? You're a natural engineer!",
    },
    {
      id: "ember-isle.ms-petrakis",
      name: "Ms Petrakis",
      role: "Historian",
      look: {
        skin: "#c99a72",
        hair: "#9ca3af",
        hairStyle: "bun",
        hasBeard: false,
        outfit: "dress",
        top: "#4338ca",
        legs: "#312e81",
        hat: "mortarboard",
        hatColour: "#111827",
        held: "book",
      },
      greeting:
        "Good day! I'm Ms Petrakis, the historian. Vikings, Greeks, Romans: Ember Isle is packed with the past!",
      thanks:
        "Runes read, numerals cracked, history saved. You're a true historian, my dear detective!",
    },
    {
      id: "ember-isle.lifeguard-rowan",
      name: "Rowan",
      role: "Lifeguard",
      look: {
        skin: "#7b4a2e",
        hair: "#0f0f0f",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "uniform",
        top: "#dc2626",
        legs: "#facc15",
        hat: "sun-hat",
        hatColour: "#fde047",
        held: "none",
      },
      greeting:
        "Hey! I'm Rowan, the lifeguard at the hot springs. I make sure everyone swims safely in the warm pools.",
      thanks:
        "The Heart of Fire is home and my whistle's back where it belongs. Swim safe, Keeper of the Flame!",
    },
  ],
  things: [
    {
      id: "ember-isle.seismograph",
      name: "Seismograph",
      shape: "machine",
      colour: "#475569",
      trim: "#dc2626",
    },
    {
      id: "ember-isle.lava-tube-cave",
      name: "Lava Tube Cave",
      shape: "door",
      colour: "#3f3f46",
      trim: "#f97316",
    },
    {
      id: "ember-isle.trebuchet",
      name: "Wobbly Trebuchet",
      shape: "cart",
      colour: "#92400e",
      trim: "#57534e",
    },
    {
      id: "ember-isle.explorers-campfire",
      name: "Explorers' Campfire",
      shape: "campfire",
      colour: "#78350f",
      trim: "#f97316",
    },
    {
      id: "ember-isle.cold-forge",
      name: "Cold Forge",
      shape: "oven",
      colour: "#44403c",
      trim: "#ea580c",
    },
    {
      id: "ember-isle.gear-machine",
      name: "Great Gear Machine",
      shape: "machine",
      colour: "#b45309",
      trim: "#a1a1aa",
    },
    {
      id: "ember-isle.mud-pool",
      name: "Bubbling Mud Pool",
      shape: "well",
      colour: "#78716c",
      trim: "#a16207",
    },
    {
      id: "ember-isle.hoard-chest",
      name: "Viking Hoard Chest",
      shape: "chest",
      colour: "#7c2d12",
      trim: "#9ca3af",
    },
    {
      id: "ember-isle.longship",
      name: "Viking Longship",
      shape: "boat",
      colour: "#a16207",
      trim: "#dc2626",
    },
    {
      id: "ember-isle.orrery",
      name: "Orrery Tower",
      shape: "clock-tower",
      colour: "#1e3a8a",
      trim: "#facc15",
    },
    {
      id: "ember-isle.muse-statue",
      name: "Statue of the Muse",
      shape: "statue",
      colour: "#e7e5e4",
      trim: "#60a5fa",
    },
    {
      id: "ember-isle.olympic-torch",
      name: "Olympic Torch",
      shape: "beacon",
      colour: "#fcd34d",
      trim: "#f97316",
    },
    {
      id: "ember-isle.steam-engine",
      name: "Hissing Steam Engine",
      shape: "robot",
      colour: "#166534",
      trim: "#d4a017",
    },
    {
      id: "ember-isle.pulley-lift",
      name: "Pulley Lift",
      shape: "gate",
      colour: "#57534e",
      trim: "#fbbf24",
    },
    {
      id: "ember-isle.rune-stone",
      name: "Rune Stone",
      shape: "totem",
      colour: "#78716c",
      trim: "#b91c1c",
    },
    {
      id: "ember-isle.temple-strongbox",
      name: "Temple Strongbox",
      shape: "safe",
      colour: "#a8a29e",
      trim: "#b45309",
    },
    {
      id: "ember-isle.geyser",
      name: "Steaming Geyser",
      shape: "fountain",
      colour: "#9ca3af",
      trim: "#7dd3fc",
    },
    {
      id: "ember-isle.dragon-rock",
      name: "Sleeping Dragon",
      shape: "boulder",
      colour: "#15803d",
      trim: "#fb923c",
    },
    {
      id: "ember-isle.basalt-columns",
      name: "Basalt Columns",
      shape: "pedestal",
      colour: "#27272a",
      trim: "#71717a",
    },
    {
      id: "ember-isle.fire-altar",
      name: "Fire Altar",
      shape: "pedestal",
      colour: "#7f1d1d",
      trim: "#fbbf24",
    },
  ],
  puzzles: [
    {
      id: "ember-isle.power-the-seismograph",
      title: "Power up the seismograph",
      at: { kind: "thing", id: "ember-isle.seismograph" },
      needs: "ember-isle.spare-battery",
      gives: "ember-isle.seismograph-reading",
      ask: "A machine with a pen resting on a roll of paper. Its little light is off: the battery box is empty.",
      hintBy: "ember-isle.engineer-adebayo",
      hint: "The seismograph feels the ground shake and draws it. It just needs a fresh battery to wake up.",
      solved:
        "Click! The light blinks on and the pen wiggles across the paper. Out rolls a seismograph reading, full of zigzags.",
    },
    {
      id: "ember-isle.reading-for-professor-okafor",
      title: "Help Professor Okafor",
      at: { kind: "islander", id: "ember-isle.professor-okafor" },
      needs: "ember-isle.seismograph-reading",
      gives: "ember-isle.volcano-map",
      ask: "Old Grumbler is rumbling, but how much? I need a reading from the seismograph, and its battery has run flat!",
      hintBy: "ember-isle.professor-okafor",
      hint: "The seismograph needs a battery. I'm sure I saw a spare one lying about the Island.",
      solved:
        '"Hmm, wobbly but not wild. We have time! Take my map of the tunnels inside Old Grumbler. It shows the safe way through the lava tube."',
    },
    {
      id: "ember-isle.explore-the-lava-tube",
      title: "Find the way through the lava tube",
      at: { kind: "thing", id: "ember-isle.lava-tube-cave" },
      needs: "ember-isle.volcano-map",
      ask: "A tunnel made long ago by flowing lava. It splits into a dozen dark passages. Which way is safe?",
      hintBy: "ember-isle.coastguard-morgan",
      hint: "Never go into a cave without knowing the way. Professor Okafor has a map of those tunnels.",
      solved:
        "Following the map, you tiptoe along the safe path. The tunnel walls are smooth and glassy, cooled from rivers of lava long ago.",
      question: {
        prompt:
          "Melted rock under the ground is called magma. What is it called when it pours out of a volcano?",
        choices: ["Lava", "Steam", "Granite"],
        answer: 0,
        whyRight:
          "Magma and lava are both molten rock, and the name depends on where it is. Once magma erupts onto the Earth's surface, it is called lava.",
        whyNot:
          "Steam is water that has become a gas, and although volcanoes give it off, it is not rock. Granite is a solid rock, formed when magma cools slowly deep underground.",
        curriculumLink:
          "Year 5 Geography: describe and understand key aspects of physical geography, including volcanoes and earthquakes",
      },
    },
    {
      id: "ember-isle.steady-the-trebuchet",
      title: "Tie down the wobbly trebuchet",
      at: { kind: "thing", id: "ember-isle.trebuchet" },
      needs: "ember-isle.coil-of-rope",
      gives: "ember-isle.fire-engine-key",
      ask: "A huge wooden catapult, creaking and rocking. Something red is tangled in its sling.",
      hintBy: "ember-isle.ms-petrakis",
      hint: "Medieval trebuchets flung boulders at castles! This one's loose and wobbly. Tie it down with a strong rope.",
      solved:
        "You lash the trebuchet tight and it stops rocking. Tangled in the sling is a red fire engine key!",
    },
    {
      id: "ember-isle.key-for-firefighter-malik",
      title: "Help Firefighter Malik",
      at: { kind: "islander", id: "ember-isle.firefighter-malik" },
      needs: "ember-isle.fire-engine-key",
      gives: "ember-isle.fire-blanket",
      ask: "I can't start my fire engine! My key went flying when somebody tested that trebuchet. Don't ask.",
      hintBy: "ember-isle.firefighter-malik",
      hint: "My key landed in the trebuchet's sling. It's far too wobbly to reach until it's tied down.",
      solved:
        '"Vroom! Back in business. Take this fire blanket. Somebody left their campfire burning, and it\'s time it was put out."',
    },
    {
      id: "ember-isle.put-out-the-campfire",
      title: "Put out the campfire safely",
      at: { kind: "thing", id: "ember-isle.explorers-campfire" },
      needs: "ember-isle.fire-blanket",
      ask: "A campfire left crackling by some explorers. Its logs have nearly all turned to grey ash.",
      hintBy: "ember-isle.lifeguard-rowan",
      hint: "Never leave a fire burning! Firefighter Malik carries a fire blanket that keeps the air away from flames.",
      solved:
        "With a grown-up's help, you lay the blanket over the fire. Without air, the flames fizzle out. All safe!",
      question: {
        prompt:
          "The burning logs have turned to ash. What kind of change is burning?",
        choices: [
          "An irreversible change: you can't turn ash back into wood",
          "A reversible change: the ash will turn back into wood",
          "Dissolving: the wood has mixed into the air like sugar in tea",
        ],
        answer: 0,
        whyRight:
          "Burning is a chemical change that makes new materials, such as ash, smoke and gases. The wood has been used up, so there is no way to get it back.",
        whyNot:
          "A reversible change can be undone, as when melted ice is frozen again, but ash never becomes wood. Dissolving is when a solid mixes into a liquid, and you can get it back by evaporating the liquid.",
        curriculumLink:
          "Year 5 Science: explain that some changes result in the formation of new materials, and that this kind of change is not usually reversible, including changes associated with burning",
      },
    },
    {
      id: "ember-isle.light-the-forge",
      title: "Light the cold forge",
      at: { kind: "thing", id: "ember-isle.cold-forge" },
      needs: "ember-isle.bag-of-charcoal",
      gives: "ember-isle.blacksmiths-hammer",
      ask: "A blacksmith's forge, cold and dark. You can just make out an anvil in the gloom.",
      hintBy: "ember-isle.shipwright-sven",
      hint: "A forge needs fuel to burn hot. Charcoal is what we Vikings used, and it still works a treat.",
      solved:
        "Fwoomph! The charcoal glows orange and lights up the whole forge. In the glow, you spot a hammer that had fallen behind the anvil.",
    },
    {
      id: "ember-isle.hammer-for-ffion",
      title: "Help Ffion the blacksmith",
      at: { kind: "islander", id: "ember-isle.ffion" },
      needs: "ember-isle.blacksmiths-hammer",
      gives: "ember-isle.iron-gear",
      ask: "My forge went out and I dropped my hammer in the dark. A blacksmith without a hammer is just a person standing near some metal!",
      hintBy: "ember-isle.ffion",
      hint: "Light the forge and you'll see my hammer. It'll need fuel, such as a bag of charcoal.",
      solved:
        'Clang, clang, clang! "Back at it! I\'ve made a new iron gear. The Great Gear Machine has been missing one for ages."',
    },
    {
      id: "ember-isle.fix-the-gear-machine",
      title: "Mend the Great Gear Machine",
      at: { kind: "thing", id: "ember-isle.gear-machine" },
      needs: "ember-isle.iron-gear",
      ask: "A wall of gears big and small, all meant to turn together. There's a gap where one gear is missing.",
      hintBy: "ember-isle.engineer-adebayo",
      hint: "That machine needs a new gear, and gears are made of iron. Ffion the blacksmith can forge one.",
      solved:
        "You slot the gear in place. With one turn of a small handle, the whole machine whirrs and clanks into life!",
      question: {
        prompt:
          "One small turn of the handle moves the whole machine. What do levers, pulleys and gears all do?",
        choices: [
          "They let a smaller force have a bigger effect",
          "They make objects lighter in weight",
          "They switch off gravity",
        ],
        answer: 0,
        whyRight:
          "Levers, pulleys and gears are mechanisms. They let you use a smaller force to move something heavy, usually by pushing, pulling or turning through a greater distance.",
        whyNot:
          "The object still weighs exactly the same, and only the effort you need gets smaller. No machine can switch off gravity, which goes on pulling the load down all the time.",
        curriculumLink:
          "Year 5 Science: recognise that some mechanisms, including levers, pulleys and gears, allow a smaller force to have a greater effect",
      },
    },
    {
      id: "ember-isle.scoop-the-mud-pool",
      title: "Scoop something from the mud pool",
      at: { kind: "thing", id: "ember-isle.mud-pool" },
      needs: "ember-isle.fishing-net",
      gives: "ember-isle.sunstone",
      ask: "A pool of warm grey mud going blip, blop, blurp. Something sparkly bobs about in the middle.",
      hintBy: "ember-isle.dr-santos",
      hint: "Don't put your hands in that mud pool, it's hot! A net on a long pole would reach it safely.",
      solved:
        "You stretch out the net and scoop. Blurp! Out comes a clear crystal, dripping with mud. It's a Viking sunstone!",
    },
    {
      id: "ember-isle.sunstone-for-sven",
      title: "Help Sven the shipwright",
      at: { kind: "islander", id: "ember-isle.shipwright-sven" },
      needs: "ember-isle.sunstone",
      gives: "ember-isle.longhouse-key",
      ask: "By Odin's beard! My sunstone slipped out of my pocket and went blip into something warm and squelchy.",
      hintBy: "ember-isle.shipwright-sven",
      hint: "It sank into the bubbling mud pool. You'd need a net to fish it out without burning your fingers.",
      solved:
        '"My sunstone! Now I can find the Sun on cloudy days. Take this key to the hoard chest in the longhouse. The saga says a treasure is inside."',
    },
    {
      id: "ember-isle.open-the-hoard-chest",
      title: "Open the Viking hoard chest",
      at: { kind: "thing", id: "ember-isle.hoard-chest" },
      needs: "ember-isle.longhouse-key",
      ask: "A great iron-bound chest in the Viking longhouse. Its lock is carved like a dragon's mouth.",
      hintBy: "ember-isle.ms-petrakis",
      hint: "That hoard chest has been locked for a thousand years. Sven the shipwright keeps the dragon-headed key.",
      solved:
        "The dragon lock clicks open. Inside are silver coins, brooches and a saga about Vikings sailing to England.",
      question: {
        prompt:
          "Which Anglo-Saxon king of Wessex fought the Vikings and became known as 'the Great'?",
        choices: ["Alfred", "Harold Godwinson", "Edward the Confessor"],
        answer: 0,
        whyRight:
          "Alfred became king of Wessex in 871 and defeated the Viking leader Guthrum at Edington in 878. He also built fortified towns and encouraged learning, so he is remembered as Alfred the Great.",
        whyNot:
          "Harold Godwinson was king almost 200 years later and was killed at the Battle of Hastings in 1066. Edward the Confessor ruled just before Harold and was known for being religious.",
        curriculumLink:
          "Year 5 History: the Viking and Anglo-Saxon struggle for the Kingdom of England to the time of Edward the Confessor",
      },
    },
    {
      id: "ember-isle.bail-out-the-longship",
      title: "Bail out the longship",
      at: { kind: "thing", id: "ember-isle.longship" },
      needs: "ember-isle.empty-bucket",
      gives: "ember-isle.brass-telescope",
      ask: "A Viking longship with a dragon on its prow. It's half full of rainwater, and something brass glints under the surface.",
      hintBy: "ember-isle.lifeguard-rowan",
      hint: "That longship is full of rainwater. Bail it out with a bucket before it sinks!",
      solved:
        "Splosh, splosh, splosh! Bucket by bucket, the water goes over the side. Rolling in the bottom is a brass telescope.",
    },
    {
      id: "ember-isle.telescope-for-coastguard-morgan",
      title: "Help Coastguard Morgan",
      at: { kind: "islander", id: "ember-isle.coastguard-morgan" },
      needs: "ember-isle.brass-telescope",
      gives: "ember-isle.book-of-planets",
      ask: "I've lost my telescope! I was admiring the Viking longship and it rolled right out of my hands. Then it rained. A lot.",
      hintBy: "ember-isle.coastguard-morgan",
      hint: "My telescope is somewhere in the longship, under all that rainwater. You'll need to bail it out.",
      solved:
        '"Back on watch! Here, take my Book of the Planets. The Orrery Tower has stopped, and this book shows how it should move."',
    },
    {
      id: "ember-isle.set-the-orrery",
      title: "Set the planets turning",
      at: { kind: "thing", id: "ember-isle.orrery" },
      needs: "ember-isle.book-of-planets",
      ask: "A tower with a giant model of the solar system on top. The planets are stuck in a jumble round the golden Sun.",
      hintBy: "ember-isle.professor-okafor",
      hint: "To fix the orrery, you need to know how the planets move. Coastguard Morgan has a book all about them.",
      solved:
        "Following the book, you set each planet in its place. The orrery whirrs, and the Earth begins its long journey round the Sun.",
      question: {
        prompt: "How long does the Earth take to travel once around the Sun?",
        choices: ["About 365 days", "About 24 hours", "About 7 days"],
        answer: 0,
        whyRight:
          "The Earth moves around the Sun on a path called an orbit. One full orbit takes about 365 and a quarter days, and that is what we call a year.",
        whyNot:
          "24 hours is the time the Earth takes to spin once on its own axis, which gives us day and night. Seven days make a week, which is not based on the Earth's journey around the Sun.",
        curriculumLink:
          "Year 5 Science: describe the movement of the Earth, and other planets, relative to the Sun in the solar system",
      },
    },
    {
      id: "ember-isle.play-for-the-muse",
      title: "Play a tune for the Muse",
      at: { kind: "thing", id: "ember-isle.muse-statue" },
      needs: "ember-isle.shepherds-flute",
      gives: "ember-isle.play-script",
      ask: "A marble statue at the edge of the Greek theatre. She holds a rolled-up scroll and a sign says: SHE GIVES HER GIFTS FOR MUSIC.",
      hintBy: "ember-isle.ffion",
      hint: "The Muses loved music. Play her a tune and she might just share what she's holding.",
      solved:
        "You play a breezy tune on the flute. The Muse's marble fingers open, and the scroll drops into your hands. It's a play script!",
    },
    {
      id: "ember-isle.script-for-theo",
      title: "Help Theo the actor",
      at: { kind: "islander", id: "ember-isle.theo" },
      needs: "ember-isle.play-script",
      gives: "ember-isle.sun-mirror",
      ask: "Disaster! The audience is seated and I've forgotten my lines. The Muse statue took my script for safekeeping, and she won't give it back without a song!",
      hintBy: "ember-isle.theo",
      hint: "The Muse only gives things in return for music. Find something to play a tune on.",
      solved:
        '"My lines! The show must go on! Take this Sun mirror. The Olympic flame went out, and the Greeks lit it with sunshine."',
    },
    {
      id: "ember-isle.light-the-olympic-torch",
      title: "Relight the Olympic flame",
      at: { kind: "thing", id: "ember-isle.olympic-torch" },
      needs: "ember-isle.sun-mirror",
      ask: "A tall golden torch for the Ember Isle Games. Its bowl is cold and dark, and the Sun is beaming down on it.",
      hintBy: "ember-isle.firefighter-malik",
      hint: "The Olympic flame is lit safely with a curved mirror that gathers the Sun's rays. Theo has one.",
      solved:
        "You tilt the mirror towards the Sun. A beam of light gathers in the bowl and, whoosh, the Olympic flame bursts into life!",
      question: {
        prompt: "The very first Olympic Games were held in which country?",
        choices: ["Greece", "Egypt", "Norway"],
        answer: 0,
        whyRight:
          "The first recorded Olympic Games took place at Olympia in Greece in 776 BC. They were part of a festival to honour the god Zeus, and the name Olympic comes from Olympia.",
        whyNot:
          "Ancient Egypt is famous for its pharaohs and pyramids, but the Games did not begin there. Norway has hosted the modern Winter Olympics, which only started in the twentieth century.",
        curriculumLink:
          "Year 5 History: Ancient Greece – a study of Greek life and achievements and their influence on the western world",
      },
    },
    {
      id: "ember-isle.fix-the-steam-engine",
      title: "Fix the hissing steam engine",
      at: { kind: "thing", id: "ember-isle.steam-engine" },
      needs: "ember-isle.spanner",
      gives: "ember-isle.pulley-wheel",
      ask: "A green steam engine, hissing and puffing. A loose bolt is rattling on its side panel.",
      hintBy: "ember-isle.firefighter-malik",
      hint: "That steam engine's leaking steam from a loose bolt. A spanner would tighten it up.",
      solved:
        "A few turns of the spanner and the hissing stops. The side panel swings open, and inside is a spare pulley wheel.",
    },
    {
      id: "ember-isle.wheel-for-engineer-adebayo",
      title: "Help Engineer Adebayo",
      at: { kind: "islander", id: "ember-isle.engineer-adebayo" },
      needs: "ember-isle.pulley-wheel",
      gives: "ember-isle.lift-ticket",
      ask: "My pulley lift has lost its wheel, and the rope just flops about! I keep a spare inside the steam engine, but its panel is bolted shut.",
      hintBy: "ember-isle.engineer-adebayo",
      hint: "Undo the steam engine's side panel and the spare wheel will be inside. Any spanner will do the job.",
      solved:
        'Engineer Adebayo fits the wheel in a jiffy. "Perfect! Here\'s a ticket for the very first ride on the mended lift."',
    },
    {
      id: "ember-isle.ride-the-pulley-lift",
      title: "Ride the pulley lift",
      at: { kind: "thing", id: "ember-isle.pulley-lift" },
      needs: "ember-isle.lift-ticket",
      ask: "A wooden lift on a rope and pulley. A sign says: LIFT SHAFT 3.5 METRES TALL. TICKETS ONLY.",
      hintBy: "ember-isle.ffion",
      hint: "Only engineers hand out tickets for that lift. Help Engineer Adebayo and she might give you one.",
      solved:
        "You hand over your ticket and the lift creaks smoothly upwards. What a view of the steaming Island!",
      question: {
        prompt:
          "The lift shaft is 3.5 metres tall. How many centimetres is that?",
        choices: ["350 cm", "35 cm", "3500 cm"],
        answer: 0,
        whyRight:
          "There are 100 centimetres in every metre, so multiply by 100. 3.5 × 100 = 350, as each digit moves two places to the left.",
        whyNot:
          "35 cm comes from multiplying by 10 instead of 100, and is about as long as a big ruler. 3500 comes from multiplying by 1000, which would change metres into millimetres.",
        curriculumLink:
          "Year 5 Maths: convert between different units of metric measure (for example, kilometre and metre; centimetre and metre)",
      },
    },
    {
      id: "ember-isle.read-the-rune-stone",
      title: "Read the rune stone",
      at: { kind: "thing", id: "ember-isle.rune-stone" },
      needs: "ember-isle.magnifying-glass",
      gives: "ember-isle.rune-rubbing",
      ask: "A tall standing stone covered in tiny scratched runes, far too small and worn to read by eye.",
      hintBy: "ember-isle.shipwright-sven",
      hint: "Our runes are very old and very small. You'd need something to make them look bigger.",
      solved:
        "Through the magnifying glass, the runes jump out. You rub them onto paper with a lump of charcoal and keep the rune rubbing.",
    },
    {
      id: "ember-isle.rubbing-for-ms-petrakis",
      title: "Help Ms Petrakis the historian",
      at: { kind: "islander", id: "ember-isle.ms-petrakis" },
      needs: "ember-isle.rune-rubbing",
      gives: "ember-isle.numeral-coin",
      ask: "The rune stone holds the secret of the Temple Strongbox, but my eyes aren't what they were. If only I had a copy of the runes!",
      hintBy: "ember-isle.ms-petrakis",
      hint: "The runes are too small to see. Look at them through a magnifying glass, then make a rubbing.",
      solved:
        "\"Aha! The runes say: 'Use the numeral coin, and remember the number.' Here's the coin. I've had it for years and never known what it was for!\"",
    },
    {
      id: "ember-isle.open-the-temple-strongbox",
      title: "Open the Temple Strongbox",
      at: { kind: "thing", id: "ember-isle.temple-strongbox" },
      needs: "ember-isle.numeral-coin",
      ask: "A stone strongbox with a coin slot and a number dial. Carved on the front are the letters DCCL.",
      hintBy: "ember-isle.theo",
      hint: "The strongbox needs a special coin, and the right number on its dial. Ms Petrakis loves a puzzle like that.",
      solved:
        "You drop in the coin and turn the dial. The strongbox grinds open, and inside is an ancient carving of the Heart of Fire.",
      question: {
        prompt: "What number do the Roman numerals DCCL stand for?",
        choices: ["750", "650", "1250"],
        answer: 0,
        whyRight:
          "D is 500, C is 100 and L is 50. The numerals go from largest to smallest, so you add them all: 500 + 100 + 100 + 50 = 750.",
        whyNot:
          "650 is DCL, which has only one C. 1250 is MCCL, which starts with M for 1000 instead of D for 500.",
        curriculumLink:
          "Year 5 Maths: read Roman numerals to 1000 (M) and recognise years written in Roman numerals",
      },
    },
    {
      id: "ember-isle.fill-at-the-geyser",
      title: "Collect water from the geyser",
      at: { kind: "thing", id: "ember-isle.geyser" },
      needs: "ember-isle.empty-bottle",
      gives: "ember-isle.bottle-of-spring-water",
      ask: "A geyser that shoots up a tall fountain of warm water every few minutes. Whoosh!",
      hintBy: "ember-isle.professor-okafor",
      hint: "Geysers are heated by hot rock deep underground. Catch some of its water in a bottle, keeping well back.",
      solved:
        "You wait, wait, wait... WHOOSH! A splash of warm, fizzy water lands right in your bottle. Now it's full of spring water.",
    },
    {
      id: "ember-isle.water-for-dr-santos",
      title: "Help Dr Santos",
      at: { kind: "islander", id: "ember-isle.dr-santos" },
      needs: "ember-isle.bottle-of-spring-water",
      gives: "ember-isle.soothing-potion",
      ask: "The sleeping dragon has a sniffly cold, and every sneeze shakes the Island! I need warm water to mix a soothing potion.",
      hintBy: "ember-isle.dr-santos",
      hint: "The geyser shoots out lovely warm water. Bring me some in a bottle.",
      solved:
        'Dr Santos stirs in honey and lemon. "There! One soothing potion. Give it to the dragon gently, so it doesn\'t wake."',
    },
    {
      id: "ember-isle.soothe-the-dragon",
      title: "Soothe the sleeping dragon",
      at: { kind: "thing", id: "ember-isle.dragon-rock" },
      needs: "ember-isle.soothing-potion",
      ask: "A huge green dragon, curled up like a boulder and snoring. Every few seconds it goes: ah... ah... AH-CHOO!",
      hintBy: "ember-isle.theo",
      hint: "That poor dragon has a cold. Dr Santos knows how to mix a soothing potion.",
      solved:
        "You pour the potion into the dragon's open mouth mid-snore. It smacks its lips, sighs happily and sleeps on without a single sneeze.",
      question: {
        prompt:
          "Which word in this sentence is a modal verb? 'The dragon might wake up soon.'",
        choices: ["might", "dragon", "soon"],
        answer: 0,
        whyRight:
          "A modal verb goes with another verb to show how certain, possible or necessary something is. Here, might tells us that waking up is possible but not certain.",
        whyNot:
          "Dragon is a noun, because it names the creature. Soon is an adverb, because it tells us when the dragon could wake up.",
        curriculumLink:
          "Year 5 English: indicate degrees of possibility using adverbs or modal verbs",
      },
    },
    {
      id: "ember-isle.chip-the-basalt",
      title: "Chip at the basalt columns",
      at: { kind: "thing", id: "ember-isle.basalt-columns" },
      needs: "ember-isle.pickaxe",
      gives: "ember-isle.lifeguard-whistle",
      ask: "Tall, six-sided columns of dark rock, made when lava cooled very slowly. Something orange is wedged in a crack.",
      hintBy: "ember-isle.coastguard-morgan",
      hint: "Basalt is very hard rock. You'd need a pickaxe to chip away at that crack.",
      solved:
        "Chip, chip, ping! A sliver of rock falls away, and out pops an orange lifeguard whistle on a red cord.",
    },
    {
      id: "ember-isle.whistle-for-rowan",
      title: "Help Rowan the lifeguard",
      at: { kind: "islander", id: "ember-isle.lifeguard-rowan" },
      needs: "ember-isle.lifeguard-whistle",
      gives: "ember-isle.heart-of-fire",
      ask: "I can't guard the hot springs without my whistle! It fell into a crack in the basalt columns and it's stuck fast.",
      hintBy: "ember-isle.lifeguard-rowan",
      hint: "My whistle is wedged in hard rock. You'll need a proper tool for chipping at stone.",
      solved:
        "Peeeep! \"That's better! Oh, and I found this glowing stone at the bottom of the warmest pool. I think it's the Heart of Fire!\"",
    },
    {
      id: "ember-isle.return-the-heart-of-fire",
      title: "Return the Heart of Fire",
      at: { kind: "thing", id: "ember-isle.fire-altar" },
      needs: "ember-isle.heart-of-fire",
      ask: "An ancient stone altar with an empty hollow on top. Carved round it: ONLY A PRIME NUMBER WILL WAKE THE ALTAR.",
      hintBy: "ember-isle.professor-okafor",
      hint: "The Fire Altar needs the Heart of Fire back. Rowan the lifeguard spends all day at the warm pools, where it might have rolled.",
      solved:
        "You set the Heart of Fire in its hollow and press the right number. The altar glows, and Old Grumbler gives one last happy rumble before settling down to sleep.",
      question: {
        prompt: "Which of these numbers is a prime number?",
        choices: ["13", "15", "21"],
        answer: 0,
        whyRight:
          "A prime number has exactly two factors, 1 and itself. Only 1 and 13 divide into 13 without a remainder, so it is prime.",
        whyNot:
          "15 is not prime because 3 × 5 = 15. 21 is not prime because 3 × 7 = 21. Numbers with extra factors like these are called composite numbers.",
        curriculumLink:
          "Year 5 Maths: know and use the vocabulary of prime numbers, prime factors and composite (non-prime) numbers",
      },
    },
  ],
};
