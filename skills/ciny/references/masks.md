# Masks: hiding and highlighting

- Masks cover a rectangle or ellipse of the frame for a time range. Like zooms, their rect is in recorded-frame pixels, their times follow the Masks track lock (source ms while locked, project ms once unlocked), and they zoom with the picture.
- `kind: "sensitive"` hides what is under it (`style` `blur` — the default — or `pixelate`, `solid`).
- `kind: "highlight"` draws attention to it (`dim` darkens everything outside, `blur` blurs everything outside, `outline` strokes it).
- `get_recording` returns `masks`. Add with `add_mask`; change with `update_mask` (only the fields you pass; a new kind or style resets `intensity` to its default); turn one off with `set_mask_enabled`; delete with `remove_mask`.
- `split_mask` cuts a mask in two at `atMs` (a moment inside it, at least 200 ms from each end). Both halves keep the place and the look; the first keeps the id, and `get_recording` has the second one's. Use it when what the mask covers moves partway through: split there, then move or resize one half with `update_mask`. Two highlights that meet like this switch on one frame, with no fade between them.
- **A sensitive mask must cover the whole time the data is on screen.**
- `get_recording_digest` leaves out window titles, click labels, on-screen text and spoken words that start while a mask that is on hides the picture: any sensitive mask, and a highlight that dims or blurs the rest. A window title read under one stays out wherever the same window comes up again. The clicks stay listed, without what they landed on. An outline highlight hides nothing there.

## Hiding private data

You do not see the picture, so:

1. Ask the user what to hide (an email, an API key, a customer name) and roughly when and where it shows up.
2. For each, `add_mask` with `kind: "sensitive"` over the whole time it is on screen, with some margin around the rect. A field that moves or scrolls needs several masks: add them one by one, or `split_mask` one where the field moves and shift the second half.
3. `open_recording`, `seek` to a moment just before and just after each mask, and ask the user to confirm nothing slips through.
