import type { AnswerExplanation } from "./answer-explanations.js";
import {
  buildSentenceGapQuestion,
  type EnglishGameContent,
  type EnglishQuestion,
} from "./english-questions.js";

interface ExplainedSentence extends AnswerExplanation {
  sentence: string;
}

const markEach = (
  sentences: readonly ExplainedSentence[],
  answer: string,
  slips: readonly string[],
): EnglishQuestion[] =>
  sentences.map(({ sentence, ...explanation }) =>
    buildSentenceGapQuestion(sentence, answer, slips, explanation),
  );

const endWith = (
  sentences: readonly ExplainedSentence[],
  answer: string,
): EnglishQuestion[] =>
  markEach(
    sentences.map((explained) => ({
      ...explained,
      sentence: `${explained.sentence}___`,
    })),
    answer,
    [".", "?", "!"].filter((mark) => mark !== answer),
  );

export const punctuationStones: EnglishGameContent = {
  1: {
    skillId: "english.sentence-punctuation",
    ask: "Which mark ends the sentence?",
    hint: "Is it telling you something, asking something, or saying it loudly?",
    questions: [
      ...endWith(
        [
          {
            sentence: "The cat sat on the mat",
            whyRight:
              "This sentence tells us where the cat sat. Telling sentences end with a full stop.",
            whyNot:
              "It does not ask anything, so it needs no question mark. It is a calm sentence, so it needs no exclamation mark.",
          },
          {
            sentence: "We went to the park",
            whyRight:
              "This tells us where we went. A full stop shows the telling is done.",
            whyNot:
              "A question mark is for asking. An exclamation mark is for a big feeling. This just tells us about a trip.",
          },
          {
            sentence: "I can see a red bus",
            whyRight:
              "This tells us what I can see. A telling sentence ends with a full stop.",
            whyNot:
              "Nobody is asking about the bus, so no question mark. Nobody is shouting about it, so no exclamation mark.",
          },
          {
            sentence: "My dog likes to run",
            whyRight:
              "This tells us what my dog likes. The full stop means stop, the sentence is over.",
            whyNot:
              "A question mark would need an asking word, like does. An exclamation mark would need a big feeling.",
          },
          {
            sentence: "Mum made a cake for tea",
            whyRight:
              "This tells us what Mum made. It is a telling sentence, so it ends with a full stop.",
            whyNot:
              "It does not ask about the cake, so no question mark. It is said in a calm voice, so no exclamation mark.",
          },
          {
            sentence: "The owl sleeps in the day",
            whyRight:
              "This tells us a fact about the owl. Facts end with a full stop.",
            whyNot:
              "A question mark is for asking. An exclamation mark is for surprise. This is just a calm fact.",
          },
        ],
        ".",
      ),
      ...endWith(
        [
          {
            sentence: "Where is my hat",
            whyRight:
              "The word Where asks about a place. Asking sentences end with a question mark.",
            whyNot:
              "A full stop is for telling, but this asks. An exclamation mark is for a big feeling, but this wants an answer.",
          },
          {
            sentence: "Can you swim",
            whyRight:
              "You can answer this with yes or no. That means it is asking, so it needs a question mark.",
            whyNot:
              "A full stop would fit “You can swim”, which tells. An exclamation mark shows a big feeling, not a question.",
          },
          {
            sentence: "What is your name",
            whyRight:
              "What asks for a name here. You would say your name back, so it is a question.",
            whyNot:
              "A full stop ends a telling sentence. An exclamation mark ends a surprised one. This one asks.",
          },
          {
            sentence: "Do you like apples",
            whyRight:
              "You can answer yes or no. Sentences that ask end with a question mark.",
            whyNot:
              "A full stop would fit “You like apples”, which tells. An exclamation mark is for a big feeling.",
          },
          {
            sentence: "Who is at the door",
            whyRight:
              "The word Who asks about a person. Asking sentences end with a question mark.",
            whyNot:
              "A full stop is for telling, but we do not know who it is yet. An exclamation mark is for a big feeling.",
          },
          {
            sentence: "Is it time for tea",
            whyRight:
              "It starts with Is it, so it is asking. You can answer yes or no.",
            whyNot:
              "A full stop would fit “It is time for tea”, which tells. An exclamation mark shows a big feeling, not a question.",
          },
        ],
        "?",
      ),
      ...endWith(
        [
          {
            sentence: "What a huge dog that is",
            whyRight:
              "What a shows surprise at the big dog. An exclamation mark shows a big feeling.",
            whyNot:
              "A full stop is for a calm voice. What often starts a question, but nobody is asking anything here.",
          },
          {
            sentence: "How fast you can run",
            whyRight:
              "This says wow, you are fast! An exclamation mark shows that wow feeling.",
            whyNot:
              "A full stop is too calm for a wow. A question would say “How fast can you run?” with can before you.",
          },
          {
            sentence: "What a mess you made",
            whyRight:
              "What a shows a big feeling about the mess. So it ends with an exclamation mark.",
            whyNot:
              "A full stop is for a calm voice. It is not a question, because there is nothing to answer.",
          },
          {
            sentence: "How tall that tree is",
            whyRight:
              "This says wow, look at that tall tree! An exclamation mark shows the wow.",
            whyNot:
              "A full stop is too calm for a wow. A question would say “How tall is that tree?” with is before that tree.",
          },
          {
            sentence: "What a funny hat you have",
            whyRight:
              "What a shows how very funny the hat is. An exclamation mark shows the big feeling.",
            whyNot:
              "A full stop is for telling calmly. There is nothing to answer, so it is not a question.",
          },
          {
            sentence: "What a lovely surprise",
            whyRight:
              "What a shows someone is very happy. An exclamation mark shows that big feeling.",
            whyNot:
              "A full stop is too calm for a big surprise. Nobody is asking, so it needs no question mark.",
          },
        ],
        "!",
      ),
    ],
  },
  2: {
    skillId: "english.list-commas-and-sentence-types",
    ask: "Which mark goes in the gap?",
    hint: "Commas separate things in a list, and the end mark shows a statement, question or exclamation.",
    questions: [
      ...markEach(
        [
          {
            sentence: "I packed a hat___ a coat and a scarf.",
            whyRight:
              "This is a list of three things: a hat, a coat and a scarf. A comma keeps the first two things apart.",
            whyNot:
              "A full stop, a question mark and an exclamation mark all end a sentence. This sentence carries on after hat.",
          },
          {
            sentence: "We bought eggs___ milk and bread.",
            whyRight:
              "Eggs, milk and bread are three things in a list. The comma stops eggs and milk running together.",
            whyNot:
              "The other marks all go at the end of a sentence. The shopping list has not finished after eggs.",
          },
          {
            sentence: "I saw a cow___ a pig and a goat.",
            whyRight:
              "The animals make a list: a cow, a pig and a goat. A comma goes after cow, and the word “and” goes before the last animal.",
            whyNot:
              "A full stop, question mark or exclamation mark would end the sentence after cow. There are still two animals to come.",
          },
          {
            sentence: "She likes red___ blue and green.",
            whyRight:
              "Red, blue and green are a list of colours. The comma shows where one colour stops and the next begins.",
            whyNot:
              "The other marks end a sentence. “Blue and green” would be left behind on its own, and that is not a sentence.",
          },
          {
            sentence: "We need pens___ paper and glue.",
            whyRight:
              "We need three things, so we write them as a list. The comma keeps pens and paper apart.",
            whyNot:
              "A full stop, question mark or exclamation mark would stop the sentence too soon. We still need to say paper and glue.",
          },
          {
            sentence: "Tom has a cat___ a dog and a fish.",
            whyRight:
              "Tom's three pets are written as a list. A comma goes between the cat and the dog.",
            whyNot:
              "The other marks belong at the end of a sentence. Tom's list still has a dog and a fish to come.",
          },
        ],
        ",",
        [".", "?", "!"],
      ),
      ...markEach(
        [
          {
            sentence: "We went to the beach___",
            whyRight:
              "This sentence is a statement. That means it tells you something, so it ends with a full stop.",
            whyNot:
              "A comma makes a small break inside a sentence, but this one is finished. A question mark is for asking, and this tells.",
          },
          {
            sentence: "My brother is seven___",
            whyRight:
              "This tells you how old my brother is. A sentence that tells you something is a statement, and it ends with a full stop.",
            whyNot:
              "A comma cannot end a sentence. A question would start “Is my brother”, but this one already gives the age.",
          },
          {
            sentence: "Please close the door___",
            whyRight:
              "This is a command, which means it tells someone what to do. A calm, polite command ends with a full stop.",
            whyNot:
              "A comma cannot end a sentence. Please is a polite word, but it does not make a question. “Can you close the door?” would be one.",
          },
          {
            sentence: "Put your coat on the hook___",
            whyRight:
              "This is a command. It tells someone to do something, and a calm command ends with a full stop.",
            whyNot:
              "A comma goes in the middle of a sentence, not at the end. A question mark is wrong because Put gives an order and does not ask.",
          },
        ],
        ".",
        [",", "?"],
      ),
      ...markEach(
        [
          {
            sentence: "Where is my coat___",
            whyRight:
              "Where is a question word. The sentence wants an answer, so it ends with a question mark.",
            whyNot:
              "A full stop is for telling. A comma cannot end a sentence. An exclamation mark shows a strong feeling, but this asks for help.",
          },
          {
            sentence: "When does the film start___",
            whyRight:
              "When asks about a time. You could answer “At six o'clock”, so it is a question.",
            whyNot:
              "A full stop ends a statement, which tells. A comma cannot end a sentence. An exclamation mark shows strong feeling, not asking.",
          },
          {
            sentence: "Can I have a turn___",
            whyRight:
              "The word Can comes before I, and that makes a question. Someone can answer yes or no.",
            whyNot:
              "A full stop would fit “I can have a turn”, which tells. A comma cannot end a sentence, and an exclamation mark does not show asking.",
          },
        ],
        "?",
        [".", ",", "!"],
      ),
      ...markEach(
        [
          {
            sentence: "What a big cake that is___",
            whyRight:
              "This is an exclamation. It starts with What a and shows surprise, so it ends with an exclamation mark.",
            whyNot:
              "A comma cannot end a sentence. What can start a question, but this one shows surprise and does not want an answer.",
          },
          {
            sentence: "How tall you have grown___",
            whyRight:
              "This is an exclamation. It starts with How and shows surprise at how much you have grown.",
            whyNot:
              "A comma cannot end a sentence. A question would be “How tall have you grown?” with have before you.",
          },
          {
            sentence: "What a funny clown he is___",
            whyRight:
              "This is an exclamation. It starts with What a and shows a strong feeling about the clown.",
            whyNot:
              "A comma cannot end a sentence. A question would be “What is he?” but this one tells us how funny the clown is.",
          },
        ],
        "!",
        [",", "?"],
      ),
    ],
  },
  3: {
    skillId: "english.inverted-commas-for-speech",
    ask: "Which mark goes in the gap?",
    hint: "Speech marks go around the spoken words, with a comma or question mark before the closing one.",
    questions: [
      ...markEach(
        [
          {
            sentence: "___Can I play?” asked Ben.",
            whyRight:
              "Ben's spoken words begin with Can. Opening speech marks, also called inverted commas, show where the talking starts.",
            whyNot:
              "The curl facing the other way closes speech, and nothing has been said yet. A comma or a full stop never starts a sentence.",
          },
          {
            sentence: "___It is raining,” said Gran.",
            whyRight:
              "Gran starts speaking at the word It. The opening inverted commas go just before her first word.",
            whyNot:
              "Closing inverted commas go after the last spoken word. A comma or full stop marks a break or an end, not the start of speech.",
          },
          {
            sentence: "___Look at the stars!” cried Zara.",
            whyRight:
              "Zara's first spoken word is Look, so the opening inverted commas go right in front of it.",
            whyNot:
              "The closing pair is already there, after stars. A comma or a full stop cannot begin a sentence or open speech.",
          },
          {
            sentence: "Ella whispered, ___Let’s hide.”",
            whyRight:
              "Ella's whispered words are “Let's hide.” Opening inverted commas go just before Let's, even though it is not the start of the whole sentence.",
            whyNot:
              "Closing inverted commas belong after the last spoken word. The comma after whispered is already there, and a full stop would cut Ella off.",
          },
        ],
        "“",
        ["”", ",", "."],
      ),
      ...markEach(
        [
          {
            sentence: "“Is it lunch yet?___ asked Sam.",
            whyRight:
              "Sam's spoken words finish at yet. The closing inverted commas go after the question mark to show he has stopped talking.",
            whyNot:
              "The opening pair is already at the start. The question mark already ends Sam's words, so a comma or full stop would be one mark too many.",
          },
          {
            sentence: "“I love this song!___ sang Lily.",
            whyRight:
              "Lily's words finish at song. The closing inverted commas go after the exclamation mark, wrapping up everything she sang.",
            whyNot:
              "Opening inverted commas start speech, and Lily has finished. The exclamation mark has already ended her words, so no comma or full stop is needed.",
          },
        ],
        "”",
        ["“", ",", "."],
      ),
      ...markEach(
        [
          {
            sentence: "“Come here___” said Dad.",
            whyRight:
              "When a statement or command is followed by “said Dad”, a comma goes before the closing inverted commas. It shows the whole sentence carries on.",
            whyNot:
              "A full stop would end the sentence before “said Dad”. A question mark is wrong because Dad is not asking. Opening inverted commas start speech.",
          },
          {
            sentence: "“I am hungry___” said Leo.",
            whyRight:
              "Leo is telling, not asking, and “said Leo” still has to come. So his words end with a comma inside the inverted commas.",
            whyNot:
              "A full stop would leave “said Leo” cut off. Leo isn't asking, so no question mark. The opening inverted commas are already at the start.",
          },
          {
            sentence: "“We won the match___” said Amir.",
            whyRight:
              "Amir's words are followed by “said Amir”. A comma links the speech to the person who said it.",
            whyNot:
              "A full stop would end the sentence too early. Amir is telling some news, not asking. Opening inverted commas only go before the first spoken word.",
          },
        ],
        ",",
        [".", "?", "“"],
      ),
      ...markEach(
        [
          {
            sentence: "“Where is my bag___” asked Mia.",
            whyRight:
              "Mia's words begin with Where, so she is asking something. The question mark goes inside the inverted commas because it belongs to her words.",
            whyNot:
              "A comma or a full stop would hide the fact that Mia is asking. Opening inverted commas go at the start of speech, not the end.",
          },
          {
            sentence: "“Can we go now___” asked Ava.",
            whyRight:
              "Ava wants a yes or no, so her words are a question. The question mark goes just before the closing inverted commas.",
            whyNot:
              "A comma is used here for statements, and a full stop ends a telling sentence. Opening inverted commas are already in front of Can.",
          },
          {
            sentence: "“What time is it___” asked Grandpa.",
            whyRight:
              "Grandpa's words start with What and need an answer. The question mark sits inside the inverted commas with his question.",
            whyNot:
              "A comma or a full stop would make his words look like telling. Opening inverted commas start speech, and his has just finished.",
          },
        ],
        "?",
        [",", ".", "“"],
      ),
      buildSentenceGapQuestion(
        "Mum said___ “Wash your hands.”",
        ",",
        [".", "?", "”"],
        {
          whyRight:
            "When the speaker comes first, a comma goes after said. It makes a small pause before the spoken words begin.",
          whyNot:
            "A full stop would cut “Mum said” off from her words. Mum isn't asking. Closing inverted commas go after speech, and hers has not started.",
        },
      ),
      buildSentenceGapQuestion(
        "Dad said, “Time for bed___”",
        ".",
        [",", "?", "“"],
        {
          whyRight:
            "Dad's words finish the whole sentence, so they end with a full stop. It goes inside the closing inverted commas.",
          whyNot:
            "A comma would mean more was coming, but nothing follows. Dad is telling, not asking. Opening inverted commas are already before Time.",
        },
      ),
    ],
  },
  4: {
    skillId: "english.fronted-adverbial-commas-and-speech",
    ask: "Which mark goes in the gap?",
    hint: "Put a comma after a fronted adverbial, and keep speech punctuation inside the inverted commas.",
    questions: [
      ...markEach(
        [
          {
            sentence: "Later that day___ we went home.",
            whyRight:
              "“Later that day” is a fronted adverbial. That is a phrase at the start of a sentence that tells you when, where or how, and a comma follows it.",
            whyNot:
              "A full stop, question mark or exclamation mark would end the sentence there. “Later that day” has no verb, so it can't be a sentence on its own.",
          },
          {
            sentence: "After lunch___ we played football.",
            whyRight:
              "“After lunch” tells you when we played football. It comes before the main clause, so it is a fronted adverbial and is followed by a comma.",
            whyNot:
              "The other three marks all end sentences. “After lunch” on its own leaves you wondering what happened, so it is not complete.",
          },
          {
            sentence: "Without a sound___ the cat crept in.",
            whyRight:
              "“Without a sound” tells you how the cat crept in. Because it is placed at the front, a comma separates it from the main clause.",
            whyNot:
              "A full stop, question mark or exclamation mark would leave “Without a sound” standing alone. It has no subject or verb, so it isn't a sentence.",
          },
          {
            sentence: "As the sun set___ the owls woke up.",
            whyRight:
              "“As the sun set” tells you when the owls woke up. This opening part depends on the main clause, so a comma marks the join.",
            whyNot:
              "The other marks would end the sentence too early. “As the sun set” has a verb, but the word As means the reader is still waiting for the main clause.",
          },
          {
            sentence: "In the morning___ I brush my teeth.",
            whyRight:
              "“In the morning” is a fronted adverbial of time. The comma shows where it ends and the main clause, “I brush my teeth”, begins.",
            whyNot:
              "“In the morning” is only a phrase, so it cannot end with a full stop, question mark or exclamation mark. Those marks finish a whole sentence.",
          },
          {
            sentence: "Slowly and carefully___ she climbed down.",
            whyRight:
              "“Slowly and carefully” describes how she climbed down. These adverbs come before the main clause, so a comma follows them.",
            whyNot:
              "A full stop, question mark or exclamation mark would cut the adverbs off from “climbed”, the verb they describe.",
          },
          {
            sentence: "Under the bridge___ a troll was snoring.",
            whyRight:
              "“Under the bridge” tells you where the troll was snoring. It is a fronted adverbial of place, so it is followed by a comma.",
            whyNot:
              "The other marks would make “Under the bridge” a sentence on its own, but it doesn't say who is there or what they are doing.",
          },
          {
            sentence: "Once upon a time___ there lived a king.",
            whyRight:
              "“Once upon a time” tells you when the king lived. Like other fronted adverbials, it has a comma before the main clause.",
            whyNot:
              "The other marks end a sentence, and the story opening isn't finished yet. We still need to hear about the king.",
          },
          {
            sentence: "Before the race___ Ali tied his laces.",
            whyRight:
              "“Before the race” tells you when Ali tied his laces. The comma separates this opening phrase from the main clause.",
            whyNot:
              "A full stop, question mark or exclamation mark would end the sentence before we learn what Ali did. “Before the race” is only a phrase.",
          },
          {
            sentence: "All of a sudden___ the lights went out.",
            whyRight:
              "“All of a sudden” tells you how the lights went out. It is a fronted adverbial, so a comma comes after it.",
            whyNot:
              "An exclamation mark may feel right for a surprise, but it would end the sentence too early. A full stop or question mark would do the same.",
          },
        ],
        ",",
        [".", "?", "!"],
      ),
      buildSentenceGapQuestion(
        "“Pass the salt, please___” said Nan.",
        ",",
        [".", "?", "“"],
        {
          whyRight:
            "Nan's words are followed by “said Nan”, so the sentence is still going. A comma inside the inverted commas joins the speech to the speaker.",
          whyNot:
            "A full stop would end the sentence before “said Nan”. Please is polite, but “Pass the salt” is a command, not a question. The opening inverted commas are already in place.",
        },
      ),
      buildSentenceGapQuestion(
        "“Are you ready___” asked the coach.",
        "?",
        [",", ".", "“"],
        {
          whyRight:
            "The coach's words ask something, as “Are you” shows. The question mark belongs to the spoken words, so it sits inside the inverted commas.",
          whyNot:
            "A comma or full stop would turn the coach's question into a statement. Opening inverted commas go before the first spoken word, not after the last.",
        },
      ),
      buildSentenceGapQuestion(
        "“Did you see that___” asked Kai.",
        "?",
        [",", ".", "“"],
        {
          whyRight:
            "Kai's words begin “Did you”, which makes a question. The question mark goes inside the inverted commas because it is part of what Kai says.",
          whyNot:
            "A comma is used here after a statement, and a full stop would not show that Kai is asking. Opening inverted commas only begin speech.",
        },
      ),
      buildSentenceGapQuestion(
        "The teacher said___ “Line up quietly.”",
        ",",
        [".", "?", "”"],
        {
          whyRight:
            "When the reporting clause, “The teacher said”, comes first, a comma follows it. It leads the reader into the spoken words.",
          whyNot:
            "A full stop would split the teacher from the words. This part isn't asking anything. Closing inverted commas come after speech, and none has been spoken yet.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.parenthesis-and-clarifying-commas",
    ask: "Which mark goes in the gap?",
    hint: "Brackets, dashes and commas come in matching pairs around extra information.",
    questions: [
      ...markEach(
        [
          {
            sentence: "My uncle ___who lives in Wales) is a farmer.",
            whyRight:
              "The closing bracket after Wales needs a partner. An opening bracket goes where the extra information, “who lives in Wales”, begins.",
            whyNot:
              "A comma or a dash can mark extra information, but each must be matched by the same mark at the other end. A closing bracket ends the extra part and is already there.",
          },
          {
            sentence: "Paris ___the capital of France) is busy.",
            whyRight:
              "“The capital of France” is extra information about Paris, called a parenthesis. It ends with a closing bracket, so it must begin with an opening one.",
            whyNot:
              "Commas and dashes also come in matching pairs, so neither can team up with a bracket. The closing bracket shows the end of the extra words, not the start.",
          },
        ],
        "(",
        [",", "–", ")"],
      ),
      ...markEach(
        [
          {
            sentence: "My uncle (who lives in Wales___ is a farmer.",
            whyRight:
              "An opening bracket comes before “who”, so a closing bracket must finish the extra information. Without it, “My uncle is a farmer” still makes sense.",
            whyNot:
              "Another opening bracket would start a second piece of extra information. A comma or a dash cannot close something that a bracket opened.",
          },
          {
            sentence: "The film (which lasted three hours___ was great.",
            whyRight:
              "“Which lasted three hours” is extra detail that starts with an opening bracket. The closing bracket shows where the main sentence, “The film was great”, picks up again.",
            whyNot:
              "An opening bracket starts a parenthesis instead of ending it. A comma or dash would leave the first bracket without its partner.",
          },
        ],
        ")",
        ["(", ",", "–"],
      ),
      ...markEach(
        [
          {
            sentence: "The cake – still warm___ smelt lovely.",
            whyRight:
              "“Still warm” is extra information in the middle of the sentence. It opens with a dash, so a second dash must close it.",
            whyNot:
              "A comma would only match another comma. Brackets work as an opening and closing pair, so neither one can partner a dash.",
          },
          {
            sentence: "Mr Khan___ our new teacher – plays the drums.",
            whyRight:
              "“Our new teacher” tells us more about Mr Khan. The dash after teacher closes the extra part, so a dash is needed to open it too.",
            whyNot:
              "A comma or an opening bracket could begin a parenthesis, but only if the same kind of mark ended it. A closing bracket can never begin one.",
          },
          {
            sentence: "The lion – king of the jungle___ roared.",
            whyRight:
              "“King of the jungle” is added information about the lion. It begins with a dash, and a matching dash takes us back to the main sentence, “The lion roared”.",
            whyNot:
              "A comma and a closing bracket can end a parenthesis, but only one that began with a comma or bracket. An opening bracket would begin a new one.",
          },
          {
            sentence: "Sam___ my best friend – is coming over.",
            whyRight:
              "“My best friend” is extra information about Sam. There is a dash after friend, so its partner goes after Sam.",
            whyNot:
              "A comma or an opening bracket would not match the dash at the other end. A closing bracket marks the end of extra information, but here it is starting.",
          },
        ],
        "–",
        [",", "(", ")"],
      ),
      ...markEach(
        [
          {
            sentence: "Our dog___ a big black poodle, loves walks.",
            whyRight:
              "“A big black poodle” adds detail about the dog. The comma after poodle closes it, so a matching comma has to open it.",
            whyNot:
              "An opening bracket or a dash would need a partner of its own kind after poodle, but a comma is there. A closing bracket cannot begin extra information.",
          },
          {
            sentence: "Our dog, a big black poodle___ loves walks.",
            whyRight:
              "The comma after dog opens the extra detail, “a big black poodle”. A second comma closes it, leaving “Our dog loves walks” as the main sentence.",
            whyNot:
              "A closing bracket or a dash would not match the comma that opened the detail. An opening bracket would start another parenthesis instead of finishing this one.",
          },
          {
            sentence: "My gran, who is 80___ still swims every day.",
            whyRight:
              "“Who is 80” is an extra clause that could be lifted out. It started with a comma, so it finishes with one.",
            whyNot:
              "Brackets and dashes can hold extra information too, but only when both marks match. Here, the first one is already a comma.",
          },
          {
            sentence: "The car, which was red___ sped away.",
            whyRight:
              "“Which was red” is extra detail about the car. The pair of commas works like two handles, so you could lift the clause out and keep “The car sped away”.",
            whyNot:
              "A closing bracket or a dash doesn't match the comma after car. An opening bracket would begin new extra information rather than ending this piece.",
          },
        ],
        ",",
        ["(", ")", "–"],
      ),
      ...markEach(
        [
          {
            sentence: "Let’s eat___ Grandma!",
            whyRight:
              "The comma shows that someone is talking to Grandma and inviting her to eat. Without it, “Let's eat Grandma” sounds as if Grandma is the meal!",
            whyNot:
              "Brackets come in pairs around extra information, and there is only one gap here. A semi-colon links two main clauses, but “Grandma” is just a name.",
          },
          {
            sentence: "Most of the time___ travelling is fun.",
            whyRight:
              "The comma makes it clear that travelling is fun most of the time. Without it, a reader could stumble over “most of the time travelling” and think of a time machine.",
            whyNot:
              "A single bracket has no partner to work with. A semi-colon needs a main clause on each side, but “Most of the time” is only an adverbial phrase.",
          },
        ],
        ",",
        ["(", ")", ";"],
      ),
    ],
  },
  6: {
    skillId: "english.colons-semi-colons-and-hyphens",
    ask: "Which mark goes in the gap?",
    hint: "A colon introduces a list, a semi-colon joins two linked clauses and a hyphen joins words.",
    questions: [
      ...markEach(
        [
          {
            sentence: "You will need___ eggs, flour and sugar.",
            whyRight:
              "A colon introduces the list of ingredients. The words before it, “You will need”, lead the reader to expect the items that follow.",
            whyNot:
              "A semi-colon joins two related main clauses, but “eggs, flour and sugar” is a list, not a clause. A comma is too weak to introduce it, and nothing is being asked.",
          },
          {
            sentence: "I packed three things___ a map, a torch and a coat.",
            whyRight:
              "“I packed three things” is a complete clause that promises a list. The colon signals that the three things are about to be named.",
            whyNot:
              "A semi-colon would need a main clause after it, not a list. A comma would make “three things” look like the first item in the list. A question mark would end a sentence that asks nothing.",
          },
          {
            sentence: "We saw lots of birds___ owls, robins and wrens.",
            whyRight:
              "The colon says “here they are”: it introduces the owls, robins and wrens that explain what “lots of birds” means.",
            whyNot:
              "A semi-colon should be followed by a main clause, but this is only a list of nouns. A comma would make “birds” seem like one item beside the owls. The sentence isn't a question.",
          },
          {
            sentence: "Bring the following___ a pen, a ruler and glue.",
            whyRight:
              "The words “the following” point ahead to a list, and a colon is the mark that introduces it.",
            whyNot:
              "A semi-colon links two main clauses, and “a pen, a ruler and glue” has no verb. A comma only separates items within the list. This is a command, so a question mark doesn't fit.",
          },
        ],
        ":",
        [";", ",", "?"],
      ),
      ...markEach(
        [
          {
            sentence: "It was raining___ we stayed indoors.",
            whyRight:
              "Both sides are main clauses that could stand alone as sentences. The semi-colon joins them because the ideas are closely linked: the rain is why we stayed in.",
            whyNot:
              "A comma alone cannot join two main clauses; that mistake is called a comma splice. A question mark or an exclamation mark would end the sentence, and “we” has no capital letter to begin a new one.",
          },
          {
            sentence: "The sun came out___ the snow began to melt.",
            whyRight:
              "“The sun came out” and “the snow began to melt” are both complete clauses. A semi-colon links them because one event led to the other.",
            whyNot:
              "A comma here would be a comma splice, because there is no conjunction such as “and”. The other two marks would end a sentence, yet the next word has no capital letter.",
          },
          {
            sentence: "Mia loves maths___ her brother loves art.",
            whyRight:
              "The semi-colon balances two complete, related clauses: what Mia loves and what her brother loves. It invites the reader to compare them.",
            whyNot:
              "A comma is not strong enough to join two main clauses without a word such as “but”. A question mark or exclamation mark would end the sentence, but “her” begins with a small letter.",
          },
          {
            sentence: "The film was long___ we all fell asleep.",
            whyRight:
              "Each half could be a sentence by itself, and the length of the film explains the sleeping. A semi-colon shows that close connection.",
            whyNot:
              "A comma would need a conjunction, such as “so”, to join these two main clauses. A question mark or an exclamation mark ends a sentence, but “we” has no capital letter.",
          },
          {
            sentence: "Some people like tea___ others prefer coffee.",
            whyRight:
              "These two main clauses contrast tea drinkers with coffee drinkers. A semi-colon joins them without needing a conjunction such as “while”.",
            whyNot:
              "A comma by itself would create a comma splice between two main clauses. The first clause asks nothing, and the small letter on “others” shows that no new sentence has begun.",
          },
        ],
        ";",
        [",", "?", "!"],
      ),
      ...markEach(
        [
          {
            sentence: "We saw a man___eating shark.",
            whyRight:
              "The hyphen joins “man” and “eating” into one adjective describing the shark: it eats people. Without it, the sentence could mean that a man was eating shark!",
            whyNot:
              "A comma, a semi-colon and a colon all separate parts of a sentence. Here the two words must be pulled together, so a separating mark would break up their meaning.",
          },
          {
            sentence: "She is a well___known author.",
            whyRight:
              "“Well” and “known” work together as one adjective before the noun “author”. The hyphen shows that they form a single idea.",
            whyNot:
              "A comma would split the words as if they were separate adjectives. A semi-colon links clauses and a colon introduces something, but this is only a two-word description.",
          },
          {
            sentence: "It was a sugar___free cake.",
            whyRight:
              "“Sugar-free” is a compound adjective meaning without sugar. The hyphen makes it clear that the cake is free of sugar, not made of sugar or given away free.",
            whyNot:
              "A comma would make “sugar” and “free” two separate descriptions. A semi-colon joins main clauses and a colon introduces a list or explanation, so neither can sit inside one adjective.",
          },
          {
            sentence: "It was a last___minute change.",
            whyRight:
              "“Last” and “minute” join to make one adjective that describes the change. The hyphen tells us it happened at the last minute.",
            whyNot:
              "A comma would suggest a change that was both “last” and “minute”, meaning tiny. A semi-colon or a colon would break the sentence in the middle of a description.",
          },
          {
            sentence: "Our cat is very bad___tempered.",
            whyRight:
              "“Bad-tempered” is a compound adjective meaning often cross. The hyphen joins “bad” to “tempered” so that they describe the cat as one idea.",
            whyNot:
              "A comma, a semi-colon or a colon would separate “bad” from “tempered”. The cat isn't bad and also tempered; it has a bad temper, so the two words belong together.",
          },
        ],
        "-",
        [",", ";", ":"],
      ),
    ],
  },
};
