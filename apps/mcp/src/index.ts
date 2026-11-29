#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import type { McpIndex } from "@vibe-to-prod/build";
import { createServer } from "./server.js";

// mcp-index.json is copied next to this file at build time. The package still imports the internal
// workspace packages engine and schema, so it is not publishable as is (see docs/STATUS.md).
const index = JSON.parse(readFileSync(new URL("./mcp-index.json", import.meta.url), "utf8")) as McpIndex;
await createServer(index).connect(new StdioServerTransport());
