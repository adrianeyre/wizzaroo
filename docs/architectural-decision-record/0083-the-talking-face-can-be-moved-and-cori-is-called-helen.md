# The talking face can be moved, and Cori is called Helen

> **Personal use only.** Wizzaroo is intended for your own personal use only. It is not intended for use with or by a school, teacher, parent or student. Only use it for yourself.

The face of whoever is speaking sat in the bottom-left corner and let taps through ([ADR 0077](./0077-the-speaking-voices-character-talks.md)), so where it covered something there was no moving it. The owner asked to drag it anywhere on the screen and have it stay there, and for the voice Cori to be called Helen.

## Moving the face

- **It can be dragged by mouse, pen or touch while it shows**, and stays shown while it is held, even if the voice stops. With the keyboard, Tab reaches it and the arrow keys move it, as with the pop-ups, whose dragging it shares (`src/client/dragging.ts`).
- **The whole face stays on the screen.** A smaller or turned screen brings it back in without forgetting the place it was given.
- **Its place is kept in this browser**, in `wizzaroo.popup-positions` with the pop-ups' places, so no new storage is added. The Cookie Policy's entry for it now names the face.
- **It takes taps only while it shows.** This changes ADR 0077's face, which let every tap through: a tap on the face no longer reaches what is under it.

## Helen

The voice called Cori in [ADR 0074](./0074-sixteen-voices-mostly-from-the-uk-each-a-fantasy-character.md) is now called Helen wherever a Child or Parent chooses or hears of it. Its id stays `cori-med`, so a device that chose it keeps it, and its model, files and Fairy Queen don't change. The Credits and the voice licence still name Bryce Beattie's Cori, as that is what its maker calls the model.
