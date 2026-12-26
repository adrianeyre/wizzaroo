# A voice's download carries on where it stopped

> **Personal use only.** Wizzaroo is intended for your own personal use only. It is not intended for use with or by a school, teacher, parent or student. Only use it for yourself.

The owner's Amazon tablet had no talking: its voices didn't seem to download. The live server sent the voice whole to a computer, so what differs is the device. The cause on the tablet itself hasn't been confirmed. Reading the code found five ways a small tablet on home Wi-Fi could end up silent, and all five are changed:

| What could go wrong                              | Before                                          | Now                                                                                                                                |
| ------------------------------------------------ | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| The Wi-Fi drops part-way through 60 MB           | The whole download was lost, with no second try | It tries again up to five times in a row, from the last 4 MB part kept, and so does pressing the button again or coming back later |
| Bytes stop arriving                              | It waited for good                              | After 30 seconds it asks again                                                                                                     |
| The device won't store the voice                 | A finished download was thrown away             | The voice is held in memory and works until the page closes                                                                        |
| The worker breaks, such as from lack of memory   | The bar stayed where it was for good            | It counts as failed, and the next try starts a new worker                                                                          |
| The voice is there but can't speak on the device | Silence, on every line                          | A Game's line plays its recording, and Read it to me uses the device's own voice if it has one                                     |

- **It needs less memory.** The file is kept in parts as they arrive (`voice-file-store.ts`) instead of being held three times over at the end, the browser no longer keeps a second copy of its own, and the last voice is let go before the next is loaded.
- **The server sends the rest of a voice file** when asked for `bytes=N-`. Any other range gets the whole file, and a device skips what it has.
- **It says why.** A Read it to me button that can't read says so beneath it, and Settings adds the reason, so a problem on a device nobody can debug can be read off its screen.

## Consequences

- A voice already on a device keeps working and isn't downloaded again.
- A device without the memory to run a voice at all still can't. It hears the recordings, and Read it to me needs a speech voice of the device's own, which not every tablet's browser has.
