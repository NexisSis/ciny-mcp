# Text, titles and animated text

## Text overlays

- Text overlays are plates over the video. `get_recording` returns `overlays`, each with a `preset`: `title` (big centered heading), `lowerThird` (name or caption bottom-left), `cta` (white pill call to action) or `callout` (small note at the top).
- An overlay has `text` and an optional `subtext` (a second line, ≤ 120 characters each), a `position` (`top`, `center`, `bottom`, `bottomLeft`), an `animation` (`fade`, `slideUp`, `pop`; all fade out) and `startMs`/`endMs` in project time. Cutting, trimming or speeding up video moves them with the picture; moving a clip does not.
- Add with `add_text_overlay` (3 s by default; position and animation follow the preset), change with `update_text_overlay` (only the fields you pass), drop with `remove_text_overlay`.
- Overlays sit inside the visible frame (after crop) and do not zoom with the picture. Exports include them.
- One text at a time. Plates and animated texts share one row and never overlap in time, so a second text cannot start before the first one ends. To show two lines together use one plate with `subtext`; to follow one text with another, start the next at the previous `endMs`.
- Captions keep the bottom of the frame. While a caption is on screen, a plate that would sit in its place (`bottom`, `lowerThird`, or one dragged that low) rises above it and settles back after the phrase, so there is no need to move plates out of the way of captions.

**Title and call to action.** When text is on (see `preferences.text`): after cutting, read `projectDurationMs`. `add_text_overlay` with `preset: "title"` at `startMs: 0` (the product name, a short promise as `subtext`), and `preset: "cta"` ending at the very end (`startMs = projectDurationMs - 3000`, `text` like "Try it free", the URL as `subtext`). Keep text short — a few words reads; a sentence does not. Use `lowerThird` to name a feature while it is on screen.

## Any text style, animated text

`list_text_styles` lists every style by key: plates (`overlay:title`, `overlay:cta`, …), built-in animations, six per section, simplest first: titles (`motion:title-fade`, `motion:title-rise`, …), lower thirds (`motion:lower-slide`, …), lists (`motion:list-stack-up`, …), callouts (`motion:callout-punch`, …), CTAs (`motion:cta-pop`, …) and intro/outro (`motion:intro-logo`, …) and the user's own (`custom:…`). `add_text` puts text in any of them, with an optional `anchor` (place, 0–1 of the frame) and `scale` (size, 1 = as designed). `update_text` changes text, time, place, size or style (switching between a plate and an animation keeps text and time); `remove_text` removes either kind. `get_recording` returns plates in `overlays` and animations in `motion`.

A line break in the text (`\n`) starts a new line: use it for a list (one item per line) and for a lower third (name, then role). A new lower third lands bottom left and a list left of center unless you pass `anchor`.

## Tweaking a style

For "the same, but yellow", "slower", "from the left", use `customize_text_style` with only the controls to change: `font`, `weight`, `size`, `fill` (`solid` with `color`, or `gradient` with two `colors` and `angle`), `shadow` (`none`, `soft`, `glow`), `split`, `from` (`none`, `below`, `above`, `left`, `right`), `distance`, `feel` (`smooth`, `sharp`, `bouncy`, `linear`), `speedMs`, `gapMs`, `order`, `blur`, `scaleFrom`, `exit` (`fade`, `reverse`). A built-in style is copied into the user's My styles once; pass the returned `custom:` key next time to keep editing that copy. Add `recordingId` and `textId` to restyle a text in the same call. The user can make the same changes in the Customize panel of the Text tab.

## Caption styles

Captions have styles of their own, apart from text styles. `list_text_styles` with `for: "captions"` lists them, each with a short `look`; the text list never shows them. A recording has one caption style for all its captions. `get_recording` returns it as `captionStyle` (key and name) next to `captionPlace`.

The built-ins, calm first:

- `motion:caption-clean`: white on a dark plate, the whole phrase at once. The default, and a safe pick for tutorials and long talks.
- `motion:caption-shadow`: white with a soft shadow, no plate; words light up as they are said. Calm, for a clean picture.
- `motion:caption-typewriter`: each word appears as it is said. Calm, good for a slow, explaining voice.
- `motion:caption-karaoke`: the whole phrase with an orange pill behind the word being said. Easy to follow, still lively.
- `motion:caption-bold-pop`: three words in thick outlined CAPS, the current one yellow and a bit bigger. The classic Reels and Shorts look.
- `motion:caption-one-word`: one huge word at a time. Fast, punchy edits with short sentences.
- `motion:caption-marker`: a yellow marker box behind the current word, four words that show up as they are said. Playful.
- `motion:caption-glow`: the current word glows warm. Night, music and moody footage.
- `motion:caption-editorial`: the current word turns into a large serif italic. Stylish, for brand and design content.
- `motion:caption-glass`: words in a frosted glass capsule. Sits well over busy screens.
- `motion:caption-chrome`: metal letters with a sheen on the current word. Tech launches, hype.
- `motion:caption-block`: black CAPS on a tilted lime slab. Loud, for social ads.
- `motion:caption-stack`: one word per line, flush left, the current word grows. Vertical video with room on the side.

`set_caption_style` puts one on the recording, and `generate_captions` takes `style` to make the captions and pick the look in one step. You never time the words yourself: the current word follows the speech by itself, from the timing the transcript already has.

Captions come from an audio track, the recording's own sound, the mic or a voiceover. In the app they have their own Captions tab and a Captions lane on the timeline. Making them is in [audio](audio.md), and for captions over a voiceover see "Captioning a voiceover" there.

**Tweaking one.** For "bold pop, but with a pill" or "fewer words at a time", use `customize_caption_style` with only the controls to change. It takes the text controls of `customize_text_style` (`font`, `weight`, `size`, `color`, `shadow`, …) plus the caption ones: `chunk` (words at a time: `phrase`, `4`, `3`, `1`), `appear` (`phrase` all at once, `spoken` word by word), `highlight` (how the current word stands out: `none`, `color`, `pill`, `marker`, `glow`, `sheen`, `font`), `highlightColor`, `upcoming` (how bright words not said yet are, 0–100), `plate` (`none`, `solid`, `glass`, `block`), `plateColor`, `case` (`as-typed`, `upper`), `layout` (`lines`, `stack`) and `condensed` (narrow letters, Bricolage only). As with text, a built-in is copied into the user's My styles once and a `custom:` key is changed in place. Pass `recordingId` to put the result on that recording's captions in the same call. The user has the same controls under Customize in the captions' Style block.

**Moving them.** Captions sit near the bottom by default. `set_caption_place` with `anchor` (0–1 of the visible frame) moves them and `scale` resizes them, as dragging them in the player does; `reset: true` puts them back where the style wants them.

## Making a new animated style

When the user describes an animation ("letters drop in with a bounce", "words slide up and glow"):

1. Call `motion_preset_format` once and read its guide and example.
2. Write a preset, then `preview_motion_preset` with the draft and the user's text. You get an image of four frames: early entrance, mid entrance, rest, exit.
3. Look at it, fix what does not match the request, preview again.
4. When it looks right, `create_motion_preset` saves it to the user's "My" styles (an invalid preset comes back with what to fix), and `add_text` with `style: "custom:<id>"` puts it on the video.

Change it later with `update_motion_preset`; `delete_motion_preset` removes it, and texts already using it keep their copy.

The format animates units (lines, words or letters) with opacity, offset, scale, rotation and blur, plus fill, stroke and glow. It has no paths, masks, particles or 3D — say so if a request needs them.

## Keep animations light

The editor plays them live over the video.

- Animate per letter only for short text (up to ~20 letters); animate longer text by word or line.
- Keep glow radius under ~12 units and blur under ~16; use 2–4 tracks per phase.
- Never fake fireworks, confetti or particles with rows of symbols (✦ ✸ ★) in the text — each symbol becomes its own animated unit. If the user asks for such an effect, explain the format cannot do it yet.
