import {
  buildSentenceGapQuestion,
  type EnglishGameContent,
} from "./english-questions.js";

export const bridgeBuilder: EnglishGameContent = {
  1: {
    skillId: "english.joining-with-and",
    ask: "Which word joins the two parts?",
    hint: "The word and joins two ideas together.",
    questions: [
      buildSentenceGapQuestion(
        "I have a cat ___ a dog.",
        "and",
        ["the", "is", "my"],
        {
          whyRight: "I have two pets. The word “and” adds the dog to the cat.",
          whyNot:
            "The, is and my can't join two pets. “A cat is a dog” is not true!",
        },
      ),
      buildSentenceGapQuestion(
        "We ran ___ jumped in the park.",
        "and",
        ["the", "is", "a"],
        {
          whyRight:
            "We did two things. The word “and” adds jumping to running.",
          whyNot:
            "The, is and a do not join two things we do. “We ran the jumped” sounds wrong.",
        },
      ),
      buildSentenceGapQuestion(
        "Mum ___ Dad went to the shop.",
        "and",
        ["is", "on", "the"],
        {
          whyRight:
            "Two people went to the shop. The word “and” puts them together.",
          whyNot:
            "“Mum is Dad” is not true. “Mum on Dad” and “Mum the Dad” do not make sense.",
        },
      ),
      buildSentenceGapQuestion(
        "I like red ___ blue.",
        "and",
        ["the", "is", "a"],
        {
          whyRight: "I like two colours. The word “and” adds blue to red.",
          whyNot:
            "Red is not blue, so “is” does not fit. The and a can't join two colours.",
        },
      ),
      buildSentenceGapQuestion(
        "The dog barked ___ the cat ran away.",
        "and",
        ["is", "on", "a"],
        {
          whyRight:
            "Two things happened. The word “and” joins the barking to the running.",
          whyNot:
            "Is, on and a can't join two things that happened. “The dog barked on the cat” means something else!",
        },
      ),
      buildSentenceGapQuestion(
        "I ate an apple ___ a pear.",
        "and",
        ["is", "the", "my"],
        {
          whyRight:
            "I ate two fruits. The word “and” adds the pear to the apple.",
          whyNot:
            "An apple is not a pear, so “is” does not fit. The and my can't join two fruits.",
        },
      ),
      buildSentenceGapQuestion(
        "Sam sat down ___ read a book.",
        "and",
        ["the", "is", "on"],
        {
          whyRight:
            "Sam did two things. The word “and” joins sitting to reading.",
          whyNot:
            "The, is and on do not join two things Sam did. “Sat down the read” sounds wrong.",
        },
      ),
      buildSentenceGapQuestion(
        "We sang ___ danced at the party.",
        "and",
        ["the", "is", "on"],
        {
          whyRight:
            "We did two things at the party. The word “and” adds dancing to singing.",
          whyNot:
            "The, is and on do not join two things we did. “We sang is danced” sounds wrong.",
        },
      ),
      buildSentenceGapQuestion(
        "The sun came out ___ we went to play.",
        "and",
        ["the", "is", "on"],
        {
          whyRight:
            "Two things happened. The word “and” joins the sunshine to the playing.",
          whyNot:
            "The, is and on can't join two things that happened. “Is we went” sounds mixed up.",
        },
      ),
      buildSentenceGapQuestion(
        "Ben ___ Amy are best friends.",
        "and",
        ["is", "on", "the"],
        {
          whyRight:
            "Two children are friends. The word “and” puts Ben and Amy together.",
          whyNot:
            "Ben is not Amy, so “is” does not fit. “Ben on Amy” and “Ben the Amy” do not make sense.",
        },
      ),
      buildSentenceGapQuestion(
        "I brushed my teeth ___ went to bed.",
        "and",
        ["the", "is", "on"],
        {
          whyRight:
            "I did two things. The word “and” adds going to bed after brushing.",
          whyNot:
            "The, is and on do not join two things I did. “My teeth is went” sounds mixed up.",
        },
      ),
      buildSentenceGapQuestion(
        "The frog hopped ___ the duck swam.",
        "and",
        ["is", "a", "my"],
        {
          whyRight:
            "Two animals moved. The word “and” joins the frog's hop to the duck's swim.",
          whyNot:
            "Is, a and my can't join two things that happened. “Hopped my the duck” sounds mixed up.",
        },
      ),
      buildSentenceGapQuestion(
        "I washed my hands ___ ate my lunch.",
        "and",
        ["the", "is", "on"],
        {
          whyRight:
            "I did two things. The word “and” adds eating after washing.",
          whyNot:
            "The, is and on do not join two things I did. “My hands is ate” sounds mixed up.",
        },
      ),
      buildSentenceGapQuestion(
        "Cats ___ dogs can be pets.",
        "and",
        ["is", "on", "the"],
        {
          whyRight:
            "There are two kinds of pet. The word “and” puts cats and dogs together.",
          whyNot:
            "“Cats is dogs” is not true. Cats do not have to be on dogs! “The” can't join two animals.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.conjunctions",
    ask: "Which word joins the two ideas?",
    hint: "Read the whole sentence with each word. Which one makes sense?",
    questions: [
      buildSentenceGapQuestion(
        "We ate fish ___ chips at the beach.",
        "and",
        ["but", "because", "if"],
        {
          whyRight:
            "We ate two foods together. “And” is a joining word that adds one thing to another.",
          whyNot:
            "“But” shows a difference. “Because” gives a reason. “If” is for something that might happen. Here we are just adding chips to fish.",
        },
      ),
      buildSentenceGapQuestion(
        "Sam has a cat ___ a dog at home.",
        "and",
        ["but", "because", "that"],
        {
          whyRight: "Sam has both pets. “And” adds the dog to the cat.",
          whyNot:
            "“But” shows a difference. “Because” must be followed by a reason, and “a dog” is not a reason. “That” can't add a second pet.",
        },
      ),
      buildSentenceGapQuestion(
        "I wanted to play outside, ___ it was raining.",
        "but",
        ["or", "if", "that"],
        {
          whyRight:
            "“But” shows a problem or a difference. I wanted one thing, and the rain got in the way.",
          whyNot:
            "“Or” gives a choice, and nobody can choose the rain. “If” is for something that might happen. “That” does not show a problem.",
        },
      ),
      buildSentenceGapQuestion(
        "The bag was small, ___ it was very heavy.",
        "but",
        ["or", "because", "that"],
        {
          whyRight:
            "“But” joins two ideas that don't seem to match. You might think a small bag would be light, so heavy is a surprise.",
          whyNot:
            "“Or” gives a choice, but the bag was both small and heavy. “Because” gives a reason, and being heavy did not make it small. “That” does not show the surprise.",
        },
      ),
      buildSentenceGapQuestion(
        "Would you like milk ___ juice?",
        "or",
        ["but", "because", "that"],
        {
          whyRight:
            "You can pick one drink. “Or” shows a choice between two things.",
          whyNot:
            "“But” shows a difference. “Because” gives a reason. “That” does not join two choices. The question asks which drink you want.",
        },
      ),
      buildSentenceGapQuestion(
        "Shall we walk ___ take the bus?",
        "or",
        ["but", "because", "that"],
        {
          whyRight:
            "There are two ways to go, and we need to pick one. “Or” shows a choice.",
          whyNot:
            "“But” shows a difference. “Because” gives a reason. “That” can't join two choices. We can't walk and take the bus at the same time.",
        },
      ),
      buildSentenceGapQuestion(
        "I put on my coat ___ it was cold.",
        "because",
        ["or", "but", "that"],
        {
          whyRight:
            "“Because” tells you why. The cold is the reason for putting on a coat.",
          whyNot:
            "“Or” gives a choice. “But” would make the cold sound like a surprise. “That” does not give a reason.",
        },
      ),
      buildSentenceGapQuestion(
        "The baby cried ___ she was hungry.",
        "because",
        ["or", "but", "that"],
        {
          whyRight:
            "“Because” tells you why. Being hungry is the reason the baby cried.",
          whyNot:
            "“Or” gives a choice. “But” would show a difference, yet hungry babies often cry. “That” does not give a reason.",
        },
      ),
      buildSentenceGapQuestion(
        "The owls wake up ___ the sun goes down.",
        "when",
        ["or", "but", "that"],
        {
          whyRight:
            "“When” tells you the time something happens. The sun going down is the time the owls wake.",
          whyNot:
            "“Or” gives a choice. “But” shows a difference. “That” does not tell you a time. The owls and the sun need a time word.",
        },
      ),
      buildSentenceGapQuestion(
        "Dad laughs ___ he hears a joke.",
        "when",
        ["or", "but", "that"],
        {
          whyRight:
            "“When” tells you the time something happens. Each time Dad hears a joke, he laughs.",
          whyNot:
            "“Or” gives a choice. “But” would make his laughing a surprise, yet jokes are meant to be funny. “That” does not tell you a time.",
        },
      ),
      buildSentenceGapQuestion(
        "You can have a sticker ___ you tidy up.",
        "if",
        ["or", "but", "that"],
        {
          whyRight:
            "“If” shows that one thing must happen first. No tidying means no sticker.",
          whyNot:
            "“Or” would let you pick the sticker or the tidying. “But” shows a difference. “That” does not tell you what you must do.",
        },
      ),
      buildSentenceGapQuestion(
        "I hope ___ it is sunny tomorrow.",
        "that",
        ["or", "but", "because"],
        {
          whyRight:
            "“That” links hoping to the thing you hope for. It answers the question “What do I hope?”",
          whyNot:
            "“Or” gives a choice. “But” shows a difference. “Because” gives a reason. None of them tells you what I am hoping for.",
        },
      ),
      buildSentenceGapQuestion(
        "Mum said ___ we could go swimming.",
        "that",
        ["or", "but", "because"],
        {
          whyRight:
            "“That” links Mum's speaking to what she told us. It answers the question “What did Mum say?”",
          whyNot:
            "“Or” gives a choice. “But” shows a difference. “Because” gives a reason. None of them tells you what Mum said.",
        },
      ),
    ],
  },
  3: {
    skillId: "english.time-and-cause-conjunctions",
    ask: "Which word fits the sentence?",
    hint: "Think about when it happened, or why it happened.",
    questions: [
      buildSentenceGapQuestion(
        "Wash your hands ___ you eat lunch.",
        "before",
        ["during", "because of", "or"],
        {
          whyRight:
            "“Before” shows that one thing happens earlier than another. You wash first, so that no germs get onto your lunch.",
          whyNot:
            "“During” and “because of” are followed by a noun, such as “lunch”, not by “you eat”. “Or” would make you choose between washing and eating.",
        },
      ),
      buildSentenceGapQuestion(
        "We had a picnic ___ the rain stopped.",
        "after",
        ["during", "because of", "so"],
        {
          whyRight:
            "“After” shows which thing happened second. The rain stopped first, and then it was dry enough for a picnic.",
          whyNot:
            "“During” and “because of” need a noun next, not “the rain stopped”. “So” shows a result, but a picnic can't make the rain stop.",
        },
      ),
      buildSentenceGapQuestion(
        "Dad read a book ___ the baby slept.",
        "while",
        ["during", "because of", "or"],
        {
          whyRight:
            "“While” shows two things happening at the same time. Dad read as the baby slept.",
          whyNot:
            "“During” needs a noun, such as “the nap”. “Because of” needs a noun too. “Or” gives a choice, but both of these things happened.",
        },
      ),
      buildSentenceGapQuestion(
        "Ella fell asleep ___ the film.",
        "during",
        ["while", "so", "because"],
        {
          whyRight:
            "“During” means at some time in the middle of something. It is a preposition, so a noun like “the film” comes after it.",
          whyNot:
            "“While” and “because” need a whole idea with a verb, such as “the film was on”. “So” shows a result, and “the film” is not a result.",
        },
      ),
      buildSentenceGapQuestion(
        "Owls hunt for mice ___ the night.",
        "during",
        ["while", "because", "so"],
        {
          whyRight:
            "“During” tells you when the owls hunt. It is a preposition, so it goes in front of a noun: “the night”.",
          whyNot:
            "“While” and “because” need a verb after them, such as “while it is dark”. “So” shows a result, but the night is a time.",
        },
      ),
      buildSentenceGapQuestion(
        "The match was called off ___ the snow.",
        "because of",
        ["while", "so", "because"],
        {
          whyRight:
            "“Because of” gives a reason and is followed by a noun. The reason here is “the snow”.",
          whyNot:
            "“Because” by itself needs a verb, as in “because it snowed”. “While” needs a verb too. “So” shows a result, but the snow is the cause.",
        },
      ),
      buildSentenceGapQuestion(
        "We were late ___ the traffic jam.",
        "because of",
        ["when", "so", "while"],
        {
          whyRight:
            "“Because of” gives a reason and is followed by a noun. The traffic jam is the reason.",
          whyNot:
            "“When” and “while” tell you a time and need a verb after them. “So” shows a result, but the traffic jam came first and caused the lateness.",
        },
      ),
      buildSentenceGapQuestion(
        "I was cold ___ I put on a jumper.",
        "so",
        ["because of", "during", "or"],
        {
          whyRight:
            "“So” shows a result. First I was cold, and that made me put on a jumper.",
          whyNot:
            "“Because of” and “during” need a noun next, not “I put on”. “Or” gives a choice, but both of these things happened.",
        },
      ),
      buildSentenceGapQuestion(
        "It was sunny ___ we went to the beach.",
        "so",
        ["because of", "during", "but"],
        {
          whyRight:
            "“So” shows a result. The sunshine is the reason, and the beach trip is what happened because of it.",
          whyNot:
            "“Because of” and “during” need a noun next, not “we went”. “But” shows a surprise, and going to the beach in the sun isn't one.",
        },
      ),
      buildSentenceGapQuestion(
        "Tom was happy ___ he won a prize.",
        "because",
        ["during", "because of", "so"],
        {
          whyRight:
            "“Because” gives a reason and is followed by a verb. Winning a prize is the reason Tom was happy.",
          whyNot:
            "“So” would mean that being happy made him win. “Because of” and “during” need a noun, such as “his prize”, not “he won”.",
        },
      ),
      buildSentenceGapQuestion(
        "The plant died ___ nobody watered it.",
        "because",
        ["during", "because of", "so"],
        {
          whyRight:
            "“Because” introduces the reason. Plants need water, and this one had none.",
          whyNot:
            "“So” would mean that the plant died first and that made people stop watering. “During” and “because of” need a noun, not “nobody watered it”.",
        },
      ),
      buildSentenceGapQuestion(
        "I smile ___ I see my friends.",
        "when",
        ["during", "because of", "so"],
        {
          whyRight:
            "“When” links two things that happen at the same time. Each time I see my friends, I smile.",
          whyNot:
            "“So” would mean I smile to make my friends appear. “During” and “because of” need a noun next, such as “my friends”, not “I see”.",
        },
      ),
      buildSentenceGapQuestion(
        "Put your coat on ___ you go outside.",
        "before",
        ["during", "because of", "or"],
        {
          whyRight:
            "“Before” shows the order. The coat comes first and going outside comes second, so you stay warm.",
          whyNot:
            "“During” and “because of” need a noun next, not “you go”. “Or” would give a choice between the coat and going out.",
        },
      ),
      buildSentenceGapQuestion(
        "Brush your teeth ___ you have eaten.",
        "after",
        ["during", "because of", "so"],
        {
          whyRight:
            "“After” shows the order. Eating comes first, and then you clean the food off your teeth.",
          whyNot:
            "“During” and “because of” need a noun, such as “breakfast”, not “you have eaten”. “So” would make eating the result of brushing.",
        },
      ),
      buildSentenceGapQuestion(
        "Grandad hummed ___ he cooked dinner.",
        "while",
        ["during", "because of", "or"],
        {
          whyRight:
            "“While” shows two things happening at the same time. He was humming and cooking together.",
          whyNot:
            "“During” and “because of” need a noun, not “he cooked”. “Or” gives a choice, but Grandad did both.",
        },
      ),
    ],
  },
  4: {
    skillId: "english.subordinating-conjunctions",
    ask: "Which word joins the two ideas?",
    hint: "Read the whole sentence with each word. Which one makes sense?",
    questions: [
      buildSentenceGapQuestion(
        "We played outside ___ it was freezing.",
        "although",
        ["during", "who", "whereas"],
        {
          whyRight:
            "“Although” introduces something surprising. You would expect freezing weather to keep people indoors, but it didn't.",
          whyNot:
            "“During” is a preposition and needs a noun after it. “Who” refers back to a person. “Whereas” compares two different things, but this is one surprising fact.",
        },
      ),
      buildSentenceGapQuestion(
        "You can't go out ___ you finish your tea.",
        "unless",
        ["although", "during", "who"],
        {
          whyRight:
            "“Unless” means “if not”. You can't go out if you do not finish your tea, so finishing is the condition.",
          whyNot:
            "“Although” introduces a surprise, not a condition. “During” needs a noun such as “tea time”. “Who” refers back to a person.",
        },
      ),
      buildSentenceGapQuestion(
        "Stir the soup ___ it starts to bubble.",
        "until",
        ["although", "during", "which"],
        {
          whyRight:
            "“Until” means up to the time when something happens. You keep stirring, then stop when you see bubbles.",
          whyNot:
            "“Although” introduces a surprise. “During” needs a noun, not “it starts”. “Which” would describe the soup, but “which it starts” doesn't make sense.",
        },
      ),
      buildSentenceGapQuestion(
        "I have lived here ___ I was a baby.",
        "since",
        ["although", "during", "whose"],
        {
          whyRight:
            "“Since” means from a time in the past up to now. With “have lived”, it shows that I came here as a baby and I am still here.",
          whyNot:
            "“Although” would make being a baby sound surprising. “During” needs a noun, such as “my childhood”. “Whose” shows that something belongs to someone.",
        },
      ),
      buildSentenceGapQuestion(
        "Ali likes peas, ___ his sister hates them.",
        "whereas",
        ["unless", "until", "during"],
        {
          whyRight:
            "“Whereas” compares two things that are different. Ali and his sister have opposite feelings about peas.",
          whyNot:
            "“Unless” sets a condition and “until” gives an end time, but this sentence makes a comparison. “During” needs a noun, not “his sister hates”.",
        },
      ),
      buildSentenceGapQuestion(
        "We left early ___ it was getting dark.",
        "as",
        ["unless", "during", "whose"],
        {
          whyRight:
            "“As” can mean “because”. The darkness coming is the reason for leaving early.",
          whyNot:
            "“Unless” means “if not”, so it would change the meaning. “During” needs a noun, such as “the evening”. “Whose” shows belonging.",
        },
      ),
      buildSentenceGapQuestion(
        "I won't swim ___ the water is warm.",
        "unless",
        ["whereas", "during", "whose"],
        {
          whyRight:
            "“Unless” means “if not”. If the water is not warm, I won't swim, so warm water is the condition.",
          whyNot:
            "“Whereas” compares two different things. “During” needs a noun after it, not “the water is”. “Whose” shows that something belongs to someone.",
        },
      ),
      buildSentenceGapQuestion(
        "Wait here ___ the bell rings.",
        "until",
        ["although", "during", "whose"],
        {
          whyRight:
            "“Until” means up to the time when something happens. The bell tells you that the waiting is over.",
          whyNot:
            "“Although” introduces a surprise, not a time. “During” needs a noun, such as “playtime”. “Whose” shows belonging.",
        },
      ),
      buildSentenceGapQuestion(
        "___ it was raining, we went for a walk.",
        "although",
        ["unless", "during", "whose"],
        {
          whyRight:
            "“Although” introduces something that makes the main clause surprising. Rain often keeps people in, yet we still went out.",
          whyNot:
            "“Unless” means “if not”, which doesn't fit something that has already happened. “During” needs a noun, such as “the rain”. “Whose” shows belonging.",
        },
      ),
      buildSentenceGapQuestion(
        "___ it is late, we should go home.",
        "since",
        ["during", "whose", "until"],
        {
          whyRight:
            "“Since” can mean “because”. The late hour is the reason we should go home.",
          whyNot:
            "“Until” gives an end time, but it is already late. “During” needs a noun after it. “Whose” would ask about an owner or show belonging.",
        },
      ),
      buildSentenceGapQuestion(
        "Cats like to nap, ___ dogs like to play.",
        "whereas",
        ["unless", "until", "during"],
        {
          whyRight:
            "“Whereas” sets two different things side by side. It points out the contrast between sleepy cats and playful dogs.",
          whyNot:
            "“Unless” sets a condition, and “until” gives an end time. The sentence has neither. “During” needs a noun, not “dogs like”.",
        },
      ),
      buildSentenceGapQuestion(
        "Max ran fast ___ he was late for school.",
        "as",
        ["unless", "whereas", "during"],
        {
          whyRight:
            "“As” can mean “because”. Being late is the reason that Max ran.",
          whyNot:
            "“Unless” would mean he ran only if he was not late. “Whereas” compares two different things. “During” needs a noun after it.",
        },
      ),
      buildSentenceGapQuestion(
        "I've been happy ___ my puppy arrived.",
        "since",
        ["although", "during", "whose"],
        {
          whyRight:
            "“Since” marks the time when something began. The happiness started when the puppy arrived, and it is still going on.",
          whyNot:
            "“Although” would make the happiness a surprise, but a new puppy is a good reason for it. “During” needs a noun. “Whose” shows belonging.",
        },
      ),
      buildSentenceGapQuestion(
        "Keep reading ___ you reach the end.",
        "until",
        ["although", "whereas", "during"],
        {
          whyRight:
            "“Until” tells you when to stop. You carry on up to the moment you reach the end.",
          whyNot:
            "“Although” introduces a surprise, and “whereas” compares two different things. “During” needs a noun, not “you reach”.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.relative-clauses",
    ask: "Which word starts the extra part?",
    hint: "Use who for people, which for things, where for places, when for times and whose for belonging.",
    questions: [
      buildSentenceGapQuestion(
        "The girl ___ won the race was Mia.",
        "who",
        ["which", "where", "whose"],
        {
          whyRight:
            "“Who” is the relative pronoun for people. It stands for “the girl” and is the subject of “won the race”.",
          whyNot:
            "“Which” is used for things and animals, not people. “Where” refers to a place. “Whose” shows belonging, so it would need a noun after it, as in “whose shoes”.",
        },
      ),
      buildSentenceGapQuestion(
        "This is the house ___ I was born.",
        "where",
        ["who", "whose", "which"],
        {
          whyRight:
            "“Where” refers to a place. It adds information about the house by telling us what happened in it.",
          whyNot:
            "“Who” refers to people, and “whose” shows belonging. “Which” can describe a house, but it would need “in” here: “the house in which I was born”.",
        },
      ),
      buildSentenceGapQuestion(
        "The boy ___ dog barks lives here.",
        "whose",
        ["who", "which", "where"],
        {
          whyRight:
            "“Whose” shows that something belongs to someone. The dog belongs to the boy, so it links the two.",
          whyNot:
            "“Who” would need a verb straight after it, as in “who barks”. “Which” is for things, and “where” is for places. None of them shows that the dog is his.",
        },
      ),
      buildSentenceGapQuestion(
        "I like the cake ___ Gran baked.",
        "which",
        ["who", "where", "whose"],
        {
          whyRight:
            "“Which” refers to things. It stands for the cake and starts the clause that tells us where it came from: Gran baked it.",
          whyNot:
            "“Who” refers to people, and a cake is a thing. “Where” refers to a place. “Whose” shows belonging and would need a noun straight after it.",
        },
      ),
      buildSentenceGapQuestion(
        "I remember the day ___ we met.",
        "when",
        ["who", "whose", "which"],
        {
          whyRight:
            "“When” refers to a time. It links “the day” to what happened on it.",
          whyNot:
            "“Who” is for people, and “whose” shows belonging. “Which” would need “on” before it to fit here: “the day on which we met”.",
        },
      ),
      buildSentenceGapQuestion(
        "The park ___ we play has swings.",
        "where",
        ["who", "whose", "when"],
        {
          whyRight:
            "“Where” refers to a place. The clause “where we play” tells us which park is meant.",
          whyNot:
            "“When” refers to a time, but a park is a place. “Who” is for people. “Whose” shows belonging, so a noun would have to follow it.",
        },
      ),
      buildSentenceGapQuestion(
        "My aunt, ___ lives in Wales, is a vet.",
        "who",
        ["which", "where", "whose"],
        {
          whyRight:
            "“Who” refers to a person. It begins a relative clause, held between commas, that adds extra information about the aunt.",
          whyNot:
            "“Which” is for things and animals. “Where” is tempting because Wales is a place, but the clause describes the aunt. “Whose” shows belonging, as in “whose house is in Wales”.",
        },
      ),
      buildSentenceGapQuestion(
        "Our car, ___ is red, is very old.",
        "which",
        ["who", "where", "whose"],
        {
          whyRight:
            "“Which” refers to a thing. It begins the extra clause “which is red”, telling us more about the car.",
          whyNot:
            "“Who” is only for people, even if you love your car. “Where” is for places. “Whose” shows belonging and needs a noun after it, such as “whose paint”.",
        },
      ),
      buildSentenceGapQuestion(
        "The man ___ hat blew off chased it.",
        "whose",
        ["who", "which", "when"],
        {
          whyRight:
            "“Whose” shows that something belongs to someone. The hat belongs to the man who chased it.",
          whyNot:
            "“Who” could be followed by a verb, as in “who chased it”, but here a noun comes next. “Which” is for things and “when” is for times, so neither shows who owns the hat.",
        },
      ),
      buildSentenceGapQuestion(
        "Summer is the time ___ we go away.",
        "when",
        ["who", "whose", "which"],
        {
          whyRight:
            "“When” refers to a time. Summer is a season, so this word links the time to what happens in it.",
          whyNot:
            "“Who” refers to people, and “whose” shows belonging. “Which” would need a preposition, as in “the time in which we go away”.",
        },
      ),
      buildSentenceGapQuestion(
        "Everything ___ she said was true.",
        "that",
        ["who", "where", "whose"],
        {
          whyRight:
            "“That” follows words such as “everything”, “something” and “all”. It starts the clause telling us which things were true.",
          whyNot:
            "“Who” refers to people, but “everything” means things. “Where” is for places. “Whose” shows belonging and would need a noun after it.",
        },
      ),
      buildSentenceGapQuestion(
        "Here is the bike ___ I got for my birthday.",
        "that",
        ["who", "whose", "where"],
        {
          whyRight:
            "“That” can refer to a thing. It begins the clause that explains which bike is meant: the birthday one.",
          whyNot:
            "“Who” refers to people, and a bike is a thing. “Where” refers to a place. “Whose” shows belonging, but the next word is “I”, not something that is owned.",
        },
      ),
      buildSentenceGapQuestion(
        "We visited the beach ___ Dad grew up.",
        "where",
        ["who", "whose", "which"],
        {
          whyRight:
            "“Where” refers to a place. The relative clause tells us what is special about that beach: Dad grew up there.",
          whyNot:
            "“Who” is tempting because Dad is a person, but the clause describes the beach. “Whose” shows belonging. “Which” would need a preposition, as in “near which”.",
        },
      ),
      buildSentenceGapQuestion(
        "The teacher ___ helps me is kind.",
        "who",
        ["which", "whose", "where"],
        {
          whyRight:
            "“Who” refers to a person. It stands for the teacher and is the subject of the verb “helps”.",
          whyNot:
            "“Which” refers to things and animals. “Whose” shows belonging and needs a noun next, not the verb “helps”. “Where” refers to a place.",
        },
      ),
      buildSentenceGapQuestion(
        "The pupil ___ bag was lost was sad.",
        "whose",
        ["who", "where", "which"],
        {
          whyRight:
            "“Whose” shows belonging. The bag belongs to the pupil, and losing it explains the sadness.",
          whyNot:
            "“Who” is for people, but it doesn't show that the bag is theirs. “Where” refers to a place. “Which” refers to things, whereas a pupil is a person.",
        },
      ),
    ],
  },
  6: {
    skillId: "english.linking-adverbials",
    ask: "Which words link the two sentences?",
    hint: "Ask yourself how the second sentence links to the first: a result, a contrast, more detail or the same time?",
    questions: [
      buildSentenceGapQuestion(
        "It was raining. ___, we stayed inside.",
        "Therefore",
        ["However", "Nevertheless", "Furthermore"],
        {
          whyRight:
            "“Therefore” introduces a result. The rain is the cause, and staying inside is the logical consequence.",
          whyNot:
            "“However” and “Nevertheless” both signal a contrast, but staying in is just what you would expect in the rain. “Furthermore” adds another point instead of showing cause and effect.",
        },
      ),
      buildSentenceGapQuestion(
        "The path was icy. ___, we walked carefully.",
        "As a result",
        ["However", "Nevertheless", "Furthermore"],
        {
          whyRight:
            "“As a result” shows cause and effect. The ice caused the careful walking.",
          whyNot:
            "“However” and “Nevertheless” would suggest that careful walking was surprising on ice, when it is sensible. “Furthermore” would add a further fact about the path, not a consequence.",
        },
      ),
      buildSentenceGapQuestion(
        "I was tired. ___, I finished the race.",
        "Nevertheless",
        ["Therefore", "Consequently", "As a result"],
        {
          whyRight:
            "“Nevertheless” means “in spite of that”. Tiredness might have stopped the runner, so finishing goes against what we expect.",
          whyNot:
            "“Therefore”, “Consequently” and “As a result” all introduce a result. They would mean that being tired caused the runner to finish, which reverses the sense.",
        },
      ),
      buildSentenceGapQuestion(
        "Sam loves maths. ___, he finds spelling hard.",
        "However",
        ["Therefore", "Consequently", "Furthermore"],
        {
          whyRight:
            "“However” signals a contrast. Sam's love of one subject is set against his difficulty with another.",
          whyNot:
            "“Therefore” and “Consequently” would claim that loving maths makes spelling hard. “Furthermore” adds a point that supports the first, but this one goes in the opposite direction.",
        },
      ),
      buildSentenceGapQuestion(
        "Mum cooked dinner. ___, Dad laid the table.",
        "Meanwhile",
        ["Nevertheless", "In conclusion", "Firstly"],
        {
          whyRight:
            "“Meanwhile” means “at the same time”. It links two actions going on together: the cooking and the table-laying.",
          whyNot:
            "“Nevertheless” signals a contrast, and there isn't one. “In conclusion” introduces a final summing up. “Firstly” begins a list of points, but an action has already been described.",
        },
      ),
      buildSentenceGapQuestion(
        "Foxes are clever. ___, they are very fast.",
        "Furthermore",
        ["However", "Therefore", "Nevertheless"],
        {
          whyRight:
            "“Furthermore” means “in addition”. It adds a second strength to the first, building up a picture of the fox.",
          whyNot:
            "“However” and “Nevertheless” signal a contrast, but both facts are in the fox's favour. “Therefore” would mean that being clever makes foxes fast, which doesn't follow.",
        },
      ),
      buildSentenceGapQuestion(
        "He forgot his kit. ___, he could not play.",
        "Consequently",
        ["However", "Furthermore", "Nevertheless"],
        {
          whyRight:
            "“Consequently” introduces a consequence. Without his kit, he was not able to play.",
          whyNot:
            "“However” and “Nevertheless” would present missing the game as surprising, but it is just what you'd expect. “Furthermore” would add a separate point and lose the link between cause and effect.",
        },
      ),
      buildSentenceGapQuestion(
        "The tickets sold out. ___, many fans missed out.",
        "As a result",
        ["Nevertheless", "However", "Meanwhile"],
        {
          whyRight:
            "“As a result” shows that one event caused the other. No tickets were left, so many fans couldn't go.",
          whyNot:
            "“Nevertheless” and “However” signal a contrast, yet missing out is the natural outcome. “Meanwhile” says only that two things happened at the same time, without showing the cause.",
        },
      ),
      buildSentenceGapQuestion(
        "It was cold outside. ___, the sun was shining.",
        "However",
        ["Therefore", "Consequently", "As a result"],
        {
          whyRight:
            "“However” signals a contrast. We often link cold with dull skies, so the sunshine is set against it.",
          whyNot:
            "“Therefore”, “Consequently” and “As a result” all introduce a result. Cold weather doesn't cause the sun to shine, so there is no cause and effect here.",
        },
      ),
      buildSentenceGapQuestion(
        "The hall was noisy. ___, the baby slept on.",
        "Nevertheless",
        ["Therefore", "Consequently", "Furthermore"],
        {
          whyRight:
            "“Nevertheless” means “in spite of that”. Noise would usually wake a baby, so sleeping on is unexpected.",
          whyNot:
            "“Therefore” and “Consequently” would mean that the noise caused the baby to sleep. “Furthermore” would add a similar point, but the sleeping baby contrasts with the noise.",
        },
      ),
      buildSentenceGapQuestion(
        "The team trained hard. ___, they won the cup.",
        "Consequently",
        ["However", "Nevertheless", "Meanwhile"],
        {
          whyRight:
            "“Consequently” introduces a result. The hard training led to the win.",
          whyNot:
            "“However” and “Nevertheless” would suggest that winning was surprising after so much training. “Meanwhile” would mean that they trained and won at the same moment, when the training came first.",
        },
      ),
      buildSentenceGapQuestion(
        "Exercise keeps you fit. ___, it is fun.",
        "Furthermore",
        ["However", "Therefore", "Consequently"],
        {
          whyRight:
            "“Furthermore” adds another point in support of the same argument. Fitness is one good reason to exercise, and fun is a second.",
          whyNot:
            "“However” signals a contrast, but both points praise exercise. “Therefore” and “Consequently” would claim that it is fun because it keeps you fit, when these are two separate benefits.",
        },
      ),
      buildSentenceGapQuestion(
        "The bus was late. ___, Jo walked to school.",
        "Therefore",
        ["However", "Furthermore", "Nevertheless"],
        {
          whyRight:
            "“Therefore” introduces a logical result. The late bus was Jo's reason for walking.",
          whyNot:
            "“However” and “Nevertheless” would treat walking as surprising, but it is a sensible response to a late bus. “Furthermore” would add an extra point and hide the cause.",
        },
      ),
      buildSentenceGapQuestion(
        "The children slept. ___, the elves got to work.",
        "Meanwhile",
        ["Furthermore", "Nevertheless", "Firstly"],
        {
          whyRight:
            "“Meanwhile” means “at the same time”. It moves the reader from the sleeping children to what the elves were doing.",
          whyNot:
            "“Furthermore” adds a supporting point to an argument, but this is a story. “Nevertheless” signals a contrast in spite of something. “Firstly” begins a list, yet something has already happened.",
        },
      ),
    ],
  },
};
