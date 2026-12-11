# Installing the Ciny MCP server

Ciny's MCP server runs inside the Ciny app on macOS 14 or later. There is no package to build.

1. Check that Ciny is installed at /Applications/Ciny.app. If it isn't, ask the user to download it from https://ciny.io (Apple Silicon: https://download.ciny.io/Ciny-arm64.dmg, Intel: https://download.ciny.io/Ciny-x64.dmg), open it and sign in. You cannot do this step for them.
2. Add this server to the MCP settings:

```json
{
  "mcpServers": {
    "ciny": {
      "command": "/Applications/Ciny.app/Contents/MacOS/Ciny",
      "args": [
        "/Applications/Ciny.app/Contents/Resources/agent/ciny-mcp.cjs",
        "<home>/Library/Application Support/Ciny/agent.sock"
      ],
      "env": { "ELECTRON_RUN_AS_NODE": "1" }
    }
  }
}
```

Replace `<home>` with the user's home directory, for example /Users/jane.

3. Ciny must be running. If a tool call returns "Ciny is not running", ask the user to open the app.
4. Call `get_app_state` to check the connection. Then call `get_guide` before editing a recording.
