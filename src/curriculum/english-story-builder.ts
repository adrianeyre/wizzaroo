import {
  buildStoryPlanQuestion,
  gapMark,
  type EnglishGameContent,
} from "./english-questions.js";

const whatHappensFirst = "Which sentence comes first?";
const whatHappensNext = "Which sentence comes next?";
const whatHappensInTheMiddle = "Which sentence goes in the middle?";
const bestBeginning = "Which is the best beginning for this story?";
const bestMiddle = "Which is the best middle for this story?";
const bestEnding = "Which is the best ending for this story?";
const missingPlanPart = "Which part is missing from this story plan?";
const headingForParagraph = "Which heading fits this paragraph?";
const describesTheSetting = "Which sentence best describes the setting?";
const bestPrecis = "Which is the best short summary of this paragraph?";

export const storyBuilder: EnglishGameContent = {
  1: {
    skillId: "english.sequencing-sentences",
    ask: "Read the story stones in order, then pick the sentence for the empty stone.",
    hint: "Read the sentences in order. Which one makes the story make sense?",
    questions: [
      buildStoryPlanQuestion(
        whatHappensNext,
        ["Mia planted a seed.", "She watered it every day.", gapMark],
        "Soon a flower grew.",
        [
          "Mia bought a seed.",
          "Mia found a seed packet.",
          "Mia wanted a seed.",
        ],
        {
          whyRight:
            "Mia planted the seed and gave it water. Seeds need time and water to grow. So the flower comes last.",
          whyNot:
            "You buy, find or want a seed before you plant it. Those things would come at the start.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensFirst,
        [gapMark, "Tom put on his coat.", "He went out to play in the snow."],
        "Tom saw snow outside.",
        ["Tom came home wet.", "Tom built a snowman.", "Tom had a warm bath."],
        {
          whyRight:
            "Tom had to see the snow first. That is why he put on his coat.",
          whyNot:
            "Coming home wet, making a snowman and having a bath come later. He has to go outside before them.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensInTheMiddle,
        ["The cat saw a mouse.", gapMark, "The mouse ran into its hole."],
        "The cat chased the mouse.",
        [
          "The cat went to sleep.",
          "The mouse was safe inside.",
          "The cat had a bath.",
        ],
        {
          whyRight:
            "The cat saw the mouse, so it chased it. That is why the mouse ran to its hole.",
          whyNot:
            "A cat that is sleeping or in a bath would not make a mouse run. The mouse is safe only after it reaches its hole.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensNext,
        ["Dad got out the bread.", "He spread jam on it.", gapMark],
        "Then he ate his sandwich.",
        [
          "First he went to the shop.",
          "He had no bread.",
          "He took the bread out of the bag.",
        ],
        {
          whyRight:
            "You make a sandwich first. Then you can eat it, so eating comes last.",
          whyNot:
            "Going to the shop and taking out the bread come before the jam. Dad did have bread, because he put jam on it.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensFirst,
        [gapMark, "Sam blew out the candles.", "Everyone clapped and cheered."],
        "Mum brought in a birthday cake.",
        [
          "Sam ate the last slice.",
          "Sam said goodbye to his friends.",
          "Everyone went home.",
        ],
        {
          whyRight:
            "The candles are on the cake. Mum had to bring it in before Sam could blow them out.",
          whyNot:
            "Eating the last slice, saying goodbye and going home happen when a party ends. They come after the candles.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensInTheMiddle,
        ["It began to rain.", gapMark, "Lily stayed nice and dry."],
        "Lily opened her umbrella.",
        ["Lily went for a swim.", "The sun was hot.", "Lily got very wet."],
        {
          whyRight:
            "The rain started, so Lily needed her umbrella. It kept the rain off her.",
          whyNot:
            "Swimming would make Lily wet, and so would the rain. But the end says she stayed dry. A hot sun does not fit with rain.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensNext,
        ["The hen laid an egg.", "The egg began to crack.", gapMark],
        "Out came a fluffy chick.",
        [
          "The hen found a nest.",
          "The egg was very new.",
          "The hen sat down to lay.",
        ],
        {
          whyRight:
            "A chick grows inside an egg. When the egg cracks, the chick comes out.",
          whyNot:
            "The hen finds a nest and sits down before she lays the egg. When the egg cracks, it is not new any more.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensInTheMiddle,
        ["Ben found a lost dog.", gapMark, "The owner said thank you."],
        "He took it back to its owner.",
        [
          "He did not see the dog.",
          "The dog ran off into the woods.",
          "Ben went to buy some milk.",
        ],
        {
          whyRight:
            "Ben found the dog and gave it back. That is why the owner said thank you.",
          whyNot:
            "Ben found the dog, so he did see it. If the dog ran off, the owner would be sad. Buying milk does not help the dog.",
        },
      ),
      buildStoryPlanQuestion(
        whatHappensFirst,
        [
          gapMark,
          "She got out her bucket and spade.",
          "She built a sandcastle.",
        ],
        "Anna went to the beach.",
        [
          "Anna knocked the castle down.",
          "Anna went to bed.",
          "Anna put a flag on the castle.",
        ],
        {
          whyRight:
            "Anna needs to be at the beach first. Then she can dig in the sand.",
          whyNot:
            "You can't knock down a castle or put a flag on it before you build it. Going to bed comes at the end of the day.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.planning-a-narrative",
    ask: "Read the story plan, then pick the part that finishes it best.",
    hint: "A good story has a beginning, a middle and an end that follow on from each other.",
    questions: [
      buildStoryPlanQuestion(
        bestEnding,
        [
          "We went to the zoo on a sunny day.",
          "A cheeky monkey grabbed my hat.",
          gapMark,
        ],
        "The keeper got my hat back, and we all laughed.",
        [
          "We got in the car to go to the zoo.",
          "I put on my favourite hat.",
          "Monkeys live in hot forests.",
        ],
        {
          whyRight:
            "A good ending sorts out the problem. The monkey took the hat, so getting it back finishes the story.",
          whyNot:
            "Getting in the car and putting on the hat both happen before the monkey grabs it. Where monkeys live is a fact, not part of this story.",
        },
      ),
      buildStoryPlanQuestion(
        bestBeginning,
        [
          gapMark,
          "I fell off my bike and hurt my knee.",
          "Mum put on a plaster, and I tried again.",
        ],
        "On Saturday, I rode my new bike in the park.",
        [
          "My knee felt better the next day.",
          "Bikes have two wheels.",
          "I said thank you to Mum.",
        ],
        {
          whyRight:
            "A beginning tells you who, where and when. You need to be riding the bike before you can fall off it.",
          whyNot:
            "The knee feeling better and thanking Mum both come after the fall. “Bikes have two wheels” is a fact, so it does not start the story.",
        },
      ),
      buildStoryPlanQuestion(
        bestMiddle,
        [
          "Our class planted sunflower seeds.",
          gapMark,
          "By summer, the sunflowers were taller than us!",
        ],
        "We watered them and watched them grow.",
        [
          "We forgot all about them.",
          "Sunflowers are yellow.",
          "We picked the sunflowers in the summer.",
        ],
        {
          whyRight:
            "The middle joins the beginning to the end. Seeds need water and time before they can grow taller than us.",
          whyNot:
            "If the seeds were forgotten, they might not grow so tall. The colour is just a fact. You can't pick sunflowers before they have grown.",
        },
      ),
      buildStoryPlanQuestion(
        bestEnding,
        [
          "It was my first day at a new school.",
          "I felt shy, but a girl called Ella asked me to play.",
          gapMark,
        ],
        "By home time, Ella and I were best friends.",
        [
          "I packed my bag for my first day.",
          "My school has a big hall.",
          "I felt shy at the door.",
        ],
        {
          whyRight:
            "The ending shows how things have changed. The shy child has now made a friend. The words “By home time” tell us the day is over.",
          whyNot:
            "Packing a bag and feeling shy at the door both happen at the start of the day. The big hall does not tell us what happened with Ella.",
        },
      ),
      buildStoryPlanQuestion(
        missingPlanPart,
        ["Where we went", gapMark, "How it ended"],
        "What happened there",
        ["The title", "The date", "My favourite colour"],
        {
          whyRight:
            "A plan needs a beginning, a middle and an end. The middle tells the reader what you did in the place you went to.",
          whyNot:
            "A title goes at the top, not in the middle. A date can say when, but not what you did. Your favourite colour is not part of the trip.",
        },
      ),
      buildStoryPlanQuestion(
        bestBeginning,
        [
          gapMark,
          "We built a den out of blankets and chairs.",
          "Then Dad crawled in, and we read stories by torchlight.",
        ],
        "It was raining, so we stayed inside.",
        [
          "We tidied the blankets away.",
          "Dad switched off the torch.",
          "Dens can be made of sticks.",
        ],
        {
          whyRight:
            "A good beginning tells you why things happen. The rain is the reason for playing indoors and building a den.",
          whyNot:
            "Tidying up and switching off the torch come at the end, when the game is over. Making dens from sticks is a fact, not the start of this story.",
        },
      ),
      buildStoryPlanQuestion(
        bestMiddle,
        [
          "Grandma came to stay for the weekend.",
          gapMark,
          "We gave the cakes to our neighbours, and they loved them.",
        ],
        "We baked lots of cakes together.",
        [
          "Grandma went home on Sunday.",
          "We ate all the cakes ourselves.",
          "Grandma lives by the sea.",
        ],
        {
          whyRight:
            "The end talks about “the cakes”, so somebody has to bake them first. That is what the middle is for.",
          whyNot:
            "Grandma going home comes after the baking. If we ate all the cakes, there would be none for the neighbours. Where she lives does not explain the cakes.",
        },
      ),
      buildStoryPlanQuestion(
        bestEnding,
        [
          "My tooth was very wobbly.",
          "At lunch, it fell out into my sandwich!",
          gapMark,
        ],
        "That night, I put it under my pillow.",
        [
          "My tooth started to wobble.",
          "I had a cheese sandwich.",
          "Teeth help us to chew.",
        ],
        {
          whyRight:
            "The tooth fell out at lunch, so night time comes next. Many children put a lost tooth under their pillow for the tooth fairy.",
          whyNot:
            "The wobble started before the tooth fell out. The sandwich was at lunch, which has been and gone. “Teeth help us to chew” is a fact, not an ending.",
        },
      ),
      buildStoryPlanQuestion(
        missingPlanPart,
        ["Who is in the story", "Where it happens", gapMark],
        "What happens",
        [
          "How many pages it has",
          "The colour of the cover",
          "Who will read it",
        ],
        {
          whyRight:
            "A story plan needs people, a place and something that happens. The things that happen are called the plot.",
          whyNot:
            "The pages, the cover and the readers are all about the finished book. They do not help you plan what goes on in the story.",
        },
      ),
    ],
  },
  3: {
    skillId: "english.paragraphs-and-headings",
    ask: "Read the page, then pick the heading or sentence that belongs.",
    hint: "A paragraph keeps to one idea, and its heading tells you what that idea is.",
    questions: [
      buildStoryPlanQuestion(
        headingForParagraph,
        [
          gapMark,
          "Owls hunt at night. They eat mice, voles and beetles, and they swallow small animals whole.",
        ],
        "What Owls Eat",
        ["Where Owls Nest", "How Owls Fly", "Baby Owls"],
        {
          whyRight:
            "A heading tells you what the whole paragraph is about. Mice, voles and beetles are all foods, and “swallow” is about eating too.",
          whyNot:
            "The paragraph doesn't mention nests, flying or baby owls. Each of those ideas would need its own paragraph and heading.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence belongs in this paragraph about where owls live?",
        [
          "Where Owls Live",
          "Barn owls nest in old barns and hollow trees.",
          gapMark,
        ],
        "Some owls even make their homes in church towers.",
        [
          "Owls swallow mice whole.",
          "Baby owls are called owlets.",
          "Owls have soft feathers for silent flight.",
        ],
        {
          whyRight:
            "A paragraph keeps to one topic. Church towers are places where owls live, just like the barns and hollow trees.",
          whyNot:
            "Swallowing mice is about food. The word “owlets” is about baby owls. Soft feathers are about flying. They are all true, but they belong in other paragraphs.",
        },
      ),
      buildStoryPlanQuestion(
        headingForParagraph,
        [
          gapMark,
          "Mix the flour and butter, then add the sugar. Stir in the milk until you have a soft dough.",
        ],
        "Making the Dough",
        ["Eating Your Scones", "What You Need", "Cleaning Up"],
        {
          whyRight:
            "The paragraph tells you to mix, add and stir until you have “a soft dough”. The heading names that step of the recipe.",
          whyNot:
            "You eat scones after they are baked, and you clean up when the cooking is over. “What You Need” would be a list of things, not steps to follow.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence should start a new paragraph?",
        [
          "The Romans built straight roads across Britain. Some of these roads are still used today.",
          gapMark,
        ],
        "Roman soldiers wore armour and carried shields.",
        [
          "The roads helped soldiers march quickly.",
          "Many of the roads were paved with stone.",
          "Some roads ran for hundreds of miles.",
        ],
        {
          whyRight:
            "You start a new paragraph when the topic changes. The first paragraph is about roads, but this sentence is about what soldiers wore and carried.",
          whyNot:
            "Marching along the roads, the stone and the length of the roads are all still about roads. Those sentences should stay in the first paragraph.",
        },
      ),
      buildStoryPlanQuestion(
        headingForParagraph,
        [
          gapMark,
          "Pack a sun hat, sun cream and plenty of water. Remember a towel and a spare set of clothes.",
        ],
        "What to Bring",
        ["How to Get There", "Opening Times", "Our Favourite Rides"],
        {
          whyRight:
            "A hat, sun cream, water, a towel and clothes are all things to pack. The heading sums up the whole list.",
          whyNot:
            "The paragraph doesn't give directions or say when the place opens. It doesn't mention any rides either, so none of those headings would help the reader.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence belongs in this paragraph about the planets?",
        [
          "The Planets",
          "There are eight planets in our solar system.",
          gapMark,
        ],
        "Jupiter is the biggest planet of all.",
        [
          "The Moon goes round the Earth.",
          "Astronauts eat special food.",
          "Stars twinkle at night.",
        ],
        {
          whyRight:
            "The paragraph is about planets, and Jupiter is one of the eight. The sentence adds another fact on the same topic.",
          whyNot:
            "The Moon goes round a planet, but it isn't one. Astronauts are people who travel in space. Stars are huge balls of hot gas, so they need a different paragraph.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sub-heading fits this part of the leaflet?",
        [
          "Our Village Fair",
          gapMark,
          "There will be a cake stall, a dog show and a tug of war.",
        ],
        "Things to Do",
        ["How to Find Us", "Ticket Prices", "Who Organised It"],
        {
          whyRight:
            "A sub-heading is a smaller heading for one part of a page. The cake stall, dog show and tug of war are all activities people can enjoy.",
          whyNot:
            "This part doesn't give directions or say what tickets cost. It doesn't name the people who planned the fair, so those sub-headings belong to other parts.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence belongs in this paragraph about keeping a rabbit healthy?",
        [
          "Keeping Your Rabbit Healthy",
          "Give your rabbit fresh hay and water every day.",
          gapMark,
        ],
        "Take it to the vet for a check-up once a year.",
        [
          "Rabbits come in many colours.",
          "Wild rabbits live in burrows.",
          "My cousin has two rabbits.",
        ],
        {
          whyRight:
            "The paragraph is about keeping a rabbit well. A vet checks that a pet is healthy, so the sentence fits next to food and water.",
          whyNot:
            "The colours of rabbits and the burrows of wild ones are about other topics. A cousin's rabbits tell us about a person's pets, not how to look after yours.",
        },
      ),
      buildStoryPlanQuestion(
        headingForParagraph,
        [
          gapMark,
          "Volcanoes form where hot, melted rock pushes up through cracks in the Earth's crust.",
        ],
        "How Volcanoes Form",
        ["Famous Volcanoes", "Staying Safe", "Volcano Words"],
        {
          whyRight:
            "The sentence explains how hot, melted rock pushes up through cracks to make a volcano. The heading tells the reader to expect that explanation.",
          whyNot:
            "No volcano is named, so it isn't about famous ones. There is no advice on keeping safe. “Volcano Words” would be a list of words with their meanings.",
        },
      ),
    ],
  },
  4: {
    skillId: "english.settings-characters-and-plot",
    ask: "Read the story so far, then pick the sentence that builds it best.",
    hint: "Choose the sentence that paints the clearest picture or moves the story on, with no mistakes.",
    questions: [
      buildStoryPlanQuestion(
        describesTheSetting,
        [gapMark, "Kai stepped carefully between the trees."],
        "Twisted trees creaked in the dark, misty forest.",
        ["Kai was ten years old.", "Kai liked football.", "It was a forest."],
        {
          whyRight:
            "The setting is where and when a story happens. “Twisted”, “creaked”, “dark” and “misty” help the reader to see and hear the forest.",
          whyNot:
            "Kai's age and his love of football tell us about the character, not the place. “It was a forest” names the setting but gives no details to picture.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best shows what the character is like?",
        ["Mrs Moss ran the village shop.", gapMark],
        "She always slipped an extra sweet into every child's paper bag.",
        [
          "The shop was on the corner.",
          "The shop sold bread and milk.",
          "Mrs Moss was a person.",
        ],
        {
          whyRight:
            "Writers can show what someone is like through their actions. Giving every child an extra sweet shows that Mrs Moss is kind and generous.",
          whyNot:
            "The corner and the bread and milk tell us about the shop, not its owner. Saying that Mrs Moss was a person doesn't tell us anything about her personality.",
        },
      ),
      buildStoryPlanQuestion(
        "Which event would best build up the problem in the plot?",
        [
          "The children found a map in the attic.",
          "It showed a cave on the cliffs.",
          gapMark,
        ],
        "When they reached the cave, the tide began to rush in.",
        [
          "They had cheese sandwiches for lunch.",
          "The attic was dusty.",
          "The map was drawn on paper.",
        ],
        {
          whyRight:
            "A plot needs a problem that makes the reader worry. The rushing tide puts the children in danger, so we want to know how they escape.",
          whyNot:
            "Eating sandwiches slows the story down. The dusty attic and the paper map are small details about things we have already read, so they don't create any danger.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence improves the first one?",
        ["The dog was big.", gapMark],
        "The enormous dog towered over the garden fence.",
        ["The dog was big and big.", "The dog were big.", "Dog big."],
        {
          whyRight:
            "“Enormous” is stronger than “big”, and “towered over the garden fence” lets the reader picture just how large the dog is.",
          whyNot:
            "Repeating “big” adds nothing new. “The dog were” is a grammar mistake, because one dog needs “was”. “Dog big” has no verb or determiner, so it isn't a full sentence.",
        },
      ),
      buildStoryPlanQuestion(
        describesTheSetting,
        [gapMark, "Ruby pulled her scarf tighter and hurried on."],
        "An icy wind whistled down the empty, frosty street.",
        [
          "Ruby had a red scarf.",
          "Ruby was going home.",
          "There was a street.",
        ],
        {
          whyRight:
            "The setting is the place and its mood. “Icy”, “whistled”, “empty” and “frosty” let us feel the cold that makes Ruby pull her scarf tighter.",
          whyNot:
            "The red scarf and going home tell us about Ruby, not her surroundings. “There was a street” names the place but doesn't describe it.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best shows how the character feels?",
        ["Leo waited outside the head teacher's office.", gapMark],
        "His legs jiggled, and he chewed the end of his sleeve.",
        [
          "The office door was blue.",
          "Leo was in Year 4.",
          "The corridor had a clock.",
        ],
        {
          whyRight:
            "Writers can show a feeling through actions. Jiggling legs and chewing a sleeve are signs that Leo is nervous.",
          whyNot:
            "The blue door and the clock describe the place where he is waiting. His year group is a fact about him, but it doesn't tell us how he feels.",
        },
      ),
      buildStoryPlanQuestion(
        bestEnding,
        [
          "Mo's kite got stuck at the top of a tall tree.",
          "He tried to shake it down, but it would not move.",
          gapMark,
        ],
        "Then a gust of wind lifted it free, and it floated into his hands.",
        [
          "Mo got a kite for his birthday.",
          "Kites are made of fabric.",
          "Mo's kite was stuck in the tree.",
        ],
        {
          whyRight:
            "An ending should solve the problem. The kite was stuck, so the gust of wind that frees it brings the plot to a happy close.",
          whyNot:
            "Getting the kite for his birthday belongs at the beginning. What kites are made of is a fact, not an event. Saying it was stuck repeats the problem without solving it.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence corrects the mistake in the first one?",
        ["The children was running to the gate.", gapMark],
        "The children were running to the gate.",
        [
          "The children is running to the gate.",
          "The childs was running to the gate.",
          "The children was runing to the gate.",
        ],
        {
          whyRight:
            "“Children” is a plural noun, meaning more than one child. In Standard English, a plural subject takes “were”, not “was”.",
          whyNot:
            "“Children is” still uses a verb for one person. “Childs” isn't the plural of child, and it is still followed by “was”. “Runing” needs a double n, and that sentence keeps “was” as well.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best introduces the character?",
        [gapMark, "Everyone in the village came to her when something broke."],
        "Nell was a clever inventor with oily fingers and a toolbox full of gadgets.",
        ["The village had a pond.", "Something was broken.", "It was Tuesday."],
        {
          whyRight:
            "A good introduction gives the character's name and shows what is special about them. The oily fingers and toolbox explain why people brought Nell broken things.",
          whyNot:
            "The pond describes the village, and “It was Tuesday” only gives the day. “Something was broken” hints at a problem, but it doesn't tell us who “her” is.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.writing-for-audience-and-purpose",
    ask: "Think about who will read it and why, then pick the words that suit.",
    hint: "Ask yourself who the reader is and what the writing is for. Formal writing needs formal words.",
    questions: [
      buildStoryPlanQuestion(
        "Which opening suits a letter to the head teacher?",
        [
          gapMark,
          "I am writing to ask whether our class could plant a vegetable garden.",
        ],
        "Dear Mrs Patel,",
        ["Hiya Mrs P!", "Yo, head teacher,", "Hey you,"],
        {
          whyRight:
            "A letter to a head teacher is formal, because you are writing to someone in charge to make a request. “Dear” with a title and surname is polite and respectful.",
          whyNot:
            "“Hiya” and “Yo” are chatty greetings that suit friends. “Hey you” could sound rude, and it doesn't even use the reader's name. None matches the formal sentence that follows.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best suits a poster that persuades people to come to the fair?",
        ["Summer Fair: Saturday at 2pm", gapMark],
        "Don't miss the most exciting afternoon of the year!",
        [
          "The fair might happen at some point.",
          "Fairs began hundreds of years ago.",
          "I went to a fair once, and it was okay.",
        ],
        {
          whyRight:
            "A persuasive poster has to excite people quickly. The command “Don't miss” and the superlative “most exciting” make readers feel they should come.",
          whyNot:
            "“Might happen” sounds unsure, so nobody would plan to go. The history of fairs informs but doesn't persuade. Calling a fair “okay” makes it sound dull.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best suits a formal report?",
        [
          "Survey Report",
          "We asked 100 pupils how they travel to school.",
          gapMark,
        ],
        "The results show that 62 of the pupils walk to school each day.",
        [
          "Loads of kids walk, it's mad!",
          "Walking is boring, to be honest.",
          "I reckon most people walk, probably.",
        ],
        {
          whyRight:
            "A formal report gives clear findings in an impersonal style. “The results show” introduces an exact number that comes from the survey.",
          whyNot:
            "“Loads of kids” and “it's mad” are too chatty. “Boring” is a personal opinion. “I reckon” and “probably” are guesses, but a report should give evidence.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best suits instructions for young children?",
        ["How to Plant a Seed", gapMark],
        "First, fill your pot with soil.",
        [
          "Initially, one should obtain an appropriate receptacle.",
          "Seeds are how many plants reproduce.",
          "I once planted a seed in my garden.",
        ],
        {
          whyRight:
            "Instructions for young children need short sentences and simple words. “First” shows the order, and “fill” is a command that tells them exactly what to do.",
          whyNot:
            "“Obtain an appropriate receptacle” just means “get a suitable pot”, but it is far too formal for young readers. How plants reproduce is a fact, and the memory of planting is a recount. Neither gives a step.",
        },
      ),
      buildStoryPlanQuestion(
        "Which is the best opening for a ghost story?",
        [gapMark, "Somewhere upstairs, a door creaked open."],
        "The old house was silent, and the candle flickered in the draught.",
        [
          "Nobody has ever proved that ghosts are real.",
          "Dear Sir, I am writing to complain.",
          "To make pancakes, you will need eggs.",
        ],
        {
          whyRight:
            "A ghost story needs a spooky atmosphere from the start. The silence, the old house and the flickering candle build tension before the door creaks.",
          whyNot:
            "Discussing whether ghosts are real sounds like an information text and breaks the spell. “Dear Sir” belongs in a letter of complaint, and eggs belong in a recipe.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence suits a thank-you note to a friend?",
        ["Dear Sam,", gapMark],
        "Thank you so much for the brilliant book. I loved it!",
        [
          "We acknowledge receipt of your item.",
          "Buy this book now, while stocks last!",
          "The book has 200 pages and a blue cover.",
        ],
        {
          whyRight:
            "A note to a friend should sound warm and personal. “Thank you so much” and “I loved it!” tell Sam how much the present meant.",
          whyNot:
            "“We acknowledge receipt” is stiff, business-style language. “Buy this book now” is an advert. Listing the pages and the cover describes the book but forgets to say thank you.",
        },
      ),
      buildStoryPlanQuestion(
        "Which closing suits a formal letter to the council?",
        ["We hope you will consider repairing the playground.", gapMark],
        "Yours sincerely,",
        ["See ya!", "Love and hugs,", "Bye for now!"],
        {
          whyRight:
            "A formal letter needs a formal closing. “Yours sincerely” is polite and respectful, so it suits a serious request to the council.",
          whyNot:
            "“See ya!” and “Bye for now!” are chatty and suit people you know well. “Love and hugs” is for close friends and family. They would clash with the formal request.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best suits a newspaper report?",
        ["Local School Wins Award", gapMark],
        "Pupils at Oakfield Primary were given a national science award on Monday.",
        [
          "OMG, we won, it was amazing!",
          "Once upon a time, there was a school.",
          "Please vote for our school.",
        ],
        {
          whyRight:
            "A newspaper report tells readers who, what and when in a clear, factual voice. This sentence names the pupils, the award and the day.",
          whyNot:
            "“OMG” is informal and sounds like a text message. “Once upon a time” opens a fairy tale. “Please vote” tries to persuade, but a report's job is to inform.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence suits a formal letter of complaint?",
        ["Dear Sir or Madam,", gapMark],
        "I wish to complain about the noise from the building site.",
        [
          "The noise is doing my head in!",
          "Oi, keep it down!",
          "Noise is a kind of sound.",
        ],
        {
          whyRight:
            "A formal complaint should state the problem clearly and politely. “I wish to complain about” does that, and it matches the greeting “Dear Sir or Madam”.",
          whyNot:
            "“Doing my head in” is slang, and “Oi” is rude, so the reader might not take the letter seriously. Explaining that noise is a sound is a fact, not a complaint.",
        },
      ),
    ],
  },
  6: {
    skillId: "english.cohesion-across-paragraphs",
    ask: "Read the paragraphs, then pick the words that link the ideas best.",
    hint: "Linking words and phrases, like however, eventually or as well as, show how ideas connect.",
    questions: [
      buildStoryPlanQuestion(
        "Which sentence best links the next paragraph to the first?",
        [
          "Castles were built with thick stone walls to keep enemies out.",
          gapMark,
        ],
        "As well as strong walls, many castles had a deep moat.",
        [
          "Once upon a time, there was a moat.",
          "Moats are great fun.",
          "Next, mix in the eggs.",
        ],
        {
          whyRight:
            "“As well as strong walls” refers back to the first paragraph and then adds a new feature, the moat. That backward glance makes the two paragraphs cohesive.",
          whyNot:
            "“Once upon a time” would switch a factual text into a fairy tale. “Moats are great fun” is an opinion that ignores the walls. “Next, mix in the eggs” comes from a recipe, a different kind of text.",
        },
      ),
      buildStoryPlanQuestion(
        "Which linking phrase best starts the next paragraph?",
        [
          "For hours, the explorers trudged through the burning desert.",
          gapMark,
        ],
        "Eventually, they spotted the shimmer of an oasis ahead.",
        [
          "Firstly, they spotted the shimmer of an oasis ahead.",
          "In conclusion, they spotted the shimmer of an oasis ahead.",
          "For example, they spotted the shimmer of an oasis ahead.",
        ],
        {
          whyRight:
            "“Eventually” means “after a long time”. It follows on from “For hours” and shows that the oasis came at the end of a long, tiring journey.",
          whyNot:
            "“Firstly” begins a list, but the journey has been going on for hours. “In conclusion” sums up an argument or essay, not a story. “For example” introduces an example, and spotting an oasis isn't an example of trudging.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence avoids repeating the noun?",
        ["Amelia Earhart was a famous pilot.", gapMark],
        "She was the first woman to fly alone across the Atlantic.",
        [
          "Amelia Earhart was the first woman to fly alone across the Atlantic.",
          "It was the first woman to fly alone across the Atlantic.",
          "They was the first woman to fly alone across the Atlantic.",
        ],
        {
          whyRight:
            "The pronoun “She” refers back to Amelia Earhart, so the two sentences link together without her name being repeated.",
          whyNot:
            "Using her full name again is correct but repetitive. “It” is a pronoun for things, not for a woman. “They was” doesn't match one named woman here, and “they” should be followed by “were” in Standard English.",
        },
      ),
      buildStoryPlanQuestion(
        bestPrecis,
        [
          "Bees visit flowers to collect nectar, which they turn into honey. As they move from flower to flower, pollen sticks to their bodies and is carried to other plants, helping them to make seeds.",
          gapMark,
        ],
        "Bees make honey from nectar and help plants make seeds by carrying pollen.",
        [
          "Bees are yellow and black, and they can sting.",
          "Flowers make honey for bees to eat.",
          "Pollen is sticky and makes people sneeze.",
        ],
        {
          whyRight:
            "A précis keeps the main points and drops the smaller details. The paragraph has two: bees turn nectar into honey, and they carry the pollen that helps plants make seeds.",
          whyNot:
            "The paragraph never mentions the bees' colours or stings. Bees make the honey, not flowers. The pollen does stick to bees, but sneezing isn't mentioned, and the honey has been left out.",
        },
      ),
      buildStoryPlanQuestion(
        "Which linking word best shows a contrast?",
        ["Many people think spiders are dangerous.", gapMark],
        "However, most spiders in Britain are completely harmless.",
        [
          "Furthermore, most spiders in Britain are completely harmless.",
          "As a result, most spiders in Britain are completely harmless.",
          "Meanwhile, most spiders in Britain are completely harmless.",
        ],
        {
          whyRight:
            "“However” signals a contrast. The first sentence gives a common belief, and the second gives a fact that goes against it.",
          whyNot:
            "“Furthermore” adds a point that agrees with the last one, but these disagree. “As a result” would mean that people's fear makes spiders harmless. “Meanwhile” links events happening at the same time.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best links back to the first paragraph?",
        [
          "The storm raged all night, flattening fences and tearing tiles from roofs.",
          gapMark,
        ],
        "By morning, the damage it had caused was clear for all to see.",
        [
          "Rabbits are often brown.",
          "Once, there was a sunny beach.",
          "To begin with, buy a ticket.",
        ],
        {
          whyRight:
            "“By morning” follows on from “all night”, and “the damage it had caused” refers back to the fences and roofs. The pronoun “it” stands for the storm, tying the paragraphs together.",
          whyNot:
            "Brown rabbits have no connection with the storm. A sunny beach would begin a completely different story. “To begin with, buy a ticket” sounds like instructions, and the text has already begun.",
        },
      ),
      buildStoryPlanQuestion(
        "Which sentence best ends this explanation?",
        [
          "First, water evaporates from seas and lakes.",
          "Then, it cools and forms clouds.",
          gapMark,
        ],
        "Finally, it falls back to the ground as rain, and the cycle begins again.",
        [
          "Firstly, water is wet.",
          "Before that, clouds are fluffy.",
          "On the other hand, rain is annoying.",
        ],
        {
          whyRight:
            "“Finally” completes the sequence “First ... Then ...”. The ending also explains that the water returns to the ground, which leads back to the start of the cycle.",
          whyNot:
            "“Firstly” would begin the sequence again instead of ending it. “Before that” goes backwards in time. “On the other hand” signals a contrast, and “annoying” is an opinion that doesn't belong in an explanation.",
        },
      ),
      buildStoryPlanQuestion(
        bestPrecis,
        [
          "The Great Fire of London began in a bakery on Pudding Lane in 1666. Strong winds spread the flames quickly through the wooden houses, and the fire burned for four days.",
          gapMark,
        ],
        "In 1666, a fire that began in a bakery spread quickly and burned London for four days.",
        [
          "Pudding Lane had many bakeries that sold puddings.",
          "London has always been built of stone.",
          "Wind is air that is moving.",
        ],
        {
          whyRight:
            "A précis keeps the key facts: when the fire was, where it began, how it spread and how long it lasted. Details such as the street name can be left out.",
          whyNot:
            "The paragraph mentions one bakery, not many, and nothing about puddings. It says the houses were wooden, so London wasn't always built of stone. What wind is made of has nothing to do with the main idea.",
        },
      ),
      buildStoryPlanQuestion(
        "Which phrase best links these paragraphs about a past event?",
        [
          "In 1953, Tenzing Norgay and Edmund Hillary set off up Mount Everest.",
          gapMark,
        ],
        "After weeks of climbing, they finally reached the summit.",
        [
          "In addition, they finally reached the summit.",
          "For instance, they finally reached the summit.",
          "Similarly, they finally reached the summit.",
        ],
        {
          whyRight:
            "“After weeks of climbing” is an adverbial of time. It carries the reader from setting off to reaching the top, and shows how long the climb took.",
          whyNot:
            "“In addition” adds an extra point, and “For instance” introduces an example. “Similarly” compares two things that are alike. None of them shows time passing, which is what links these two events.",
        },
      ),
    ],
  },
};
