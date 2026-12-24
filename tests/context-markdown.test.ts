import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { contextMarkdownToHtml } from "@/lib/context/markdown";

describe("contextMarkdownToHtml", () => {
  it("renders headings, lists, and tables", () => {
    const html = contextMarkdownToHtml(
      ["# Title", "", "- one", "- two", "", "| A | B |", "|---|---|", "| 1 | 2 |"].join("\n"),
    );
    assert.match(html, /<h1>Title<\/h1>/);
    assert.match(html, /<ul>/);
    assert.match(html, /<li>one<\/li>/);
    assert.match(html, /<table>/);
    assert.match(html, /<td>1<\/td>/);
  });

  it("escapes raw HTML", () => {
    const html = contextMarkdownToHtml('<script>alert("x")</script>');
    assert.equal(html.includes("<script>"), false);
    assert.match(html, /&lt;script&gt;/);
  });

  it("drops javascript: links", () => {
    const html = contextMarkdownToHtml("[click](javascript:alert(1))");
    assert.equal(html.includes("javascript:"), false);
    assert.match(html, /click/);
  });
});
