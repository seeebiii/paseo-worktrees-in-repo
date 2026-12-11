import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { normalizeFolder } from "../shared/folder.ts";
import { excludeFromGit, folderFromPaseoJson, inRepoWorktreePath } from "./placement.ts";

test("normalizeFolder accepts relative paths and rejects escapes", () => {
  assert.equal(normalizeFolder(".worktrees"), ".worktrees");
  assert.equal(normalizeFolder("./claude/.worktrees/"), "claude/.worktrees");
  assert.equal(normalizeFolder("claude\\wt"), "claude/wt");
  for (const bad of ["", " ", "/abs", "C:\\x", "../out", "a/../../b", ".git/wt", "."]) {
    assert.equal(normalizeFolder(bad), undefined, bad);
  }
});

test("inRepoWorktreePath adds a numeric suffix when the destination exists", () => {
  const taken = new Set(["/src/app/claude/wt/x", "/src/app/claude/wt/x-2"]);
  assert.equal(inRepoWorktreePath("/src/app", "claude/wt", "x", () => false), "/src/app/claude/wt/x");
  assert.equal(inRepoWorktreePath("/src/app", "claude/wt", "x", (p) => taken.has(String(p))), "/src/app/claude/wt/x-3");
});

test("folderFromPaseoJson reads worktree.defaultFolder and ignores invalid values", () => {
  const repo = mkdtempSync(join(tmpdir(), "wt-"));
  assert.equal(folderFromPaseoJson(repo), undefined);
  writeFileSync(join(repo, "paseo.json"), JSON.stringify({ worktree: { defaultFolder: "claude/.worktrees" } }));
  assert.equal(folderFromPaseoJson(repo), "claude/.worktrees");
  writeFileSync(join(repo, "paseo.json"), JSON.stringify({ worktree: { defaultFolder: "../x" } }));
  assert.equal(folderFromPaseoJson(repo), undefined);
});

test("excludeFromGit appends the folder once", () => {
  const repo = mkdtempSync(join(tmpdir(), "wt-"));
  mkdirSync(join(repo, ".git", "info"), { recursive: true });
  writeFileSync(join(repo, ".git", "info", "exclude"), "# comment");
  excludeFromGit(repo, "claude/.worktrees");
  excludeFromGit(repo, "claude/.worktrees");
  assert.equal(readFileSync(join(repo, ".git", "info", "exclude"), "utf8"), "# comment\n/claude/.worktrees/\n");
});
