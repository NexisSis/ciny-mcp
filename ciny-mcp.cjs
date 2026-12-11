#!/usr/bin/env node
'use strict'

// A pipe between the agent's stdio and the running Ciny's socket. It does not
// understand the protocol: all MCP logic lives in the app, so new tools
// do not require users to reinstall.
const net = require('node:net')
const os = require('node:os')
const path = require('node:path')

// Ciny's Connect button passes the socket path. Run on its own (npx ciny-mcp),
// the bridge uses the path a standard install of the app listens on.
const socketPath =
  process.argv[2] ||
  path.join(os.homedir(), 'Library', 'Application Support', 'Ciny', 'agent.sock')

const socket = net.connect(socketPath)

socket.on('connect', () => {
  process.stdin.pipe(socket)
  socket.pipe(process.stdout)
})

socket.on('error', (error) => {
  const notRunning = error.code === 'ENOENT' || error.code === 'ECONNREFUSED'
  process.stderr.write(
    notRunning
      ? 'Ciny is not running. Open the app, then restart your agent.\n'
      : `Ciny connection failed: ${error.message}\n`,
  )
  process.exit(1)
})

socket.on('close', () => process.exit(0))
process.stdin.on('end', () => socket.end())
