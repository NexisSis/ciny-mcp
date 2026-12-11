# Ciny MCP server: a Mac screen recorder that Claude Code can edit with

Ciny is a screen recorder for Mac with a video editor built in. Its MCP server lets Claude Code, Codex, Cursor or any other MCP client record your screen, then cut, zoom, caption, blur and export the video. You ask for a demo in plain words and get an MP4 or GIF back.

[Website](https://ciny.io/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=top-links) · [Download](#install) · [Tools](#tools) · [FAQ](#faq) · [Changelog](https://ciny.io/changelog/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=top-links)

[![The Ciny editor on a Mac. A few short requests in the chat, and the screen recording gets zooms on the clicks, a blurred private field, cut pauses, captions and a wallpaper background.](assets/ciny-editor-demo.gif)](https://ciny.io/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=hero-gif)

<sub>The Ciny editor with its built-in chat, sped up 1.5×. Claude Code makes the same edits through the MCP server. [Full-size video](https://ciny.io/assets/hero-chat.mp4).</sub>

## How it works

You finish a feature in Claude Code and type "make a video of what you changed". Claude starts a Ciny recording, clicks through the feature in your app, and stops. Then it reads the take: which window was in front, what each click hit, what was typed, where nothing happened. From that it cuts the dead air, speeds up the loading screens, zooms on the clicks that matter and exports the file.

The video is a normal Ciny project. Open it in the editor to see every edit, change what you don't like, or undo a step with Cmd+Z.

## Example prompts

- "Make a video of what you changed."
- "Record the signup flow on localhost:3000 and cut it to 30 seconds for X."
- "Blur the API key and my email everywhere they show up."
- "Zoom on the clicks, add captions and export a 1080p MP4."
- "Turn my last recording into a GIF for the README."

## Install

1. Download Ciny for macOS 14 or later: [Apple Silicon](https://download.ciny.io/Ciny-arm64.dmg) or [Intel](https://download.ciny.io/Ciny-x64.dmg).
2. Open Ciny, go to Settings → Agents, pick your agent and press **Connect**.
3. Restart any agent session that was already running.

Connect works for Claude Code, Codex, Cursor and Antigravity. It adds the MCP server to the agent's config and installs the Ciny skill, a short guide the agent reads before it edits. For Claude Code it also allows the `mcp__ciny` tools, so you are not asked to approve every call.

<img src="assets/ciny-settings-agents.webp" width="640" alt="Ciny Settings, Agents tab, with tabs for Claude Code, Codex, Cursor, Antigravity and Other, and a Connect button for Claude Code">

### Other MCP clients

The Other tab in Settings → Agents shows a config with the exact paths for your Mac. It looks like this:

```json
{
  "mcpServers": {
    "ciny": {
      "command": "/Applications/Ciny.app/Contents/MacOS/Ciny",
      "args": ["<bridge path shown in Settings>", "<socket path shown in Settings>"],
      "env": { "ELECTRON_RUN_AS_NODE": "1" }
    }
  }
}
```

Or use the npm package, which finds the app's socket on its own:

```json
{
  "mcpServers": {
    "ciny": { "command": "npx", "args": ["-y", "ciny-mcp"] }
  }
}
```

With the first config, the command is the Ciny app itself, run as Node, so there is nothing else to install. The server talks to the running app over a local socket. Ciny has to be open while the agent works. If it isn't, the agent gets "Ciny is not running".

More detail in the [setup guide](https://ciny.io/blog/screen-recorder-mcp-setup/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=install).

## Tools

99 tools in Ciny 0.1.34. Most requests only need a few of them: `polish_recording` handles "make it nice" in one pass, and `apply_edits` runs many small edits as one undo step.

| Group | What it covers | Tools |
| --- | --- | --- |
| Record | Capture a screen, window or camera; move the visible pointer while the agent clicks | `start_recording` `stop_recording` `pause_recording` `resume_recording` `move_cursor` `take_screenshot` `list_displays` `list_windows` `list_cameras` `get_permissions` |
| Read the take | What happened on screen, and what the edit looks like now | `get_recording_digest` `get_recording` `preview_frames` `check_edit` |
| One-pass edit and history | Polish in one call, batch edits, undo and redo | `polish_recording` `apply_edits` `history` `go_to_step` `undo` `redo` |
| Cut and speed | Split, remove, reorder and speed up clips | `split_clip` `delete_clip` `move_clip` `set_clip_speed` `set_track_lock` |
| Zoom | Zooms on clicks or by hand | `zoom_on_clicks` `add_zoom` `update_zoom` `remove_zoom` `split_zoom` `set_zoom_enabled` |
| Look | Crop and aspect ratio (16:9, 9:16, 1:1, 4:5), background, cursor, camera bubble | `set_crop` `set_crop_aspect` `set_crop_radius` `reset_crop` `set_background` `list_backgrounds` `set_cursor` `set_camera` `set_camera_piece` `split_camera_piece` |
| Privacy | Blur, pixelate or cover keys, emails and anything else on screen | `add_mask` `update_mask` `remove_mask` `split_mask` `set_mask_enabled` |
| Text and titles | Titles, lower thirds, callouts, animated text styles | `add_text` `update_text` `remove_text` `add_text_overlay` `update_text_overlay` `remove_text_overlay` `list_text_styles` `customize_text_style` `create_motion_preset` `update_motion_preset` `delete_motion_preset` `preview_motion_preset` `motion_preset_format` |
| Captions | Captions from speech, edited and styled | `generate_captions` `add_caption` `update_caption` `remove_caption` `split_caption` `reset_captions` `set_caption_style` `customize_caption_style` `set_caption_place` `set_captions_link` |
| Audio and voiceover | Music, volume, text-to-speech voiceover | `import_audio` `move_audio_clip` `delete_audio_clip` `split_audio` `set_audio_volume` `generate_voiceover` `list_voices` `revoice_audio_clip` |
| Library and projects | Open, name, keep and combine recordings | `list_recordings` `open_recording` `rename_recording` `delete_recording` `show_in_finder` `create_project` `insert_media` `save_project` `save` |
| Playback | Watch the edit in the editor | `play` `pause` `seek` |
| Export | MP4 (1080p, 720p, original size) or GIF, rendered on the Mac | `export_recording` |
| App | State, settings, account, updates, the built-in guide | `get_app_state` `get_settings` `set_preferences` `set_output_dir` `set_theme` `get_account` `check_for_update` `get_whats_new` `get_guide` |

The list changes between releases. The app's [changelog](https://ciny.io/changelog/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=tools) says what was added.

## FAQ

**Does it run locally?**
Yes. Recording, editing and export all happen on your Mac, and the MCP connection is a local socket. Your agent sees what the tools return: a text digest of the recording and the frames it asks for. Captions and voiceover are made by Ciny's AI service and use credits. Details are on the [privacy page](https://ciny.io/privacy/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=faq).

**Do I need an account?**
Yes, a free one. You sign in once in the app. The agent tools stop working while you are signed out.

**What does it cost?**
Recording, editing by hand and export are free, with no watermark. A free account gets 300 credits for the AI features and 10 recordings edited by an agent. See [pricing](https://ciny.io/pricing/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=pricing).

**Can the agent record or delete without asking?**
No. Ciny asks you before an agent starts a recording or deletes one.

**Is the source code here?**
Part of it. `ciny-mcp.cjs` is the stdio entry point your agent runs: a 30-line pipe to the socket of the running Ciny app, where the tools live. `skills/ciny/` is the skill Connect installs, so you can read exactly what the agent is told or copy it into your own setup. Both are MIT. The Ciny app itself is closed source. 

Bugs and questions are welcome in [Issues](https://github.com/NexisSis/ciny-mcp/issues) or at hello@ciny.io.

**Which Macs?**
macOS 14 or later, on Apple Silicon or Intel.

## Try it on Glama

[![Ciny MCP server on Glama](https://glama.ai/mcp/servers/@NexisSis/ciny-mcp/badge)](https://glama.ai/mcp/servers/@NexisSis/ciny-mcp)

## Links

- Website: [ciny.io](https://ciny.io/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=links)
- Download: [Apple Silicon](https://download.ciny.io/Ciny-arm64.dmg) · [Intel](https://download.ciny.io/Ciny-x64.dmg)
- Changelog: [ciny.io/changelog](https://ciny.io/changelog/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=links)
- Editing video with MCP: [ciny.io/blog/mcp-video-editing](https://ciny.io/blog/mcp-video-editing/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=links)
- Blog: [ciny.io/blog](https://ciny.io/blog/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp&utm_content=links)
- Contact: hello@ciny.io
