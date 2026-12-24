import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { BUNDLED_CONTEXT_FILES } from "@/lib/context/bundled";
import {
  getContextFile,
  listContextFiles,
  normalizeContextPath,
  parseContextHeader,
  stripContextHeader,
} from "@/lib/context/catalog";
import { dispatchAgentTool } from "@/lib/agent/tools";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contextDir = path.join(root, "context");

function walk(dir: string, prefix = ""): string[] {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full, rel));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(rel);
    }
  }
  return files.sort();
}

describe("context catalog", () => {
  it("bundles every markdown file under context/", () => {
    assert.equal(statSync(contextDir).isDirectory(), true);
    const disk = walk(contextDir);
    assert.deepEqual(Object.keys(BUNDLED_CONTEXT_FILES).sort(), disk.sort());
    for (const filePath of disk) {
      const markdown = readFileSync(path.join(contextDir, filePath), "utf8");
      assert.equal(BUNDLED_CONTEXT_FILES[filePath], markdown, filePath);
    }
  });

  it("requires the handoff layout", () => {
    const paths = listContextFiles().map((file) => file.path);
    for (const required of [
      "README.md",
      "CLAUDE.md",
      "AGENTS.md",
      "company/about.md",
      "company/strategy.md",
      "company/communication-style.md",
      "company/operating-rules.md",
      "agents/ownership.md",
      "agents/how-to-update.md",
      "clients/index.md",
    ]) {
      assert.ok(paths.includes(required), required);
    }
    assert.ok(paths.some((filePath) => filePath.startsWith("clients/") && filePath !== "clients/index.md"));
    assert.ok(paths.some((filePath) => filePath.startsWith("playbooks/")));
  });

  it("starts every file with title, owner, last updated, and purpose", () => {
    for (const file of listContextFiles()) {
      const parsed = parseContextHeader(BUNDLED_CONTEXT_FILES[file.path] ?? "");
      assert.ok(parsed.title && parsed.title !== "Untitled", file.path);
      assert.ok(parsed.owner, `${file.path} owner`);
      assert.ok(parsed.lastUpdated, `${file.path} last updated`);
      assert.ok(parsed.purpose, `${file.path} purpose`);
    }
  });

  it("does not keep contact markdown files", () => {
    for (const filePath of Object.keys(BUNDLED_CONTEXT_FILES)) {
      assert.equal(filePath.startsWith("contacts/"), false, filePath);
    }
  });

  it("leaves company strategy as not decided yet", () => {
    const strategy = getContextFile("company/strategy.md");
    assert.ok(strategy);
    assert.match(strategy.markdown, /not decided yet/i);
  });

  it("rejects path traversal", () => {
    assert.equal(normalizeContextPath("../secret.md"), null);
    assert.equal(normalizeContextPath("/etc/passwd"), null);
    assert.equal(getContextFile("clients/../../README.md"), null);
  });

  it("strips the repeated header from the rendered body", () => {
    const file = getContextFile("company/strategy.md");
    assert.ok(file);
    const body = stripContextHeader(file.markdown);
    assert.equal(body.startsWith("# "), false);
    assert.equal(body.includes("**Owner:**"), false);
    assert.match(body, /not decided yet/i);
  });

  it("reads a file through the MCP dispatch without a database write", async () => {
    const listed = (await dispatchAgentTool("list_context_files", {}, null as never)) as { path: string }[];
    assert.ok(listed.some((file) => file.path === "README.md"));
    const file = (await dispatchAgentTool(
      "get_context_file",
      { path: "company/operating-rules.md" },
      null as never,
    )) as { markdown: string };
    assert.match(file.markdown, /Nothing reaches a client's real address untested/);
  });
});
