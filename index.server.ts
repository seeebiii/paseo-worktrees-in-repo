import type { PluginServerContext } from "@getpaseo/plugin/server";
import { excludeFromGit, folderFromPaseoJson, inRepoWorktreePath } from "./server/placement.ts";
import { DEFAULT_FOLDER, normalizeFolder } from "./shared/folder.ts";
import { placement } from "./shared/settings.ts";

export default function contribute(server: PluginServerContext) {
  const settings = server.registerSettings(placement);

  const removeHook = server.addHook("worktree.create.before", async ({ request }) => {
    const current = await settings.read();
    const hostFolder = current.status === "ready" ? normalizeFolder(current.values.defaultFolder) : undefined;
    const folder = folderFromPaseoJson(request.repoRoot) ?? hostFolder ?? DEFAULT_FOLDER;
    excludeFromGit(request.repoRoot, folder);
    return { ...request, path: inRepoWorktreePath(request.repoRoot, folder, request.slug) };
  });

  return removeHook;
}
