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

## The list of layout files

**Settings → General → Layouts** shows each file in the folder. A file can have no project, for example after you remove the project. To make a project from such a file, open the menu of the file and select **Create Project**. To delete a file, select **Remove**. The project stays.

## Remote projects

Set `path` to a remote spec. The tabs then start on that host. Add `zmxPath` only if Macterm cannot find zmx by itself.

```yaml
path: "devbox:~/dev/api"
zmxPath: "~/bin/zmx"
```

See [remote projects](/docs/remote-projects).
