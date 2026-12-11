# Ciny MCP server

Ciny is a screen recorder for Mac with an editor that coding agents can drive. Its built-in MCP server lets Claude Code, Codex, Cursor or any MCP client record your screen, then cut, zoom, caption, blur and export the video.

A typical use: at the end of a Claude Code session you type "make a video of what you changed". Claude starts a recording, clicks through the feature, and edits the take into a short demo or changelog clip.

https://ciny.io/?utm_source=github&utm_medium=mcp-dir&utm_campaign=ciny-mcp

## What the agent can do

95 tools, grouped roughly like this:

- **Record**: start and stop a recording, move the pointer while the agent clicks through an app
- **Read the take**: what window was in front, what each click hit, what was typed, what was said, where nothing happened
- **Cut**: remove pauses, speed up loading screens and idle stretches, trim the start and end
- **Look**: zoom on clicks, backgrounds, device frames, camera bubble, aspect ratios (16:9, 9:16, 1:1, 4:5)
- **Text and audio**: titles, captions, text-to-speech voiceover, music, volume
- **Privacy**: blur, pixelate or cover API keys, emails and anything else on screen
- **Export**: MP4 (1080p, 720p, original) or GIF, rendered locally on the Mac

## Install

1. Download Ciny for macOS 14 or later: [Apple Silicon](https://download.ciny.io/Ciny-arm64.dmg) · [Intel](https://download.ciny.io/Ciny-x64.dmg)
2. Open Ciny → Settings → Agents → **Connect** next to Claude Code. This adds the MCP server and the Ciny skill.
3. Restart any Claude Code session that was already running.

For Codex, Cursor and other clients, Settings → Agents shows the config with the paths for your Mac. It looks like this:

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

The server talks to the running app over a local socket. Recordings stay on your Mac.

## Pricing

Recording, editing and export are free, with no watermark. Free accounts get 300 credits for the AI features and 10 agent-edited recordings. Pro ($19.99/month or $119.99/year) removes the agent limit.

## Links

- Website: https://ciny.io
- Changelog: https://ciny.io/changelog/
- Contact: hello@ciny.io
