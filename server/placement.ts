import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { normalizeFolder } from "../shared/folder.ts";

// Reads the working copy, not the committed base branch Paseo itself reads paseo.json from.
export function folderFromPaseoJson(repoRoot: string) {
  try {
    const config = JSON.parse(readFileSync(join(repoRoot, "paseo.json"), "utf8"));
    const folder = config?.worktree?.defaultFolder;
    return typeof folder === "string" ? normalizeFolder(folder) : undefined;
  } catch {
    return undefined;
  }
}

export function inRepoWorktreePath(repoRoot: string, folder: string, slug: string, exists = existsSync) {
  const base = join(repoRoot, folder, slug);
  let path = base;
  for (let n = 2; exists(path); n++) path = `${base}-${n}`;
  return path;
}

// .git/info/exclude keeps the folder out of `git status` without touching the tracked .gitignore.
export function excludeFromGit(repoRoot: string, folder: string) {
  const exclude = join(repoRoot, ".git", "info", "exclude");
  const line = `/${folder}/`;
  try {
    const content = existsSync(exclude) ? readFileSync(exclude, "utf8") : "";
    if (content.split("\n").includes(line)) return;
    appendFileSync(exclude, `${content && !content.endsWith("\n") ? "\n" : ""}${line}\n`);
  } catch {
    // ponytail: best effort; a repo without .git/info (e.g. a submodule) just shows the folder as untracked
  }
}
