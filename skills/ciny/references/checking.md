# Checking an edit

An edit is done when the video is the length it should be and nothing in it trips the viewer. Check both before you hand it over, and fix what you find. "Looks odd" is not a finding: say what is wrong and where, or fix it.

## Is it the right length?

Decide what the video is before you polish: what it shows and how long it should be. A silent demo of a few actions usually ends up 30–90 s. With a voice every sentence stays, so the talk sets the length.

`polish_recording` returns `projectDurationMs` with `before` and `after`. When `after` is still far over the length you had in mind, or the pass changed only the look, run it again with better hints: cut the `Head:` and `Tail:` the digest names when nothing happens there, cut a possible retry or time spent outside the demo, and speed long waits up at 10 or 16. Pick `bold` when even the default pass ends far over. A pass run right after the last one replaces it, so the user still undoes it all in one step ([polish](polish.md)).

## `check_edit`

`check_edit` reads the timeline and the measured sound and picture, no frames, so it takes a moment and says the same thing every time. It returns `checks`, each with `kind`, the project time `atMs` (and `endMs` for something that lasts) and `what`, a line saying what is wrong. Nothing to fix gives an empty list.

| `kind`               | What it means                                                                    | Usual fix                                                                                      |
| -------------------- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `cut-in-speech`      | A cut lands while someone is talking, so words are cut off.                      | `keep` the phrase in a new polish pass, or move the cut to the pause before or after it.       |
| `fast-over-sound`    | A clip plays faster over speech or app sound, so the sound breaks up.            | Set it back to 1× with `set_clip_speed`, or keep the sped-up part off the sound.               |
| `dead-air`           | Over 3 s where nothing happens and nothing is heard, left at normal speed.       | `cut` it, or `speed` it at 4–16 if the viewer should see that time pass.                       |
| `zoom-on-cut`        | A zoom starts right on a cut, or the picture jumps while a zoom is on.           | `update_zoom` to start after the cut or end before it, or turn it off with `set_zoom_enabled`. |
| `text-off-picture`   | A text runs across a cut or past the end, so it may no longer match the picture. | `update_text_overlay` or `update_text` to move it back onto its moment.                        |
| `caption-off-speech` | Captions no longer sit on the words they were made from.                         | `generate_captions` again; ask first if the user edited captions by hand.                      |
| `gap`                | No clip there, so the video plays black.                                         | Close the gap with `move_clip`.                                                                |

`polish_recording` can return `checks` of its own: moments the pass itself thinks are worth a look, each with a reason. Read them the same way.

## Looking at it

`preview_frames` renders the moments you name as the export would. Look at what `check_edit` and the pass flagged first, then the start, the end and each place you changed by hand. Keep it to the moments that matter: each frame costs time.
