import type { IslandQuest } from "../island-quest-rules.js";

/**
 * Meadow Isle's Quest, for Year 1: the Great Meadow Fair opens tomorrow,
 * but everything on the Island has gone wrong. Its questions come from
 * the Year 1 National Curriculum.
 */
export const meadowIsleQuest: IslandQuest = {
  islandId: "meadow-isle",
  title: "The Great Meadow Fair",
  story:
    "The Great Meadow Fair opens tomorrow, but everything has gone wrong! The gate is locked, the lamps are dark and the Mayor's grand chest is stuck shut. Pick up the things you find, talk to the people of Meadow Isle, and use what is in your rucksack to put it all right.",
  trophyName: "Meadow Fair Hero",
  lyingFindIds: [
    "meadow-isle.rusty-key",
    "meadow-isle.empty-bucket",
    "meadow-isle.seed-packet",
    "meadow-isle.grain-sack",
    "meadow-isle.spanner",
    "meadow-isle.empty-jar",
    "meadow-isle.silver-key",
    "meadow-isle.coil-of-rope",
    "meadow-isle.juicy-bone",
    "meadow-isle.paintbrush",
  ],
  finds: [
    {
      id: "meadow-isle.rusty-key",
      name: "Rusty Key",
      about: "An old orange key. It looks like it fits a wooden door.",
      look: { shape: "key", colour: "#b45f2a", trim: "#7c3f1d" },
    },
    {
      id: "meadow-isle.police-whistle",
      name: "Police Whistle",
      about: "A shiny silver whistle on a blue cord.",
      look: { shape: "whistle", colour: "#cbd5e1", trim: "#1e3a8a" },
    },
    {
      id: "meadow-isle.fair-ticket",
      name: "Fair Ticket",
      about: "A golden ticket that says ADMIT ONE to the Great Meadow Fair.",
      look: { shape: "ticket", colour: "#facc15", trim: "#b45309" },
    },
    {
      id: "meadow-isle.empty-bucket",
      name: "Empty Bucket",
      about: "A tin bucket with nothing in it.",
      look: { shape: "bucket", colour: "#94a3b8", trim: "#475569" },
    },
    {
      id: "meadow-isle.bucket-of-water",
      name: "Bucket of Water",
      about: "A bucket full to the top with cold well water.",
      look: { shape: "bucket", colour: "#94a3b8", trim: "#38bdf8" },
    },
    {
      id: "meadow-isle.brass-lantern",
      name: "Brass Lantern",
      about: "A lantern with a bright, warm glow.",
      look: { shape: "lantern", colour: "#d4a017", trim: "#fde68a" },
    },
    {
      id: "meadow-isle.seed-packet",
      name: "Packet of Seeds",
      about: "A little paper packet with a carrot on the front.",
      look: { shape: "seed-bag", colour: "#fb923c", trim: "#16a34a" },
    },
    {
      id: "meadow-isle.giant-carrot",
      name: "Giant Carrot",
      about: "The biggest, crunchiest carrot you have ever seen.",
      look: { shape: "carrot", colour: "#f97316", trim: "#22c55e" },
    },
    {
      id: "meadow-isle.watering-can",
      name: "Watering Can",
      about: "A green watering can with a long spout.",
      look: { shape: "watering-can", colour: "#16a34a", trim: "#bbf7d0" },
    },
    {
      id: "meadow-isle.grain-sack",
      name: "Sack of Grain",
      about: "A heavy sack of golden wheat grains.",
      look: { shape: "seed-bag", colour: "#d6b370", trim: "#a16207" },
    },
    {
      id: "meadow-isle.bag-of-flour",
      name: "Bag of Flour",
      about: "Soft white flour, freshly ground at the windmill.",
      look: { shape: "seed-bag", colour: "#f5f5f4", trim: "#a8a29e" },
    },
    {
      id: "meadow-isle.fresh-loaf",
      name: "Fresh Loaf",
      about: "A warm loaf of bread that smells wonderful.",
      look: { shape: "bread", colour: "#c2803a", trim: "#f1c27d" },
    },
    {
      id: "meadow-isle.spanner",
      name: "Spanner",
      about: "A metal spanner for tightening and loosening things.",
      look: { shape: "spanner", colour: "#9ca3af", trim: "#ef4444" },
    },
    {
      id: "meadow-isle.lost-letter",
      name: "Lost Letter",
      about: "A letter with a red stamp. It must be delivered!",
      look: { shape: "letter", colour: "#fef3c7", trim: "#dc2626" },
    },
    {
      id: "meadow-isle.meadow-map",
      name: "Map of Meadow Isle",
      about: "A map of the Island, with North at the top.",
      look: { shape: "map", colour: "#fde68a", trim: "#2563eb" },
    },
    {
      id: "meadow-isle.empty-jar",
      name: "Empty Jar",
      about: "A clean glass jar with a lid.",
      look: { shape: "jar", colour: "#bae6fd", trim: "#e2e8f0" },
    },
    {
      id: "meadow-isle.jar-of-honey",
      name: "Jar of Honey",
      about: "Sticky golden honey from the Meadow bees.",
      look: { shape: "jar", colour: "#f59e0b", trim: "#fde68a" },
    },
    {
      id: "meadow-isle.silver-bell",
      name: "Silver Bell",
      about: "A little bell that rings with a clear ting-a-ling.",
      look: { shape: "bell", colour: "#e5e7eb", trim: "#facc15" },
    },
    {
      id: "meadow-isle.silver-key",
      name: "Silver Key",
      about: "A small silver key with a book on its handle.",
      look: { shape: "key", colour: "#e5e7eb", trim: "#6366f1" },
    },
    {
      id: "meadow-isle.story-book",
      name: "Story Book",
      about: "Miss Ling's favourite book of stories.",
      look: { shape: "book", colour: "#7c3aed", trim: "#fde68a" },
    },
    {
      id: "meadow-isle.gold-star-badge",
      name: "Gold Star Badge",
      about: "A badge for being super helpful.",
      look: { shape: "badge", colour: "#facc15", trim: "#2563eb" },
    },
    {
      id: "meadow-isle.coil-of-rope",
      name: "Coil of Rope",
      about: "A long, strong rope, neatly coiled.",
      look: { shape: "rope", colour: "#c8a165", trim: "#8a6a3a" },
    },
    {
      id: "meadow-isle.brass-telescope",
      name: "Brass Telescope",
      about: "A telescope for spotting ships far out at sea.",
      look: { shape: "telescope", colour: "#b8860b", trim: "#1f2937" },
    },
    {
      id: "meadow-isle.lamp-crystal",
      name: "Lamp Crystal",
      about: "A sparkling crystal that makes the lighthouse lamp shine.",
      look: { shape: "crystal", colour: "#fde047", trim: "#fef9c3" },
    },
    {
      id: "meadow-isle.juicy-bone",
      name: "Juicy Bone",
      about: "A big bone. A dog would love this!",
      look: { shape: "bone", colour: "#f5f5f4", trim: "#e7e5e4" },
    },
    {
      id: "meadow-isle.name-tag",
      name: "Biscuit's Name Tag",
      about: "A little round tag that says BISCUIT.",
      look: { shape: "medal", colour: "#60a5fa", trim: "#f8fafc" },
    },
    {
      id: "meadow-isle.owl-feather",
      name: "Owl Feather",
      about: "A soft brown and white feather from a barn owl.",
      look: { shape: "feather", colour: "#a16207", trim: "#fef3c7" },
    },
    {
      id: "meadow-isle.paintbrush",
      name: "Paintbrush",
      about: "A brush with soft bristles, ready for painting.",
      look: { shape: "paintbrush", colour: "#b45309", trim: "#f8fafc" },
    },
    {
      id: "meadow-isle.bunting-flags",
      name: "Bunting Flags",
      about: "A string of bright flags in red, yellow and blue.",
      look: { shape: "scarf", colour: "#ef4444", trim: "#facc15" },
    },
    {
      id: "meadow-isle.big-brass-key",
      name: "Big Brass Key",
      about: "The Mayor's own key to the grand chest of the fair.",
      look: { shape: "key", colour: "#facc15", trim: "#b45309" },
    },
  ],
  islanders: [
    {
      id: "meadow-isle.officer-patel",
      name: "Officer Patel",
      role: "Police Officer",
      look: {
        skin: "#a86b45",
        hair: "#1f1a17",
        hairStyle: "bun",
        hasBeard: false,
        outfit: "uniform",
        top: "#1e3a8a",
        legs: "#1e293b",
        hat: "police-helmet",
        hatColour: "#1e293b",
        held: "none",
      },
      greeting:
        "Hello! I'm Officer Patel. I keep Meadow Isle safe, and I always help people who are lost.",
      thanks:
        "Thanks to you, everyone can get into the fair safely. You'd make a brilliant police officer!",
    },
    {
      id: "meadow-isle.firefighter-jones",
      name: "Firefighter Jones",
      role: "Firefighter",
      look: {
        skin: "#f1c7a5",
        hair: "#7a3e1d",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "coat",
        top: "#374151",
        legs: "#1f2937",
        hat: "fire-helmet",
        hatColour: "#facc15",
        held: "hose",
      },
      greeting:
        "Hi there! I'm Firefighter Jones. I put out fires and teach everyone how to stay safe.",
      thanks:
        "The fair is safe and bright now. Remember: if you ever see a fire, tell a grown-up straight away!",
    },
    {
      id: "meadow-isle.farmer-rosie",
      name: "Farmer Rosie",
      role: "Farmer",
      look: {
        skin: "#f6d3b8",
        hair: "#d99a3e",
        hairStyle: "long",
        hasBeard: false,
        outfit: "overalls",
        top: "#3b6ea5",
        legs: "#3b6ea5",
        hat: "sun-hat",
        hatColour: "#e2c275",
        held: "basket",
      },
      greeting:
        "Howdy! I'm Farmer Rosie. I grow vegetables and look after the animals on Meadow Farm.",
      thanks:
        "My donkey Dottie loved that carrot, and the flowers are blooming. Thank you, little farmer!",
    },
    {
      id: "meadow-isle.baker-crumb",
      name: "Mr Crumb",
      role: "Baker",
      look: {
        skin: "#8d5a3b",
        hair: "#2d2a26",
        hairStyle: "bald",
        hasBeard: true,
        outfit: "apron",
        top: "#f8fafc",
        legs: "#6b7280",
        hat: "chef-hat",
        hatColour: "#ffffff",
        held: "none",
      },
      greeting:
        "Good day! I'm Mr Crumb the baker. I bake bread, buns and the best cakes on the Island.",
      thanks:
        "The picnic is ready and the whole fair smells of fresh bread. You're a super baker's helper!",
    },
    {
      id: "meadow-isle.postie-pip",
      name: "Pip",
      role: "Postal Worker",
      look: {
        skin: "#e8b98f",
        hair: "#3b2a1e",
        hairStyle: "short",
        hasBeard: false,
        outfit: "uniform",
        top: "#c0392b",
        legs: "#1e3a8a",
        hat: "cap",
        hatColour: "#c0392b",
        held: "clipboard",
      },
      greeting:
        "Hiya! I'm Pip the postie. I carry letters and parcels to every house on Meadow Isle.",
      thanks:
        "Every letter delivered, and you found your way with the map. Top marks!",
    },
    {
      id: "meadow-isle.nurse-ada",
      name: "Nurse Ada",
      role: "Nurse",
      look: {
        skin: "#5c3a28",
        hair: "#111111",
        hairStyle: "curly",
        hasBeard: false,
        outfit: "uniform",
        top: "#60a5fa",
        legs: "#1e3a8a",
        hat: "nurse-cap",
        hatColour: "#ffffff",
        held: "stethoscope",
      },
      greeting:
        "Hello, sweetheart. I'm Nurse Ada. I help people feel better when they're poorly.",
      thanks:
        "My throat feels much better with that honey. Remember to wash your hands and eat your greens!",
    },
    {
      id: "meadow-isle.miss-ling",
      name: "Miss Ling",
      role: "Teacher",
      look: {
        skin: "#f0d2b0",
        hair: "#111111",
        hairStyle: "long",
        hasBeard: false,
        outfit: "dress",
        top: "#a855f7",
        legs: "#7e22ce",
        hat: "none",
        hatColour: "#000000",
        held: "book",
      },
      greeting:
        "Good morning! I'm Miss Ling, the teacher at Meadow School. I love stories and sums.",
      thanks:
        "You've been reading, counting and thinking so well today. Here's a big smile for you!",
    },
    {
      id: "meadow-isle.captain-gull",
      name: "Captain Gull",
      role: "Lighthouse Keeper",
      look: {
        skin: "#f3c9a8",
        hair: "#e5e7eb",
        hairStyle: "short",
        hasBeard: true,
        outfit: "coat",
        top: "#1e3a8a",
        legs: "#1f2937",
        hat: "captain-hat",
        hatColour: "#0f172a",
        held: "lantern",
      },
      greeting:
        "Ahoy, shipmate! I'm Captain Gull. I keep the lighthouse shining so ships don't bump into the rocks.",
      thanks:
        "The lighthouse shines out over the sea again. The ships will all get home safely. Thank you!",
    },
    {
      id: "meadow-isle.dr-wren",
      name: "Dr Wren",
      role: "Vet",
      look: {
        skin: "#c58c63",
        hair: "#5b3a29",
        hairStyle: "ponytail",
        hasBeard: false,
        outfit: "coat",
        top: "#e5e7eb",
        legs: "#334155",
        hat: "beanie",
        hatColour: "#16a34a",
        held: "none",
      },
      greeting:
        "Hello! I'm Dr Wren, the vet. I look after animals when they're ill or hurt, from puppies to ponies.",
      thanks:
        "Biscuit is home and the owls are happy. You're so kind to animals!",
    },
    {
      id: "meadow-isle.mayor-bunting",
      name: "Mayor Bunting",
      role: "Mayor",
      look: {
        skin: "#f3c9a8",
        hair: "#9ca3af",
        hairStyle: "short",
        hasBeard: true,
        outfit: "coat",
        top: "#7c2d12",
        legs: "#1f2937",
        hat: "top-hat",
        hatColour: "#111827",
        held: "staff",
      },
      greeting:
        "Welcome, welcome! I'm Mayor Bunting. I'm in charge of the Great Meadow Fair, and oh dear, nothing is ready!",
      thanks:
        "The Great Meadow Fair is open, all thanks to you! Three cheers for our hero!",
    },
  ],
  things: [
    {
      id: "meadow-isle.garden-shed",
      name: "Garden Shed",
      shape: "door",
      colour: "#7a5230",
      trim: "#3f6b4a",
    },
    {
      id: "meadow-isle.fairground-gate",
      name: "Fairground Gate",
      shape: "gate",
      colour: "#b45309",
      trim: "#facc15",
    },
    {
      id: "meadow-isle.village-well",
      name: "Village Well",
      shape: "well",
      colour: "#9ca3af",
      trim: "#7a5230",
    },
    {
      id: "meadow-isle.dark-lamp-post",
      name: "Dark Lamp Post",
      shape: "lamp-post",
      colour: "#1f2937",
      trim: "#fde68a",
    },
    {
      id: "meadow-isle.vegetable-patch",
      name: "Vegetable Patch",
      shape: "garden-bed",
      colour: "#6b4423",
      trim: "#4ade80",
    },
    {
      id: "meadow-isle.thirsty-flower-bed",
      name: "Thirsty Flower Bed",
      shape: "garden-bed",
      colour: "#7c4a2d",
      trim: "#f472b6",
    },
    {
      id: "meadow-isle.windmill-millstones",
      name: "Millstones",
      shape: "machine",
      colour: "#9ca3af",
      trim: "#d6d3d1",
    },
    {
      id: "meadow-isle.picnic-hamper",
      name: "Picnic Hamper",
      shape: "chest",
      colour: "#c08a4a",
      trim: "#ef4444",
    },
    {
      id: "meadow-isle.stuck-postbox",
      name: "Stuck Postbox",
      shape: "mailbox",
      colour: "#dc2626",
      trim: "#111827",
    },
    {
      id: "meadow-isle.compass-stone",
      name: "Compass Stone",
      shape: "pedestal",
      colour: "#a8a29e",
      trim: "#facc15",
    },
    {
      id: "meadow-isle.beehive",
      name: "Beehive",
      shape: "beehive",
      colour: "#f5d76e",
      trim: "#7a5230",
    },
    {
      id: "meadow-isle.listening-statue",
      name: "Listening Statue",
      shape: "statue",
      colour: "#d6d3d1",
      trim: "#93c5fd",
    },
    {
      id: "meadow-isle.library-chest",
      name: "Library Chest",
      shape: "chest",
      colour: "#6b4423",
      trim: "#c0c0c0",
    },
    {
      id: "meadow-isle.prize-pedestal",
      name: "Prize Pedestal",
      shape: "pedestal",
      colour: "#f8fafc",
      trim: "#facc15",
    },
    {
      id: "meadow-isle.rowing-boat",
      name: "Drifting Rowing Boat",
      shape: "boat",
      colour: "#2563eb",
      trim: "#f8fafc",
    },
    {
      id: "meadow-isle.lighthouse-beacon",
      name: "Harbour Beacon",
      shape: "beacon",
      colour: "#ef4444",
      trim: "#fde047",
    },
    {
      id: "meadow-isle.pet-pen",
      name: "Pet Pen",
      shape: "cage",
      colour: "#a16207",
      trim: "#d97706",
    },
    {
      id: "meadow-isle.owl-totem",
      name: "Owl Post",
      shape: "totem",
      colour: "#8b5a2b",
      trim: "#fbbf24",
    },
    {
      id: "meadow-isle.paint-cart",
      name: "Paint Cart",
      shape: "cart",
      colour: "#f59e0b",
      trim: "#3b82f6",
    },
    {
      id: "meadow-isle.grand-fair-chest",
      name: "Grand Fair Chest",
      shape: "chest",
      colour: "#facc15",
      trim: "#b45309",
    },
  ],
  puzzles: [
    {
      id: "meadow-isle.open-the-shed",
      title: "Open the garden shed",
      at: { kind: "thing", id: "meadow-isle.garden-shed" },
      needs: "meadow-isle.rusty-key",
      gives: "meadow-isle.police-whistle",
      ask: "The shed door is locked tight. Something shiny glints through the window.",
      hintBy: "meadow-isle.mayor-bunting",
      hint: "That old garden shed has been locked for years. Look out for a rusty key lying about!",
      solved:
        "Creak! The rusty key turns and the door swings open. Inside, hanging on a nail, is a police whistle.",
    },
    {
      id: "meadow-isle.whistle-for-officer-patel",
      title: "Help Officer Patel",
      at: { kind: "islander", id: "meadow-isle.officer-patel" },
      needs: "meadow-isle.police-whistle",
      gives: "meadow-isle.fair-ticket",
      ask: "Oh dear, I've lost my whistle! I can't keep the fair safe without it. I think I left it in a shed somewhere.",
      hintBy: "meadow-isle.officer-patel",
      hint: "My whistle has a blue cord. I was tidying the garden shed when I last had it.",
      solved:
        'Peep peep! "My whistle! Thank you! Here, take this golden ticket to the fair. You\'ve earned it."',
    },
    {
      id: "meadow-isle.open-the-fair-gate",
      title: "Open the fairground gate",
      at: { kind: "thing", id: "meadow-isle.fairground-gate" },
      needs: "meadow-isle.fair-ticket",
      ask: "The gate is shut. A sign says: GATE OPENS AT 9 O'CLOCK. PLEASE SHOW YOUR TICKET.",
      hintBy: "meadow-isle.postie-pip",
      hint: "You need a ticket to get through the fairground gate. Officer Patel hands them out to helpful people.",
      solved:
        "The gatekeeper checks your ticket, the clock strikes nine, and the gate swings open. Welcome to the fair!",
      question: {
        prompt:
          "The gate opens at 9 o'clock. Where are the clock's hands at 9 o'clock?",
        choices: [
          "The short hand points to 9 and the long hand points to 12",
          "The short hand points to 12 and the long hand points to 9",
          "Both hands point to 6",
        ],
        answer: 0,
        whyRight:
          "At 9 o'clock the short hour hand points to 9. The long hand points up to 12, and that means o'clock.",
        whyNot:
          "With the hands swapped, the short hand is at 12, so it is not 9 o'clock. When both hands point down at 6, the short hand is not at 9.",
        curriculumLink:
          "Year 1 Maths: tell the time to the hour and draw the hands on a clock face to show these times",
      },
    },
    {
      id: "meadow-isle.fill-the-bucket",
      title: "Fill the bucket at the well",
      at: { kind: "thing", id: "meadow-isle.village-well" },
      needs: "meadow-isle.empty-bucket",
      gives: "meadow-isle.bucket-of-water",
      ask: "A deep stone well. You can hear water splashing at the bottom.",
      hintBy: "meadow-isle.farmer-rosie",
      hint: "The village well has the freshest water. You'll need a bucket to carry some, though!",
      solved:
        "You lower the bucket down, down, down... splash! Up it comes, full of cold, clear water.",
    },
    {
      id: "meadow-isle.water-for-firefighter-jones",
      title: "Help Firefighter Jones",
      at: { kind: "islander", id: "meadow-isle.firefighter-jones" },
      needs: "meadow-isle.bucket-of-water",
      gives: "meadow-isle.brass-lantern",
      ask: "My fire engine's water tank is empty, and I need it full in case of fire at the fair. Can you bring me some water?",
      hintBy: "meadow-isle.firefighter-jones",
      hint: "Water comes from the village well. Fill a bucket and bring it here, quick as you can!",
      solved:
        '"Brilliant! The tank is full. Here, I found this lantern on my rounds. It might light up the dark lamp post."',
    },
    {
      id: "meadow-isle.light-the-lamp-post",
      title: "Light the dark lamp post",
      at: { kind: "thing", id: "meadow-isle.dark-lamp-post" },
      needs: "meadow-isle.brass-lantern",
      ask: "A tall lamp post with an empty hook at the top. The path here is very dark.",
      hintBy: "meadow-isle.captain-gull",
      hint: "That lamp post has lost its lantern. Firefighter Jones always carries a spare.",
      solved:
        "You hang the lantern on the hook and the whole path glows. Now nobody will trip in the dark!",
      question: {
        prompt:
          "The lamp post is made of metal. Which of these things is made of metal?",
        choices: ["A spoon", "A woolly jumper", "A paper bag"],
        answer: 0,
        whyRight:
          "Metal is hard, strong and shiny. Lots of spoons are made of metal.",
        whyNot:
          "A woolly jumper is made of wool, so it is soft. A paper bag is made of paper, so it tears easily.",
        curriculumLink:
          "Year 1 Science: distinguish between an object and the material from which it is made, and identify wood, plastic, glass, metal, water and rock",
      },
    },
    {
      id: "meadow-isle.plant-the-seeds",
      title: "Plant the vegetable patch",
      at: { kind: "thing", id: "meadow-isle.vegetable-patch" },
      needs: "meadow-isle.seed-packet",
      gives: "meadow-isle.giant-carrot",
      ask: "A patch of rich brown soil, all dug and ready for planting.",
      hintBy: "meadow-isle.dr-wren",
      hint: "The vegetable patch is waiting for seeds. Meadow soil is magic: things grow in a flash!",
      solved:
        "You sprinkle the seeds into the soil. With a pop, up shoots a giant carrot!",
    },
    {
      id: "meadow-isle.carrot-for-farmer-rosie",
      title: "Help Farmer Rosie",
      at: { kind: "islander", id: "meadow-isle.farmer-rosie" },
      needs: "meadow-isle.giant-carrot",
      gives: "meadow-isle.watering-can",
      ask: "My donkey Dottie won't pull the hay cart to the fair. She'd do anything for a big, crunchy carrot!",
      hintBy: "meadow-isle.farmer-rosie",
      hint: "Carrots grow from seeds. Plant a packet of seeds in the vegetable patch!",
      solved:
        'Dottie munches the carrot and trots off with the hay cart. "Thank you! Take my watering can. The flower bed looks thirsty."',
    },
    {
      id: "meadow-isle.water-the-flowers",
      title: "Water the thirsty flowers",
      at: { kind: "thing", id: "meadow-isle.thirsty-flower-bed" },
      needs: "meadow-isle.watering-can",
      ask: "The flowers here are drooping. Their petals are dry and their leaves are curling.",
      hintBy: "meadow-isle.nurse-ada",
      hint: "Those poor flowers need a drink. Farmer Rosie has a watering can.",
      solved:
        "Splish, splash! The flowers drink the water and stand up tall, bright pink and happy.",
      question: {
        prompt:
          "Which part of a plant grows under the ground and drinks up water?",
        choices: ["The roots", "The petals", "The flowers"],
        answer: 0,
        whyRight:
          "Roots grow down into the soil. They drink up water and hold the plant still.",
        whyNot:
          "Petals are the bright parts of a flower. Flowers grow up in the air, not under the ground.",
        curriculumLink:
          "Year 1 Science: identify and describe the basic structure of a variety of common flowering plants, including trees",
      },
    },
    {
      id: "meadow-isle.grind-the-grain",
      title: "Grind the grain at the windmill",
      at: { kind: "thing", id: "meadow-isle.windmill-millstones" },
      needs: "meadow-isle.grain-sack",
      gives: "meadow-isle.bag-of-flour",
      ask: "Two big round millstones, turned by the windmill's sails. They're waiting for something to grind.",
      hintBy: "meadow-isle.miss-ling",
      hint: "The windmill's millstones grind grain into flour. Find a sack of grain!",
      solved:
        "You pour the grain between the millstones. Round and round they go, and out comes soft white flour.",
    },
    {
      id: "meadow-isle.flour-for-mr-crumb",
      title: "Help Mr Crumb the baker",
      at: { kind: "islander", id: "meadow-isle.baker-crumb" },
      needs: "meadow-isle.bag-of-flour",
      gives: "meadow-isle.fresh-loaf",
      ask: "I've run out of flour! I can't bake a single loaf for the fair's picnic. Whatever shall I do?",
      hintBy: "meadow-isle.baker-crumb",
      hint: "Flour is made at the windmill, when the millstones grind up grain.",
      solved:
        'Mr Crumb mixes, kneads and bakes. "Here\'s the very first loaf, still warm. Pop it in the picnic hamper!"',
    },
    {
      id: "meadow-isle.fill-the-hamper",
      title: "Pack the picnic hamper",
      at: { kind: "thing", id: "meadow-isle.picnic-hamper" },
      needs: "meadow-isle.fresh-loaf",
      ask: "A big wicker hamper for the fair's picnic. There's butter and jam, but no bread!",
      hintBy: "meadow-isle.firefighter-jones",
      hint: "That picnic hamper needs some bread. Mr Crumb the baker will bake some, if he has flour.",
      solved:
        "You cut the loaf into two equal parts and pack it in. The picnic is ready!",
      question: {
        prompt:
          "You cut the loaf into 2 equal parts. What do we call each part?",
        choices: ["A half", "A quarter", "A whole"],
        answer: 0,
        whyRight:
          "When you cut something into 2 equal parts, each part is a half. Two halves make one whole.",
        whyNot:
          "A quarter is one of 4 equal parts, not 2. A whole is the loaf before you cut it.",
        curriculumLink:
          "Year 1 Maths: recognise, find and name a half as one of two equal parts of an object, shape or quantity",
      },
    },
    {
      id: "meadow-isle.fix-the-postbox",
      title: "Fix the stuck postbox",
      at: { kind: "thing", id: "meadow-isle.stuck-postbox" },
      needs: "meadow-isle.spanner",
      gives: "meadow-isle.lost-letter",
      ask: "A red postbox. Its little door is stuck, and a letter is poking out of the slot.",
      hintBy: "meadow-isle.officer-patel",
      hint: "The postbox door's bolt has gone stiff. A spanner would loosen it.",
      solved:
        "A twist of the spanner and the door pops open. Out falls a lost letter!",
    },
    {
      id: "meadow-isle.letter-for-pip",
      title: "Help Pip the postie",
      at: { kind: "islander", id: "meadow-isle.postie-pip" },
      needs: "meadow-isle.lost-letter",
      gives: "meadow-isle.meadow-map",
      ask: "There's a letter I can't find anywhere! It's the Mayor's invitation to the fair. I think it's stuck in the postbox.",
      hintBy: "meadow-isle.postie-pip",
      hint: "The postbox door is stuck. I'm sure there's a spanner lying about somewhere on the Island.",
      solved:
        '"My letter! Thank you! Take my map. It shows the way to the compass stone."',
    },
    {
      id: "meadow-isle.read-the-compass-stone",
      title: "Find north at the compass stone",
      at: { kind: "thing", id: "meadow-isle.compass-stone" },
      needs: "meadow-isle.meadow-map",
      ask: "A round stone with four arrows carved into it. In the middle is a space for a map.",
      hintBy: "meadow-isle.captain-gull",
      hint: "Lay a map on the compass stone and it will show you the way. Pip the postie has one.",
      solved:
        "You turn the map until it matches the arrows. The stone glows and points the way to the fair.",
      question: {
        prompt: "On most maps, which way is the top of the map?",
        choices: ["North", "South", "West"],
        answer: 0,
        whyRight:
          "Most maps are drawn with north at the top. An arrow with an N often shows you.",
        whyNot:
          "South is at the bottom of most maps. West is on the left side.",
        curriculumLink:
          "Year 1 Geography: use simple compass directions (North, South, East and West) to describe the location of features on a map",
      },
    },
    {
      id: "meadow-isle.collect-the-honey",
      title: "Collect honey from the beehive",
      at: { kind: "thing", id: "meadow-isle.beehive" },
      needs: "meadow-isle.empty-jar",
      gives: "meadow-isle.jar-of-honey",
      ask: "A buzzing beehive. The bees have made far more honey than they need.",
      hintBy: "meadow-isle.dr-wren",
      hint: "The bees are happy to share their spare honey. Bring an empty jar to the beehive.",
      solved:
        "The bees buzz politely as you fill the jar with sticky golden honey. Thank you, bees!",
    },
    {
      id: "meadow-isle.honey-for-nurse-ada",
      title: "Help Nurse Ada",
      at: { kind: "islander", id: "meadow-isle.nurse-ada" },
      needs: "meadow-isle.jar-of-honey",
      gives: "meadow-isle.silver-bell",
      ask: "*cough cough* I've got such a sore throat, and I must sing at the fair! A spoonful of honey would help.",
      hintBy: "meadow-isle.nurse-ada",
      hint: "Honey comes from the beehive. You'll need an empty jar to carry it in.",
      solved:
        '"Ahh, that\'s better! Take this silver bell. The statue in the square loves to hear it ring."',
    },
    {
      id: "meadow-isle.ring-for-the-statue",
      title: "Ring the bell for the statue",
      at: { kind: "thing", id: "meadow-isle.listening-statue" },
      needs: "meadow-isle.silver-bell",
      ask: "A stone statue with one hand cupped to its ear, as if it's listening for something.",
      hintBy: "meadow-isle.miss-ling",
      hint: "The listening statue wakes up when it hears a bell. Nurse Ada has a silver one.",
      solved:
        "Ting-a-ling! The statue's eyes twinkle and it waves you on your way.",
      question: {
        prompt: "Which part of your body do you use to hear a bell ring?",
        choices: ["Your ears", "Your nose", "Your tongue"],
        answer: 0,
        whyRight:
          "Sound goes into your ears. That is how you hear a bell go ding.",
        whyNot: "Your nose is for smelling. Your tongue is for tasting.",
        curriculumLink:
          "Year 1 Science: identify, name, draw and label the basic parts of the human body and say which part of the body is associated with each sense",
      },
    },
    {
      id: "meadow-isle.open-the-library-chest",
      title: "Open the library chest",
      at: { kind: "thing", id: "meadow-isle.library-chest" },
      needs: "meadow-isle.silver-key",
      gives: "meadow-isle.story-book",
      ask: "A wooden chest with a little silver lock shaped like an open book.",
      hintBy: "meadow-isle.postie-pip",
      hint: "The library chest has a silver lock. I dropped a silver key somewhere on my rounds!",
      solved:
        "Click! The lid lifts, and inside is a purple story book with golden letters.",
    },
    {
      id: "meadow-isle.book-for-miss-ling",
      title: "Help Miss Ling",
      at: { kind: "islander", id: "meadow-isle.miss-ling" },
      needs: "meadow-isle.story-book",
      gives: "meadow-isle.gold-star-badge",
      ask: "I promised to read a story at the fair, but my story book is locked in the library chest!",
      hintBy: "meadow-isle.miss-ling",
      hint: "The library chest opens with a silver key. Keep your eyes open as you explore.",
      solved:
        '"My story book! You are a star. Here is a gold star badge for being so helpful."',
    },
    {
      id: "meadow-isle.win-the-prize",
      title: "Put the badge on the prize pedestal",
      at: { kind: "thing", id: "meadow-isle.prize-pedestal" },
      needs: "meadow-isle.gold-star-badge",
      ask: "A white pedestal with a star-shaped dip on top. A sign says: FOR THE MOST HELPFUL PERSON ON THE ISLAND.",
      hintBy: "meadow-isle.farmer-rosie",
      hint: "That prize pedestal is waiting for a gold star badge. Miss Ling gives those to helpful children.",
      solved:
        "You press the badge into the star-shaped dip. Fireworks of glitter burst out of the pedestal!",
      question: {
        prompt: "The fair starts on Monday. Which day comes after Monday?",
        choices: ["Tuesday", "Sunday", "Friday"],
        answer: 0,
        whyRight:
          "The days go in order: Sunday, Monday, Tuesday. So Tuesday is next after Monday.",
        whyNot:
          "Sunday is the day before Monday. Friday comes later, after Thursday.",
        curriculumLink:
          "Year 1 English: spell the days of the week; Year 1 Maths: sequence events in chronological order using days of the week",
      },
    },
    {
      id: "meadow-isle.tie-up-the-boat",
      title: "Tie up the drifting boat",
      at: { kind: "thing", id: "meadow-isle.rowing-boat" },
      needs: "meadow-isle.coil-of-rope",
      gives: "meadow-isle.brass-telescope",
      ask: "A little blue rowing boat, bobbing loose by the shore. Something brass is rolling about in the bottom.",
      hintBy: "meadow-isle.baker-crumb",
      hint: "That rowing boat will float away if nobody ties it up. A coil of rope would do the trick.",
      solved:
        "You tie the boat up tight. Inside it you find a brass telescope!",
    },
    {
      id: "meadow-isle.telescope-for-captain-gull",
      title: "Help Captain Gull",
      at: { kind: "islander", id: "meadow-isle.captain-gull" },
      needs: "meadow-isle.brass-telescope",
      gives: "meadow-isle.lamp-crystal",
      ask: "Shiver me timbers! I've lost my telescope. It rolled into my rowing boat, and the boat drifted off!",
      hintBy: "meadow-isle.captain-gull",
      hint: "My rowing boat is drifting by the shore. Tie it up with some rope and my telescope will be inside.",
      solved:
        '"My trusty telescope! Here, take this lamp crystal. It will make the harbour beacon shine again."',
    },
    {
      id: "meadow-isle.light-the-beacon",
      title: "Light the harbour beacon",
      at: { kind: "thing", id: "meadow-isle.lighthouse-beacon" },
      needs: "meadow-isle.lamp-crystal",
      ask: "A red and white beacon that guides ships to the harbour. Its lamp is empty and dark.",
      hintBy: "meadow-isle.mayor-bunting",
      hint: "The beacon needs a lamp crystal. Captain Gull keeps those, if you can find his lost telescope.",
      solved:
        "You set the crystal in the lamp and a beam of light sweeps across the sea. The ships are safe!",
      question: {
        prompt: "Which of these is a sea around the United Kingdom?",
        choices: ["The North Sea", "The Sahara", "The Amazon"],
        answer: 0,
        whyRight:
          "The North Sea is a big area of salty water. It is on the east side of the United Kingdom.",
        whyNot:
          "The Sahara is a hot, sandy desert in Africa. The Amazon is a long river in South America.",
        curriculumLink:
          "Key Stage 1 Geography: name, locate and identify characteristics of the four countries and capital cities of the United Kingdom and its surrounding seas",
      },
    },
    {
      id: "meadow-isle.bone-for-the-pet-pen",
      title: "Make friends at the pet pen",
      at: { kind: "thing", id: "meadow-isle.pet-pen" },
      needs: "meadow-isle.juicy-bone",
      gives: "meadow-isle.name-tag",
      ask: "A wooden pen with a puppy inside. It's whining and won't come out. Its name tag has fallen off.",
      hintBy: "meadow-isle.officer-patel",
      hint: "That puppy in the pet pen is scared. Puppies love a juicy bone!",
      solved:
        "The puppy wags its tail and gobbles the bone. It drops its name tag in your hand: BISCUIT.",
    },
    {
      id: "meadow-isle.tag-for-dr-wren",
      title: "Help Dr Wren the vet",
      at: { kind: "islander", id: "meadow-isle.dr-wren" },
      needs: "meadow-isle.name-tag",
      gives: "meadow-isle.owl-feather",
      ask: "A puppy called Biscuit ran away from my surgery, and I need to know where she is so I can take her home!",
      hintBy: "meadow-isle.dr-wren",
      hint: "Biscuit loves bones. If you find her at the pet pen, her name tag will tell us it's her.",
      solved:
        "\"That's Biscuit's tag! Now I know she's safe. Please take this owl feather. The owls on the owl post will love it.\"",
    },
    {
      id: "meadow-isle.feather-for-the-owl-post",
      title: "Cheer up the owl post",
      at: { kind: "thing", id: "meadow-isle.owl-totem" },
      needs: "meadow-isle.owl-feather",
      ask: "A tall wooden post carved with owls. One owl is missing its feather and looks sad.",
      hintBy: "meadow-isle.nurse-ada",
      hint: "The owl post is missing a feather. Dr Wren the vet collects owl feathers.",
      solved:
        'You tuck the feather into the carved owl. "Twit-twoo!" it hoots, and all the owls flap their wings.',
      question: {
        prompt: "Which of these animals is a bird?",
        choices: ["A robin", "A frog", "A cat"],
        answer: 0,
        whyRight:
          "A robin has feathers, wings and a beak. All birds have feathers.",
        whyNot:
          "A frog has smooth, damp skin and no feathers. A cat has fur and four legs.",
        curriculumLink:
          "Year 1 Science: identify and name a variety of common animals including fish, amphibians, reptiles, birds and mammals",
      },
    },
    {
      id: "meadow-isle.paint-the-bunting",
      title: "Paint the fair's bunting",
      at: { kind: "thing", id: "meadow-isle.paint-cart" },
      needs: "meadow-isle.paintbrush",
      gives: "meadow-isle.bunting-flags",
      ask: "A cart full of paint pots in red, yellow and blue, and a string of plain white flags.",
      hintBy: "meadow-isle.baker-crumb",
      hint: "The paint cart has all the paint you need for the bunting, but no brush!",
      solved:
        "You paint the flags red, yellow and blue. They flutter in the breeze, bright and cheerful.",
    },
    {
      id: "meadow-isle.bunting-for-the-mayor",
      title: "Help Mayor Bunting",
      at: { kind: "islander", id: "meadow-isle.mayor-bunting" },
      needs: "meadow-isle.bunting-flags",
      gives: "meadow-isle.big-brass-key",
      ask: "A fair without bunting? Unthinkable! But the flags are all plain white. Somebody needs to paint them!",
      hintBy: "meadow-isle.mayor-bunting",
      hint: "The flags are on the paint cart. Find a paintbrush and make them bright and colourful!",
      solved:
        '"Splendid! Simply splendid! Here is my big brass key. Open the grand fair chest and let the fair begin!"',
    },
    {
      id: "meadow-isle.open-the-grand-chest",
      title: "Open the grand fair chest",
      at: { kind: "thing", id: "meadow-isle.grand-fair-chest" },
      needs: "meadow-isle.big-brass-key",
      ask: "A huge golden chest. Its lock has a number dial, and a sign says: TO OPEN, ADD 4 AND 3.",
      hintBy: "meadow-isle.miss-ling",
      hint: "The grand fair chest opens with the Mayor's big brass key, and a little bit of adding!",
      solved:
        "The lock clicks, the lid flies open, and out burst balloons, music and confetti. The Great Meadow Fair has begun!",
      question: {
        prompt: "What is 4 + 3?",
        choices: ["7", "6", "8"],
        answer: 0,
        whyRight: "Start at 4 and count on 3 more: 5, 6, 7. So 4 and 3 make 7.",
        whyNot:
          "6 is one too few, as you only counted on 2. 8 is one too many, as you counted on 4.",
        curriculumLink:
          "Year 1 Maths: add and subtract one-digit and two-digit numbers to 20, including zero",
      },
    },
  ],
};
