import type { YearGroup } from "../../curriculum/skills.js";

/**
 * One sentence for the parade. `sentence` is written with the Skill's key
 * part in [square brackets], which the finished sentence highlights. Any
 * other order of the very same wagons that also says what the prompt asks for
 * is listed in `alternatives`, marked up the same way, so the order checker
 * accepts it too.
 */
export interface ParadeSentenceData {
  prompt: string;
  sentence: string;
  /** Why the order works, in words for the Year; true of every alternative too. */
  why: string;
  alternatives?: readonly string[];
}

const yearOneSentences: readonly ParadeSentenceData[] = [
  {
    prompt: "Say the two things you like to eat: jam and cake.",
    sentence: "I like jam [and] cake.",
    why: "The word and joins the two things you like to eat.",
    alternatives: ["I like cake [and] jam."],
  },
  {
    prompt: "Say two things the clown can do: jump and skip.",
    sentence: "The clown can jump [and] skip.",
    why: "The word and joins the two things the clown can do.",
    alternatives: ["The clown can skip [and] jump."],
  },
  {
    prompt: "Say who feeds the seal: Tom and Meg.",
    sentence: "Tom [and] Meg feed the seal.",
    why: "The word and joins the two names. Tom and Meg both feed the seal.",
    alternatives: ["Meg [and] Tom feed the seal."],
  },
  {
    prompt: "Say two things the seal does: it claps and it barks.",
    sentence: "The seal claps [and] barks.",
    why: "The word and joins the two things the seal does.",
    alternatives: ["The seal barks [and] claps."],
  },
  {
    prompt: "Say what we did in the ring: we sang and we danced.",
    sentence: "We sang [and] danced in the ring.",
    why: "The word and joins the two things we did in the ring.",
    alternatives: ["We danced [and] sang in the ring."],
  },
  {
    prompt: "Say what the lion is like: big and loud.",
    sentence: "The lion is big [and] loud.",
    why: "The word and joins the two words that tell us about the lion.",
    alternatives: ["The lion is loud [and] big."],
  },
  {
    prompt: "Say the two things you had: a hat and a drum.",
    sentence: "I had a hat [and] a drum.",
    why: "The word and joins the hat and the drum. Each one has a little word a in front.",
    alternatives: ["I had a drum [and] a hat."],
  },
  {
    prompt: "Say the two colours of the tent: red and white.",
    sentence: "The tent is red [and] white.",
    why: "The word and joins the two colours of the tent.",
    alternatives: ["The tent is white [and] red."],
  },
  {
    prompt: "Say who sat down: Mum and Dad.",
    sentence: "Mum [and] Dad sat down.",
    why: "The word and joins the two people. Mum and Dad both sat down.",
    alternatives: ["Dad [and] Mum sat down."],
  },
  {
    prompt: "Join two ideas: the horse ran, the dog barked.",
    sentence: "The horse ran [and] the dog barked.",
    why: "The word and joins two whole ideas, one about the horse and one about the dog.",
    alternatives: ["The dog barked [and] the horse ran."],
  },
  {
    prompt: "Say the two animals you can see: a bird and a cat.",
    sentence: "I can see a bird [and] a cat.",
    why: "The word and joins the bird and the cat. Each one has a little word a in front.",
    alternatives: ["I can see a cat [and] a bird."],
  },
  {
    prompt: "Say what the juggler has: balls and hoops.",
    sentence: "The juggler has balls [and] hoops.",
    why: "The word and joins the two things the juggler has.",
    alternatives: ["The juggler has hoops [and] balls."],
  },
  {
    prompt: "Say what we did at snack time: we ate buns and drank milk.",
    sentence: "We ate buns [and] drank milk.",
    why: "The word and joins the two things we did at snack time.",
    alternatives: ["We drank milk [and] ate buns."],
  },
  {
    prompt: "Say what the elephant is like: grey and big.",
    sentence: "The elephant is grey [and] big.",
    why: "The word and joins the two words that tell us about the elephant.",
    alternatives: ["The elephant is big [and] grey."],
  },
  {
    prompt: "Say what you do to the music: clap your hands, stamp your feet.",
    sentence: "I clap my hands [and] stamp my feet.",
    why: "The word and joins the two things you do to the music.",
    alternatives: ["I stamp my feet [and] clap my hands."],
  },
  {
    prompt: "Join two ideas: the band played, we sang.",
    sentence: "The band played [and] we sang.",
    why: "The word and joins two whole ideas, what the band did and what we did.",
  },
];

const yearTwoSentences: readonly ParadeSentenceData[] = [
  {
    prompt: "Say why you were sad. It rained.",
    sentence: "I was sad [because] it rained.",
    why: "The word because comes just before the reason. The reason you were sad is that it rained.",
  },
  {
    prompt: "Give a choice of fruit: an apple or a pear.",
    sentence: "You can have an apple [or] a pear.",
    why: "The word or goes between two things you can choose from.",
    alternatives: ["You can have a pear [or] an apple."],
  },
  {
    prompt: "The clown fell over. Say that he was not hurt.",
    sentence: "The clown fell over [but] he was not hurt.",
    why: "The word but joins two ideas when the second one is a surprise. He fell over, but he was not hurt.",
  },
  {
    prompt: "Say when we clapped. The lion roared.",
    sentence: "We clapped [when] the lion roared.",
    why: "The word when tells us the time that something happened. We clapped at the time the lion roared.",
  },
  {
    prompt: "Say what might happen if it rains.",
    sentence: "You will get wet [if] it rains.",
    why: "The word if comes before something that might happen. If it does rain, you will get wet.",
  },
  {
    prompt: "Say what you hope about the show.",
    sentence: "I hope [that] the show is fun.",
    why: "The word that joins I hope to the thing you are hoping for.",
  },
  {
    prompt: "The tent was full. Say that we still found a seat.",
    sentence: "The tent was full [but] we found a seat.",
    why: "The word but joins two ideas when the second one is a surprise. The tent was full, but there was still a seat.",
  },
  {
    prompt: "Ask a question with a choice: a drink or a snack.",
    sentence: "Do you want a drink [or] a snack?",
    why: "The word or goes between the two things to choose from. It is a question, so it starts with Do you.",
    alternatives: ["Do you want a snack [or] a drink?"],
  },
  {
    prompt: "Say why the baby cried. She was hungry.",
    sentence: "The baby cried [because] she was hungry.",
    why: "The word because comes just before the reason. The baby cried for a reason, and the reason is that she was hungry.",
  },
  {
    prompt: "Say when you smiled. You saw the ponies.",
    sentence: "I smiled [when] I saw the ponies.",
    why: "The word when tells us the time that you smiled. It was the time you saw the ponies.",
  },
  {
    prompt: "Kim sang. Join that to what the band did.",
    sentence: "Kim sang [and] the band played.",
    why: "The word and joins two ideas that go together, what Kim did and what the band did.",
  },
  {
    prompt: "Say something you know about tigers.",
    sentence: "I know [that] tigers have stripes.",
    why: "The word that joins I know to the thing you know about tigers.",
  },
  {
    prompt: "Tell someone to take a coat. Say when.",
    sentence: "Take a coat [if] it is cold.",
    why: "The word if comes before something that might be true. You only need the coat if it is cold.",
  },
  {
    prompt: "The acrobat was tired. Say that she did not stop.",
    sentence: "The acrobat was tired [but] she kept going.",
    why: "The word but joins two ideas when the second one is a surprise. She was tired, but she did not stop.",
  },
  {
    prompt: "Say why we went inside. It was dark.",
    sentence: "We went inside [because] it was dark.",
    why: "The word because comes just before the reason. The reason we went inside is that it was dark.",
  },
  {
    prompt: "Ask a question with a choice: pizza or pasta.",
    sentence: "Shall we have pizza [or] pasta?",
    why: "The word or goes between the two things to choose from. It is a question, so it starts with Shall we.",
    alternatives: ["Shall we have pasta [or] pizza?"],
  },
];

const yearThreeSentences: readonly ParadeSentenceData[] = [
  {
    prompt: "First we had lunch. Then we went to the show.",
    sentence: "We had lunch [before] we went to the show.",
    why: "Before is a conjunction that shows the order of time. Lunch happened first, so it goes in front of before.",
  },
  {
    prompt: "The parade ended. Then we ate ice cream.",
    sentence: "We ate ice cream [after] the parade.",
    why: "After tells us the order of time. The parade came first, so it goes straight after the word after, and the ice cream came next.",
  },
  {
    prompt: "The clown juggled. At the same time, the band played.",
    sentence: "The clown juggled [while] the band played.",
    why: "While is a conjunction that joins two things happening at the same time. That is why either one can go first.",
    alternatives: ["The band played [while] the clown juggled."],
  },
  {
    prompt: "It was cold. Say what you did about it.",
    sentence: "It was cold [so] I wore a hat.",
    why: "So is a conjunction that comes before the result. The cold is the cause, and wearing a hat is what happened because of it.",
  },
  {
    prompt: "The lion roared. Say why: it was hungry.",
    sentence: "The lion roared [because] it was hungry.",
    why: "Because is a conjunction that comes before the cause. The lion roared, and being hungry is the reason why.",
  },
  {
    prompt: "The acrobat landed. Say when we cheered.",
    sentence: "We cheered [when] the acrobat landed.",
    why: "When is a conjunction of time. It joins our cheer to the exact moment the acrobat landed.",
  },
  {
    prompt: "First I brushed my teeth. Then I went to bed.",
    sentence: "I brushed my teeth [before] I went to bed.",
    why: "Before shows the order of time. Brushing your teeth happened first, so it goes in front of before.",
  },
  {
    prompt: "Say that the show will start in a moment.",
    sentence: "[Soon] the show will start.",
    why: "Soon is an adverb of time. It goes at the front to tell us that the show will start in a short while.",
  },
  {
    prompt: "There was a storm. Say when the seal slept.",
    sentence: "The seal slept [during] the storm.",
    why: "During is a preposition that means all through the time of something. The storm was going on while the seal slept.",
  },
  {
    prompt: "The lights went down. Say how long we waited.",
    sentence: "We waited [until] the lights went down.",
    why: "Until is a conjunction that tells us when something stopped. We stopped waiting when the lights went down.",
  },
  {
    prompt: "We watched the film. Say when Dad fell asleep.",
    sentence: "Dad fell asleep [while] we watched the film.",
    why: "While is a conjunction that joins two things happening at the same time. Dad fell asleep and the film was still on.",
  },
  {
    prompt: "The crowd gasped. Say why: the rope wobbled.",
    sentence: "The crowd gasped [because] the rope wobbled.",
    why: "Because is a conjunction that comes before the cause. The crowd gasped, and the wobbling rope is the reason why.",
  },
  {
    prompt: "Say what happened next in the show.",
    sentence: "[Then] the elephants marched in.",
    why: "Then is an adverb of time. It goes at the front to show that this is the next thing that happened.",
  },
  {
    prompt: "I was late. Say what you did about it.",
    sentence: "I was late [so] I ran to school.",
    why: "So is a conjunction that comes before the result. Being late is the cause, and running is what happened because of it.",
  },
  {
    prompt: "First we eat lunch. Then we will play outside.",
    sentence: "We will play outside [after] we eat lunch.",
    why: "After shows the order of time. Lunch comes first, so it goes straight after the word after, and playing outside comes next.",
  },
  {
    prompt: "Feed the ponies first. Then the show starts.",
    sentence: "Feed the ponies [before] the show starts.",
    why: "Before shows the order of time. Feeding the ponies happens first, so it goes in front of before.",
  },
];

const yearFourSentences: readonly ParadeSentenceData[] = [
  {
    prompt: "Move “after lunch” to the front: We went to the park after lunch.",
    sentence: "[After lunch,] we went to the park.",
    why: "“After lunch” is a fronted adverbial. It tells us when at the front of the sentence, so a comma separates it from the main clause.",
  },
  {
    prompt:
      "Move “later that day” to the front: The circus came to town later that day.",
    sentence: "[Later that day,] the circus came to town.",
    why: "“Later that day” is a fronted adverbial that tells us when. A comma follows it, and then the main clause begins with the circus.",
  },
  {
    prompt:
      "Move “in the big top” to the front: The clowns tumbled in the big top.",
    sentence: "[In the big top,] the clowns tumbled.",
    why: "“In the big top” is a fronted adverbial that tells us where. A comma marks the end of it, before the main clause about the clowns.",
  },
  {
    prompt:
      "Move “without a sound” to the front: The cat crept past without a sound.",
    sentence: "[Without a sound,] the cat crept past.",
    why: "“Without a sound” is a fronted adverbial that tells us how the cat crept. A comma follows it, before the main clause.",
  },
  {
    prompt: "Move “every morning” to the front: The seals swim every morning.",
    sentence: "[Every morning,] the seals swim in the pool.",
    why: "“Every morning” is a fronted adverbial that tells us how often. A comma follows it, before the main clause about the seals.",
  },
  {
    prompt:
      "Move “with a loud roar” to the front: The lion leapt with a loud roar.",
    sentence: "[With a loud roar,] the lion leapt.",
    why: "“With a loud roar” is a fronted adverbial that tells us how the lion leapt. A comma follows it, before the main clause.",
  },
  {
    prompt:
      "Move “before the show” to the front: We bought popcorn before the show.",
    sentence: "[Before the show,] we bought some popcorn.",
    why: "“Before the show” is a fronted adverbial that tells us when. A comma follows it, before the main clause about the popcorn.",
  },
  {
    prompt:
      "Move “slowly” to the front: The tightrope walker stepped out slowly.",
    sentence: "[Slowly,] the tightrope walker stepped out.",
    why: "“Slowly” is an adverb used as a fronted adverbial. Even one word at the front like this is followed by a comma.",
  },
  {
    prompt:
      "Move “last night” to the front: We watched the fireworks last night.",
    sentence: "[Last night,] we watched the fireworks.",
    why: "“Last night” is a fronted adverbial that tells us when. A comma follows it, before the main clause about the fireworks.",
  },
  {
    prompt: "Mum said: Come here. Write it as speech.",
    sentence: "[“Come here,”] said Mum.",
    why: "Inverted commas go around only the words Mum spoke. A comma ends the speech, inside the closing inverted commas, before we say who was speaking.",
    alternatives: ["[“Come here,”] Mum said."],
  },
  {
    prompt: "Sam asked: Can I have a go? Write it as speech.",
    sentence: "[“Can I have a go?”] asked Sam.",
    why: "Inverted commas go around only the words Sam spoke. It is a question, so the question mark goes inside the closing inverted commas.",
    alternatives: ["[“Can I have a go?”] Sam asked."],
  },
  {
    prompt: "Dad shouted: What a great show! Write it as speech.",
    sentence: "[“What a great show!”] shouted Dad.",
    why: "Inverted commas go around only the words Dad spoke. He shouted, so the exclamation mark goes inside the closing inverted commas.",
    alternatives: ["[“What a great show!”] Dad shouted."],
  },
  {
    prompt:
      "The ringmaster said: Welcome to the circus! Start with who is speaking.",
    sentence: "The ringmaster said, [“Welcome to the circus!”]",
    why: "The speaker comes first here, so a comma goes after said. Then inverted commas go around the spoken words, with the exclamation mark inside.",
  },
  {
    prompt: "Mia whispered: The lion is asleep. Start with who is speaking.",
    sentence: "Mia whispered, [“The lion is asleep.”]",
    why: "The speaker comes first here, so a comma goes after whispered. Then inverted commas go around the spoken words, with the full stop inside.",
  },
  {
    prompt: "Grandpa said: Let's go. Write it as speech.",
    sentence: "[“Let's go,”] said Grandpa.",
    why: "Inverted commas go around only the words Grandpa spoke. A comma ends the speech, inside the closing inverted commas, before we say who was speaking.",
    alternatives: ["[“Let's go,”] Grandpa said."],
  },
  {
    prompt: "The clown asked: Where is my hat? Write it as speech.",
    sentence: "[“Where is my hat?”] asked the clown.",
    why: "Inverted commas go around only the words the clown spoke. It is a question, so the question mark goes inside the closing inverted commas.",
    alternatives: ["[“Where is my hat?”] the clown asked."],
  },
];

const yearFiveSentences: readonly ParadeSentenceData[] = [
  {
    prompt: "The girl won the race. Add that she was very tall, using who.",
    sentence: "The girl[, who was very tall,] won the race.",
    why: "The relative clause beginning with who comes straight after the girl, the noun it describes. It is extra information, so a pair of commas separates it from the main clause.",
    alternatives: ["The girl[, who won the race,] was very tall."],
  },
  {
    prompt: "The cake was delicious. Add that Gran baked it, using which.",
    sentence: "The cake[, which Gran baked,] was delicious.",
    why: "The relative clause “which Gran baked” comes straight after the cake, the noun it describes. It is extra information, so it sits between two commas.",
  },
  {
    prompt: "The boy was sad. Add that his kite broke, using whose.",
    sentence: "The boy [whose kite broke] was sad.",
    why: "Whose shows that something belongs to the noun before it, so “whose kite broke” comes straight after the boy. It tells us which boy, so it has no commas.",
  },
  {
    prompt: "The clown made us laugh. Add that his nose was red, using whose.",
    sentence: "The clown[, whose nose was red,] made us laugh.",
    why: "Whose shows belonging, so “whose nose was red” comes straight after the clown. It is extra information, so it sits between two commas.",
  },
  {
    prompt: "We visited the castle. Add that it was very old, using which.",
    sentence: "We visited the castle[, which was very old].",
    why: "The relative clause “which was very old” describes the castle, so it follows that noun. It ends the sentence, so it only needs one comma, in front of it.",
  },
  {
    prompt: "My aunt sent me a card. Add that she lives in Wales, using who.",
    sentence: "My aunt[, who lives in Wales,] sent me a card.",
    why: "The relative clause beginning with who comes straight after my aunt, the person it describes. It is extra information, so it sits between two commas.",
    alternatives: ["My aunt[, who sent me a card,] lives in Wales."],
  },
  {
    prompt: "The ball went over the fence. Add that I kicked it, using which.",
    sentence: "The ball [which I kicked] went over the fence.",
    why: "The relative clause “which I kicked” comes straight after the ball. It tells us exactly which ball, so it has no commas.",
  },
  {
    prompt: "The lion yawned. Add that its mane was golden, using whose.",
    sentence: "The lion[, whose mane was golden,] yawned.",
    why: "Whose shows belonging, so “whose mane was golden” comes straight after the lion. It is extra information, so it sits between two commas.",
  },
  {
    prompt: "The elephant was called Rosie. Add that it led the parade.",
    sentence: "The elephant [which led the parade] was called Rosie.",
    why: "The relative clause beginning with which comes straight after the elephant. It tells us exactly which elephant, so it has no commas.",
    alternatives: ["The elephant [which was called Rosie] led the parade."],
  },
  {
    prompt: "I have a friend. Add that her dad is a juggler, using whose.",
    sentence: "I have a friend [whose dad is a juggler].",
    why: "Whose shows that the dad belongs with the friend, so the relative clause comes straight after a friend. It tells us which friend, so it has no comma.",
  },
  {
    prompt: "The tent blew down. Add that we put it up yesterday.",
    sentence: "The tent[, which we put up yesterday,] blew down.",
    why: "The relative clause “which we put up yesterday” comes straight after the tent. It is extra information, so it sits between two commas.",
  },
  {
    prompt: "The acrobat won a medal. Add that she flew highest, using who.",
    sentence: "The acrobat [who flew highest] won a medal.",
    why: "The relative clause beginning with who comes straight after the acrobat. It tells us exactly which acrobat, so it has no commas.",
    alternatives: ["The acrobat [who won a medal] flew highest."],
  },
  {
    prompt: "Mrs Patel gave us a flower. Add that her garden is full of roses.",
    sentence: "Mrs Patel[, whose garden is full of roses,] gave us a flower.",
    why: "Whose shows that the garden belongs to Mrs Patel, so the clause comes straight after her name. We already know who she is, so it is extra and sits between commas.",
  },
  {
    prompt: "We found a shell. Add that it was shaped like a star.",
    sentence: "We found a shell [which was shaped like a star].",
    why: "The relative clause “which was shaped like a star” comes straight after a shell. It tells us what kind of shell, so it has no comma.",
  },
  {
    prompt: "The man gave us a wave. Add that he sold popcorn, using who.",
    sentence: "The man [who sold popcorn] gave us a wave.",
    why: "The relative clause beginning with who comes straight after the man. It tells us exactly which man, so it has no commas.",
    alternatives: ["The man [who gave us a wave] sold popcorn."],
  },
  {
    prompt: "The train whistled loudly. Add that it was painted gold.",
    sentence: "The train[, which was painted gold,] whistled loudly.",
    why: "The relative clause beginning with which comes straight after the train. It is extra information, so it sits between two commas.",
    alternatives: ["The train[, which whistled loudly,] was painted gold."],
  },
];

const yearSixSentences: readonly ParadeSentenceData[] = [
  {
    prompt: "Rewrite in the passive: The dog chased the cat.",
    sentence: "The cat [was chased by] the dog.",
    why: "In the passive, the subject has the action done to it, so the cat comes first. The verb becomes “was chased”, and by introduces the dog, which did the action.",
  },
  {
    prompt: "Rewrite in the passive: The clown threw the pie.",
    sentence: "The pie [was thrown by] the clown.",
    why: "In the passive, the subject has the action done to it, so the pie comes first. The verb becomes “was thrown”, and by introduces the clown, who did the action.",
  },
  {
    prompt: "Rewrite in the passive: Tom painted the fence.",
    sentence: "The fence [was painted by] Tom.",
    why: "In the passive, the subject has the action done to it, so the fence comes first. The verb becomes “was painted”, and by introduces Tom, who did the action.",
  },
  {
    prompt: "Rewrite in the passive: The children built a sandcastle.",
    sentence: "A sandcastle [was built by] the children.",
    why: "In the passive, the subject has the action done to it, so the sandcastle comes first. The verb becomes “was built”, and by introduces the children, who did the action.",
  },
  {
    prompt: "Rewrite in the passive: The ringmaster opened the show.",
    sentence: "The show [was opened by] the ringmaster.",
    why: "In the passive, the subject has the action done to it, so the show comes first. The verb becomes “was opened”, and by introduces the ringmaster, who did the action.",
  },
  {
    prompt: "Rewrite in the passive: A strong wind blew down the tent.",
    sentence: "The tent [was blown down by] a strong wind.",
    why: "In the passive, the subject has the action done to it, so the tent comes first. The verb becomes “was blown down”, and by introduces the wind, which did the action.",
  },
  {
    prompt: "Rewrite in the passive: The seal balanced the ball.",
    sentence: "The ball [was balanced by] the seal.",
    why: "In the passive, the subject has the action done to it, so the ball comes first. The verb becomes “was balanced”, and by introduces the seal, which did the action.",
  },
  {
    prompt: "Rewrite in the passive: Gran baked the bread.",
    sentence: "The bread [was baked by] Gran.",
    why: "In the passive, the subject has the action done to it, so the bread comes first. The verb becomes “was baked”, and by introduces Gran, who did the action.",
  },
  {
    prompt: "Rewrite in the passive: The judges awarded the prize.",
    sentence: "The prize [was awarded by] the judges.",
    why: "In the passive, the subject has the action done to it, so the prize comes first. The verb becomes “was awarded”, and by introduces the judges, who did the action.",
  },
  {
    prompt: "Rewrite in the passive: The elephants are pulling the cart.",
    sentence: "The cart [is being pulled by] the elephants.",
    why: "In the passive, the subject has the action done to it, so the cart comes first. The pulling is still going on, so the verb is “is being pulled”, and by introduces the elephants.",
  },
  {
    prompt:
      "Rewrite in the passive, without saying who did it: Someone has eaten the cake.",
    sentence: "The cake [has been eaten].",
    why: "In the passive, the subject has the action done to it, so the cake comes first. The verb is “has been eaten”. We don't know who ate it, so there is no phrase beginning with by.",
  },
  {
    prompt: "Rewrite in the active: The window was broken by the ball.",
    sentence: "The ball [broke] the window.",
    why: "In the active, the subject does the action. The ball did the breaking, so it comes first, and “was broken” becomes the simple past verb broke. The word by is no longer needed.",
  },
  {
    prompt: "Rewrite in the active: The song was sung by the choir.",
    sentence: "The choir [sang] the song.",
    why: "In the active, the subject does the action. The choir did the singing, so it comes first, and “was sung” becomes the simple past verb sang. The word by is no longer needed.",
  },
  {
    prompt: "Rewrite in the active: The map was drawn by Ella.",
    sentence: "Ella [drew] the map.",
    why: "In the active, the subject does the action. Ella did the drawing, so she comes first, and “was drawn” becomes the simple past verb drew. The word by is no longer needed.",
  },
  {
    prompt: "Rewrite in the active: The horses were fed by the keeper.",
    sentence: "The keeper [fed] the horses.",
    why: "In the active, the subject does the action. The keeper did the feeding, so the keeper comes first, and “were fed” becomes the simple past verb fed. The word by is no longer needed.",
  },
  {
    prompt: "Rewrite in the active: The letter was written by Sam.",
    sentence: "Sam [wrote] the letter.",
    why: "In the active, the subject does the action. Sam did the writing, so Sam comes first, and “was written” becomes the simple past verb wrote. The word by is no longer needed.",
  },
];

export const paradeSentencesByYear: Record<
  YearGroup,
  readonly ParadeSentenceData[]
> = {
  1: yearOneSentences,
  2: yearTwoSentences,
  3: yearThreeSentences,
  4: yearFourSentences,
  5: yearFiveSentences,
  6: yearSixSentences,
};
