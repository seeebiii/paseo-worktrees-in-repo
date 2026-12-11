Creates new worktrees inside the repository they belong to, at `<repo>/<folder>/<name>`, instead of under the Paseo home directory. The folder is `.worktrees` unless you change it. If a worktree folder already exists, a numeric suffix is added (`<name>-2`, `<name>-3`, and so on).

## Choosing the folder

The plugin uses the first of these that is set:

1. `worktree.defaultFolder` in the repository's `paseo.json`, for example `"worktree": { "defaultFolder": "claude/.worktrees" }`. The plugin reads the file in the main checkout, so an uncommitted change takes effect right away.
2. **Default folder** in this plugin's settings. It applies to every repository on the host.
3. `.worktrees`.

The folder must be a relative path inside the repository. Paths with `..` or `.git` are rejected; an invalid `paseo.json` value is ignored.

## Git

The plugin adds the folder to the repository's `.git/info/exclude`, so it does not show up in `git status`. It does not change your tracked `.gitignore`.

## Limits

It applies to every repository on the daemon where it is installed. Existing worktrees stay where they are.

Tools that scan the repository tree, such as test runners, linters, type checkers or workspace globs, may pick up the copies inside the worktree folder. Exclude that folder in their configuration if needed.

Requires Paseo 0.20.2 or newer with plugins enabled.
