"use strict";

const { createServer } = require("node:http");
const { readFile } = require("node:fs/promises");
const { join } = require("node:path");

const host = "127.0.0.1";
const port = 8765;
const address = `${host}:${port}`;
const origin = `http://${address}`;
const models = new Set(["qwen/qwen3.8-omni-flash:free", "qwen/qwen3.7-flash:free"]);
const files = {
  "/": ["index.html", "text/html"],
  "/index.html": ["index.html", "text/html"],
  "/app.js": ["app.js", "text/javascript"],
  "/style.css": ["style.css", "text/css"],
  "/content.json": ["content.json", "application/json"]
};

function sendJSON(response, status, value) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  }).end(JSON.stringify(value));
}

function sendError(response, status, code, message) {
  sendJSON(response, status, { error: { code, message } });
}

async function proxyChat(request, response) {
  if (request.method !== "POST") return sendError(response, 405, "method", "Use POST.");
  if (request.headers.origin && request.headers.origin !== origin) {
    return sendError(response, 403, "origin", "Open the local study space to use this endpoint.");
  }
  const authorization = request.headers.authorization;
  if (!/^Bearer [\w.-]+$/.test(authorization || "")) {
    return sendError(response, 401, "missing_key", "Enter an xKiro key in Settings.");
  }

  let body = "";
  request.setEncoding("utf8");
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    body += chunk;
    if (Buffer.byteLength(body) > 128 * 1024) {
      return sendError(response, 413, "size", "The study input is too long.");
    }
  }

  let input;
  try {
    input = JSON.parse(body);
  } catch {
    return sendError(response, 400, "json", "Invalid study input.");
  }
  if (!models.has(input?.model) || !Array.isArray(input.messages) ||
      input.messages.length !== 2 || !input.messages.every((message, index) =>
        message?.role === (index === 0 ? "system" : "user") && typeof message.content === "string")) {
    return sendError(response, 400, "input", "Use one of the study app’s free models and provide study input.");
  }

  // Forward only to xKiro. Keep the key in memory for the duration of this request.
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, 26_000);
  response.once("close", abort);
  try {
    const upstream = await fetch("https://api.xkiro.com/v1/chat/completions", {
      method: "POST",
      redirect: "error",
      headers: { Authorization: authorization, "Content-Type": "application/json" },
      body: JSON.stringify({ model: input.model, messages: input.messages, max_tokens: 2300, temperature: 0.25 }),
      signal: controller.signal
    });
    const result = await upstream.json().catch(() => null);
    if (!result) return sendError(response, upstream.ok ? 502 : upstream.status, "provider_response", "xKiro returned an unreadable response.");
    sendJSON(response, upstream.status, result);
  } catch {
    if (response.destroyed) return;
    if (controller.signal.aborted) sendError(response, 504, "timeout", "xKiro did not respond in time.");
    else sendError(response, 502, "provider_connection", "The local server could not reach xKiro.");
  } finally {
    clearTimeout(timer);
    response.removeListener("close", abort);
  }
}

const server = createServer(async (request, response) => {
  try {
    if (request.headers.host !== address) return sendError(response, 403, "host", `Open ${origin}/.`);
    const { pathname } = new URL(request.url, origin);
    if (pathname === "/api/xkiro/chat/completions") return await proxyChat(request, response);
    if (!Object.hasOwn(files, pathname)) return sendError(response, 404, "not_found", "Page not found.");
    if (request.method !== "GET" && request.method !== "HEAD") return sendError(response, 405, "method", "Use GET or HEAD.");

    const [filename, mime] = files[pathname];
    const body = await readFile(join(__dirname, filename));
    response.writeHead(200, { "Content-Type": `${mime}; charset=utf-8`, "Cache-Control": "no-cache" });
    response.end(request.method === "HEAD" ? undefined : body);
  } catch {
    if (!response.headersSent && !response.destroyed) sendError(response, 500, "local_server", "The local server couldn’t complete the request.");
  }
});

server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `Port ${port} is already in use. Close the other server or open ${origin}/ if it’s already running Study Space.` : error.message);
  process.exitCode = 1;
});
server.listen(port, host, () => console.log(`Study Space is ready at ${origin}/`));
