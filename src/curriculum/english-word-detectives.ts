import {
  buildWordClassQuestion,
  type EnglishGameContent,
} from "./english-questions.js";

export const wordDetectives: EnglishGameContent = {
  1: {
    skillId: "english.capital-letters-for-names",
    ask: "Which word needs a capital letter?",
    hint: "Names of people, places and days, and the word I, always start with a capital letter.",
    questions: [
      buildWordClassQuestion(
        "We went to london on the train.",
        "capital letter",
        "london",
        ["went", "train", "on"],
        {
          whyRight:
            "London is the name of a place. Names of places start with a capital letter.",
          whyNot:
            "Went, train and on are everyday words. They are not names, so they stay small here.",
        },
      ),
      buildWordClassQuestion(
        "My best friend is called sam.",
        "capital letter",
        "sam",
        ["best", "friend", "called"],
        {
          whyRight:
            "Sam is a person's name. Names of people start with a capital letter.",
          whyNot:
            "A friend can be anyone, so friend stays small. Best and called are not names.",
        },
      ),
      buildWordClassQuestion(
        "On monday we go swimming.",
        "capital letter",
        "monday",
        ["we", "go", "swimming"],
        {
          whyRight:
            "Monday is the name of a day. All seven days start with a capital letter.",
          whyNot:
            "We, go and swimming are not names. They stay small in the middle of a sentence.",
        },
      ),
      buildWordClassQuestion(
        "Can i have a drink, please?",
        "capital letter",
        "i",
        ["have", "drink", "please"],
        {
          whyRight:
            "The child uses the word I to mean me. We always write that word as a capital letter.",
          whyNot:
            "Have, drink and please are not names. They stay small in the middle of a sentence.",
        },
      ),
      buildWordClassQuestion(
        "We play in the park on friday.",
        "capital letter",
        "friday",
        ["play", "park", "on"],
        {
          whyRight:
            "Friday is the name of a day. Days start with a capital letter.",
          whyNot:
            "Play and on are not names. Park is any park, so it stays small.",
        },
      ),
      buildWordClassQuestion(
        "My grandad lives in wales.",
        "capital letter",
        "wales",
        ["grandad", "lives", "in"],
        {
          whyRight:
            "Wales is the name of a country. Names of places start with a capital letter.",
          whyNot:
            "My grandad stays small when “my” comes before it. Lives and in are not names.",
        },
      ),
      buildWordClassQuestion(
        "Mum and i baked a cake.",
        "capital letter",
        "i",
        ["and", "baked", "cake"],
        {
          whyRight:
            "Two people baked: Mum and I. The word I is always a capital letter.",
          whyNot:
            "And, baked and cake are not names. They stay small in the middle of a sentence.",
        },
      ),
      buildWordClassQuestion(
        "We went to the beach on sunday.",
        "capital letter",
        "sunday",
        ["went", "beach", "on"],
        {
          whyRight:
            "Sunday is the name of a day. Days start with a capital letter.",
          whyNot:
            "Went and on are not names. A beach can be any beach, so it stays small.",
        },
      ),
      buildWordClassQuestion(
        "Ben and ella are twins.",
        "capital letter",
        "ella",
        ["and", "are", "twins"],
        {
          whyRight:
            "Ella is a girl's name. Names start with a capital letter, just like Ben.",
          whyNot:
            "And, are and twins are not names. They stay small in the middle of a sentence.",
        },
      ),
      buildWordClassQuestion(
        "The zoo is shut on tuesday.",
        "capital letter",
        "tuesday",
        ["zoo", "is", "shut"],
        {
          whyRight:
            "Tuesday is the name of a day. Days start with a capital letter.",
          whyNot:
            "Zoo is a kind of place, not the zoo's own name. Is and shut are not names.",
        },
      ),
      buildWordClassQuestion(
        "My aunt lives in paris.",
        "capital letter",
        "paris",
        ["aunt", "lives", "in"],
        {
          whyRight:
            "Paris is the name of a city. Names of places start with a capital letter.",
          whyNot:
            "My aunt stays small when “my” comes before it. Lives and in are not names.",
        },
      ),
      buildWordClassQuestion(
        "Today i feel very happy.",
        "capital letter",
        "i",
        ["feel", "very", "happy"],
        {
          whyRight:
            "When I means me, it is always a capital letter. It can be anywhere in the sentence.",
          whyNot:
            "Feel, very and happy are not names. They stay small in the middle of a sentence.",
        },
      ),
      buildWordClassQuestion(
        "We fly to spain next week.",
        "capital letter",
        "spain",
        ["fly", "next", "week"],
        {
          whyRight:
            "Spain is the name of a country. Names of places start with a capital letter.",
          whyNot:
            "Fly, next and week are not names. A week is not a day like Monday, so it stays small.",
        },
      ),
      buildWordClassQuestion(
        "My brother tom likes trains.",
        "capital letter",
        "tom",
        ["brother", "likes", "trains"],
        {
          whyRight:
            "Tom is a person's name. Names start with a capital letter.",
          whyNot:
            "A brother can be anyone's, so brother stays small here. Likes and trains are not names.",
        },
      ),
      buildWordClassQuestion(
        "On saturday we visit the farm.",
        "capital letter",
        "saturday",
        ["we", "visit", "farm"],
        {
          whyRight:
            "Saturday is the name of a day. Days start with a capital letter.",
          whyNot:
            "We, visit and farm are not names. A farm can be any farm, so it stays small.",
        },
      ),
    ],
  },
  2: {
    skillId: "english.nouns-verbs-adjectives-adverbs",
    ask: "Find the word that is asked for.",
    hint: "A noun names a thing, a verb is an action, an adjective describes a noun and an adverb tells how.",
    questions: [
      buildWordClassQuestion(
        "The hungry fox ran into the wood.",
        "noun",
        "fox",
        ["hungry", "ran", "into"],
        {
          whyRight:
            "A noun is a word for a person, animal, place or thing. A fox is an animal.",
          whyNot:
            "Hungry tells you what the fox is like. Ran is what the fox did. Into tells you where it went.",
        },
      ),
      buildWordClassQuestion(
        "A tiny bird sang sweetly.",
        "noun",
        "bird",
        ["tiny", "sang", "sweetly"],
        {
          whyRight:
            "A noun is a word for a person, animal, place or thing. A bird is an animal.",
          whyNot:
            "Tiny tells you what the bird is like. Sang is what the bird did. Sweetly tells you how it sang.",
        },
      ),
      buildWordClassQuestion(
        "The old owl hooted loudly.",
        "noun",
        "owl",
        ["old", "hooted", "loudly"],
        {
          whyRight:
            "A noun is a word for a person, animal, place or thing. An owl is an animal.",
          whyNot:
            "Old tells you what the owl is like. Hooted is what the owl did. Loudly tells you how it hooted.",
        },
      ),
      buildWordClassQuestion(
        "The frog jumped into the pond.",
        "verb",
        "jumped",
        ["frog", "pond", "into"],
        {
          whyRight:
            "A verb is a doing word. Jumped tells you what the frog did.",
          whyNot:
            "A frog is an animal and a pond is a place, so both are nouns. Into tells you where the frog went.",
        },
      ),
      buildWordClassQuestion(
        "The happy children sang a song.",
        "verb",
        "sang",
        ["happy", "children", "song"],
        {
          whyRight:
            "A verb is a doing word. Sang tells you what the children did.",
          whyNot:
            "Happy tells you what the children are like. Children and song name people and a thing, so they are nouns.",
        },
      ),
      buildWordClassQuestion(
        "Grandma baked a delicious cake.",
        "verb",
        "baked",
        ["Grandma", "delicious", "cake"],
        {
          whyRight: "A verb is a doing word. Baked tells you what Grandma did.",
          whyNot:
            "Grandma is a person and a cake is a thing, so both are nouns. Delicious tells you what the cake is like.",
        },
      ),
      buildWordClassQuestion(
        "The fluffy cat slept on the rug.",
        "adjective",
        "fluffy",
        ["cat", "slept", "rug"],
        {
          whyRight:
            "An adjective describes a noun. Fluffy tells you what the cat is like.",
          whyNot:
            "A cat is an animal and a rug is a thing, so both are nouns. Slept is a verb, because it tells you what the cat did.",
        },
      ),
      buildWordClassQuestion(
        "A shiny key opened the door.",
        "adjective",
        "shiny",
        ["key", "opened", "door"],
        {
          whyRight:
            "An adjective describes a noun. Shiny tells you what the key looks like.",
          whyNot:
            "A key and a door are things, so both are nouns. Opened is a verb, because it tells you what the key did.",
        },
      ),
      buildWordClassQuestion(
        "Tom wore a woolly hat.",
        "adjective",
        "woolly",
        ["Tom", "wore", "hat"],
        {
          whyRight:
            "An adjective describes a noun. Woolly tells you what the hat is like.",
          whyNot:
            "Tom is a person and a hat is a thing, so both are nouns. Wore is a verb, because it tells you what Tom did with the hat.",
        },
      ),
      buildWordClassQuestion(
        "The tortoise walked slowly to the shop.",
        "adverb",
        "slowly",
        ["tortoise", "walked", "shop"],
        {
          whyRight:
            "An adverb can tell you how something is done. Slowly tells you how the tortoise walked. Many adverbs end in ly.",
          whyNot:
            "A tortoise is an animal and a shop is a place, so both are nouns. Walked is a verb, because it is what the tortoise did.",
        },
      ),
      buildWordClassQuestion(
        "The baby smiled happily at me.",
        "adverb",
        "happily",
        ["baby", "smiled", "me"],
        {
          whyRight:
            "An adverb can tell you how something is done. Happily tells you how the baby smiled.",
          whyNot:
            "A baby is a person, so it is a noun. Smiled is a verb, because it is what the baby did. Me stands for the person who is talking.",
        },
      ),
      buildWordClassQuestion(
        "Mia quietly opened the gift.",
        "adverb",
        "quietly",
        ["Mia", "opened", "gift"],
        {
          whyRight:
            "An adverb can tell you how something is done. Quietly tells you how Mia opened the gift.",
          whyNot:
            "Mia is a person and a gift is a thing, so both are nouns. Opened is a verb, because it is what Mia did.",
        },
      ),
    ],
  },
  3: {
    skillId: "english.prepositions-and-conjunctions",
    ask: "Find the word that is asked for.",
    hint: "A preposition tells where or when, and a conjunction joins two ideas.",
    questions: [
      buildWordClassQuestion(
        "The cat hid under the bed.",
        "preposition",
        "under",
        ["cat", "hid", "bed"],
        {
          whyRight:
            "A preposition often shows where something is. Under tells you where the cat hid.",
          whyNot:
            "Cat and bed are nouns, because they name an animal and a thing. Hid is a verb, because it tells you what the cat did.",
        },
      ),
      buildWordClassQuestion(
        "We walked through the dark forest.",
        "preposition",
        "through",
        ["walked", "dark", "forest"],
        {
          whyRight:
            "A preposition can show where something goes. Through tells you that we went in one side and out of the other.",
          whyNot:
            "Walked is a verb, because it is what we did. Dark is an adjective that describes the forest. Forest is a noun, because it names a place.",
        },
      ),
      buildWordClassQuestion(
        "The book is on the shelf.",
        "preposition",
        "on",
        ["book", "is", "shelf"],
        {
          whyRight:
            "A preposition can show where something is. On tells you that the shelf is holding up the book.",
          whyNot:
            "Book and shelf are nouns, because they name things. Is is a verb: it comes from “to be”.",
        },
      ),
      buildWordClassQuestion(
        "Ravi sat between his two cousins.",
        "preposition",
        "between",
        ["Ravi", "sat", "cousins"],
        {
          whyRight:
            "A preposition can show where something is. Between tells you that Ravi had a cousin on each side.",
          whyNot:
            "Ravi and cousins are nouns, because they name people. Sat is a verb, because it tells you what Ravi did.",
        },
      ),
      buildWordClassQuestion(
        "The kite flew above the trees.",
        "preposition",
        "above",
        ["kite", "flew", "trees"],
        {
          whyRight:
            "A preposition can show where something is. Above tells you that the kite was higher than the trees.",
          whyNot:
            "Kite and trees are nouns, because they name things. Flew is a verb, because it tells you what the kite did.",
        },
      ),
      buildWordClassQuestion(
        "I put my shoes beside the door.",
        "preposition",
        "beside",
        ["put", "shoes", "door"],
        {
          whyRight:
            "A preposition can show where something is. Beside tells you that the shoes went next to the door.",
          whyNot:
            "Put is a verb, because it is the action. Shoes and door are nouns, because they name things.",
        },
      ),
      buildWordClassQuestion(
        "Jo ran to school and Sam walked.",
        "preposition",
        "to",
        ["and", "ran", "walked"],
        {
          whyRight:
            "A preposition can show where someone is going. To links the running to the place, school.",
          whyNot:
            "And is a conjunction, because it joins two ideas. Ran and walked are verbs, because they tell you what Jo and Sam did.",
        },
      ),
      buildWordClassQuestion(
        "I was tired but I kept going.",
        "conjunction",
        "but",
        ["tired", "kept", "going"],
        {
          whyRight:
            "A conjunction joins words or ideas. But joins being tired to carrying on, and it shows a surprise.",
          whyNot:
            "Tired is an adjective that describes how I felt. Kept and going are verb words that tell you what I did.",
        },
      ),
      buildWordClassQuestion(
        "We can have pizza or pasta.",
        "conjunction",
        "or",
        ["can", "have", "pizza"],
        {
          whyRight:
            "A conjunction joins words or ideas. Or joins pizza and pasta, and it shows there is a choice.",
          whyNot:
            "Can and have are verbs that work together. Pizza is a noun, because it names a food.",
        },
      ),
      buildWordClassQuestion(
        "Mia smiled because she was happy.",
        "conjunction",
        "because",
        ["Mia", "smiled", "happy"],
        {
          whyRight:
            "A conjunction joins words or ideas. Because joins the smile to the reason for it.",
          whyNot:
            "Mia is a noun, because it names a person. Smiled is a verb, because it is what she did. Happy is an adjective that describes her.",
        },
      ),
      buildWordClassQuestion(
        "I will help if you ask me.",
        "conjunction",
        "if",
        ["help", "ask", "me"],
        {
          whyRight:
            "A conjunction joins words or ideas. If joins the helping to what must happen first: you have to ask.",
          whyNot:
            "Help and ask are verbs, because they are things people do. Me is a pronoun, a short word used in place of a name.",
        },
      ),
      buildWordClassQuestion(
        "We went in when the bell rang.",
        "conjunction",
        "when",
        ["went", "bell", "rang"],
        {
          whyRight:
            "A conjunction joins words or ideas. When joins going in to the time it happened.",
          whyNot:
            "Went and rang are verbs, because they tell you what happened. Bell is a noun, because it names a thing.",
        },
      ),
      buildWordClassQuestion(
        "Nina read a book while Dad cooked.",
        "conjunction",
        "while",
        ["Nina", "read", "cooked"],
        {
          whyRight:
            "A conjunction joins words or ideas. While shows that the reading and the cooking happened at the same time.",
          whyNot:
            "Nina is a noun, because it names a person. Read and cooked are verbs, because they tell you what Nina and Dad did.",
        },
      ),
      buildWordClassQuestion(
        "We sat by the fire and sang songs.",
        "conjunction",
        "and",
        ["by", "fire", "sang"],
        {
          whyRight:
            "A conjunction joins words or ideas. And joins the two things we did: sitting and singing.",
          whyNot:
            "By is a preposition that tells you where we sat. Fire is a noun, because it names a thing. Sang is a verb, because it is something we did.",
        },
      ),
    ],
  },
  4: {
    skillId: "english.determiners-and-pronouns",
    ask: "Find the word that is asked for.",
    hint: "A determiner comes before a noun, and a pronoun takes the place of a noun.",
    questions: [
      buildWordClassQuestion(
        "Those apples look very juicy.",
        "determiner",
        "Those",
        ["apples", "look", "juicy"],
        {
          whyRight:
            "A determiner comes before a noun and helps to show which one or how many. Those points out particular apples.",
          whyNot:
            "Apples is the noun that the determiner belongs to. Look is a verb here, meaning “seem”. Juicy is an adjective that describes the apples.",
        },
      ),
      buildWordClassQuestion(
        "We saw an owl in the barn.",
        "determiner",
        "an",
        ["saw", "owl", "barn"],
        {
          whyRight:
            "A determiner introduces a noun. An is a special determiner called an article, and it means any one owl.",
          whyNot:
            "Saw is the verb. Owl and barn are both nouns: an owl is an animal, and a barn is a building.",
        },
      ),
      buildWordClassQuestion(
        "Every child got a sticker.",
        "determiner",
        "Every",
        ["child", "got", "sticker"],
        {
          whyRight:
            "A determiner comes before a noun and tells us which or how many. Every shows that no child was left out.",
          whyNot:
            "Child and sticker are nouns, because they name a person and a thing. Got is the verb, the past tense of “get”.",
        },
      ),
      buildWordClassQuestion(
        "Some birds sing in the morning.",
        "determiner",
        "Some",
        ["birds", "sing", "morning"],
        {
          whyRight:
            "A determiner comes before a noun and can tell us how many. Some shows that there are several birds, but not exactly how many.",
          whyNot:
            "Birds and morning are nouns: one names animals and the other names a time. Sing is the verb.",
        },
      ),
      buildWordClassQuestion(
        "This cake tastes lovely.",
        "determiner",
        "This",
        ["cake", "tastes", "lovely"],
        {
          whyRight:
            "A determiner comes before a noun and can show which one is meant. This points to one particular cake close by.",
          whyNot:
            "Cake is a noun, the thing being pointed out. Tastes is the verb. Lovely is an adjective describing the cake, even though it ends in ly.",
        },
      ),
      buildWordClassQuestion(
        "She ate both biscuits quickly.",
        "determiner",
        "both",
        ["She", "ate", "biscuits"],
        {
          whyRight:
            "A determiner comes before a noun and can tell us how many. Both tells us there were two biscuits and she ate the two of them.",
          whyNot:
            "She is a pronoun, because it takes the place of a name. Ate is the verb. Biscuits is a noun.",
        },
      ),
      buildWordClassQuestion(
        "They played football all day.",
        "pronoun",
        "They",
        ["played", "football", "day"],
        {
          whyRight:
            "A pronoun takes the place of a noun. They stands for a group of people, so we don't have to list their names.",
          whyNot:
            "Played is the verb. Football and day are nouns, because one names a game and the other names a period of time.",
        },
      ),
      buildWordClassQuestion(
        "The red coat is mine.",
        "pronoun",
        "mine",
        ["The", "red", "coat"],
        {
          whyRight:
            "A pronoun takes the place of a noun. Mine stands for “my coat” and shows who owns it, so it is a possessive pronoun.",
          whyNot:
            "The is a determiner that introduces the noun. Red is an adjective describing the coat. Coat is the noun itself.",
        },
      ),
      buildWordClassQuestion(
        "Grandma gave us a hug.",
        "pronoun",
        "us",
        ["Grandma", "gave", "hug"],
        {
          whyRight:
            "A pronoun takes the place of a noun. Us stands for the speaker and the others who were hugged.",
          whyNot:
            "Grandma is a noun, because it names a person. Gave is the verb. Hug is a noun here, because it names the thing that was given.",
        },
      ),
      buildWordClassQuestion(
        "That pencil is yours.",
        "pronoun",
        "yours",
        ["That", "pencil", "is"],
        {
          whyRight:
            "A pronoun takes the place of a noun. Yours stands for “your pencil” and shows who owns it.",
          whyNot:
            "That is a determiner here, because it comes right before the noun “pencil”. Pencil is a noun. Is is a verb, from “to be”.",
        },
      ),
      buildWordClassQuestion(
        "Lily said she was hungry.",
        "pronoun",
        "she",
        ["Lily", "said", "hungry"],
        {
          whyRight:
            "A pronoun takes the place of a noun. She stands for Lily, so her name doesn't have to be repeated.",
          whyNot:
            "Lily is a noun: it is the name that the pronoun replaces. Said is a verb. Hungry is an adjective describing how she felt.",
        },
      ),
      buildWordClassQuestion(
        "The garden is theirs.",
        "pronoun",
        "theirs",
        ["The", "garden", "is"],
        {
          whyRight:
            "A pronoun takes the place of a noun. Theirs stands for “their garden” and shows who owns it.",
          whyNot:
            "The is a determiner that introduces the noun. Garden is a noun, because it names a place. Is is a verb, from “to be”.",
        },
      ),
      buildWordClassQuestion(
        "Tom found it under a rock.",
        "pronoun",
        "it",
        ["Tom", "found", "rock"],
        {
          whyRight:
            "A pronoun takes the place of a noun. It stands for the thing that Tom found, without naming it.",
          whyNot:
            "Tom and rock are nouns, because they name a person and a thing. Found is a verb, the past tense of “find”.",
        },
      ),
      buildWordClassQuestion(
        "Is this seat hers?",
        "pronoun",
        "hers",
        ["Is", "this", "seat"],
        {
          whyRight:
            "A pronoun takes the place of a noun. Hers stands for “her seat” and shows who might own it.",
          whyNot:
            "Is is a verb. This is a determiner, because it comes right before “seat” and points it out. Seat is a noun.",
        },
      ),
    ],
  },
  5: {
    skillId: "english.modal-verbs-and-relative-pronouns",
    ask: "Find the word that is asked for.",
    hint: "A modal verb shows how likely something is, and a relative pronoun starts a clause about a noun.",
    questions: [
      buildWordClassQuestion(
        "You should wear a helmet.",
        "modal verb",
        "should",
        ["You", "wear", "helmet"],
        {
          whyRight:
            "A modal verb works with another verb to show how certain, necessary or possible something is. “Should” shows that wearing a helmet is good advice.",
          whyNot:
            "“Wear” is the main verb, the action itself, and “should” changes how strongly it is meant. “You” is a pronoun. “Helmet” is a noun.",
        },
      ),
      buildWordClassQuestion(
        "We might go to the zoo.",
        "modal verb",
        "might",
        ["We", "go", "zoo"],
        {
          whyRight:
            "A modal verb shows how likely something is. “Might” tells us that the zoo trip is possible but not certain.",
          whyNot:
            "“Go” is the main verb: it names the action but not how likely it is. “We” is a pronoun, and “zoo” is a noun.",
        },
      ),
      buildWordClassQuestion(
        "Birds can fly very high.",
        "modal verb",
        "can",
        ["Birds", "fly", "high"],
        {
          whyRight:
            "Modal verbs can show ability. “Can” tells us that birds are able to fly, and it works with the main verb “fly”.",
          whyNot:
            "“Fly” is the main verb, naming the action. “Birds” is a noun. “High” is an adverb here, telling us where they fly.",
        },
      ),
      buildWordClassQuestion(
        "You must wash your hands.",
        "modal verb",
        "must",
        ["You", "wash", "hands"],
        {
          whyRight:
            "Modal verbs can show that something is necessary. “Must” makes washing your hands a rule and not just a suggestion.",
          whyNot:
            "“Wash” is the main verb: it names what you do. “You” is a pronoun, and “hands” is a noun.",
        },
      ),
      buildWordClassQuestion(
        "I will finish it later.",
        "modal verb",
        "will",
        ["finish", "it", "later"],
        {
          whyRight:
            "A modal verb shows how certain something is. “Will” shows that the speaker is sure about finishing in the future.",
          whyNot:
            "“Finish” is the main verb that “will” is helping. “It” is a pronoun. “Later” is an adverb that tells us when.",
        },
      ),
      buildWordClassQuestion(
        "It could snow tomorrow.",
        "modal verb",
        "could",
        ["It", "snow", "tomorrow"],
        {
          whyRight:
            "A modal verb shows how likely something is. “Could” tells us that snow is possible, not certain.",
          whyNot:
            "“Snow” looks like a noun, but here it is the main verb, saying what the weather may do. “It” is a pronoun. “Tomorrow” is an adverb of time.",
        },
      ),
      buildWordClassQuestion(
        "Tom may join us at lunch.",
        "modal verb",
        "may",
        ["Tom", "join", "lunch"],
        {
          whyRight:
            "A modal verb shows how likely something is. “May” tells us that there is a chance Tom will come, but it isn't definite.",
          whyNot:
            "“Join” is the main verb, naming the action. “Tom” and “lunch” are nouns, because they name a person and a meal.",
        },
      ),
      buildWordClassQuestion(
        "Children who listen will learn fast.",
        "modal verb",
        "will",
        ["who", "listen", "learn"],
        {
          whyRight:
            "“Will” shows how certain the speaker is that the children are going to learn. It helps the main verb “learn”.",
          whyNot:
            "“Listen” and “learn” are verbs too, but they name actions and don't show how certain something is. “Who” is a relative pronoun that starts the clause about the children.",
        },
      ),
      buildWordClassQuestion(
        "The boy who lives next door is kind.",
        "relative pronoun",
        "who",
        ["boy", "lives", "kind"],
        {
          whyRight:
            "A relative pronoun starts a clause that tells us more about a noun. “Who lives next door” tells us which boy is meant.",
          whyNot:
            "“Boy” is the noun that the clause describes. “Lives” is the verb inside the clause. “Kind” is an adjective that describes the boy.",
        },
      ),
      buildWordClassQuestion(
        "I found the key which I had lost.",
        "relative pronoun",
        "which",
        ["found", "key", "lost"],
        {
          whyRight:
            "A relative pronoun links a clause to a noun. “Which” refers back to the key and starts the clause “which I had lost”.",
          whyNot:
            "“Key” is the noun being described. “Found” and “lost” are both verb forms, telling us what happened to the key.",
        },
      ),
      buildWordClassQuestion(
        "That is the girl whose cat is lost.",
        "relative pronoun",
        "whose",
        ["girl", "cat", "lost"],
        {
          whyRight:
            "“Whose” is the relative pronoun that shows belonging. It links the girl to her cat in the clause “whose cat is lost”.",
          whyNot:
            "“Girl” and “cat” are nouns: one names the owner and the other the pet. “Lost” is an adjective here, because it describes the cat.",
        },
      ),
      buildWordClassQuestion(
        "This is the shop where Mum works.",
        "relative pronoun",
        "where",
        ["shop", "Mum", "works"],
        {
          whyRight:
            "“Where” starts a relative clause about a place. “Where Mum works” refers back to the shop and tells us which one it is.",
          whyNot:
            "“Shop” is the noun that the clause describes. “Mum” is a noun too, and is the subject of the clause. “Works” is the verb.",
        },
      ),
      buildWordClassQuestion(
        "The dog that can swim is Rex.",
        "relative pronoun",
        "that",
        ["can", "swim", "dog"],
        {
          whyRight:
            "“That” can stand for a person, animal or thing already mentioned. It starts the clause “that can swim”, which tells us which dog is Rex.",
          whyNot:
            "“Can” is a modal verb showing ability. “Swim” is the main verb it works with. “Dog” is the noun that the clause describes.",
        },
      ),
      buildWordClassQuestion(
        "Our car, which is old, might break.",
        "relative pronoun",
        "which",
        ["might", "car", "old"],
        {
          whyRight:
            "“Which” refers back to the car and starts the clause “which is old”. Commas mark the clause off because it is extra information.",
          whyNot:
            "“Might” is a modal verb showing that breaking down is possible. “Car” is the noun being described. “Old” is an adjective inside the clause.",
        },
      ),
    ],
  },
  6: {
    skillId: "english.subject-and-object",
    ask: "Find the word that is asked for.",
    hint: "The subject does the action, and the object has the action done to it.",
    questions: [
      buildWordClassQuestion(
        "The dog chased the ball.",
        "subject",
        "dog",
        ["chased", "the", "ball"],
        {
          whyRight:
            "The subject of an active sentence is the person or thing that does the action. The dog is doing the chasing.",
          whyNot:
            "“Chased” is the verb, the action itself. “The” is only a determiner introducing a noun. “Ball” is the object, because it is the thing being chased.",
        },
      ),
      buildWordClassQuestion(
        "Priya kicked the ball hard.",
        "subject",
        "Priya",
        ["kicked", "ball", "hard"],
        {
          whyRight:
            "The subject carries out the verb. If you ask “Who kicked?”, the sentence tells you it was Priya.",
          whyNot:
            "“Kicked” is the verb. “Ball” is the object, because the kick was done to it. “Hard” is an adverb describing how she kicked.",
        },
      ),
      buildWordClassQuestion(
        "Yesterday, Grandad painted the fence.",
        "subject",
        "Grandad",
        ["Yesterday", "painted", "fence"],
        {
          whyRight:
            "The subject carries out the verb, even when it isn't the first word. Grandad did the painting.",
          whyNot:
            "“Yesterday” comes first, but it is an adverb of time, so it only tells us when. “Painted” is the verb. “Fence” is the object, because it was painted.",
        },
      ),
      buildWordClassQuestion(
        "She ate the last biscuit.",
        "subject",
        "She",
        ["ate", "last", "biscuit"],
        {
          whyRight:
            "The subject can be a pronoun. “She” is the subject form, used for the person who did the eating; the object form would be “her”.",
          whyNot:
            "“Ate” is the verb. “Last” is an adjective telling us which biscuit. “Biscuit” is part of the object, because it is what was eaten.",
        },
      ),
      buildWordClassQuestion(
        "The children built a snowman.",
        "subject",
        "children",
        ["built", "a", "snowman"],
        {
          whyRight:
            "The subject carries out the verb. Ask “Who built?” and you find the children, who made the snowman.",
          whyNot:
            "“Built” is the verb. “A” is a determiner introducing the noun after it. “Snowman” is the object, because it is the thing that was built.",
        },
      ),
      buildWordClassQuestion(
        "Owls catch mice at night.",
        "subject",
        "Owls",
        ["catch", "mice", "night"],
        {
          whyRight:
            "The subject carries out the verb, and here the owls do the catching. In English, the subject usually comes before the verb.",
          whyNot:
            "“Catch” is the verb. “Mice” is the object, because the mice are caught. “Night” belongs to the adverbial “at night”, which tells us when.",
        },
      ),
      buildWordClassQuestion(
        "We visited the castle on Saturday.",
        "subject",
        "We",
        ["visited", "castle", "Saturday"],
        {
          whyRight:
            "“We” is the subject because it tells us who did the visiting. It is also the subject form of the pronoun; the object form is “us”.",
          whyNot:
            "“Visited” is the verb. “Castle” is the object, because it was visited. “Saturday” is part of an adverbial that tells us when.",
        },
      ),
      buildWordClassQuestion(
        "Max threw the stick far.",
        "object",
        "stick",
        ["Max", "threw", "far"],
        {
          whyRight:
            "The object has the action done to it. Ask “Max threw what?” and you find the stick.",
          whyNot:
            "“Max” is the subject, because he did the throwing. “Threw” is the verb. “Far” is an adverb telling us the distance the stick went.",
        },
      ),
      buildWordClassQuestion(
        "The cat caught a mouse.",
        "object",
        "mouse",
        ["cat", "caught", "The"],
        {
          whyRight:
            "The object receives the action of the verb. Ask “The cat caught what?” and you find the mouse.",
          whyNot:
            "“Cat” is the subject, because it did the catching. “Caught” is the verb. “The” is a determiner that introduces the noun “cat”.",
        },
      ),
      buildWordClassQuestion(
        "Dad cooked pancakes for breakfast.",
        "object",
        "pancakes",
        ["Dad", "cooked", "breakfast"],
        {
          whyRight:
            "The object receives the action of the verb. Ask “Dad cooked what?” and you find the pancakes.",
          whyNot:
            "“Dad” is the subject, because he did the cooking. “Cooked” is the verb. “Breakfast” is part of the adverbial “for breakfast”, which says when or why, not what was cooked.",
        },
      ),
      buildWordClassQuestion(
        "Our teacher praised us.",
        "object",
        "us",
        ["Our", "teacher", "praised"],
        {
          whyRight:
            "The object receives the action. “Us” stands for the people who were praised, and it is the object form of “we”.",
          whyNot:
            "“Teacher” is the subject, because the teacher gave the praise, and “Our” is the determiner that goes with it. “Praised” is the verb.",
        },
      ),
      buildWordClassQuestion(
        "Lucy hugged her brother tightly.",
        "object",
        "brother",
        ["Lucy", "hugged", "tightly"],
        {
          whyRight:
            "The object receives the action. Ask “Lucy hugged whom?” and you find her brother.",
          whyNot:
            "“Lucy” is the subject, because she gave the hug. “Hugged” is the verb. “Tightly” is an adverb that tells us how she did it.",
        },
      ),
      buildWordClassQuestion(
        "The farmer fed the pigs early.",
        "object",
        "pigs",
        ["farmer", "fed", "early"],
        {
          whyRight:
            "The object receives the action. The pigs were given the food, so the feeding was done to them.",
          whyNot:
            "“Farmer” is the subject, because the farmer did the feeding. “Fed” is the verb, the past tense of “feed”. “Early” is an adverb that tells us when.",
        },
      ),
      buildWordClassQuestion(
        "Mia called him yesterday.",
        "object",
        "him",
        ["Mia", "called", "yesterday"],
        {
          whyRight:
            "The object receives the action. “Him” is the person who was called, and it is the object form of “he”.",
          whyNot:
            "“Mia” is the subject, because she made the call. “Called” is the verb. “Yesterday” is an adverb of time, telling us when it happened.",
        },
      ),
    ],
  },
};
