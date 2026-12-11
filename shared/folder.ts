export const DEFAULT_FOLDER = ".worktrees";

export function normalizeFolder(input: string) {
  const segments = input.trim().replaceAll("\\", "/").split("/").filter((s) => s !== "" && s !== ".");
  if (segments.length === 0 || /^(\/|\\|[A-Za-z]:)/.test(input.trim())) return undefined;
  if (segments.some((s) => s === ".." || s === ".git")) return undefined;
  return segments.join("/");
}
