import type { AnswerExplanation } from "./answer-explanations.js";
import {
  buildNumberDistractors,
  defineComputingGame,
  pickOne,
  pickWholeNumber,
  shuffleValues,
  type CodeBlock,
  type ComputingDifficulty,
  type ComputingQuestion,
  type ItemColour,
  type ItemShape,
  type PhotoFrameScene,
  type PhotoSubject,
  type ShapeLayer,
} from "./computing-scenes.js";

const questionsPerBatch = 6;

const buildBatch = (
  buildQuestion: () => ComputingQuestion | undefined,
): ComputingQuestion[] => {
  const batch: ComputingQuestion[] = [];
  let attemptsLeft = questionsPerBatch * 40;
  while (batch.length < questionsPerBatch && attemptsLeft > 0) {
    attemptsLeft--;
    const question = buildQuestion();
    if (question !== undefined) {
      batch.push(question);
    }
  }
  return batch;
};

const listOtherValues = (values: readonly string[], answer: string): string[] =>
  [...new Set(values)].filter((value) => value !== answer);

const wordList = new Intl.ListFormat("en-GB", { type: "conjunction" });

const joinWords = (words: readonly string[]): string => wordList.format(words);

const capitalise = (text: string): string =>
  `${text.charAt(0).toUpperCase()}${text.slice(1)}`;

const teamUpOnline = defineComputingGame({
  gameType: "team-up-online",
  title: "Team Up Online",
  skillId: "computing.online-collaboration",
  instruction: "Choose the best way to work together online.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Sam left a note on the side of your shared document. What is this called?",
        scene: {
          kind: "tablet-screen",
          title: "Volcano project",
          screen: {
            app: "document",
            lines: ["Volcanoes erupt when...", "Sam: Add a picture here?"],
          },
        },
        answer: "A comment",
        distractors: ["A pop-up", "An advert", "A password", "A search"],
        hint: "It is a note that lets someone suggest a change without editing the work.",
        whyRight:
          "A comment sits beside the work, so everyone can read the suggestion without the words themselves being changed. The writer can then decide whether to use it.",
        whyNot:
          "A pop-up is a window that appears on top of the screen, and an advert tries to sell you something. A password unlocks an account, and a search is how you look for information.",
      },
      {
        ask: "Your paragraph was deleted by mistake. What can bring an older copy back?",
        scene: {
          kind: "tablet-screen",
          title: "Volcano project",
          screen: {
            app: "document",
            lines: ["Volcanoes erupt when...", "(your part is gone)"],
          },
        },
        answer: "Version history",
        distractors: [
          "A new password",
          "Printing it",
          "Turning it off",
          "Closing the tab",
        ],
        hint: "Shared documents remember every saved change over time.",
        whyRight:
          "A shared document saves copies of itself as people work. Version history lists those older copies, so you can open the one from before the mistake and restore it.",
        whyNot:
          "A new password only changes how you sign in. Printing would copy the page as it is now, without your part, and turning the computer off or closing the tab does not bring any words back.",
      },
      {
        ask: "Which reply to Mia is the most respectful?",
        scene: {
          kind: "tablet-screen",
          title: "Group chat",
          screen: {
            app: "chat",
            messages: [
              { from: "Mia", text: "Idea: a rainforest poster?" },
              { from: "Leo", text: "Hmm, not sure." },
            ],
          },
        },
        answer: "Nice idea! Can we add maps?",
        distractors: [
          "That is a rubbish idea",
          "Just ignore Mia",
          "Delete her work",
          "Nobody asked you",
        ],
        whyRight:
          "This reply says something good about Mia's idea and then builds on it with a suggestion. She feels listened to, and the group ends up with an even better plan.",
        whyNot:
          "Calling an idea rubbish or telling Mia nobody asked her is hurtful. Ignoring her leaves her out, and deleting her work is unfair, so none of these would help the group work well together.",
      },
      {
        ask: "You want to send your teacher a file with a short message. What is best?",
        scene: {
          kind: "tablet-screen",
          title: "New email",
          screen: {
            app: "email",
            lines: [
              "To: teacher@school.example",
              "Subject: My homework",
              "File: river-report",
            ],
          },
        },
        answer: "An email with an attachment",
        distractors: [
          "A video call",
          "A printed poster",
          "A pop-up message",
          "A search engine",
        ],
        whyRight:
          "An email can carry a written message and a file together. The attached file travels with the email, so your teacher can read your note and then open the report.",
        whyNot:
          "A video call is for talking live, and a poster is on paper, so it cannot carry a computer file. A pop-up is a small window on a screen, and a search engine finds web pages.",
      },
      {
        ask: "Which part of an email tells you what it is about?",
        scene: {
          kind: "tablet-screen",
          title: "Inbox",
          screen: {
            app: "email",
            lines: [
              "From: ali@school.example",
              "Subject: Science club",
              "See you on Friday!",
            ],
          },
        },
        answer: "The subject",
        distractors: [
          "The From line",
          "The sign-off",
          "The date",
          "The attachment",
        ],
        whyRight:
          "The subject is a short title for the message. Here it says Science club, so the reader knows the topic before even opening the email.",
        whyNot:
          "The From line tells you who sent it, and the date tells you when. The sign-off is the ending, and an attachment is a file sent with it, so these do not sum up the topic.",
      },
      {
        ask: "Your group needs a quick back-and-forth chat right now. What is best?",
        scene: {
          kind: "tablet-screen",
          title: "Group chat",
          screen: {
            app: "chat",
            messages: [
              { from: "Zara", text: "Who is doing the title?" },
              { from: "Ben", text: "Me! Then you do pictures?" },
            ],
          },
        },
        answer: "A chat message",
        distractors: [
          "A posted letter",
          "A printed poster",
          "A long report",
          "A paper notice",
        ],
        hint: "Which one sends and replies in seconds?",
        whyRight:
          "Chat messages arrive in seconds, so people can ask and answer straight away. That suits quick decisions, such as who is doing the title.",
        whyNot:
          "A letter takes days to arrive, and a long report takes a long time to write and read. A poster or a paper notice gives information to people but does not let them reply quickly.",
      },
      {
        ask: "On a video call, someone else is talking. What is polite?",
        scene: {
          kind: "tablet-screen",
          title: "Video call",
          screen: {
            app: "video",
            lines: ["Group call: 4 people", "Kai is talking..."],
          },
        },
        answer: "Mute your microphone",
        distractors: [
          "Talk over them",
          "Play loud music",
          "Leave without a word",
          "Make silly noises",
        ],
        whyRight:
          "Your microphone picks up every little sound around you. Muting it lets everyone hear Kai clearly, and you can switch it back on when it is your turn.",
        whyNot:
          "Talking over Kai, playing music or making silly noises would all make it hard to hear. Leaving without a word could seem rude and might make the others think something had gone wrong.",
      },
      {
        ask: "Your camera shows your bedroom on a call. What helps keep things private?",
        scene: {
          kind: "tablet-screen",
          title: "Video call",
          screen: {
            app: "video",
            lines: ["Camera on", "Your room is showing"],
          },
        },
        answer: "Blur the background",
        distractors: [
          "Show your address",
          "Film the whole house",
          "Share your password",
          "Hold up your post",
        ],
        whyRight:
          "A camera shows whatever is behind you, and that can give away details about your home. Blurring hides the background while your face stays clear.",
        whyNot:
          "Your address and password should stay private, and filming the whole house would show far more than one room. Post often has your name and address printed on it, so holding it up gives them away too.",
      },
      {
        ask: "Two of you type in the same shared document at once. What happens?",
        scene: {
          kind: "tablet-screen",
          title: "Shared document",
          screen: {
            app: "document",
            lines: [
              "Mia is typing...",
              "Leo is typing...",
              "Our trip to the zoo",
            ],
          },
        },
        answer: "Both changes appear",
        distractors: [
          "The document is deleted",
          "Nobody can type",
          "It prints twice",
          "The computer turns off",
        ],
        whyRight:
          "A shared document is stored online, and everybody's changes are sent to it as they type. That is why Mia and Leo can work together and both see the new words.",
        whyNot:
          "Shared documents are designed for several people, so nobody is locked out and nothing is deleted. Typing together does not start the printer or turn the computer off either.",
      },
      {
        ask: "You think Ana's paragraph should go. What should you do first?",
        scene: {
          kind: "tablet-screen",
          title: "Shared document",
          screen: {
            app: "document",
            lines: ["Ana: Rivers flow to sea", "You: Rivers start high up"],
          },
        },
        answer: "Ask Ana in a comment",
        distractors: [
          "Delete it quietly",
          "Rewrite all of it",
          "Tell everyone she is wrong",
          "Close the document",
        ],
        hint: "Good team-mates talk before changing someone else's work.",
        whyRight:
          "Ana wrote that paragraph, so it is fair to talk to her before anything changes. A comment lets you explain your reason, and she may have a good reason for keeping it.",
        whyNot:
          "Deleting it quietly or rewriting all of it changes her work without asking. Telling everyone she is wrong could embarrass her, and closing the document does not solve anything.",
      },
      {
        ask: "Why is a shared online document good for group work?",
        scene: {
          kind: "tablet-screen",
          title: "Shared document",
          screen: {
            app: "document",
            lines: ["Shared with: 4 people", "Our class newspaper"],
          },
        },
        answer: "Everyone works on one copy",
        distractors: [
          "It writes the work for you",
          "Only one person can see it",
          "It works with no internet",
          "It never needs checking",
        ],
        whyRight:
          "There is only one version, stored online, and the whole group can open it. Nobody has to send copies around or work out which one is the newest.",
        whyNot:
          "The document does not write itself, and the work still needs checking. A shared document is for more than one person, and it needs the internet to share everyone's changes.",
      },
      {
        ask: "Someone adds a rude comment to your group's shared work. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Shared document",
          screen: {
            app: "document",
            lines: ["Our class newspaper", "Comment: This is dumb"],
          },
        },
        answer: "Tell your teacher",
        distractors: [
          "Write a ruder reply",
          "Delete everyone's work",
          "Keep it to yourself",
          "Copy it everywhere",
        ],
        whyRight:
          "Your teacher can find out who wrote it, deal with it fairly and help the group feel safe. Reporting it is not telling tales, because rude comments can hurt people.",
        whyNot:
          "A ruder reply would make things worse, and deleting everyone's work punishes the group. Keeping it to yourself means nobody can help, and copying it lets the unkind words spread.",
      },
    ],
  },
});

const buildPhotoScene = (
  subject: PhotoSubject,
  shot: PhotoFrameScene["shot"],
  changes: Partial<PhotoFrameScene> = {},
): PhotoFrameScene => ({
  kind: "photo-frame",
  subject,
  orientation: "landscape",
  light: "good",
  focus: "sharp",
  tilt: "level",
  shot,
  ...changes,
});

const videoDirector = defineComputingGame({
  gameType: "video-director",
  title: "Video Director",
  skillId: "computing.video-production",
  instruction: "Look through the camera and make the best choice.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "What type of shot is this?",
        scene: buildPhotoScene("mountain", "wide"),
        answer: "Wide shot",
        distractors: ["Close-up", "Medium shot", "Upside-down shot"],
        hint: "Can you see the whole place, or just a small part?",
        whyRight:
          "A wide shot is filmed from far away, so it takes in the whole scene. Here you can see the whole mountain and the space around it.",
        whyNot:
          "A close-up would fill the frame with one small part, and a medium shot would show only some of the scene. An upside-down shot describes a camera turned over, and this one is the right way up.",
      },
      {
        ask: "What type of shot is this?",
        scene: buildPhotoScene("flower", "close-up"),
        answer: "Close-up",
        distractors: ["Wide shot", "Medium shot", "Upside-down shot"],
        hint: "How near is the camera to the subject?",
        whyRight:
          "In a close-up the subject fills most of the frame, so you can see small details. Here the flower takes up nearly all of the picture.",
        whyNot:
          "A wide shot would show the whole garden with the flower looking tiny, and a medium shot would leave more space around it. The picture is the right way up, so it is not upside down.",
      },
      {
        ask: "What type of shot is this?",
        scene: buildPhotoScene("friends", "medium"),
        answer: "Medium shot",
        distractors: ["Wide shot", "Close-up", "Upside-down shot"],
        hint: "Not the whole scene, and not just one face.",
        whyRight:
          "A medium shot sits between the other two. It is near enough to see the friends clearly, but far enough away to show some of what is around them.",
        whyNot:
          "A wide shot would make the friends small in a big scene, and a close-up would show just a face. The friends are the right way up, so it is not an upside-down shot.",
      },
      {
        ask: "Which shot best shows how a character is feeling?",
        scene: buildPhotoScene("friends", "close-up"),
        answer: "Close-up",
        distractors: ["Wide shot", "A shot of the sky", "A black screen"],
        hint: "Feelings show on faces. How near should the camera be?",
        whyRight:
          "Feelings show in tiny movements of the eyes and mouth. A close-up fills the screen with the face, so viewers can notice them.",
        whyNot:
          "In a wide shot the face is too small to read. A shot of the sky does not show the character at all, and a black screen shows nothing.",
      },
      {
        ask: "Which shot best shows where your story takes place?",
        scene: buildPhotoScene("house", "wide"),
        answer: "Wide shot",
        distractors: ["Close-up", "A shot of a shoe", "A black screen"],
        whyRight:
          "A wide shot shows the whole setting, such as the house and everything around it. Films often begin with one so that viewers know where they are.",
        whyNot:
          "A close-up shows one detail and hides the rest of the place. A shoe tells you very little about where you are, and a black screen tells you nothing.",
      },
      {
        ask: "What is a storyboard for?",
        scene: buildPhotoScene("cat", "medium"),
        answer: "Planning shots in order",
        distractors: [
          "Charging the camera",
          "Deleting clips",
          "Making it louder",
        ],
        whyRight:
          "A storyboard is a set of quick sketches, one for each shot, placed in the order they will appear. It helps the team know what to film before they begin.",
        whyNot:
          "Charging the camera is done with a power lead. Deleting clips and making the sound louder are editing jobs that happen after filming, but a storyboard is made before it.",
      },
      {
        ask: "Your clip has a boring bit at the very start. Which edit removes it?",
        scene: buildPhotoScene("tree", "medium"),
        answer: "Trim",
        distractors: ["Duplicate", "Rotate", "Add music"],
        hint: "This edit cuts away the ends of a clip.",
        whyRight:
          "Trimming shortens a clip by cutting from its start or its end. The dull opening goes and the good part stays.",
        whyNot:
          "Duplicate makes a second copy, so you would have the boring bit twice. Rotate turns the picture round, and adding music changes the sound but leaves the clip just as long.",
      },
      {
        ask: "Which editing tool cuts one clip into two pieces?",
        scene: buildPhotoScene("cat", "close-up"),
        answer: "Split",
        distractors: ["Mute", "Undo", "Zoom"],
        whyRight:
          "Split cuts a clip at the point you choose, so one clip becomes two. You can then move them apart or put something in between.",
        whyNot:
          "Mute turns the sound off, and Undo takes back your last change. Zoom makes things look bigger or closer, so none of these cuts the clip.",
      },
      {
        ask: "This shot came out wobbly and blurry. What would help?",
        scene: buildPhotoScene("cat", "medium", { focus: "blurry" }),
        answer: "Hold the camera steady",
        distractors: [
          "Shake the camera more",
          "Film in the dark",
          "Cover the lens",
        ],
        whyRight:
          "If the camera moves while it is filming, the picture smears and wobbles. Using two hands, leaning on something or using a tripod keeps it still.",
        whyNot:
          "Shaking it more would add even more wobble. Filming in the dark makes a picture harder to see, and covering the lens stops the camera from seeing anything.",
      },
      {
        ask: "This clip is far too dark. What would help most?",
        scene: buildPhotoScene("house", "wide", { light: "dark" }),
        answer: "Film somewhere brighter",
        distractors: [
          "Turn the lights off",
          "Film at midnight",
          "Cover the lens",
        ],
        whyRight:
          "A camera needs light to make a clear picture. Moving somewhere brighter lets more light into the lens, so the details show up.",
        whyNot:
          "Turning the lights off or filming at midnight would give the camera even less light. Covering the lens would block the light completely and leave a black picture.",
      },
      {
        ask: "What is wrong with this shot?",
        scene: buildPhotoScene("tree", "medium", { tilt: "crooked" }),
        answer: "It is tilted",
        distractors: ["It is too dark", "It is blurry", "It is a close-up"],
        hint: "Look at the edges of the picture. Are they straight?",
        whyRight:
          "The tree leans to one side because the camera was not held level. Lining it up with something flat, such as the ground, would straighten the shot.",
        whyNot:
          "The light is good, so it is not too dark, and the edges are sharp, so it is not blurry. It is a medium shot rather than a close-up, because you can see space around the tree.",
      },
      {
        ask: "Most video screens are wide. How should you hold the camera?",
        scene: buildPhotoScene("mountain", "wide"),
        answer: "Sideways, in landscape",
        distractors: [
          "Upright, in portrait",
          "Upside down",
          "Facing the floor",
        ],
        whyRight:
          "Landscape means wider than it is tall, which is the same shape as most video screens. Turning the camera sideways lets your video fill the whole screen.",
        whyNot:
          "Portrait is tall and thin, so it leaves empty strips down each side of a wide screen. Upside down turns the picture over, and facing the floor would film your feet instead of the scene.",
      },
      {
        ask: "Which step comes after filming all your clips?",
        scene: buildPhotoScene("friends", "wide"),
        answer: "Editing the clips",
        distractors: [
          "Writing the storyboard",
          "Choosing the idea",
          "Planning the shots",
        ],
        whyRight:
          "Once you have all the clips, you can choose the best, trim them and join them in order. Editing needs filmed clips to work on, so it has to come afterwards.",
        whyNot:
          "Choosing the idea, planning the shots and drawing the storyboard are all planning jobs. They come before filming, so that everyone knows what needs to be recorded.",
      },
    ],
  },
});

const ledLetters = ["Y", "N", "H", "S", "A", "B", "C", "X"] as const;

const sensorRules = [
  { sensor: "temperature", smallest: 12, largest: 28, describe: "degrees" },
  { sensor: "light", smallest: 25, largest: 75, describe: "light level" },
] as const;

const buildButtonQuestion = (random: () => number): ComputingQuestion => {
  const [shownWhenPressed, shownOtherwise, ...spareLetters] = shuffleValues(
    ledLetters,
    random,
  );
  const isPressed = random() < 0.5;
  const answer = isPressed ? shownWhenPressed : shownOtherwise;
  return {
    ask: isPressed
      ? "Button A is pressed. What does the board show?"
      : "Nobody presses button A. What does the board show?",
    scene: {
      kind: "code-stack",
      blocks: [
        { text: "When started", category: "event" },
        { text: "Forever", category: "control" },
        { text: "If button A pressed", category: "control", depth: 1 },
        { text: `Show ${shownWhenPressed}`, category: "looks", depth: 2 },
        { text: "Else", category: "control", depth: 1 },
        { text: `Show ${shownOtherwise}`, category: "looks", depth: 2 },
      ],
      gadget: { kind: "led-board", shows: "?" },
    },
    answer,
    distractors: listOtherValues(
      [shownWhenPressed, shownOtherwise, ...spareLetters.slice(0, 2)],
      answer,
    ),
    hint: "Is the condition true? If it is, run the blocks under If. If not, run the blocks under Else.",
    whyRight: isPressed
      ? `Button A is pressed, so the condition is true. The program runs the block under If, which shows ${shownWhenPressed}.`
      : `Button A is not pressed, so the condition is false. The program skips the block under If and runs the one under Else, which shows ${shownOtherwise}.`,
    whyNot: `${isPressed ? `${shownOtherwise} is under Else, so it only shows when the button is not pressed` : `${shownWhenPressed} is under If, so it only shows when the button is pressed`}. No block in this program shows ${spareLetters[0]} or ${spareLetters[1]}, so the board can never display them.`,
  };
};

const buildSensorReadingQuestion = (
  random: () => number,
): ComputingQuestion => {
  const rule = pickOne(sensorRules, random);
  const threshold = pickWholeNumber(rule.smallest, rule.largest, random);
  const isAbove = random() < 0.5;
  const comparison = isAbove ? ">" : "<";
  const gap = pickWholeNumber(1, 9, random);
  const reading = random() < 0.5 ? threshold + gap : threshold - gap;
  const isTrue = isAbove ? reading > threshold : reading < threshold;
  const [shownWhenTrue, shownOtherwise, ...spareLetters] = shuffleValues(
    ledLetters,
    random,
  );
  const answer = isTrue ? shownWhenTrue : shownOtherwise;
  const readingText =
    rule.sensor === "temperature"
      ? `It is ${String(reading)} degrees.`
      : `The light level is ${String(reading)}.`;
  return {
    ask: `${readingText} What does the board show?`,
    scene: {
      kind: "code-stack",
      blocks: [
        { text: "When started", category: "event" },
        { text: "Forever", category: "control" },
        {
          text: `If ${rule.sensor} ${comparison} ${String(threshold)}`,
          category: "control",
          depth: 1,
        },
        { text: `Show ${shownWhenTrue}`, category: "looks", depth: 2 },
        { text: "Else", category: "control", depth: 1 },
        { text: `Show ${shownOtherwise}`, category: "looks", depth: 2 },
      ],
      gadget: { kind: "led-board", shows: "?" },
    },
    answer,
    distractors: listOtherValues(
      [shownWhenTrue, shownOtherwise, ...spareLetters.slice(0, 2)],
      answer,
    ),
    hint: "Compare the reading with the number in the If block. Is it bigger or smaller?",
    whyRight: `The symbol ${comparison} means ${isAbove ? "greater" : "less"} than. ${String(reading)} ${isTrue ? "is" : "is not"} ${isAbove ? "greater" : "less"} than ${String(threshold)}, so the condition is ${isTrue ? "true" : "false"} and the program runs the block under ${isTrue ? "If" : "Else"}, which shows ${answer}.`,
    whyNot: `${isTrue ? `${shownOtherwise} is under Else, so it only shows when the condition is false` : `${shownWhenTrue} is under If, so it only shows when the condition is true`}. No block in this program shows ${spareLetters[0]} or ${spareLetters[1]}, so the board can never display them.`,
  };
};

const missingConditionJobs = [
  {
    goal: "The lamp should turn on when it gets dark.",
    answer: "light < 30",
    distractors: ["light > 30", "temperature > 30", "sound > 30"],
    whyRight:
      "Dark means there is not much light, so the light sensor gives a low reading. The symbol < means less than, so the lamp turns on when the reading drops below 30.",
    whyNot:
      "The condition light > 30 is true when it is bright, so the lamp would be on in the daytime. Temperature measures heat and sound measures noise, and neither of those tells the program that it is dark.",
  },
  {
    goal: "The lamp should turn on when it gets hot.",
    answer: "temperature > 25",
    distractors: ["temperature < 25", "light > 25", "light < 25"],
    whyRight:
      "Hot means a high temperature. The symbol > means greater than, so the lamp turns on when the reading goes above 25 degrees.",
    whyNot:
      "The condition temperature < 25 is true when it is cooler, so the lamp would work the wrong way round. The two light conditions measure how bright it is, and a bright day can still be cold.",
  },
  {
    goal: "The lamp should turn on when it gets cold.",
    answer: "temperature < 5",
    distractors: ["temperature > 5", "light < 5", "sound > 5"],
    whyRight:
      "Cold means a low temperature. The symbol < means less than, so the lamp turns on when the reading falls below 5 degrees.",
    whyNot:
      "The condition temperature > 5 is true when it is warmer, so the lamp would work the wrong way round. Light measures how bright it is and sound measures how loud it is, so neither can tell that it is cold.",
  },
  {
    goal: "The lamp should turn on when the room is noisy.",
    answer: "sound > 70",
    distractors: ["sound < 70", "light > 70", "temperature > 70"],
    whyRight:
      "A noisy room gives the sound sensor a high reading. The symbol > means greater than, so the lamp turns on when the reading goes above 70.",
    whyNot:
      "The condition sound < 70 is true when the room is quieter, so the lamp would work the wrong way round. Light measures brightness and temperature measures heat, so neither of them can tell how noisy it is.",
  },
  {
    goal: "The lamp should turn on while button B is pressed.",
    answer: "button B pressed",
    distractors: ["button A pressed", "light < 50", "temperature > 20"],
    whyRight:
      "The goal is about button B, so the program has to check that button. The condition is true while it is held down, and false as soon as it is let go.",
    whyNot:
      "Button A is a different button, so pressing B would do nothing. The light and temperature conditions use sensors, so the lamp would react to the room instead of to your finger.",
  },
] as const;

const buildMissingConditionQuestion = (
  random: () => number,
): ComputingQuestion => {
  const job = pickOne(missingConditionJobs, random);
  return {
    ask: `${job.goal} Which condition is missing?`,
    scene: {
      kind: "code-stack",
      blocks: [
        { text: "When started", category: "event" },
        { text: "Forever", category: "control" },
        {
          text: "If ???",
          category: "control",
          depth: 1,
          isHighlighted: true,
        },
        { text: "Lamp on", category: "looks", depth: 2 },
        { text: "Else", category: "control", depth: 1 },
        { text: "Lamp off", category: "looks", depth: 2 },
      ],
      gadget: { kind: "lamp", isOn: false },
    },
    answer: job.answer,
    distractors: [...job.distractors],
    hint: "Which sensor notices this, and should the reading be bigger or smaller?",
    whyRight: job.whyRight,
    whyNot: job.whyNot,
  };
};

const buildNestedSelectionQuestion = (
  random: () => number,
): ComputingQuestion => {
  const [shownWhenWarm, shownWhenCool, shownOtherwise, spareLetter] =
    shuffleValues(ledLetters, random);
  const threshold = pickWholeNumber(15, 25, random);
  const gap = pickWholeNumber(1, 8, random);
  const temperature = random() < 0.5 ? threshold + gap : threshold - gap;
  const isPressed = random() < 0.65;
  const isWarm = temperature > threshold;
  const shownWhenPressed = isWarm ? shownWhenWarm : shownWhenCool;
  const answer = isPressed ? shownWhenPressed : shownOtherwise;
  const pressedText = isPressed ? "is pressed" : "is not pressed";
  const warmReason = `${shownWhenWarm} needs the button pressed and more than ${String(threshold)} degrees`;
  const coolReason = `${shownWhenCool} needs the button pressed and ${String(threshold)} degrees or less`;
  const otherwiseReason = `${shownOtherwise} only shows when the button is not pressed`;
  const wrongReasons = isPressed
    ? [isWarm ? coolReason : warmReason, otherwiseReason]
    : [warmReason, coolReason];
  return {
    ask: `Button A ${pressedText} and it is ${String(temperature)} degrees. What does the board show?`,
    scene: {
      kind: "code-stack",
      blocks: [
        { text: "If button A pressed", category: "control" },
        {
          text: `If temperature > ${String(threshold)}`,
          category: "control",
          depth: 1,
        },
        { text: `Show ${shownWhenWarm}`, category: "looks", depth: 2 },
        { text: "Else", category: "control", depth: 1 },
        { text: `Show ${shownWhenCool}`, category: "looks", depth: 2 },
        { text: "Else", category: "control" },
        { text: `Show ${shownOtherwise}`, category: "looks", depth: 1 },
      ],
      gadget: { kind: "led-board", shows: "?" },
    },
    answer,
    distractors: listOtherValues(
      [shownWhenWarm, shownWhenCool, shownOtherwise, spareLetter],
      answer,
    ),
    hint: "Check the outside If first. Only look inside it if button A is pressed.",
    whyRight: isPressed
      ? `Button A is pressed, so the program goes inside the outer If. ${String(temperature)} is ${isWarm ? "" : "not "}greater than ${String(threshold)}, so the inner condition is ${isWarm ? "true" : "false"} and ${isWarm ? "its If block" : "the inner Else"} shows ${answer}.`
      : `Button A is not pressed, so the outer condition is false. The program jumps to the last Else and shows ${shownOtherwise}, without checking the temperature at all.`,
    whyNot: `${wrongReasons.map((reason) => `${reason}.`).join(" ")} No block in this program shows ${spareLetter}, so the board can never display it.`,
  };
};

const buildIfThisThenThatQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  if (difficulty === 1) {
    return buildButtonQuestion(random);
  }
  if (difficulty === 2) {
    return random() < 0.6
      ? buildSensorReadingQuestion(random)
      : buildMissingConditionQuestion(random);
  }
  return random() < 0.7
    ? buildNestedSelectionQuestion(random)
    : buildMissingConditionQuestion(random);
};

const ifThisThenThat = defineComputingGame({
  gameType: "if-this-then-that",
  title: "If This, Then That",
  skillId: "computing.selection-physical-computing",
  instruction: "What will the gadget do?",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildIfThisThenThatQuestion(difficulty, random),
      ),
  },
});

interface PupilRecord {
  name: string;
  age: number;
  pet: string;
  height: number;
}

const pupilNames = [
  "Amir",
  "Bella",
  "Chen",
  "Dara",
  "Ella",
  "Finn",
  "Grace",
  "Hari",
  "Isla",
  "Jack",
  "Kemi",
  "Leo",
  "Maya",
  "Noah",
  "Priya",
] as const;

const pupilPets = ["Cat", "Dog", "Fish", "Rabbit", "Hamster"] as const;

const databaseHeader = ["Name", "Age", "Pet", "Height cm"];
const countChoices = ["0", "1", "2", "3", "4"];
const recordCount = 4;
const placeWords = ["first", "second", "third", "last"] as const;

const buildPupilRecords = (random: () => number): PupilRecord[] => {
  const names = shuffleValues(pupilNames, random).slice(0, recordCount);
  const heights = shuffleValues(
    Array.from({ length: 26 }, (_, index) => 125 + index),
    random,
  );
  return names.map((name, index) => ({
    name,
    age: pickWholeNumber(9, 11, random),
    pet: pickOne(pupilPets, random),
    height: heights[index],
  }));
};

const buildDatabaseScene = (records: readonly PupilRecord[]) => ({
  kind: "tablet-screen" as const,
  title: "Class database",
  screen: {
    app: "table" as const,
    rows: [
      databaseHeader,
      ...records.map(({ name, age, pet, height }) => [
        name,
        String(age),
        pet,
        String(height),
      ]),
    ],
  },
});

const listNamesExcept = (
  records: readonly PupilRecord[],
  answer: string,
): string[] =>
  records.map(({ name }) => name).filter((name) => name !== answer);

const describePet = ({ pet }: PupilRecord): string => `a ${pet.toLowerCase()}`;

const listOtherRecords = (
  records: readonly PupilRecord[],
  match: PupilRecord,
): PupilRecord[] => records.filter((record) => record !== match);

const explainOrder = (
  sorted: readonly PupilRecord[],
  match: PupilRecord,
  orderedBy: string,
  describeRecord: (record: PupilRecord) => string,
): AnswerExplanation => ({
  whyRight: `Sorting puts whole records in order by one field. ${orderedBy}, the order is ${joinWords(sorted.map(describeRecord))}, so ${match.name} is ${placeWords[sorted.indexOf(match)]}.`,
  whyNot: `${capitalise(
    joinWords(
      listOtherRecords(sorted, match).map(
        (record) =>
          `${record.name} comes ${placeWords[sorted.indexOf(record)]}`,
      ),
    ),
  )}. It is easy to pick one of them by reading the table in the order it is shown or by sorting it the other way round.`,
});

const explainHeightOrder = (
  sorted: readonly PupilRecord[],
  match: PupilRecord,
  order: string,
): AnswerExplanation =>
  explainOrder(
    sorted,
    match,
    `With the ${order}`,
    ({ name, height }) => `${name} (${String(height)} cm)`,
  );

const explainCount = (
  records: readonly PupilRecord[],
  matches: readonly PupilRecord[],
  matchRule: string,
): AnswerExplanation => {
  const count = matches.length;
  const matchingNames = joinWords(matches.map(({ name }) => name));
  return {
    whyRight:
      count === 0
        ? `Check each record in turn. None of the ${String(records.length)} records has ${matchRule}, so the count is 0.`
        : `Check each record in turn. The ${count === 1 ? "only record" : "records"} with ${matchRule} ${count === 1 ? "is" : "are"} ${matchingNames}, so the count is ${String(count)}.`,
    whyNot:
      count === 0
        ? "Any number above 0 counts a record that does not match, perhaps from reading a different column. A search can find nothing, and 0 is a proper answer when that happens."
        : `${count === records.length ? "A smaller number leaves out a record that matches, and every record matches here." : "A smaller number leaves out a record that matches, and a bigger one counts a record that does not."} Reading down one column, a row at a time, helps you to count each record once.`,
  };
};

const buildNameAnswer = (
  ask: string,
  records: readonly PupilRecord[],
  match: PupilRecord | undefined,
  hint: string,
  explain: (match: PupilRecord) => AnswerExplanation,
): ComputingQuestion | undefined =>
  match === undefined
    ? undefined
    : {
        ask,
        scene: buildDatabaseScene(records),
        answer: match.name,
        distractors: listNamesExcept(records, match.name),
        hint,
        ...explain(match),
      };

const buildCountAnswer = (
  ask: string,
  records: readonly PupilRecord[],
  matches: readonly PupilRecord[],
  matchRule: string,
  hint: string,
): ComputingQuestion => ({
  ask,
  scene: buildDatabaseScene(records),
  answer: String(matches.length),
  distractors: listOtherValues(countChoices, String(matches.length)),
  hint,
  ...explainCount(records, matches, matchRule),
});

const findOnlyMatch = (
  records: readonly PupilRecord[],
  isMatch: (record: PupilRecord) => boolean,
): PupilRecord | undefined => {
  const matches = records.filter(isMatch);
  return matches.length === 1 ? matches[0] : undefined;
};

const buildSortedByHeight = (
  records: readonly PupilRecord[],
  isTallestFirst: boolean,
): PupilRecord[] =>
  records.toSorted((first, second) =>
    isTallestFirst
      ? second.height - first.height
      : first.height - second.height,
  );

const buildDatabaseDifficultyOne = (
  records: readonly PupilRecord[],
  random: () => number,
): ComputingQuestion | undefined => {
  const style = pickWholeNumber(0, 2, random);
  if (style === 0) {
    return {
      ask: "How many records are in this table?",
      scene: buildDatabaseScene(records),
      answer: String(records.length),
      distractors: ["2", "3", "5", "6"],
      hint: "Each pupil is one record. The top row only names the fields.",
      whyRight: `A record is all the information about one pupil, and it fills one row. There is a row each for ${joinWords(records.map(({ name }) => name))}, which makes ${String(records.length)} records.`,
      whyNot:
        "Counting the top row as well would give 5, but that row holds the field names and is not about a pupil. Answers of 2 or 3 miss some of the pupils, and 6 is more rows than the table has.",
    };
  }
  if (style === 1) {
    return {
      ask: "Each record has the same fields. How many fields are there?",
      scene: buildDatabaseScene(records),
      answer: String(databaseHeader.length),
      distractors: ["1", "2", "3", "5"],
      hint: "Fields are the headings along the top row.",
      whyRight:
        "A field is one kind of information kept about everybody. The headings along the top name them: Name, Age, Pet and Height, which makes 4 fields.",
      whyNot:
        "Answers of 1, 2 or 3 leave out some of the headings. Answering 5 may come from counting the rows, but rows are the records, and the fields are the columns that go across the table.",
    };
  }
  const pet = pickOne(pupilPets, random);
  return buildNameAnswer(
    `Search the Pet field. Who has a ${pet.toLowerCase()}?`,
    records,
    findOnlyMatch(records, (record) => record.pet === pet),
    "Look down the Pet column only.",
    (match) => ({
      whyRight: `Searching the Pet field means checking just that column in every record. The only row with ${pet} in it belongs to ${match.name}.`,
      whyNot: `The Pet field shows that ${joinWords(listOtherRecords(records, match).map((record) => `${record.name} has ${describePet(record)}`))}, so those records do not match the search.`,
    }),
  );
};

const buildDatabaseDifficultyTwo = (
  records: readonly PupilRecord[],
  random: () => number,
): ComputingQuestion | undefined => {
  const style = pickWholeNumber(0, 3, random);
  if (style === 0 || style === 1) {
    const isTallestFirst = style === 1;
    const sorted = buildSortedByHeight(records, isTallestFirst);
    const order = isTallestFirst ? "tallest first" : "shortest first";
    return buildNameAnswer(
      `Sort by Height, ${order}. Who comes first?`,
      records,
      sorted[0],
      "Compare the numbers in the Height column.",
      (match) => explainHeightOrder(sorted, match, order),
    );
  }
  if (style === 2) {
    const pet = pickOne(pupilPets, random);
    const matches = records.filter((record) => record.pet === pet);
    return buildCountAnswer(
      `How many records have ${pet} in the Pet field?`,
      records,
      matches,
      `${pet} in the Pet field`,
      "Go down the Pet column and count each match.",
    );
  }
  const age = pickWholeNumber(9, 11, random);
  const matches = records.filter((record) => record.age === age);
  return buildCountAnswer(
    `How many records have ${String(age)} in the Age field?`,
    records,
    matches,
    `${String(age)} in the Age field`,
    "Go down the Age column and count each match.",
  );
};

const explainFailedSearch = (
  record: PupilRecord,
  wanted: PupilRecord,
): string => {
  if (record.pet === wanted.pet) {
    return `${record.name} has the right pet, but is ${String(record.age)}.`;
  }
  return record.age === wanted.age
    ? `${record.name} is the right age, but has ${describePet(record)}.`
    : `${record.name} is ${String(record.age)} and has ${describePet(record)}, so neither part matches.`;
};

const buildDatabaseDifficultyThree = (
  records: readonly PupilRecord[],
  random: () => number,
): ComputingQuestion | undefined => {
  const style = pickWholeNumber(0, 3, random);
  if (style === 0) {
    const isTallestFirst = random() < 0.5;
    const place = pickWholeNumber(1, recordCount - 1, random);
    const sorted = buildSortedByHeight(records, isTallestFirst);
    const order = isTallestFirst ? "tallest first" : "shortest first";
    return buildNameAnswer(
      `Sort by Height, ${order}. Who comes ${placeWords[place]}?`,
      records,
      sorted[place],
      "Put the heights in order on your fingers, then count along.",
      (match) => explainHeightOrder(sorted, match, order),
    );
  }
  if (style === 1) {
    const isLast = random() < 0.5;
    const sorted = records.toSorted((first, second) =>
      first.name.localeCompare(second.name),
    );
    const match = isLast ? sorted.at(-1) : sorted[1];
    const place = isLast ? "last" : "second";
    return buildNameAnswer(
      `Sort by Name, A to Z. Who comes ${place}?`,
      records,
      match,
      "Alphabetical order goes by the first letter of each name.",
      (chosenMatch) =>
        explainOrder(sorted, chosenMatch, "From A to Z", ({ name }) => name),
    );
  }
  if (style === 2) {
    const chosen = pickOne(records, random);
    return buildNameAnswer(
      `Search for Age ${String(chosen.age)} AND Pet ${chosen.pet}. Who matches?`,
      records,
      findOnlyMatch(
        records,
        (record) => record.age === chosen.age && record.pet === chosen.pet,
      ),
      "A match must pass both checks, not just one.",
      (match) => ({
        whyRight: `AND means that both parts have to be true for the same record. ${match.name} is ${String(chosen.age)} and has ${describePet(chosen)}, and nobody else in the table fits both.`,
        whyNot: listOtherRecords(records, match)
          .map((record) => explainFailedSearch(record, chosen))
          .join(" "),
      }),
    );
  }
  const limit = pickWholeNumber(130, 145, random);
  const matches = records.filter((record) => record.height > limit);
  return buildCountAnswer(
    `How many records have a Height greater than ${String(limit)}?`,
    records,
    matches,
    `a height greater than ${String(limit)} cm`,
    "Greater than means bigger, not equal to.",
  );
};

const buildDatabaseQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  const records = buildPupilRecords(random);
  if (difficulty === 1) {
    return buildDatabaseDifficultyOne(records, random);
  }
  if (difficulty === 2) {
    return buildDatabaseDifficultyTwo(records, random);
  }
  return buildDatabaseDifficultyThree(records, random);
};

const databaseDetective = defineComputingGame({
  gameType: "database-detective",
  title: "Database Detective",
  skillId: "computing.flat-file-databases",
  instruction: "Search, sort or count the records.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildDatabaseQuestion(difficulty, random)),
  },
});

const layerColours: readonly ItemColour[] = [
  "red",
  "blue",
  "green",
  "yellow",
  "purple",
  "orange",
];

const layerShapes: readonly ItemShape[] = [
  "circle",
  "square",
  "triangle",
  "star",
  "heart",
];

const describeLayer = ({ colour, shape }: ShapeLayer): string =>
  `${colour.charAt(0).toUpperCase()}${colour.slice(1)} ${shape}`;

const describeLayerInSentence = (layer: ShapeLayer): string =>
  `the ${describeLayer(layer).toLowerCase()}`;

const buildLayers = (count: number, random: () => number): ShapeLayer[] => {
  const colours = shuffleValues(layerColours, random);
  return shuffleValues(layerShapes, random)
    .slice(0, count)
    .map((shape, index) => ({ shape, colour: colours[index] }));
};

const describeLayerList = (layers: readonly ShapeLayer[]): string =>
  joinWords(layers.map(describeLayerInSentence));

const buildLayerQuestion = (
  ask: string,
  layers: readonly ShapeLayer[],
  answerLayer: ShapeLayer,
  hint: string,
  explanation: AnswerExplanation,
): ComputingQuestion => {
  const names = layers.map(describeLayer);
  const answer = describeLayer(answerLayer);
  return {
    ask,
    scene: { kind: "shape-layers", layers: [...layers] },
    answer,
    distractors: listOtherValues(names, answer),
    hint,
    ...explanation,
  };
};

const buildFrontOrBackQuestion = (
  layers: readonly ShapeLayer[],
  random: () => number,
): ComputingQuestion => {
  const isFront = random() < 0.5;
  const answerLayer = isFront ? layers[layers.length - 1] : layers[0];
  const answerName = describeLayerInSentence(answerLayer);
  const otherLayers = layers.filter((layer) => layer !== answerLayer);
  return buildLayerQuestion(
    isFront
      ? "Which shape is on the top layer, at the front?"
      : "Which shape is on the bottom layer, at the back?",
    layers,
    answerLayer,
    "Look for the shape that covers the others, or the one hidden behind them all.",
    isFront
      ? {
          whyRight: `Layers are stacked like sheets of paper. Nothing is in front of ${answerName}, and every other shape is behind it, so it is on the top layer.`,
          whyNot: `From the back towards the front, the shapes below it are ${describeLayerList(otherLayers)}. Each of those has at least one layer in front of it.`,
        }
      : {
          whyRight: `Layers are stacked like sheets of paper. Every other shape sits in front of ${answerName}, so it is on the bottom layer.`,
          whyNot: `From the back towards the front, the shapes above it are ${describeLayerList(otherLayers)}. Each of those has at least one layer behind it.`,
        },
  );
};

const buildMoveToEndQuestion = (
  layers: readonly ShapeLayer[],
  random: () => number,
): ComputingQuestion => {
  const moved = pickOne(layers, random);
  const others = layers.filter((layer) => layer !== moved);
  const isSentToBack = random() < 0.5;
  const reordered = isSentToBack ? [moved, ...others] : [...others, moved];
  const answerLayer = isSentToBack
    ? reordered[reordered.length - 1]
    : reordered[0];
  const movedName = describeLayerInSentence(moved);
  const answerName = describeLayerInSentence(answerLayer);
  const middleLayers = reordered.slice(1, -1);
  const middleReason = `${capitalise(describeLayerList(middleLayers))} are in the middle, so they are not at either end.`;
  return buildLayerQuestion(
    isSentToBack
      ? `You send ${movedName} to the back. Which shape is now at the front?`
      : `You bring ${movedName} to the front. Which shape is now at the back?`,
    layers,
    answerLayer,
    "Picture the move first, then check the other end of the stack.",
    {
      whyRight: `Only ${movedName} moves, and the others stay in the same order. From back to front, the layers are now ${describeLayerList(reordered)}, so ${answerName} is at the ${isSentToBack ? "front" : "back"}.`,
      whyNot: `${capitalise(movedName)} is the shape you moved, and it is now at the ${isSentToBack ? "back" : "front"}, which is the opposite end. ${middleReason}`,
    },
  );
};

const buildNeighbourLayerQuestion = (
  layers: readonly ShapeLayer[],
  random: () => number,
): ComputingQuestion => {
  const index = pickWholeNumber(0, layers.length - 2, random);
  const chosen = layers[index];
  const inFront = layers[index + 1];
  const chosenName = describeLayerInSentence(chosen);
  const inFrontName = describeLayerInSentence(inFront);
  const layersBehind = layers.slice(0, index);
  const layersFurtherForward = layers.slice(index + 2);
  const describePosition = (
    others: readonly ShapeLayer[],
    position: string,
  ): string =>
    others.length === 0
      ? ""
      : ` ${capitalise(describeLayerList(others))} ${others.length === 1 ? "is" : "are"} ${position}.`;
  return random() < 0.5
    ? buildLayerQuestion(
        `Which shape is on the layer just in front of ${chosenName}?`,
        layers,
        inFront,
        "Find that shape, then look one layer nearer to you.",
        {
          whyRight: `From back to front, the layers are ${describeLayerList(layers)}. The next one after ${chosenName} is ${inFrontName}, so that is the layer just in front.`,
          whyNot: `${capitalise(chosenName)} cannot be in front of itself.${describePosition(layersBehind, "behind it")}${describePosition(layersFurtherForward, "in front of it too, but not the very next layer")}`,
        },
      )
    : buildLayerQuestion(
        `You bring ${chosenName} forward one layer. Which shape is now just behind it?`,
        layers,
        inFront,
        "Bring forward swaps a shape with the one just in front of it.",
        {
          whyRight: `Bringing a shape forward one layer swaps it with the shape just in front. That was ${inFrontName}, so the two change places and ${inFrontName} is now just behind.`,
          whyNot: `${capitalise(chosenName)} is the shape that moved, so it cannot be behind itself.${describePosition(layersBehind, "further back than that")}${describePosition(layersFurtherForward, "still in front of it")}`,
        },
      );
};

const vectorConcepts: readonly ComputingQuestion[] = [
  {
    ask: "Why can a vector drawing be made huge without going blocky?",
    scene: {
      kind: "shape-layers",
      layers: [
        { shape: "circle", colour: "yellow" },
        { shape: "star", colour: "red" },
      ],
    },
    answer: "Shapes, not pixels",
    distractors: [
      "It uses bigger pixels",
      "It has no colours",
      "It is printed first",
    ],
    whyRight:
      "A vector drawing is saved as instructions, such as draw a yellow circle here. The computer redraws the shapes at any size, so their edges always stay smooth.",
    whyNot:
      "Bigger pixels are exactly what make an enlarged picture look blocky. Vector drawings can be full of colour, like this one, and printing does not change how a drawing is stored.",
  },
  {
    ask: "These shapes are grouped. What happens if you drag one of them?",
    scene: {
      kind: "shape-layers",
      layers: [
        { shape: "square", colour: "blue" },
        { shape: "triangle", colour: "green" },
        { shape: "circle", colour: "orange" },
      ],
      isGrouped: true,
    },
    answer: "They all move together",
    distractors: [
      "Only that one moves",
      "They all get deleted",
      "They all change colour",
    ],
    whyRight:
      "Grouping makes the computer treat several shapes as one object. Dragging any part of the group moves the whole of it, and the shapes keep their places beside each other.",
    whyNot:
      "Only one shape would move if they were not grouped. Dragging changes where things are, so it does not delete anything or change any colours.",
  },
  {
    ask: "Which tool joins shapes so they can be moved as one object?",
    scene: {
      kind: "shape-layers",
      layers: [
        { shape: "heart", colour: "purple" },
        { shape: "star", colour: "yellow" },
      ],
    },
    answer: "Group",
    distractors: ["Duplicate", "Delete", "Send to back"],
    whyRight:
      "Group joins the shapes you have selected into one object. You can then move or resize them together, and ungroup them later if you want to change just one.",
    whyNot:
      "Duplicate makes an extra copy, and Delete removes a shape. Send to back only changes which layer a shape is on, so the shapes would still move separately.",
  },
  {
    ask: "You need ten stars exactly the same. Which tool saves time?",
    scene: {
      kind: "shape-layers",
      layers: [
        { shape: "square", colour: "blue" },
        { shape: "star", colour: "yellow" },
      ],
    },
    answer: "Duplicate",
    distractors: ["Group", "Send to back", "Delete"],
    whyRight:
      "Duplicate makes an exact copy, with the same size, shape and colour. You draw one good star and copy it, instead of drawing ten and trying to make them match.",
    whyNot:
      "Group joins shapes together but does not make any more of them. Send to back changes the layer a shape is on, and Delete takes the star away.",
  },
  {
    ask: "Which kind of picture is made of tiny coloured squares?",
    scene: {
      kind: "shape-layers",
      layers: [
        { shape: "triangle", colour: "green" },
        { shape: "circle", colour: "red" },
      ],
    },
    answer: "A paint program picture",
    distractors: ["A vector drawing", "A sound file", "A database"],
    whyRight:
      "The tiny squares are called pixels. A paint program stores a colour for every pixel, which is why the picture looks blocky if you zoom in a long way.",
    whyNot:
      "A vector drawing is made of shapes that the computer redraws, not of pixels. A sound file stores something to listen to, and a database stores records of information.",
  },
];

const vectorLayerCounts: Record<ComputingDifficulty, number> = {
  1: 4,
  2: 4,
  3: 5,
};

const buildVectorQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  const layers = buildLayers(vectorLayerCounts[difficulty], random);
  if (difficulty === 1) {
    return buildFrontOrBackQuestion(layers, random);
  }
  if (difficulty === 2) {
    return random() < 0.7
      ? buildMoveToEndQuestion(layers, random)
      : buildFrontOrBackQuestion(layers, random);
  }
  return random() < 0.6
    ? buildNeighbourLayerQuestion(layers, random)
    : buildMoveToEndQuestion(layers, random);
};

const vectorArtist = defineComputingGame({
  gameType: "vector-artist",
  title: "Vector Artist",
  skillId: "computing.vector-drawing",
  instruction: "Work out which shape goes on which layer.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) => [
      ...Array.from({ length: questionsPerBatch - 1 }, () =>
        buildVectorQuestion(difficulty, random),
      ),
      pickOne(vectorConcepts, random),
    ],
  },
});

const quizItems = [
  {
    question: "capital of France?",
    right: "Paris",
    wrong: ["Rome", "London", "Madrid"],
  },
  {
    question: "capital of Wales?",
    right: "Cardiff",
    wrong: ["Swansea", "Bristol", "Belfast"],
  },
  {
    question: "largest planet?",
    right: "Jupiter",
    wrong: ["Mars", "Earth", "Venus"],
  },
  { question: "legs on a spider?", right: "8", wrong: ["6", "4", "10"] },
  { question: "7 times 8?", right: "56", wrong: ["54", "48", "64"] },
  {
    question: "days in a leap year?",
    right: "366",
    wrong: ["365", "364", "360"],
  },
] as const;

const quizFeedback = [
  { good: "Correct!", bad: "Try again" },
  { good: "Well done!", bad: "Not quite" },
  { good: "Yes!", bad: "Sorry, no" },
] as const;

const buildQuizOpening = (question: string, right: string): CodeBlock[] => [
  { text: `Ask: ${question}`, category: "sensing" },
  { text: `If answer = ${right}`, category: "control" },
];

const buildQuizSayQuestion = (random: () => number): ComputingQuestion => {
  const item = pickOne(quizItems, random);
  const feedback = pickOne(quizFeedback, random);
  const otherFeedback = pickOne(
    quizFeedback.filter((option) => option !== feedback),
    random,
  );
  const isRight = random() < 0.5;
  const typed = isRight ? item.right : pickOne(item.wrong, random);
  const answer = isRight ? feedback.good : feedback.bad;
  return {
    ask: `The player types ${typed}. What does the sprite say?`,
    scene: {
      kind: "code-stack",
      blocks: [
        { text: "When flag clicked", category: "event" },
        ...buildQuizOpening(item.question, item.right),
        { text: `Say ${feedback.good}`, category: "looks", depth: 1 },
        { text: "Else", category: "control" },
        { text: `Say ${feedback.bad}`, category: "looks", depth: 1 },
      ],
    },
    answer,
    distractors: listOtherValues(
      [feedback.good, feedback.bad, otherFeedback.good, "Nothing at all"],
      answer,
    ),
    hint: "Does what the player typed match the answer in the If block?",
    whyRight: `The condition checks whether the answer is ${item.right}. The player typed ${typed}, so it is ${isRight ? "true" : "false"} and the program runs the block under ${isRight ? "If" : "Else"}, which says "${answer}".`,
    whyNot: `The words "${isRight ? feedback.bad : feedback.good}" are in the other branch, which runs when the answer is ${isRight ? "wrong" : "right"}. "${otherFeedback.good}" is not in this program. If and Else cover every answer, so the sprite always says something.`,
  };
};

const buildQuizConditionQuestion = (
  random: () => number,
): ComputingQuestion => {
  const item = pickOne(quizItems, random);
  const feedback = pickOne(quizFeedback, random);
  const [firstWrong, secondWrong] = shuffleValues(item.wrong, random);
  return {
    ask: `The sprite should say ${feedback.good} only for the right answer. Which condition is missing?`,
    scene: {
      kind: "code-stack",
      blocks: [
        { text: "When flag clicked", category: "event" },
        { text: `Ask: ${item.question}`, category: "sensing" },
        { text: "If ???", category: "control", isHighlighted: true },
        { text: `Say ${feedback.good}`, category: "looks", depth: 1 },
        { text: "Else", category: "control" },
        { text: `Say ${feedback.bad}`, category: "looks", depth: 1 },
      ],
    },
    answer: `answer = ${item.right}`,
    distractors: [
      `answer = ${firstWrong}`,
      `answer = ${secondWrong}`,
      `score = ${item.right}`,
    ],
    hint: "The condition must compare what the player typed with the right answer.",
    whyRight: `The blocks under If run only when the condition is true. The right answer to the question is ${item.right}, so the program has to check that what the player typed equals ${item.right}.`,
    whyNot: `Checking for ${firstWrong} or ${secondWrong} would praise the player for a wrong answer. The condition score = ${item.right} looks at the points and not at what the player typed.`,
  };
};

const buildQuizScoreQuestion = (random: () => number): ComputingQuestion => {
  const item = pickOne(quizItems, random);
  const feedback = pickOne(quizFeedback, random);
  const startScore = pickWholeNumber(0, 9, random);
  const isRight = random() < 0.5;
  const typed = isRight ? item.right : pickOne(item.wrong, random);
  const endScore = isRight ? startScore + 1 : startScore;
  return {
    ask: `The score is ${String(startScore)}. The player types ${typed}. What is the score now?`,
    scene: {
      kind: "code-stack",
      blocks: [
        { text: "When flag clicked", category: "event" },
        ...buildQuizOpening(item.question, item.right),
        { text: `Say ${feedback.good}`, category: "looks", depth: 1 },
        { text: "Change score by 1", category: "variables", depth: 1 },
        { text: "Else", category: "control" },
        { text: `Say ${feedback.bad}`, category: "looks", depth: 1 },
      ],
    },
    answer: String(endScore),
    distractors: buildNumberDistractors(endScore),
    hint: "The score only changes inside the If part.",
    whyRight: isRight
      ? `${typed} matches the answer in the If block, so the condition is true. The blocks under If run and the score changes by 1: ${String(startScore)} + 1 = ${String(endScore)}.`
      : `The If block checks for ${item.right}, and ${typed} does not match, so the condition is false. The program runs Else, which has no score block, so the score stays at ${String(startScore)}.`,
    whyNot: isRight
      ? `If the score stayed at ${String(startScore)}, the player would get no point for a right answer. The block adds exactly 1 and runs once, so the score cannot go up by more than that or go down.`
      : `Adding 1 would only happen for a right answer, because Change score by 1 is under If. Nothing in this program takes points away, so the score cannot go down either.`,
  };
};

const buildQuizTwoRoundsQuestion = (
  random: () => number,
): ComputingQuestion => {
  const item = pickOne(quizItems, random);
  const feedback = pickOne(quizFeedback, random);
  const pointsForRight = pickWholeNumber(2, 3, random);
  const startScore = pickWholeNumber(2, 10, random);
  const rounds = [random() < 0.5, random() < 0.5];
  const typedAnswers = rounds.map((isRight) =>
    isRight ? item.right : pickOne(item.wrong, random),
  );
  const changeScore = (score: number, isRight: boolean): number =>
    isRight ? score + pointsForRight : score - 1;
  const middleScore = changeScore(startScore, rounds[0]);
  const endScore = changeScore(middleScore, rounds[1]);
  const describeRound = (index: number, before: number, after: number) =>
    `${typedAnswers[index]}, is ${rounds[index] ? "right" : "wrong"}, so ${String(before)} ${rounds[index] ? `+ ${String(pointsForRight)}` : "- 1"} = ${String(after)}`;
  return {
    ask: `Score starts at ${String(startScore)}. The quiz runs twice: ${typedAnswers[0]}, then ${typedAnswers[1]}. Score now?`,
    scene: {
      kind: "code-stack",
      blocks: [
        ...buildQuizOpening(item.question, item.right),
        { text: `Say ${feedback.good}`, category: "looks", depth: 1 },
        {
          text: `Change score by ${String(pointsForRight)}`,
          category: "variables",
          depth: 1,
        },
        { text: "Else", category: "control" },
        { text: `Say ${feedback.bad}`, category: "looks", depth: 1 },
        { text: "Change score by -1", category: "variables", depth: 1 },
      ],
    },
    answer: String(endScore),
    distractors: buildNumberDistractors(endScore),
    hint: "Work through one answer at a time. A wrong answer takes one point away.",
    whyRight: `The first answer, ${describeRound(0, startScore, middleScore)}. The second answer, ${describeRound(1, middleScore, endScore)}.`,
    whyNot: `The quiz runs twice, so stopping after one answer would leave the score at ${String(middleScore)}. Other numbers come from mixing up the two branches: a right answer adds ${String(pointsForRight)}, and a wrong answer takes away 1 instead of leaving the score alone.`,
  };
};

const buildQuizMasterQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion => {
  if (difficulty === 1) {
    return buildQuizSayQuestion(random);
  }
  if (difficulty === 2) {
    const style = pickWholeNumber(0, 2, random);
    if (style === 0) {
      return buildQuizSayQuestion(random);
    }
    return style === 1
      ? buildQuizScoreQuestion(random)
      : buildQuizConditionQuestion(random);
  }
  return random() < 0.6
    ? buildQuizTwoRoundsQuestion(random)
    : buildQuizConditionQuestion(random);
};

const quizMaster = defineComputingGame({
  gameType: "quiz-master",
  title: "Quiz Master",
  skillId: "computing.selection-in-quizzes",
  instruction: "Work out what the quiz program does.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      Array.from({ length: questionsPerBatch }, () =>
        buildQuizMasterQuestion(difficulty, random),
      ),
  },
});

interface GuessingGame {
  cards: string[];
  low: number;
  high: number;
  lastGuess: number;
  isBelowLastGuess: boolean;
  wrongSideMiddle: number;
}

const findMiddle = (low: number, high: number): number =>
  Math.floor((low + high) / 2);

const countWorstGuesses = (rangeSize: number): number => {
  let remaining = rangeSize;
  let guesses = 0;
  while (remaining > 0) {
    guesses++;
    remaining = Math.floor(remaining / 2);
  }
  return guesses;
};

const describeHalving = (rangeSize: number): string => {
  const sizes = [rangeSize];
  let remaining = Math.floor(rangeSize / 2);
  while (remaining > 0) {
    sizes.push(remaining);
    remaining = Math.floor(remaining / 2);
  }
  return joinWords(sizes.map(String));
};

const explainWorstGuesses = (rangeSize: number): AnswerExplanation => {
  const guesses = countWorstGuesses(rangeSize);
  const coveredByFewer = 2 ** (guesses - 1) - 1;
  return {
    whyRight: `Each guess uses up the middle number and leaves about half of the rest. At worst, the numbers left before each guess are ${describeHalving(rangeSize)}. That is ${String(guesses)} guesses, and the last one must be right.`,
    whyNot: `With only ${String(guesses - 1)} guesses you can be sure of finding a number among ${String(coveredByFewer)} at most, and there are ${String(rangeSize)} here. A bigger answer is more than you could need, because halving gets down to one number so quickly.`,
  };
};

const buildGuessingGame = (
  largest: number,
  guessCount: number,
  random: () => number,
): GuessingGame | undefined => {
  const secret = pickWholeNumber(1, largest, random);
  const cards = [`1 to ${String(largest)}`];
  let low = 1;
  let high = largest;
  let lastGuess = 0;
  let wrongSideMiddle = 0;
  for (let round = 0; round < guessCount; round++) {
    const guess = findMiddle(low, high);
    if (guess === secret) {
      return undefined;
    }
    if (secret < guess) {
      wrongSideMiddle = findMiddle(guess + 1, high);
      high = guess - 1;
      cards.push(`Guess ${String(guess)}: lower`);
    } else {
      wrongSideMiddle = findMiddle(low, guess - 1);
      low = guess + 1;
      cards.push(`Guess ${String(guess)}: higher`);
    }
    lastGuess = guess;
  }
  if (high - low + 1 < 3) {
    return undefined;
  }
  return {
    cards,
    low,
    high,
    lastGuess,
    isBelowLastGuess: high < lastGuess,
    wrongSideMiddle,
  };
};

const buildFirstGuessQuestion = (random: () => number): ComputingQuestion => {
  const largest = pickOne([10, 20, 30, 40, 50, 100], random);
  const answer = findMiddle(1, largest);
  return {
    ask: `The secret number is from 1 to ${String(largest)}. Which first guess halves the range?`,
    scene: {
      kind: "story-cards",
      cards: [`1 to ${String(largest)}`, "?"],
      missingIndex: 1,
    },
    answer: String(answer),
    distractors: listOtherValues(
      ["1", String(largest), String(answer + 10), String(answer - 3)],
      String(answer),
    ),
    hint: "Pick the number in the middle, so either answer rules out half.",
    whyRight: `The middle of 1 to ${String(largest)} is about ${String(answer)}. If the secret is lower there are ${String(answer - 1)} numbers left, and if it is higher there are ${String(largest - answer)}, so either clue rules out about half.`,
    whyNot: `Guessing 1 or ${String(largest)} only rules out one number if you are wrong. A guess that is away from the middle splits the range unevenly, so an unlucky clue would leave you with the bigger part.`,
  };
};

const buildNextGuessQuestion = (
  largest: number,
  guessCount: number,
  random: () => number,
): ComputingQuestion | undefined => {
  const game = buildGuessingGame(largest, guessCount, random);
  if (game === undefined) {
    return undefined;
  }
  const answer = findMiddle(game.low, game.high);
  return {
    ask: "Lower means the secret is smaller. Best next guess? Take the middle, rounding down.",
    scene: {
      kind: "story-cards",
      cards: [...game.cards, "?"],
      missingIndex: game.cards.length,
    },
    answer: String(answer),
    distractors: listOtherValues(
      [
        String(game.low),
        String(game.high),
        String(game.lastGuess),
        String(game.wrongSideMiddle),
      ],
      String(answer),
    ),
    hint: "Work out which numbers are still possible, then pick the middle one.",
    whyRight: `The clues leave the numbers from ${String(game.low)} to ${String(game.high)}. Add the two ends and halve: ${String(game.low)} + ${String(game.high)} = ${String(game.low + game.high)}, and half of that is ${String((game.low + game.high) / 2)}${(game.low + game.high) % 2 === 0 ? "" : `, which rounds down to ${String(answer)}`}.`,
    whyNot: `The ends, ${String(game.low)} and ${String(game.high)}, would only rule out one number if they were wrong. The last guess, ${String(game.lastGuess)}, has been tried already, and ${String(game.wrongSideMiddle)} is ${game.isBelowLastGuess ? "above" : "below"} it, but the clue said ${game.isBelowLastGuess ? "lower" : "higher"}.`,
  };
};

const buildGuessesLeftQuestion = (
  random: () => number,
): ComputingQuestion | undefined => {
  const game = buildGuessingGame(100, pickWholeNumber(1, 2, random), random);
  if (game === undefined) {
    return undefined;
  }
  const rangeSize = game.high - game.low + 1;
  const answer = countWorstGuesses(rangeSize);
  return {
    ask: "If you keep halving the range, what is the most guesses you could still need?",
    scene: {
      kind: "story-cards",
      cards: game.cards,
      highlightIndex: game.cards.length - 1,
    },
    answer: String(answer),
    distractors: buildNumberDistractors(answer, 1),
    hint: "Count how many numbers are left. How many times can you halve that?",
    ...explainWorstGuesses(rangeSize),
  };
};

const buildWorstCaseQuestion = (random: () => number): ComputingQuestion => {
  const largest = pickOne([10, 20, 50, 100], random);
  const answer = countWorstGuesses(largest);
  return {
    ask: `Halving each time, what is the most guesses needed for any number 1 to ${String(largest)}?`,
    scene: {
      kind: "story-cards",
      cards: [`1 to ${String(largest)}`, "Halve each time"],
    },
    answer: String(answer),
    distractors: listOtherValues(
      [
        String(answer - 1),
        String(answer + 1),
        String(answer + 3),
        String(largest),
      ],
      String(answer),
    ),
    hint: "Keep halving the range until only one number is left. Count each halving.",
    ...explainWorstGuesses(largest),
  };
};

const halvingWhyQuestion: ComputingQuestion = {
  ask: "Why is guessing the middle better than guessing 1, 2, 3 and so on?",
  scene: {
    kind: "story-cards",
    cards: ["Guess 1, 2, 3...", "Guess the middle"],
    highlightIndex: 1,
  },
  answer: "Each guess rules out half",
  distractors: [
    "It is always right first time",
    "Small numbers are unlucky",
    "It uses fewer numbers",
  ],
  whyRight:
    "If the middle number is wrong, the clue tells you which half to throw away. From 100 numbers you are quickly down to 50, then 25, but counting up only removes one number at a time.",
  whyNot:
    "The middle guess is often wrong at first, but it always gives a useful clue. No number is lucky or unlucky, because each is equally likely, and the range has the same numbers in it whichever way you guess.",
};

const buildHigherOrLowerQuestion = (
  difficulty: ComputingDifficulty,
  random: () => number,
): ComputingQuestion | undefined => {
  if (difficulty === 1) {
    const style = pickWholeNumber(0, 3, random);
    if (style === 0) {
      return buildFirstGuessQuestion(random);
    }
    if (style === 1) {
      return halvingWhyQuestion;
    }
    return buildNextGuessQuestion(pickOne([20, 40], random), 1, random);
  }
  if (difficulty === 2) {
    return random() < 0.7
      ? buildNextGuessQuestion(100, 2, random)
      : buildWorstCaseQuestion(random);
  }
  const style = pickWholeNumber(0, 2, random);
  if (style === 0) {
    return buildNextGuessQuestion(100, 3, random);
  }
  return style === 1
    ? buildGuessesLeftQuestion(random)
    : buildWorstCaseQuestion(random);
};

const higherOrLower = defineComputingGame({
  gameType: "higher-or-lower",
  title: "Higher or Lower",
  skillId: "computing.explain-algorithms",
  instruction: "Halve the range to find the number fast.",
  questions: {
    kind: "generated",
    generate: (difficulty, random) =>
      buildBatch(() => buildHigherOrLowerQuestion(difficulty, random)),
  },
});

const searchRanker = defineComputingGame({
  gameType: "search-ranker",
  title: "Search Ranker",
  skillId: "computing.search-ranking",
  instruction: "How does the search engine choose its order?",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Why does the top result have an Ad label?",
        scene: {
          kind: "search-engine",
          query: "football boots",
          results: [
            {
              title: "Super Boots Sale",
              address: "www.bootshop.example",
              isAdvert: true,
            },
            { title: "How to choose boots", address: "www.kit-help.example" },
            { title: "Football boot guide", address: "www.sport-tips.example" },
          ],
        },
        answer: "Someone paid for it",
        distractors: [
          "It is the best page",
          "It is the newest page",
          "The search engine wrote it",
        ],
        whyRight:
          "Ad is short for advert. The boot shop paid the search engine to show its link at the top, and the label is there so that you know.",
        whyNot:
          "Paying does not make a page the best or the newest. The shop wrote its own page, and the search engine only shows a link to it, so read adverts with extra care.",
      },
      {
        ask: "Which of these results is an advert?",
        scene: {
          kind: "search-engine",
          query: "tiger facts",
          results: [
            { title: "Tiger facts for kids", address: "www.big-cats.example" },
            {
              title: "Cheap Zoo Tickets",
              address: "www.zoo-deals.example",
              isAdvert: true,
            },
            { title: "Where tigers live", address: "www.wild-world.example" },
          ],
        },
        answer: "Cheap Zoo Tickets",
        distractors: [
          "Tiger facts for kids",
          "Where tigers live",
          "None of them",
        ],
        hint: "Look for a small label next to one of the results.",
        whyRight:
          "This result has an Ad label beside it, so somebody paid for it to appear. It also wants to sell you tickets, although the search was for tiger facts.",
        whyNot:
          "Tiger facts for kids and Where tigers live have no Ad label, and they match the search itself. As one result does have the label, None of them cannot be right.",
      },
      {
        ask: "Pages that match your search words closely usually rank...",
        scene: {
          kind: "search-engine",
          query: "how volcanoes erupt",
          results: [
            { title: "How volcanoes erupt", address: "www.earth-lab.example" },
            { title: "Volcano holidays", address: "www.trips.example" },
          ],
        },
        answer: "Higher up the list",
        distractors: [
          "Lower down the list",
          "In a random place",
          "Last of all",
        ],
        whyRight:
          "A search engine tries to show the most useful pages first. Matching your words closely is a strong sign that a page is about what you want, so it moves up the list.",
        whyNot:
          "Lower down or last of all is where weaker matches usually go. The order is not random either, because the search engine compares pages using a set of rules.",
      },
      {
        ask: "Lots of other websites link to a page. What usually happens to its rank?",
        scene: {
          kind: "search-engine",
          query: "rainforest animals",
          results: [
            {
              title: "Rainforest animals A to Z",
              address: "www.jungle-facts.example",
            },
            { title: "My rainforest diary", address: "www.amys-blog.example" },
          ],
        },
        answer: "It usually ranks higher",
        distractors: [
          "It usually ranks lower",
          "It gets hidden",
          "It turns into an advert",
        ],
        whyRight:
          "A link from another website is a bit like a vote that says this page is useful. Search engines count these links, so a page with lots of good ones tends to move up.",
        whyNot:
          "Links make a page seem more trusted, so they do not usually push it down or hide it. A page only becomes an advert when somebody pays for it to be shown.",
      },
      {
        ask: "Is the first result always the best one for you?",
        scene: {
          kind: "search-engine",
          query: "space facts",
          results: [
            { title: "Space facts", address: "www.star-guide.example" },
            { title: "Planets for kids", address: "www.orbit-club.example" },
          ],
        },
        answer: "No, check it is useful",
        distractors: [
          "Yes, always",
          "Yes, teachers check it",
          "Yes, it is never wrong",
        ],
        whyRight:
          "A search engine guesses which page is most useful, but it does not know exactly what you need. Read the page and ask whether it answers your question and can be trusted.",
        whyNot:
          "The top result can be out of date, a poor fit or simply wrong, so it is not always best. Teachers do not check search results, and no search engine is right every time.",
      },
      {
        ask: "What does a search engine use to decide the order of results?",
        scene: {
          kind: "search-engine",
          query: "pancake recipe",
          results: [
            { title: "Easy pancakes", address: "www.quick-cook.example" },
            { title: "Pancake day history", address: "www.food-past.example" },
          ],
        },
        answer: "An algorithm",
        distractors: ["A coin toss", "The page colour", "Alphabetical order"],
        whyRight:
          "An algorithm is a set of steps for doing a job. The search engine's algorithm scores pages, looking at things such as matching words and links, and then puts them in order.",
        whyNot:
          "A coin toss would give a random order that helped nobody. The page's colour says nothing about how useful it is, and alphabetical order would put pages first just because of their titles.",
      },
      {
        ask: "What is a web crawler?",
        scene: {
          kind: "search-engine",
          query: "web crawler",
          results: [
            { title: "What crawlers do", address: "www.web-guide.example" },
          ],
        },
        answer: "A program that visits pages",
        distractors: [
          "A spider in your computer",
          "A type of advert",
          "A slow internet",
        ],
        hint: "It travels from link to link, reading web pages.",
        whyRight:
          "A web crawler is a program that moves from page to page by following links. It records what it finds so that the search engine knows which pages exist.",
        whyNot:
          "The name makes it sound like a spider, but it is software and not an animal. It is not an advert, as it sells nothing, and it has nothing to do with how fast the internet is.",
      },
      {
        ask: "Before you search, what has the search engine already made?",
        scene: {
          kind: "search-engine",
          query: "castles",
          results: [
            { title: "Castles of Britain", address: "www.old-forts.example" },
            { title: "Build a sandcastle", address: "www.beach-fun.example" },
          ],
        },
        answer: "An index of web pages",
        distractors: [
          "A printout of every page",
          "A list of your friends",
          "Nothing at all",
        ],
        hint: "Like the back of a book, it lists which pages have which words.",
        whyRight:
          "An index is a huge list of words and the pages where each one appears. The search engine looks in its index, so it can answer in less than a second.",
        whyNot:
          "Printing every page would be impossible and very slow to look through. A list of your friends would not help to find castles, and with nothing prepared, every search would take far too long.",
      },
      {
        ask: "Why might a company pay to appear at the top of the results?",
        scene: {
          kind: "search-engine",
          query: "new trainers",
          results: [
            {
              title: "Trainers half price",
              address: "www.shoe-mart.example",
              isAdvert: true,
            },
            { title: "Trainer reviews", address: "www.kit-check.example" },
          ],
        },
        answer: "So more people visit them",
        distractors: [
          "To make the internet faster",
          "Because it is the law",
          "To delete other sites",
        ],
        whyRight:
          "People often click the first results they see. A place at the top means more visitors, and more visitors can mean more customers for the shop.",
        whyNot:
          "An advert has no effect on the speed of the internet, and there is no law saying companies must buy one. It cannot delete other sites either, as they are still listed underneath.",
      },
      {
        ask: "You want to learn how to train a puppy. Which search is best?",
        scene: {
          kind: "search-engine",
          query: "dog",
          results: [
            { title: "Dog breeds", address: "www.pet-world.example" },
            { title: "Dog toys", address: "www.toy-shop.example" },
          ],
        },
        answer: "how to train a puppy",
        distractors: ["dog", "puppy stuff", "help"],
        hint: "Clear, exact words help the search engine match the right pages.",
        whyRight:
          "This search says exactly what you want to learn, so the search engine can match it with pages about training a young dog.",
        whyNot:
          "The word dog alone brings up breeds and toys as well, because it is too wide. Puppy stuff is vague, and help does not even mention a puppy, so the search engine has to guess.",
      },
      {
        ask: "Why might two people get different results for the same search?",
        scene: {
          kind: "search-engine",
          query: "swimming pools",
          results: [
            { title: "Pools near you", address: "www.swim-finder.example" },
          ],
        },
        answer: "Different places and history",
        distractors: [
          "One typed louder",
          "The internet is broken",
          "Results are totally random",
        ],
        whyRight:
          "Search engines may use where you are and what you have searched for before. For swimming pools, someone in Leeds and someone in Cardiff should each see pools close to home.",
        whyNot:
          "You type or tap a search, so being loud makes no difference to it. Different results do not mean that the internet is broken, and they are not random, as an algorithm chooses them.",
      },
      {
        ask: "A result at the bottom of the page matches exactly what you need. What should you do?",
        scene: {
          kind: "search-engine",
          query: "egypt pyramids facts",
          results: [
            {
              title: "Desert holidays",
              address: "www.sun-trips.example",
              isAdvert: true,
            },
            { title: "Pyramid toys", address: "www.toy-shop.example" },
            {
              title: "Pyramids of Egypt facts",
              address: "www.history-hub.example",
            },
          ],
        },
        answer: "Choose it, even though lower",
        distractors: [
          "Only ever click the top",
          "Click the advert",
          "Give up searching",
        ],
        whyRight:
          "A result's place in the list is only the search engine's guess. Pyramids of Egypt facts matches what you were looking for, so it is more useful than the results above it.",
        whyNot:
          "The top result here is an advert for desert holidays, so clicking the top or the advert would not give you pyramid facts. Giving up would mean missing the page you need, which is right there.",
      },
    ],
  },
});

const sensorJobs = {
  thermometer: "Checking a fish tank is warm",
  light: "Turning lights on at night",
  microphone: "Measuring how noisy a room is",
  barcode: "Reading prices at a shop till",
  watch: "Counting steps on a walk",
  webcam: "Seeing your gran on a call",
  camera: "Photographing a bird feeder",
} as const;

const listOtherSensorJobs = (answer: string): string[] =>
  listOtherValues(Object.values(sensorJobs), answer).slice(0, 4);

const sensorSense = defineComputingGame({
  gameType: "sensor-sense",
  title: "Sensor Sense",
  skillId: "computing.choose-sensors",
  instruction: "Choose the right sensor for the job.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Which job is this sensor best for?",
        scene: {
          kind: "device",
          device: "thermometer",
          caption: "Temperature sensor",
        },
        answer: sensorJobs.thermometer,
        distractors: listOtherSensorJobs(sensorJobs.thermometer),
        whyRight:
          "A temperature sensor measures how hot or cold something is. Tropical fish need warm water, so it can warn you if the tank gets too cold.",
        whyNot:
          "Turning lights on at night needs a light sensor, and measuring noise needs a microphone. Prices are read by a barcode scanner, and steps are counted by a motion sensor.",
      },
      {
        ask: "Which job is this sensor best for?",
        scene: {
          kind: "device",
          device: "light-sensor",
          caption: "Light sensor",
        },
        answer: sensorJobs.light,
        distractors: listOtherSensorJobs(sensorJobs.light),
        whyRight:
          "A light sensor measures how bright it is. When the reading drops at night, a program can use it to switch the lights on.",
        whyNot:
          "Checking a fish tank needs a temperature sensor, and measuring noise needs a microphone. Reading prices needs a barcode scanner, and counting steps needs a sensor that notices movement.",
      },
      {
        ask: "Which job is this input best for?",
        scene: { kind: "device", device: "microphone", caption: "Microphone" },
        answer: sensorJobs.microphone,
        distractors: listOtherSensorJobs(sensorJobs.microphone),
        whyRight:
          "A microphone picks up sound, and louder sounds give bigger readings. That lets a computer work out how noisy the room is.",
        whyNot:
          "A microphone cannot feel heat, so it is no use for a fish tank, and it cannot see light or a barcode. Counting steps needs a sensor that notices movement.",
      },
      {
        ask: "Which job is this input best for?",
        scene: {
          kind: "device",
          device: "barcode-scanner",
          caption: "Barcode scanner",
        },
        answer: sensorJobs.barcode,
        distractors: listOtherSensorJobs(sensorJobs.barcode),
        whyRight:
          "A barcode scanner shines light on the black and white stripes and reads the number they stand for. The till then looks up that number to find the price.",
        whyNot:
          "A scanner only reads barcodes. A fish tank needs a temperature sensor, lights at night need a light sensor, noise needs a microphone, and steps need a motion sensor.",
      },
      {
        ask: "Which job is this device's motion sensor best for?",
        scene: {
          kind: "device",
          device: "smart-watch",
          caption: "Smart watch",
        },
        answer: sensorJobs.watch,
        distractors: listOtherSensorJobs(sensorJobs.watch),
        whyRight:
          "Your arm swings each time you take a step. The motion sensor in the watch feels that movement, and the watch counts the swings as steps.",
        whyNot:
          "A motion sensor only notices movement. Warm water needs a temperature sensor, night lights need a light sensor, noise needs a microphone, and prices need a barcode scanner.",
      },
      {
        ask: "Which job is this input best for?",
        scene: { kind: "device", device: "webcam", caption: "Webcam" },
        answer: sensorJobs.webcam,
        distractors: listOtherSensorJobs(sensorJobs.webcam),
        whyRight:
          "A webcam is a small camera that sends live pictures to a computer. On a video call, your gran's webcam lets you see her and yours lets her see you.",
        whyNot:
          "A webcam collects moving pictures. A fish tank needs a temperature sensor, night lights suit a light sensor, noise needs a microphone, and reading prices is the job of a barcode scanner.",
      },
      {
        ask: "What does this sensor measure?",
        scene: {
          kind: "device",
          device: "thermometer",
          caption: "Temperature sensor",
        },
        answer: "How hot or cold it is",
        distractors: ["How bright it is", "How loud it is", "How fast it is"],
        whyRight:
          "Temperature is the word for how hot or cold something is. This sensor turns it into a number, usually in degrees Celsius.",
        whyNot:
          "Brightness is measured by a light sensor, and loudness by a microphone or sound sensor. Finding how fast something goes needs a speed or motion sensor.",
      },
      {
        ask: "What does this sensor measure?",
        scene: {
          kind: "device",
          device: "light-sensor",
          caption: "Light sensor",
        },
        answer: "How bright it is",
        distractors: [
          "How hot or cold it is",
          "How loud it is",
          "How heavy it is",
        ],
        whyRight:
          "A light sensor notices how much light is falling on it. A bright room gives a high reading and a dark room gives a low one.",
        whyNot:
          "A temperature sensor tells you how hot or cold it is, and a sound sensor tells you how loud it is. To find out how heavy something is, you would use scales.",
      },
      {
        ask: "What kind of data does this input collect?",
        scene: { kind: "device", device: "microphone", caption: "Microphone" },
        answer: "Sound",
        distractors: ["Temperature", "Light", "Prices"],
        whyRight:
          "A microphone turns the vibrations we hear as sound into data that a computer can store. That is how it can record your voice or a song.",
        whyNot:
          "Temperature is collected by a temperature sensor, and light by a light sensor or a camera. Prices are looked up after a barcode scanner reads a code.",
      },
      {
        ask: "A sensor takes a reading every minute all day. What is this called?",
        scene: {
          kind: "device",
          device: "thermometer",
          caption: "Temperature sensor",
        },
        answer: "Data logging",
        distractors: ["Debugging", "Printing", "Searching"],
        hint: "The readings are saved one after another, like a log book.",
        whyRight:
          "To log means to keep a record. Data logging is collecting readings automatically at regular times, so that you can look for patterns later.",
        whyNot:
          "Debugging is finding and fixing mistakes in a program. Printing puts work on paper, and searching is looking for information, so none of them records readings over time.",
      },
      {
        ask: "Is this an input device or an output device?",
        scene: { kind: "device", device: "speaker", caption: "Speaker" },
        answer: "Output",
        distractors: ["Input", "A sensor", "A barcode"],
        hint: "Does it collect data, or give something out?",
        whyRight:
          "An output device gives information out of a computer. A speaker turns data into sound that you can hear.",
        whyNot:
          "An input sends information in, as a microphone does, and a sensor is one kind of input because it collects readings. A barcode is a pattern of stripes to be scanned, not a kind of device.",
      },
      {
        ask: "A wildlife club wants pictures of birds at the feeder. Which device fits?",
        scene: {
          kind: "device",
          device: "digital-camera",
          caption: "Digital camera",
        },
        answer: "This camera",
        distractors: ["A thermometer", "A barcode scanner", "A microphone"],
        whyRight:
          "A digital camera captures light and saves it as a picture. The club can keep the photos and use them to work out which birds came to the feeder.",
        whyNot:
          "A thermometer would only record how warm the feeder is, and a microphone would only record the birdsong. A barcode scanner reads striped codes, and birds do not have those.",
      },
      {
        ask: "A garden lamp should switch on when it gets dark. Which sensor?",
        scene: { kind: "device", device: "light-sensor", caption: "Sensor" },
        answer: "A light sensor",
        distractors: ["A microphone", "A barcode scanner", "A keyboard"],
        whyRight:
          "Getting dark means there is less light. A light sensor measures this, so the program can turn on the lamp when the reading falls low enough.",
        whyNot:
          "A microphone measures sound, and it can be noisy or quiet at any time of day. A barcode scanner reads striped codes, and a keyboard needs a person to press its keys, so neither notices the dark.",
      },
    ],
  },
});

const reportIt = defineComputingGame({
  gameType: "report-it",
  title: "Report It",
  skillId: "computing.report-concerns",
  instruction: "Choose the best way to get help.",
  questions: {
    kind: "bank",
    questions: [
      {
        ask: "Someone you met online says to keep your chats secret. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [
              { from: "StarPlayer", text: "Don't tell anyone we chat" },
            ],
          },
        },
        answer: "Tell a trusted adult",
        distractors: [
          "Keep the secret",
          "Send them a photo",
          "Give them your address",
        ],
        whyRight:
          "Safe adults do not ask children to keep chats secret. When somebody online wants a secret, it is a warning sign, and a trusted adult can help to keep you safe.",
        whyNot:
          "Keeping the secret means nobody can protect you. A photo or your address would give a stranger private information about who you are and where to find you.",
      },
      {
        ask: "Someone posts unkind comments about you. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Comments",
          screen: {
            app: "social",
            lines: ["Your drawing", "Comment: you are useless"],
          },
        },
        answer: "Tell an adult you trust",
        distractors: [
          "Reply with mean words",
          "Keep it to yourself",
          "Share it with everyone",
        ],
        whyRight:
          "You do not deserve unkind comments, and you do not have to cope alone. An adult you trust can support you and help you to report or block the person.",
        whyNot:
          "Mean words back usually make an argument grow. Keeping it to yourself can leave you feeling worse, and sharing it with everyone spreads the unkind words further.",
      },
      {
        ask: "What does the Block button do?",
        scene: {
          kind: "tablet-screen",
          title: "Player menu",
          screen: { app: "game", lines: ["Player: Grr123", "Block", "Report"] },
        },
        answer: "Stops them contacting you",
        distractors: [
          "Sends them a gift",
          "Makes them your friend",
          "Shares your location",
        ],
        whyRight:
          "Blocking somebody puts up a barrier. Their messages can no longer reach you through that game or site, which gives you some peace while you tell an adult.",
        whyNot:
          "Blocking is the opposite of being friendly, so it does not send a gift or add them as a friend. It does not share your location either, because its job is to protect you.",
      },
      {
        ask: "What does the Report button do?",
        scene: {
          kind: "tablet-screen",
          title: "Player menu",
          screen: { app: "game", lines: ["Player: Grr123", "Block", "Report"] },
        },
        answer: "Tells the site's safety team",
        distractors: [
          "Tells all their friends",
          "Posts it again",
          "Deletes the internet",
        ],
        whyRight:
          "Reporting sends a message to the people who look after the site. They can check what happened and may warn the player or remove them.",
        whyNot:
          "A report goes to the safety team, not to the player's friends, and it does not post anything again. It cannot delete the internet, as it only deals with that player or message.",
      },
      {
        ask: "Why might a trusted adult ask you to take a screenshot?",
        scene: {
          kind: "tablet-screen",
          title: "Chat",
          screen: {
            app: "chat",
            messages: [{ from: "Unknown", text: "You will be sorry" }],
          },
        },
        answer: "To keep evidence for a report",
        distractors: [
          "To share it online",
          "To laugh at it",
          "To make a poster",
        ],
        hint: "A picture of the screen shows exactly what was said.",
        whyRight:
          "A screenshot saves exactly what was said, even if the sender deletes it later. The adult can then show it when reporting what happened.",
        whyNot:
          "Sharing it online or turning it into a poster could upset more people and make things harder to sort out. A threat is serious, so it is not something to laugh at.",
      },
      {
        ask: "Which of these is NOT acceptable behaviour online?",
        scene: {
          kind: "tablet-screen",
          title: "Game chat",
          screen: {
            app: "chat",
            messages: [
              { from: "Ria", text: "Good game, well played!" },
              { from: "Tom", text: "Thanks for the help!" },
            ],
          },
        },
        answer: "Sending threats",
        distractors: [
          "Saying well played",
          "Saying thank you",
          "Asking a friend for help",
        ],
        whyRight:
          "A threat is meant to frighten somebody. It is never acceptable, online or face to face, and it should be shown to a trusted adult and reported.",
        whyNot:
          "Saying well played and saying thank you are both kind and polite. Asking a friend for help is sensible too, so all of these are good ways to behave online.",
      },
      {
        ask: "You feel you cannot talk to an adult you know. Who else could help?",
        scene: {
          kind: "tablet-screen",
          title: "Get help",
          screen: {
            app: "browser",
            lines: ["Need to talk?", "Free children's helpline"],
          },
        },
        answer: "A children's helpline",
        distractors: ["A stranger online", "Nobody at all", "A random pop-up"],
        whyRight:
          "A children's helpline has trained people whose job is to listen. In the UK, Childline is free to call on 0800 1111, and you can talk about anything that worries you.",
        whyNot:
          "You cannot tell who a stranger online really is, so they are not safe to rely on. A random pop-up may be a trick, and there is always somebody who can help, so you never have to be alone with a worry.",
      },
      {
        ask: "A player keeps asking for photos of you. What is this?",
        scene: {
          kind: "tablet-screen",
          title: "Game chat",
          screen: {
            app: "chat",
            messages: [{ from: "Max_77", text: "Send me a photo of you" }],
          },
        },
        answer: "Not OK, so report it",
        distractors: [
          "Normal and fine",
          "Just being friendly",
          "A game reward",
        ],
        whyRight:
          "Asking again and again for photos is a warning sign, because you do not know who the player is or what they want. Reporting it helps to protect you and other children.",
        whyNot:
          "Players do not need to know what you look like, so it is not normal or just friendly. Games do not ask for photos of you as a reward either, but some people use tricks like that.",
      },
      {
        ask: "A video upsets you. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Videos",
          screen: { app: "video", lines: ["Up next:", "Scary prank video"] },
        },
        answer: "Close it and tell an adult",
        distractors: [
          "Watch it again",
          "Send it to friends",
          "Keep it a secret",
        ],
        whyRight:
          "Closing the video stops it upsetting you any more. Talking to an adult helps you feel better, and they can report it or change the settings.",
        whyNot:
          "Watching it again could upset you more, and sending it on could upset your friends. Keeping it secret means that nobody knows you need some help.",
      },
      {
        ask: "You clicked a bad link by mistake, then told an adult. Was that right?",
        scene: {
          kind: "tablet-screen",
          title: "Oops",
          screen: { app: "pop-up", lines: ["Warning!", "This page is unsafe"] },
        },
        answer: "Yes, telling is always right",
        distractors: [
          "No, you'll be in trouble",
          "No, hide it instead",
          "Only if it's tiny",
        ],
        hint: "Adults want to help, even when something was a mistake.",
        whyRight:
          "Anyone can click a bad link by accident. Telling an adult quickly means they can check the device and fix any problem before it gets worse.",
        whyNot:
          "An adult's job is to help, so worry about getting into trouble should not stop you. Hiding it gives a problem time to grow, and it is worth telling even when it seems tiny.",
      },
      {
        ask: "A friend is being picked on in a group chat. What could you do?",
        scene: {
          kind: "tablet-screen",
          title: "Group chat",
          screen: {
            app: "chat",
            messages: [
              { from: "Jay", text: "Nobody likes you Sam" },
              { from: "Kit", text: "Ha ha" },
            ],
          },
        },
        answer: "Support Sam and tell an adult",
        distractors: [
          "Join in the joke",
          "Add a laughing face",
          "Forward it to others",
        ],
        whyRight:
          "Unkind messages hurt more when it seems that everybody agrees. A kind word shows Sam that he or she is not alone, and an adult can help to make it stop.",
        whyNot:
          "Joining in or adding a laughing face makes Sam feel that more people are against him or her. Forwarding the messages spreads the unkindness to even more people.",
      },
      {
        ask: "An online gamer asks to meet you in real life. What should you do?",
        scene: {
          kind: "tablet-screen",
          title: "Game chat",
          screen: {
            app: "chat",
            messages: [
              { from: "Pro_Gamer", text: "Want to meet at the park?" },
            ],
          },
        },
        answer: "Don't go, tell an adult",
        distractors: [
          "Go on your own",
          "Meet them in secret",
          "Send your address",
        ],
        whyRight:
          "People online are not always who they say they are, even if they seem friendly in a game. Staying away and telling an adult keeps you safe.",
        whyNot:
          "Going alone or in secret is dangerous, because nobody would know where you were. Sending your address would tell a stranger exactly where you live.",
      },
    ],
  },
});

export const yearFiveComputingGames = [
  teamUpOnline,
  videoDirector,
  ifThisThenThat,
  databaseDetective,
  vectorArtist,
  quizMaster,
  higherOrLower,
  searchRanker,
  sensorSense,
  reportIt,
] as const;
