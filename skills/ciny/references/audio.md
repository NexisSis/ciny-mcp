# Audio, voiceover and captions

## Audio

- Audio is a separate lane that always plays at 1× and lives in **project time**. The recording's own sound and Voice close up with the picture when footage goes (`delete_clip`, a trim, `cut` in `apply_edits`) and wait for it when a clip gets longer; imported lanes stay where they are. `split_clip` moves nothing.
- Sound is never sped up, at any clip speed, in the editor or in the export, so a 16× clip never turns into chipmunk noise. Under a clip at 4×, 10× or 16× you hear the lane as it is: after `set_clip_speed` or a `speed` hint in `polish_recording` it is the first span ÷ speed of the stretch's own sound (half a second of an 8 s wait at 16×), and what follows is back in step with the picture. That is why fast clips belong on silent stretches only.
- `get_recording` returns `audio` (`null` = no sound) with `sources` (system audio and/or microphone, mixed on one lane) and `clips` placed in project time (`projectStartMs`–`projectEndMs`).
- Edit it with `split_audio`, `delete_audio_clip`, `move_audio_clip` and `set_audio_volume` (0–2, per clip). Clips cannot overlap.
- **After cutting video, check that speech still lines up with the picture** and move audio clips if it does not.
- `import_audio` adds a file from this Mac (music, voiceover) on its own lane. Its source has an `id`, its clips carry that `sourceId`, and clips only collide with clips on the same lane. Pass `sourceId` to `split_audio` to cut a file lane.
- Recordings with a camera keep the microphone on its own `Voice` lane, so it can be cut and leveled apart from the apps' sound.
- A recorded source with `silent: true` caught no sound; Ciny hides its lane and leaves it out of exports. `audio` is `null` when nothing audible is left.
- `sound` lists, in source time, where the recording's own audio rises 12 dB over its file's quiet floor (never at −50 dBFS or below), leaving out blips under 250 ms. Do not cut or speed up inside these ranges unless the user asked to remove speech. `get_recording_digest` tells mic from system audio and marks app music.
- Wherever the sound jumps (a cut, a gap, the edge of a sped-up stretch) it fades over 15 ms on each side, in the editor and in the export, so cuts don't click. A split that plays on from the same moment gets no fade.

## Voiceover

- `generate_voiceover` speaks `text` (up to 5000 characters) with a voice and adds it as one clip starting at `projectStartMs` (0 by default). It joins the lane of the earlier voiceovers when nothing there sounds over its length, and starts a new lane only when they overlap. The clip keeps its own `sourceId`; a clip sitting on another voiceover's lane carries that lane's source id in `lane`. Any language works with any voice. Afterwards it is an ordinary file piece: split, move and level it with the audio tools. Its source in `audio.sources` keeps `voiceover: { text, voiceId }`.
- `revoice_audio_clip` says a voiceover clip again in another `voiceId`: the same text, the same place and lane. If the new take is longer and would run into the next clip on that lane, it moves to a lane of its own. It spends credits like `generate_voiceover`.
- `list_voices` gives `lastPicked`, the voice the user chose last in the app. Use it unless they ask for another voice.
- In the in-app chat the user can switch the voice on the confirm card, which replaces `voiceId` for the rest of the turn. The source's `voiceover.voiceId` tells you which voice was really used.
- `list_voices` gives the ten built-in voices, each with a short description of how it sounds. There are no custom voices: when the user describes one, pick the closest built-in voice and say which.
- Voiceover needs a signed-in account. On a sign-in error check `get_account` and ask the user to sign in again in Ciny.
- If the user asks where to make one in the app: the Audio tab, Add voiceover, next to Add audio. Its captions are made in the Captions tab, with From set to the voiceover; the piece's "Make captions" row goes there.

**Voiceover over the demo.** Write the script short: about 2.5 words per second of video. Ask the user for a voice or pick one from `list_voices`. Generate one clip per section with `generate_voiceover` at the `projectStartMs` where that section starts, so each part lines up with its picture. If the recording's own sound competes with the voice, lower its clips with `set_audio_volume`. To caption the voiceover, see **Captioning a voiceover** below.

## Captions

- Captions are phrases of speech from one audio track, shown at the bottom of the frame. A recording has one set of captions. `get_recording` returns `captions` (`id`, `text`, `startMs`/`endMs` in project time) and, next to it, `captionSource`: the track they come from.
- A caption source is `"recording"` (the recording lane, system audio), `"mic"` (the Voice lane) or the `id` of a file source in `audio.sources` (an imported file or a voiceover).
- `generate_captions` transcribes one source with speech recognition. Pass `source` to choose it; without it, the captions keep their `captionSource`, and a recording without captions starts from the mic, or the recording lane when there is no mic. An unknown `source` fails and lists the ones the recording has. It is slow and paid the first time for each source, then cached next to the recording, one transcript per source. Pass `language` ("en", "ru", …) if auto-detection guesses wrong, and `force: true` to transcribe again. Audio longer than seven minutes is recognized in pieces of about five, with progress if you pass a `progressToken`. Each piece is kept, so when the credits run out partway, calling `generate_captions` again after the user tops up goes on from where it stopped and pays only for the rest.
- Words are placed only through that source's own clips, so the other lanes do not affect them.
- Captions are linked to their audio by default (`get_recording` reports `captionsLinked: true`): `move_audio_clip` on a clip of `captionSource` moves the captions over that clip by the same amount, words included, so a moved voiceover stays in sync with no rebuild. If that would land them on another caption, the move is refused and names it. `set_captions_link` with `linked: false` leaves captions where they are when audio moves; the user sees it as the lock on the Captions lane.
- Captions follow the audio lane, so **after cutting audio, or moving it with the captions unlinked, call `generate_captions` again**. It rebuilds them from the cached words for free, but it replaces every caption, including ones the user added or fixed by hand, so ask before you run it on edited captions. After the sound itself changed (an inserted capture), it sends the audio for recognition again and that is paid.
- `reset_captions` drops hand edits and goes back to what the cached words of `captionSource` build under the current cuts. It never sends audio anywhere; without cached words it fails and says so.
- Fix wording with `update_caption`; the same tool moves a caption's `startMs` or `endMs`. Pushing into a neighbor moves the boundary they share, and the neighbor keeps at least 300 ms.
- `add_caption` adds a caption by hand (`text`, `startMs`, `endMs`, no overlaps). `split_caption` moves the end of a phrase into a new caption right after it, from the words in `before` on; the time splits by text length.
- `remove_caption` drops one, or all of them without `captionId`.
- How captions look (the style, where they sit, how big) is in [text](text.md#caption-styles).
- Exports include captions; the user can save an `.srt` from the Captions tab (⋯, Export SRT…). If the user asks where captions are in the app: the Captions tab, or a click on the Captions lane on the timeline.

**Captioning a voiceover.** A voiceover is an ordinary file source: after `generate_voiceover`, `get_recording` lists it in `audio.sources` with its `id` and `name`. Call `generate_captions` with `source` set to that `id`. The voiceover's audio is recognized like any other track, so the captions get real word timing; they do not come from the script you sent. With several voiceover clips from separate `generate_voiceover` calls, each is its own source and only one can be captioned at a time, so generate the voiceover in one call when the whole script needs captions.
