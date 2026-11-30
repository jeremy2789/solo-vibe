#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { McpIndex } from "@vibe-to-prod/build";
import { createServer } from "./server.js";

// mcp-index.json is copied next to this file at build time. build.mjs bundles the internal engine
// and schema packages into this file, so the published package needs only its npm dependencies.
const index = JSON.parse(readFileSync(new URL("./mcp-index.json", import.meta.url), "utf8")) as McpIndex;
const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")) as { version: string };
await createServer(index, version).connect(new StdioServerTransport());
