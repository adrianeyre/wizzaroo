import {
  buildPassageQuestion,
  type EnglishGameContent,
  type StoryPassage,
} from "./english-questions.js";

const pipAndThePuddle: StoryPassage = {
  title: "Pip and the Puddle",
  paragraphs: [
    "Pip the duck saw a big puddle. She ran to it and jumped in with a splash! Water went all over Frog. Frog laughed and jumped in too. Now they were both wet and happy.",
  ],
};

const theBigRedBox: StoryPassage = {
  title: "The Big Red Box",
  paragraphs: [
    "A big red box came for Sam. It had holes in the top. Something inside went scratch, scratch. Sam opened the lid very slowly. Two pointy ears popped out!",
  ],
};

const bensSandcastle: StoryPassage = {
  title: "Ben's Sandcastle",
  paragraphs: [
    "Ben made a tall sandcastle by the sea. He put a shell on the top. Then a big wave came closer and closer. Ben looked at the wave, and then at his castle.",
  ],
};

const tessHelpsOut: StoryPassage = {
  title: "Tess Helps Out",
  paragraphs: [
    "Gran dropped her bag. Apples rolled all over the path. Tess picked them up one by one and put them back in the bag. Gran gave Tess a big hug. “Thank you, kind girl,” she said.",
  ],
};

const theSnowFox: StoryPassage = {
  title: "The Snow Fox",
  paragraphs: [
    "Early one morning, Ava looked out of her window. Fresh snow covered the garden. In the middle sat a small white fox, sniffing the air. Ava called her brother, but by the time he came, the fox had gone. Only a line of tiny paw prints led to the gate.",
  ],
};

const sleepyHedgehog: StoryPassage = {
  title: "Sleepy Hedgehog",
  paragraphs: [
    "When leaves turn gold and the wind blows cold,",
    "Hedgehog finds a heap of hay.",
    "He curls up tight, from day to night,",
    "And sleeps the winter months away.",
  ],
};

const growingABean: StoryPassage = {
  title: "How to Grow a Bean",
  paragraphs: [
    "First, fill a pot with soil. Next, push a bean seed into the soil with your finger. Then water it a little every day. After about a week, a green shoot will poke up through the soil.",
  ],
};

const maxAndTheKite: StoryPassage = {
  title: "Max and the Kite",
  paragraphs: [
    "Max had a new kite. He ran across the field, but the kite would not fly. Then the wind began to blow hard. The kite shot up into the sky. Max held the string tightly and grinned.",
  ],
};

const theNewGirl: StoryPassage = {
  title: "The New Girl",
  paragraphs: [
    "Lena stood by the classroom door, holding her bag so tightly that her knuckles turned white. Everyone else was laughing and chatting. When Mr Hart asked who would show her around, Kofi's hand shot up. Lena's shoulders dropped, and for the first time that morning, she smiled.",
  ],
};

const theLastSlice: StoryPassage = {
  title: "The Last Slice",
  paragraphs: [
    "There was one slice of cake left on the plate. Josh looked at it, then at his little sister, Ruby. Ruby had dropped her own slice on the floor, and her lip was wobbling. Josh sighed, picked up the plate and slid it across the table to her.",
  ],
};

const stormClouds: StoryPassage = {
  title: "Storm Clouds",
  paragraphs: [
    "The sky over the campsite turned a deep purple. The birds stopped singing. Dad looked up, frowned, and began pulling the washing off the line. “Grab the chairs!” he called to Amira. A cold wind tugged at the tent.",
  ],
};

const hedgehogsInTheGarden: StoryPassage = {
  title: "Hedgehogs in the Garden",
  paragraphs: [
    "Hedgehogs are small, spiny mammals that come out at night. They snuffle through gardens looking for beetles, worms and slugs to eat.",
    "Sadly, there are fewer hedgehogs than there used to be. You can help by leaving a small gap under your fence, so they can travel between gardens, and by never using slug pellets.",
  ],
};

const theTortoiseWhoKeptGoing: StoryPassage = {
  title: "The Tortoise Who Kept Going",
  paragraphs: [
    "Every day, Tortoise tried to climb the steep hill to see the sea. Every day he slipped back down, and the rabbits laughed at him.",
    "Tortoise kept trying, one slow step at a time. At last, one bright morning, he reached the top. The sea sparkled below. The rabbits, who had never bothered to climb, had never seen it at all.",
  ],
};

const theLighthouseCat: StoryPassage = {
  title: "The Lighthouse Keeper's Cat",
  paragraphs: [
    "Every evening, Old Meg climbed the hundred steps of the lighthouse to light the great lamp. Her ginger cat, Flint, always padded up behind her.",
    "One stormy night, Meg slipped and hurt her ankle halfway up. Flint raced down to the village, yowling at every door until a fisherman followed him back. The lamp was lit just in time to guide the boats home.",
  ],
};

const theScienceFair: StoryPassage = {
  title: "The Science Fair",
  paragraphs: [
    "Priya had checked her volcano model three times. Now, as the judges came closer, she wiped her palms on her jeans and whispered her first line to herself. When the head judge finally smiled and pinned a gold ribbon to her stand, Priya let out a breath she hadn't realised she was holding.",
  ],
};

const redSquirrels: StoryPassage = {
  title: "Red Squirrels",
  paragraphs: [
    "Red squirrels are native to Britain. They are smaller than grey squirrels and have tufted ears. Today, most red squirrels live in Scotland. In my view, they are the most beautiful animals in the country, and everyone should visit a forest to see one.",
  ],
};

const theOldBridge: StoryPassage = {
  title: "The Old Bridge",
  paragraphs: [
    "Grandpa paused at the edge of the old stone bridge. He ran his hand along the mossy wall and stared down at the river for a long time. “Your grandma and I carved our names here,” he said quietly, “sixty years ago.” He didn't say anything else all the way home.",
  ],
};

const ourSchoolField: StoryPassage = {
  title: "Open Our Field!",
  paragraphs: [
    "Our school field is 100 metres long. Last year, it flooded twice in March. The field is the best place in the whole school, and it is unfair that we cannot use it in winter.",
  ],
};

const theNightTrain: StoryPassage = {
  title: "The Night Train",
  paragraphs: [
    "The night train rattled north through the dark. Inside, Zara pressed her forehead to the cold glass, watching the lights of towns flicker past like fireflies.",
    "By dawn, the towns had vanished. Mountains rose on either side, their peaks dusted with snow, and Zara realised she was further from home than she had ever been.",
  ],
};

const twoTextsAboutRain: StoryPassage = {
  title: "Two Texts About Rain",
  paragraphs: [
    "Text A: Rain is water that falls from clouds. When tiny droplets in a cloud join together and become too heavy, they fall to the ground.",
    "Text B: The rain came drumming on the roof, a thousand tiny fingers tapping, begging to be let in.",
  ],
};

const plasticInTheOcean: StoryPassage = {
  title: "Plastic in the Ocean",
  paragraphs: [
    "The problem: Every year, millions of tonnes of plastic end up in the ocean. Sea turtles can mistake floating bags for jellyfish, one of their favourite foods.",
    "What we can do: Carry a reusable bottle, say no to plastic straws and join a beach clean. Small actions, repeated by millions of people, make a big difference.",
  ],
};

export const storyScrolls: EnglishGameContent = {
  1: {
    skillId: "english.understanding-what-i-read",
    ask: "Read the story on the scroll, then answer the question.",
    hint: "Look back at the story. What do the characters say and do?",
    questions: [
      buildPassageQuestion(
        pipAndThePuddle,
        "Who jumped in the puddle first?",
        "Pip",
        ["Frog", "Mum", "A fish"],
        {
          whyRight:
            "The story says Pip “ran to it and jumped in with a splash”. Frog came after.",
          whyNot:
            "Frog “jumped in too”, so he was second. There is no Mum and no fish in the story.",
        },
      ),
      buildPassageQuestion(
        pipAndThePuddle,
        "How did Frog feel when he got wet?",
        "Happy",
        ["Cross", "Sad", "Scared"],
        {
          whyRight:
            "The story says Frog “laughed”. At the end, they were “both wet and happy”.",
          whyNot:
            "Frog laughed, so he was not cross, sad or scared. He liked getting wet!",
        },
      ),
      buildPassageQuestion(
        pipAndThePuddle,
        "Why is the story called Pip and the Puddle?",
        "It is about Pip jumping in a puddle",
        [
          "It is about a rainy day at school",
          "It is about Frog going to sleep",
          "It is about a duck who cannot swim",
        ],
        {
          whyRight:
            "The title tells you what a story is about. Pip saw “a big puddle” and “jumped in”.",
          whyNot:
            "There is no school in the story. Frog laughed and did not sleep. We never read that Pip can't swim.",
        },
      ),
      buildPassageQuestion(
        theBigRedBox,
        "What do you think is in the box?",
        "A pet",
        ["A cake", "A toy car", "Some books"],
        {
          whyRight:
            "The box went “scratch, scratch”. Then “two pointy ears popped out”. Animals scratch and have ears.",
          whyNot:
            "Cakes, toy cars and books can't scratch by themselves. They do not have two pointy ears!",
        },
      ),
      buildPassageQuestion(
        theBigRedBox,
        "Why did the box have holes in the top?",
        "So the animal inside could breathe",
        [
          "So Sam could see inside",
          "Because the box was old",
          "So the rain could get in",
        ],
        {
          whyRight:
            "Animals need air. The scratching and the “two pointy ears” tell us an animal was inside.",
          whyNot:
            "Sam had to open the lid to see in. The story does not say the box was old. Rain would make the animal wet.",
        },
      ),
      buildPassageQuestion(
        theBigRedBox,
        "How did Sam open the lid?",
        "Very slowly",
        ["Very fast", "With a hammer", "He did not open it"],
        {
          whyRight:
            "The story says “Sam opened the lid very slowly”. Maybe he was being careful.",
          whyNot:
            "Slowly means not fast. There is no hammer in the story. The lid did open, because ears popped out.",
        },
      ),
      buildPassageQuestion(
        bensSandcastle,
        "What do you think will happen next?",
        "The wave will knock the castle down",
        [
          "The castle will grow taller",
          "Ben will build a boat",
          "The shell will start to sing",
        ],
        {
          whyRight:
            "The “big wave came closer and closer”. Sand falls apart when a wave hits it.",
          whyNot:
            "Water makes a sandcastle fall, not grow. Ben has no boat, and shells can't sing.",
        },
      ),
      buildPassageQuestion(
        bensSandcastle,
        "What did Ben put on top of his castle?",
        "A shell",
        ["A flag", "A stone", "A crab"],
        {
          whyRight: "The story says “He put a shell on the top”.",
          whyNot:
            "Flags, stones and crabs can all be at the beach. But the story only talks about a shell.",
        },
      ),
      buildPassageQuestion(
        bensSandcastle,
        "How do you think Ben feels when he sees the wave?",
        "Worried",
        ["Sleepy", "Hungry", "Bored"],
        {
          whyRight:
            "Ben “looked at the wave, and then at his castle”. He made it, so he does not want it to fall.",
          whyNot:
            "Ben was watching the wave closely, so he was not sleepy or bored. The story does not talk about food.",
        },
      ),
      buildPassageQuestion(
        tessHelpsOut,
        "Why did Gran hug Tess?",
        "Tess helped her",
        ["Tess was crying", "It was Tess's birthday", "Tess ate an apple"],
        {
          whyRight:
            "Tess picked up the apples “one by one”. Then Gran said, “Thank you, kind girl.”",
          whyNot:
            "Tess did not cry or eat an apple. The story does not say it was her birthday.",
        },
      ),
      buildPassageQuestion(
        tessHelpsOut,
        "What fell out of Gran's bag?",
        "Apples",
        ["Eggs", "Keys", "Sweets"],
        {
          whyRight:
            "The story says “Apples rolled all over the path”. They came from the bag Gran dropped.",
          whyNot:
            "Eggs would break, and keys do not roll. The story does not talk about eggs, keys or sweets.",
        },
      ),
      buildPassageQuestion(
        tessHelpsOut,
        "Which word does Gran use about Tess?",
        "kind",
        ["silly", "quick", "tall"],
        {
          whyRight:
            "Gran said, “Thank you, kind girl.” Kind means nice and helpful.",
          whyNot:
            "Gran did not say silly, quick or tall. Those words are not in the story.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.questions-about-a-text",
    ask: "Read the text on the scroll, then answer the question.",
    hint: "Find the part of the text the question is about, and read it again.",
    questions: [
      buildPassageQuestion(
        theSnowFox,
        "What did Ava see first when she looked outside?",
        "Fresh snow covering the garden",
        [
          "Her brother at the gate",
          "A line of paw prints",
          "A fox in her bedroom",
        ],
        {
          whyRight:
            "Ava “looked out of her window”, and the next words are “Fresh snow covered the garden”. The snow comes first in the story.",
          whyNot:
            "Her brother came later. The paw prints came at the end, after the fox had gone. The fox was in the garden, not her bedroom.",
        },
      ),
      buildPassageQuestion(
        theSnowFox,
        "What happened after Ava called her brother?",
        "The fox went away",
        ["The snow melted", "The fox came inside", "Ava went back to sleep"],
        {
          whyRight:
            "The story says “by the time he came, the fox had gone”. It left while Ava was calling her brother.",
          whyNot:
            "The paw prints were still in the snow, so it had not melted. The fox went to the gate, not inside. Ava was awake, looking out.",
        },
      ),
      buildPassageQuestion(
        theSnowFox,
        "How do we know the fox left the garden?",
        "Its paw prints led to the gate",
        [
          "Ava saw it jump the wall",
          "Her brother chased it away",
          "It left a note",
        ],
        {
          whyRight:
            "The story says “a line of tiny paw prints led to the gate”. Prints show which way an animal walked.",
          whyNot:
            "Nobody saw the fox jump a wall. The fox had gone before her brother came, so he didn't chase it. Foxes can't write notes!",
        },
      ),
      buildPassageQuestion(
        theSnowFox,
        "Which question can you answer from this story?",
        "What colour was the fox?",
        [
          "What was the fox's name?",
          "How old was Ava?",
          "Where did the fox sleep?",
        ],
        {
          whyRight:
            "The story tells us it was “a small white fox”. That gives us the colour.",
          whyNot:
            "The story does not tell us the fox's name, Ava's age or where the fox slept. We could only guess those.",
        },
      ),
      buildPassageQuestion(
        sleepyHedgehog,
        "When does Hedgehog go to sleep?",
        "When the leaves turn gold",
        ["When the flowers come out", "When the sun is hot", "On his birthday"],
        {
          whyRight:
            "The poem starts “When leaves turn gold and the wind blows cold”. That is autumn, and then Hedgehog finds his bed.",
          whyNot:
            "Flowers come out in spring, and the hot sun comes in summer. But the poem says the wind is cold. It does not talk about a birthday.",
        },
      ),
      buildPassageQuestion(
        sleepyHedgehog,
        "What does Hedgehog sleep in?",
        "A heap of hay",
        ["A bed of leaves", "A hole in a tree", "A cardboard box"],
        {
          whyRight:
            "The poem says “Hedgehog finds a heap of hay”. Hay is dry grass, so it makes a warm bed.",
          whyNot:
            "The poem does talk about leaves, but only to say they turn gold. It does not talk about a tree hole or a box.",
        },
      ),
      buildPassageQuestion(
        sleepyHedgehog,
        "How long does Hedgehog sleep for?",
        "All winter",
        ["One night", "One afternoon", "All summer"],
        {
          whyRight:
            "The poem says he “sleeps the winter months away”. That means he sleeps right through the winter.",
          whyNot:
            "One night or one afternoon is much too short for “months”. Summer is the warm time, but the poem says winter.",
        },
      ),
      buildPassageQuestion(
        growingABean,
        "What do you do after you fill the pot with soil?",
        "Push a bean seed into it",
        ["Water it every day", "Wait for a week", "Pick the beans"],
        {
          whyRight:
            "The text says “First, fill a pot with soil. Next, push a bean seed into the soil”. The word next tells you what follows.",
          whyNot:
            "Watering comes after the seed is in, with the word “Then”. Waiting a week comes later still. The text does not talk about picking beans.",
        },
      ),
      buildPassageQuestion(
        growingABean,
        "How often should you water the bean?",
        "A little every day",
        ["Once a week", "A lot every hour", "Never"],
        {
          whyRight:
            "The text says “water it a little every day”. A little means not too much.",
          whyNot:
            "A week is how long the shoot takes to come up. A lot every hour would be too much water. With no water, the bean could not grow.",
        },
      ),
      buildPassageQuestion(
        growingABean,
        "What will you see after about a week?",
        "A green shoot",
        ["A red flower", "Ripe beans", "A tall tree"],
        {
          whyRight:
            "The text says “After about a week, a green shoot will poke up”. A shoot is the first bit of a new plant.",
          whyNot:
            "Flowers and beans grow much later, when the plant is bigger. A bean plant does not turn into a tree.",
        },
      ),
      buildPassageQuestion(
        maxAndTheKite,
        "Why did the kite fly in the end?",
        "The wind began to blow hard",
        ["Max threw it up high", "Max ran faster", "His dad helped him"],
        {
          whyRight:
            "First the kite “would not fly”. “Then the wind began to blow hard” and it “shot up into the sky”. The wind lifted it.",
          whyNot:
            "Max did run, but the kite still would not fly. The story does not say he threw it, and his dad is not in the story.",
        },
      ),
      buildPassageQuestion(
        maxAndTheKite,
        "How did Max feel at the end?",
        "Pleased",
        ["Angry", "Frightened", "Tired"],
        {
          whyRight:
            "The story says Max “grinned”. A grin is a big smile, so he was happy with his kite.",
          whyNot:
            "People do not often grin when they are angry or frightened. The story does not say that Max was tired.",
        },
      ),
      buildPassageQuestion(
        maxAndTheKite,
        "What might happen if Max let go of the string?",
        "The kite would blow away",
        [
          "The kite would land in his hands",
          "The wind would stop",
          "Max would fly up too",
        ],
        {
          whyRight:
            "The wind was blowing “hard”, and Max had to hold the string “tightly”. With nobody holding on, the wind would carry the kite off.",
          whyNot:
            "The wind was pushing the kite away from Max, not into his hands. Letting go can't stop the wind. Max would stay on the ground without the string.",
        },
      ),
    ],
  },
  3: {
    skillId: "english.inference-and-prediction",
    ask: "Read the story on the scroll. Think about what the characters feel and why.",
    hint: "The writer doesn't always say it. Look at what the characters do, and think about why.",
    questions: [
      buildPassageQuestion(
        theNewGirl,
        "How did Lena feel at the start?",
        "Nervous",
        ["Excited", "Bored", "Angry"],
        {
          whyRight:
            "Lena was “holding her bag so tightly that her knuckles turned white”. People often grip things hard when they are nervous, which means worried about what might happen.",
          whyNot:
            "She stood by the door while others chatted, so she doesn't seem excited. Bored people don't usually grip so hard. Nothing in the story has made her angry.",
        },
      ),
      buildPassageQuestion(
        theNewGirl,
        "Which detail shows how Lena felt at the start?",
        "She held her bag so tightly that her knuckles turned white",
        [
          "Everyone else was laughing",
          "Mr Hart asked a question",
          "Kofi put his hand up",
        ],
        {
          whyRight:
            "Writers often show a feeling through what a character does. Gripping a bag so hard that “her knuckles turned white” is a sign that Lena was tense and worried.",
          whyNot:
            "The laughing tells us about the other children. The question tells us about Mr Hart. The hand going up tells us about Kofi. None of them shows Lena's own feelings.",
        },
      ),
      buildPassageQuestion(
        theNewGirl,
        "Why did Lena smile at the end?",
        "She was relieved that someone wanted to help her",
        [
          "She remembered a funny joke",
          "She was going home early",
          "Mr Hart told her off",
        ],
        {
          whyRight:
            "When Kofi offered to help, “Lena's shoulders dropped” and “she smiled”. Dropping your shoulders shows that a worry has gone, and that feeling is called relief.",
          whyNot:
            "The story doesn't mention a joke or going home. Mr Hart was finding someone to help Lena, not telling her off, and being told off wouldn't make her smile.",
        },
      ),
      buildPassageQuestion(
        theNewGirl,
        "Why do you think Kofi put his hand up so quickly?",
        "He wanted to be kind to Lena",
        [
          "He wanted to leave the room",
          "He knew the answer to a sum",
          "He was cross with Lena",
        ],
        {
          whyRight:
            "Mr Hart asked “who would show her around”, and Kofi's hand “shot up”. Offering so quickly shows he was keen to help the new girl.",
          whyNot:
            "Mr Hart asked for a helper, not the answer to a sum. The story doesn't say Kofi wanted to leave. If he was cross with Lena, he wouldn't offer to help her.",
        },
      ),
      buildPassageQuestion(
        theLastSlice,
        "Why was Ruby's lip wobbling?",
        "She was about to cry about her dropped cake",
        ["She was laughing at Josh", "She was cold", "She didn't like cake"],
        {
          whyRight:
            "The story says Ruby “had dropped her own slice on the floor, and her lip was wobbling”. A wobbling lip is often a sign that tears are coming.",
          whyNot:
            "Dropping your cake is sad, so she wasn't laughing. The story doesn't say it was cold. She was upset to lose her slice, so she must like cake.",
        },
      ),
      buildPassageQuestion(
        theLastSlice,
        "Why do you think Josh sighed?",
        "He wanted the cake, but he chose to give it away",
        [
          "He was too full to eat anything",
          "He was bored of waiting",
          "He was annoyed with the plate",
        ],
        {
          whyRight:
            "Josh “looked at it, then at his little sister” before he sighed. The sigh shows that giving up the last slice was hard, but he “slid it across the table to her”.",
          whyNot:
            "The story doesn't say Josh was full. He had a choice to make, so he wasn't just bored of waiting. A plate hadn't done anything to annoy him!",
        },
      ),
      buildPassageQuestion(
        theLastSlice,
        "Which word best describes Josh?",
        "Generous",
        ["Greedy", "Lazy", "Rude"],
        {
          whyRight:
            "Generous means happy to give things to others. Josh gave Ruby the last slice, even though he had looked at it himself.",
          whyNot:
            "A greedy person would have eaten the cake. A lazy or rude person might not have bothered about Ruby, but Josh noticed she was sad and helped.",
        },
      ),
      buildPassageQuestion(
        stormClouds,
        "What do you predict will happen next?",
        "A storm will start",
        [
          "The sun will come out",
          "They will go swimming",
          "The birds will start singing",
        ],
        {
          whyRight:
            "A prediction is a sensible guess based on clues. Here the clues are the sky turning “a deep purple”, the silent birds and the “cold wind”.",
          whyNot:
            "A dark sky and a cold wind don't fit with sunshine or a swim. The birds have just “stopped singing”, and they are likely to stay quiet until the bad weather is over.",
        },
      ),
      buildPassageQuestion(
        stormClouds,
        "Why did Dad take in the washing?",
        "He thought it was going to rain",
        [
          "He needed a towel to go swimming",
          "He wanted to wash it again",
          "Amira asked him to",
        ],
        {
          whyRight:
            "Dad “looked up, frowned, and began pulling the washing off the line”. He saw the dark sky and wanted the clothes to stay dry.",
          whyNot:
            "Dad was hurrying to pack things away, not getting ready to swim. Nothing says the washing was dirty. It was Dad who called to Amira, not Amira who asked him.",
        },
      ),
      buildPassageQuestion(
        stormClouds,
        "How do you think Dad was feeling?",
        "Worried",
        ["Relaxed", "Sleepy", "Silly"],
        {
          whyRight:
            "Dad “frowned” and called out “Grab the chairs!” His frown and his hurrying show that the storm clouds were on his mind.",
          whyNot:
            "Someone relaxed or sleepy wouldn't rush about giving orders. Someone feeling silly would be joking, but Dad was frowning.",
        },
      ),
    ],
  },
  4: {
    skillId: "english.main-ideas-and-themes",
    ask: "Read both paragraphs on the scroll, then think about the big idea.",
    hint: "Think about what the whole text is mostly about, not just one detail.",
    questions: [
      buildPassageQuestion(
        hedgehogsInTheGarden,
        "What is the main idea of the second paragraph?",
        "How people can help hedgehogs",
        [
          "What hedgehogs eat",
          "When hedgehogs sleep",
          "Why hedgehogs have spines",
        ],
        {
          whyRight:
            "The second paragraph says “You can help by leaving a small gap under your fence” and “by never using slug pellets”. Both details are ways to help.",
          whyNot:
            "What hedgehogs eat is in the first paragraph, along with the fact that they come out at night. The text says they are spiny, but never explains why they have spines.",
        },
      ),
      buildPassageQuestion(
        hedgehogsInTheGarden,
        "Which sentence best sums up the whole text?",
        "Hedgehogs visit gardens at night, and they need our help.",
        [
          "Hedgehogs eat slugs, so slug pellets are good for them.",
          "Hedgehogs only live in big forests.",
          "Fences keep hedgehogs out of gardens.",
        ],
        {
          whyRight:
            "A good summary covers every paragraph. The first describes how hedgehogs “snuffle through gardens” at night, and the second says how “you can help”.",
          whyNot:
            "The text says never to use slug pellets, so they can't be good for hedgehogs. It talks about gardens, not big forests. Fences can be a barrier, but that is only one detail.",
        },
      ),
      buildPassageQuestion(
        hedgehogsInTheGarden,
        "What kind of text is this?",
        "An information text",
        ["A fairy tale", "A poem", "A diary entry"],
        {
          whyRight:
            "An information text gives facts about a real subject. This one tells us that hedgehogs are “small, spiny mammals” and what they eat.",
          whyNot:
            "A fairy tale would have made-up characters and events. A poem is written in lines, often with rhythm or rhyme. A diary entry records what the writer did and felt on one day.",
        },
      ),
      buildPassageQuestion(
        theTortoiseWhoKeptGoing,
        "What is the theme of this story?",
        "If you keep trying, you can succeed",
        [
          "Rabbits are faster than tortoises",
          "Never go near the sea",
          "It is better to stay at the bottom",
        ],
        {
          whyRight:
            "A theme is the message running through a story. Tortoise “kept trying, one slow step at a time” and “At last” he “reached the top”.",
          whyNot:
            "Rabbits are faster in real life, but here speed didn't help them see the view. The sea “sparkled”, so it isn't a danger. The rabbits stayed at the bottom and missed it.",
        },
      ),
      buildPassageQuestion(
        theTortoiseWhoKeptGoing,
        "Which sentence best summarises the story?",
        "A tortoise keeps trying until he reaches the top of the hill.",
        [
          "Some rabbits race a tortoise to the sea.",
          "A tortoise gives up and goes home.",
          "A rabbit teaches a tortoise to swim.",
        ],
        {
          whyRight:
            "A summary gives the main events in a few words. Tortoise “kept trying” to climb the steep hill until he “reached the top”.",
          whyNot:
            "There is no race, because the rabbits “never bothered to climb”. Tortoise slipped, but he didn't give up. Nobody swims in this story.",
        },
      ),
      buildPassageQuestion(
        theTortoiseWhoKeptGoing,
        "What kind of story is this?",
        "A fable",
        ["A news report", "A recipe", "A letter"],
        {
          whyRight:
            "A fable is a short story, often about animals, that teaches a lesson. This one uses Tortoise and the rabbits to teach us to keep trying.",
          whyNot:
            "A news report tells of real events. A recipe gives steps for making food. A letter is written to somebody and usually starts with a greeting such as “Dear”.",
        },
      ),
      buildPassageQuestion(
        theLighthouseCat,
        "What is the main idea of the second paragraph?",
        "Flint fetches help so the lamp can be lit",
        [
          "Meg climbs the steps every evening",
          "The fishermen have a party",
          "Flint catches a fish for his dinner",
        ],
        {
          whyRight:
            "In this paragraph, Meg is hurt and Flint goes “yowling at every door until a fisherman followed him back”. Because of that, “the lamp was lit just in time”.",
          whyNot:
            "Meg's evening climb is in the first paragraph. A fisherman does appear, but he comes to help and there is no party. Flint doesn't catch a fish at all.",
        },
      ),
      buildPassageQuestion(
        theLighthouseCat,
        "What is a theme of this story?",
        "Loyalty and friendship",
        ["Greed", "Being afraid of the dark", "Winning a race"],
        {
          whyRight:
            "Flint “always padded up behind” Meg, and when she was hurt he “raced down to the village” for help. Staying true to a friend like that is called loyalty.",
          whyNot:
            "Nobody in the story is greedy. The night is stormy, but Flint runs out into it bravely. He races to fetch help, not to win.",
        },
      ),
      buildPassageQuestion(
        theLighthouseCat,
        "Which would be the best new title for this story?",
        "Flint Saves the Night",
        ["Meg Goes Shopping", "A Sunny Day", "The Fisherman's Lunch"],
        {
          whyRight:
            "A good title points to the most important part of a story. Flint fetches help on a “stormy night” and the boats get home safely.",
          whyNot:
            "Meg climbs the lighthouse and never goes shopping. The main event happens on a stormy night, not a sunny day. The fisherman helps, but we don't hear about his lunch.",
        },
      ),
      buildPassageQuestion(
        theLighthouseCat,
        "Which part tells us about Meg's everyday routine?",
        "The first paragraph",
        ["The second paragraph", "The title", "The last sentence"],
        {
          whyRight:
            "The first paragraph begins “Every evening, Old Meg climbed the hundred steps”. The words “every evening” and “always” show things that happen again and again.",
          whyNot:
            "The second paragraph and its last sentence describe “One stormy night”, which was unusual. The title only tells us that the keeper has a cat.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.inference-with-evidence",
    ask: "Read the text on the scroll. Find the evidence that proves your answer.",
    hint: "Find the exact words in the text that prove it. A fact can be checked; an opinion is what someone thinks.",
    questions: [
      buildPassageQuestion(
        theScienceFair,
        "Which evidence best shows that Priya was nervous?",
        "She wiped her palms on her jeans",
        [
          "She had made a volcano model",
          "The judge pinned on a gold ribbon",
          "The judges came closer",
        ],
        {
          whyRight:
            "“Wiped her palms on her jeans” suggests that Priya's hands were sweaty, which often happens when people are nervous. The writer shows the feeling without naming it.",
          whyNot:
            "Making the model tells us what she did, not how she felt. The judges coming closer is what made her nervous, not a sign of it. The ribbon comes later, when the worry is over.",
        },
      ),
      buildPassageQuestion(
        theScienceFair,
        "What does “let out a breath she hadn't realised she was holding” suggest?",
        "She felt a rush of relief",
        [
          "She had a bad cold",
          "She was bored of waiting",
          "She was about to sing",
        ],
        {
          whyRight:
            "Priya had been so tense that she was holding her breath without noticing. She let it go when the judge “smiled and pinned a gold ribbon to her stand”, so the tension left her too.",
          whyNot:
            "The text never mentions illness. Someone who checked her work three times cares too much to be bored. She had whispered her “first line”, but that was for her talk, not a song.",
        },
      ),
      buildPassageQuestion(
        theScienceFair,
        "Why had Priya checked her model three times?",
        "She badly wanted it to work for the judges",
        [
          "She had forgotten how to make it",
          "The judges told her to",
          "She wanted to take it home",
        ],
        {
          whyRight:
            "Checking something “three times” shows that it matters a lot. Together with rehearsing her “first line” as the judges came near, it suggests she wanted everything to go well.",
          whyNot:
            "Her model was already built, so she hadn't forgotten how to make it. The text doesn't say the judges asked for checks, and it never mentions taking the model home.",
        },
      ),
      buildPassageQuestion(
        redSquirrels,
        "Which sentence is an opinion?",
        "They are the most beautiful animals in the country.",
        [
          "Red squirrels are native to Britain.",
          "They have tufted ears.",
          "Most red squirrels live in Scotland.",
        ],
        {
          whyRight:
            "An opinion is what someone thinks or feels. “Most beautiful” can't be measured or proved, and another person might choose a different animal.",
          whyNot:
            "Where squirrels come from, whether they have tufted ears and where most of them live can all be checked by looking or counting. That makes them facts.",
        },
      ),
      buildPassageQuestion(
        redSquirrels,
        "Which sentence is a fact?",
        "Red squirrels are smaller than grey squirrels.",
        [
          "Everyone should visit a forest to see one.",
          "Red squirrels are the most beautiful animals.",
          "Grey squirrels are boring to watch.",
        ],
        {
          whyRight:
            "A fact can be checked. You could measure both kinds of squirrel to test whether red ones “are smaller than grey squirrels”.",
          whyNot:
            "“Should”, “most beautiful” and “boring” are clues that someone is giving a view. People could disagree about all three, and no measurement could settle it.",
        },
      ),
      buildPassageQuestion(
        redSquirrels,
        "Which words tell you the writer is giving an opinion?",
        "In my view",
        ["Today", "are native to", "smaller than"],
        {
          whyRight:
            "“In my view” means “this is what I think”. It warns the reader that the next words, “they are the most beautiful animals”, are a personal judgement.",
          whyNot:
            "“Today” only tells us when. “Are native to” and “smaller than” both introduce facts about squirrels that could be checked.",
        },
      ),
      buildPassageQuestion(
        theOldBridge,
        "How was Grandpa feeling on the way home?",
        "Thoughtful, remembering Grandma",
        ["Excited about dinner", "Angry with the river", "Bored of walking"],
        {
          whyRight:
            "Grandpa “stared down at the river for a long time” and “didn't say anything else all the way home”. His silence, after speaking about Grandma, suggests that he was lost in memories.",
          whyNot:
            "The text never mentions dinner. He looked at the river quietly, with no sign of anger. He had just shared something important, so his silence was deep thought, not boredom.",
        },
      ),
      buildPassageQuestion(
        theOldBridge,
        "Which detail best shows that the bridge was special to Grandpa?",
        "He and Grandma had carved their names there",
        [
          "The bridge was made of stone",
          "The wall was mossy",
          "The river ran under the bridge",
        ],
        {
          whyRight:
            "Grandpa says, “Your grandma and I carved our names here”. That links the bridge to someone he loves and to a day “sixty years ago” that he has never forgotten.",
          whyNot:
            "The stone, the moss and the river describe how the bridge looks and where it is. Anyone walking by could notice them, so they don't explain why it matters to Grandpa.",
        },
      ),
      buildPassageQuestion(
        theOldBridge,
        "Why do you think Grandpa spoke quietly?",
        "The memory meant a lot to him",
        [
          "He had a sore throat",
          "He was cross with his grandchild",
          "He was telling a joke",
        ],
        {
          whyRight:
            "He was talking about carving names with Grandma “sixty years ago”. People often speak softly when a memory is precious or stirs up strong feelings.",
          whyNot:
            "There is no mention of a sore throat. He shared a private memory with his grandchild, which isn't something you do when you are cross. The long silence afterwards doesn't fit a joke.",
        },
      ),
      buildPassageQuestion(
        ourSchoolField,
        "Which of these is a fact from the text?",
        "The field flooded twice in March last year.",
        [
          "The field is the best place in the school.",
          "It is unfair that the field is shut.",
          "Winter is the worst season.",
        ],
        {
          whyRight:
            "The text says “Last year, it flooded twice in March”. A fact can be checked, and school records or photographs could prove this one.",
          whyNot:
            "“Best” and “unfair” are judgements that other people might disagree with, so they show opinions. The text never says that winter is the worst season, and that would be an opinion too.",
        },
      ),
      buildPassageQuestion(
        ourSchoolField,
        "Which phrase shows the writer's opinion?",
        "it is unfair",
        ["100 metres long", "flooded twice", "in March"],
        {
          whyRight:
            "“Unfair” is a judgement about what is right or wrong. Someone else, such as the person who closed the field, might disagree, so it is an opinion.",
          whyNot:
            "You could measure “100 metres long” with a tape. You could check “flooded twice” and “in March” in a diary or a weather record. All three phrases give facts.",
        },
      ),
    ],
  },
  6: {
    skillId: "english.summarising-and-comparing-texts",
    ask: "Read the scroll closely. Think about how the writer builds meaning.",
    hint: "Look at the whole text: the words the writer chose, how it is organised, and what it is for.",
    questions: [
      buildPassageQuestion(
        theNightTrain,
        "Which sentence best summarises both paragraphs?",
        "Zara travels overnight by train, far away from home.",
        [
          "Zara catches fireflies in a town.",
          "Zara climbs a snowy mountain.",
          "Zara misses her train and walks home.",
        ],
        {
          whyRight:
            "A summary must cover the whole text. The first paragraph has Zara on a train “through the dark”; the second says that by dawn she was “further from home than she had ever been”.",
          whyNot:
            "The fireflies are only a comparison for the town lights. The mountains are seen from the train, not climbed. Zara is on board from the start, so she hasn't missed the train.",
        },
      ),
      buildPassageQuestion(
        theNightTrain,
        "Why does the writer compare the lights to fireflies?",
        "To show they are small, glowing and quickly gone",
        [
          "To show there are insects on the train",
          "To show the towns are on fire",
          "To show Zara is scared of insects",
        ],
        {
          whyRight:
            "The lights “flicker past like fireflies”. This simile links two things that glow, look tiny in the dark and vanish almost as soon as you notice them.",
          whyNot:
            "A simile says that one thing is like another, not that it is really there, so there are no insects on the train. The lights belong to towns, not fires, and nothing suggests that Zara is frightened.",
        },
      ),
      buildPassageQuestion(
        theNightTrain,
        "How does the second paragraph change the feeling of the story?",
        "It moves from a cosy night to a sense of being far from home",
        [
          "It makes the story funnier",
          "It explains how trains work",
          "It shows Zara arriving home",
        ],
        {
          whyRight:
            "At first Zara is tucked inside the train, watching friendly town lights. Then “the towns had vanished”, mountains rise up and she is “further from home than she had ever been”, so the mood grows lonelier.",
          whyNot:
            "Nothing in the second paragraph is written to be funny. It describes the view, not how a train works. Zara is travelling away from home, so she can't be arriving there.",
        },
      ),
      buildPassageQuestion(
        theNightTrain,
        "Which word in the first paragraph helps you hear the train?",
        "rattled",
        ["pressed", "cold", "north"],
        {
          whyRight:
            "“Rattled” is an onomatopoeic verb: its sound echoes its meaning. It makes us hear the clatter of the train on the tracks.",
          whyNot:
            "“Pressed” describes Zara's forehead touching the window. “Cold” appeals to our sense of touch. “North” gives the direction of travel. None of them suggests a sound.",
        },
      ),
      buildPassageQuestion(
        twoTextsAboutRain,
        "How is Text B different from Text A?",
        "Text B uses figurative language to create a feeling",
        [
          "Text B explains the science of rain",
          "Text B gives instructions",
          "Text B has more facts",
        ],
        {
          whyRight:
            "Text B describes rain as “a thousand tiny fingers tapping, begging to be let in”. That is figurative language, chosen to create an atmosphere and not to be taken literally.",
          whyNot:
            "It is Text A that explains the science, with facts about how droplets “become too heavy”. Text B gives hardly any facts, and it doesn't tell the reader to do anything, so it isn't instructions.",
        },
      ),
      buildPassageQuestion(
        twoTextsAboutRain,
        "What is the main purpose of Text A?",
        "To explain how rain forms",
        [
          "To make the reader feel scared",
          "To tell a story about a roof",
          "To persuade people to stay inside",
        ],
        {
          whyRight:
            "Text A sets out a process: tiny droplets “join together and become too heavy”, so they fall. Plain, factual language like this is typical of an explanation.",
          whyNot:
            "Its calm, factual tone isn't meant to frighten anyone. The roof appears in Text B, not Text A. It never urges people to do anything, so it isn't trying to persuade.",
        },
      ),
      buildPassageQuestion(
        twoTextsAboutRain,
        "Which technique is used in “a thousand tiny fingers tapping”?",
        "Personification",
        ["A fact", "A question", "An instruction"],
        {
          whyRight:
            "Personification gives human qualities to something that isn't human. Here the rain has “fingers” and is “begging to be let in”, as a person might.",
          whyNot:
            "Rain doesn't really have fingers, so the phrase can't be a fact. It doesn't ask the reader anything, so it isn't a question. It gives no command, so it isn't an instruction.",
        },
      ),
      buildPassageQuestion(
        plasticInTheOcean,
        "Why has the writer split the text under two headings?",
        "To separate the problem from the solutions",
        [
          "To make the text look longer",
          "To tell two different stories",
          "To list the writer's favourite animals",
        ],
        {
          whyRight:
            "The headings show how the text is organised. “The problem” covers the harm plastic does, and “What we can do” offers actions such as joining a beach clean.",
          whyNot:
            "Headings are there to guide the reader, not to add length. Both sections are about the same issue, so they aren't separate stories. Turtles appear as an example of the harm, not as a favourite animal.",
        },
      ),
      buildPassageQuestion(
        plasticInTheOcean,
        "Which is the best summary of the text?",
        "Plastic harms sea life, but everyday actions can help.",
        [
          "Turtles love to eat jellyfish.",
          "Beach cleans are only for scientists.",
          "Plastic straws are a new invention.",
        ],
        {
          whyRight:
            "A good summary covers both sections. The first explains that turtles “can mistake floating bags for jellyfish”, and the second says that “small actions” can “make a big difference”.",
          whyNot:
            "Turtles eating jellyfish is only one detail. The text invites every reader to “join a beach clean”, not just scientists. It mentions straws as something to refuse, and says nothing about when they were invented.",
        },
      ),
      buildPassageQuestion(
        plasticInTheOcean,
        "What is the effect of the final sentence?",
        "It encourages readers that they can make a difference",
        [
          "It tells readers the problem is solved",
          "It describes what turtles eat",
          "It warns readers to stay away from beaches",
        ],
        {
          whyRight:
            "“Small actions, repeated by millions of people, make a big difference” links each reader's effort to a huge result. It leaves us feeling hopeful and ready to act.",
          whyNot:
            "The problem isn't solved, because the text is still asking for help. What turtles eat comes in the first section. Far from warning people off beaches, the writer suggests that they join a beach clean.",
        },
      ),
    ],
  },
};
