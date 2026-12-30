<!-- page:
slug: declarative-layouts
title: Declarative layouts
nav: Declarative layouts
group: Projects & sessions
description: Describe the tabs, splits and commands of a project in YAML.
-->

# Declarative layouts

Describe the tabs, splits and commands of a project in YAML. The files are in `~/.config/macterm/projects/`, one file for each project. Macterm matches a file to a project by `path`. The file name does not matter.

```yaml title="~/.config/macterm/projects/myapp.yaml"
name: "MyApp"
path: "~/dev/myapp"
tabs:
  - run: "npm run dev"
  - name: "Dev"
    split:
      direction: horizontal
      ratio: 0.6
      first:  { cwd: "./api", run: "npm run dev" }
      second: {} # plain shell pane
```

Each tab is a leaf pane (`cwd`, `run` and `shell`) or a `split`. A `split` has a `direction`, a `ratio`, and the children `first` and `second`. A bare `{}` is a plain shell.

A leaf pane with `markdown` shows a Markdown file in a [Markdown pane](/docs/markdown-pane), in place of a shell. The path is relative to the project folder, as `cwd` is. `~` and absolute paths also work. In the layout of the pinned tabs, write an absolute path or a path that starts with `~`. Such a pane cannot have `cwd`, `run` or `shell`.

**Save layout** writes each Markdown pane with its file. When you apply the layout, a pane that shows the same file stays open. Apply closes another Markdown pane and does not ask, because no program runs in it.

```yaml
tabs:
  - split:
      direction: horizontal
      first:  { run: "hx docs/plan.md" }
      second: { markdown: "docs/plan.md" }
```

## Applying and saving

| Command palette | Effect |
| --- | --- |
| **Save layout** | Writes your current workspace to the file. |
| **Apply layout** | Changes the live workspace to match the file. Macterm keeps the panes that match. It starts again the panes that are different. |

When you select a project or start Macterm again, Macterm restores your last session. It does not read the file. The file has an effect only when you run **Apply layout**.

**Apply layout** and **Save layout** are also in the right-click menu of a project in the sidebar. There, they act on that project, also when a different project is open. **Apply layout** is gray when no file matches the project, or when the file has no tabs.

## What a save keeps

**Save layout** writes a `run:` line only when the line runs the same again.

- In zsh, bash 4 or later, fish and nushell, Macterm writes the command that you typed, with its quotes and pipes: `tail -f notes.md | grep clover`. It does this when it can show that your words are what runs. It can show this for `~`, for `$HOME` and, in a local pane, for a pattern such as `*.md` that still names the same files.
- When it cannot show this, and in other shells, Macterm writes one command from its arguments and quotes them: `sh loop.sh 'two words'`. A variable or a pattern is then its value: `tail -f $LOG` is saved as `tail -f app.log`. Other shells are `/bin/bash` on macOS, a shell that you started in a shell and an `ssh` that you typed.

**The file can contain the value of a variable.** `curl -H "X: $TOKEN" …` can put your token in the file. Read the file before you share it.

Macterm cannot write these:

- A pipe or a redirect in a shell of the second kind.
- A pipe with a backtick, `$(…)`, a variable other than `$HOME`, braces such as `{a,b}` or `**`.
- A pipe with a pattern in a remote pane, or with a pattern whose files changed.
- A nushell pipe with a word in backticks or a raw string (`r#'…'#`).
- A pipe with a word that has a line break.
- A list of commands, such as `make && ./app` or `cd web && npm test`, and a loop.
- A command with a variable before it, such as `PORT=3000 npm start`, or with a redirect to a file.
- A pipe in a remote pane that started before an update of Macterm. Restart the session of that pane.

Macterm then saves the layout without that line. It shows the command that it left out, with its tab. For two or more commands, it shows their count and a **Show Commands** button with the list. If the file has a `run:` or a `shell:` line, Macterm does not change the file. Quit the command and save again, or add the line to the file yourself.

An alias or a function that runs one command can be saved as the command that it runs.

## The list of layout files

**Settings → General → Layouts** shows each file in the folder. A file can have no project, for example after you remove the project. To make a project from such a file, open the menu of the file and select **Create Project**. To delete a file, select **Remove**. The project stays.

## Remote projects

Set `path` to a remote spec. The tabs then start on that host. Add `zmxPath` only if Macterm cannot find zmx by itself.

```yaml
path: "devbox:~/dev/api"
zmxPath: "~/bin/zmx"
```

See [remote projects](/docs/remote-projects).
