# For Glama's automated checks. The bridge is a stdio pipe to the Ciny Mac app's
# local socket, so inside a container it starts, finds no app, and exits with
# "Ciny is not running". The tools themselves live in the app (macOS 14+).
FROM node:22-alpine
WORKDIR /app
COPY package.json ciny-mcp.cjs ./
ENTRYPOINT ["node", "ciny-mcp.cjs"]
