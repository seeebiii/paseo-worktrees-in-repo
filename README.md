# paseo-worktrees-in-repo

A [Paseo](https://paseo.sh) plugin that creates worktrees inside the repository, at `<repo>/<folder>/<name>`, instead of under `~/.paseo/worktrees`.

Paseo's `worktrees.root` setting resolves relative paths against `PASEO_HOME`, so it cannot place worktrees per repository. This plugin uses the [`worktree.create.before`](https://paseo.sh/docs/plugins/hooks#worktreecreatebefore) hook to do that.

## Choosing the folder

The plugin uses the first of these that is set:

1. `worktree.defaultFolder` in the repository's `paseo.json`:

   ```json
   {
     "worktree": { "defaultFolder": "claude/.worktrees" }
   }
   ```

   The plugin reads the file in the main checkout, so an uncommitted change takes effect right away. Paseo itself ignores the key.

2. **Default folder** in the plugin's settings (**Settings → Plugins → Worktrees in repo → cog**). It applies to every repository on the host.
3. `.worktrees`.

The folder must be a relative path inside the repository. Paths with `..` or `.git` are rejected, and an invalid `paseo.json` value is ignored. If the destination already exists, the plugin adds a suffix: `<name>-2`, `<name>-3`, and so on.

## Git

The plugin adds the folder to `<repo>/.git/info/exclude`, so it stays out of `git status`. It never changes the tracked `.gitignore`.

## Limits

- It applies to every repository on the daemon. Existing worktrees stay where they are.
- Tools that scan the repository tree (test runners, linters, type checkers, workspace globs) may pick up the copies inside the worktree folder. Exclude the folder in their configuration if needed.

## Install

Requires Paseo 0.20.2 or newer.

1. Turn on **Settings → Plugins → Enable plugins**, or set `"pluginsEnabled": true` in the daemon's `config.json`.
2. Install the plugin:

   ```bash
   paseo plugin install https://github.com/seeebiii/paseo-worktrees-in-repo
   ```

   Or from a local clone:

   ```bash
   paseo plugin install /absolute/path/to/paseo-worktrees-in-repo
   ```

To remove it: `paseo plugin remove worktrees-in-repo`.

## Development

```bash
npm install
npm run typecheck
npm test
```

After a change to a locally installed copy, run `paseo plugin reload worktrees-in-repo`.

## License

[MIT](LICENSE)
