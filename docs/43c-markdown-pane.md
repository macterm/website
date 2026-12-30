<!-- page:
slug: markdown-pane
title: Markdown Pane
nav: Markdown Pane
group: Everyday use
description: Show a Markdown file in a pane, with its images, videos, tables and code. Open it from the command palette, Finder or the CLI.
-->

# Markdown Pane

A Markdown pane shows a Markdown file (`.md` or `.markdown`) with its headings, lists, tables, links, code, images and videos. It uses the text styles and colors of macOS, not those of GitHub.

You use a Markdown pane as you use a terminal pane. It splits, resizes, zooms, moves, pins and closes in the same way. It comes back with its file after you quit Macterm. It has no shell, so a close never asks you to confirm.

## Open a file

| Action | Result |
| --- | --- |
| **Open Markdown Pane…** (<kbd>⌘</kbd><kbd>⇧</kbd><kbd>M</kbd>), from the command palette or the **File** menu | Select a file in the open panel. The panel starts in the folder of the focused pane. |
| A double-click in Finder, **Open With → Macterm** or `open -a Macterm README.md` | A Markdown pane in the project that contains the file, if **Open Markdown files in a Markdown pane** is on (the default). If it is off, your editor. See [Open Markdown files in a Markdown pane](/docs/configuration#open-markdown-files-in-a-markdown-pane). |
| **Files** in the command palette | A Markdown pane (see where it opens below), if **Open Markdown files in a Markdown pane** is on. If it is off, your editor. Hold <kbd>⌥</kbd> to open the file with its default app. |
| `macterm open README.md` | A Markdown pane, if **Open Markdown files in a Markdown pane** is on. If it is off, your editor. See [From the CLI](#from-the-cli). |
| A link to another Markdown file in a Markdown pane | The same pane shows the file. |
| A <kbd>⌘</kbd>-click on the path of a Markdown file in a local terminal pane | A Markdown pane beside it, if **Open Markdown files in a Markdown pane** is on. If it is off, the file opens as every other path does. See [Open files in your terminal editor](/docs/configuration#open-files-in-your-terminal-editor). |
| A <kbd>⌘</kbd>-click on the path of a Markdown file in a [remote pane](/docs/remote-projects) | A Markdown pane beside it, with the file of the host. See [Files on an ssh host](#files-on-an-ssh-host). |
| A `markdown:` pane in a [layout file](/docs/declarative-layouts) | A Markdown pane when you apply the layout. |

You can bind another key to **Open Markdown Pane…** in **Settings → Keymaps**.

A path with a line number (`README.md:12`) shows the file from the top. In a desktop widget, a <kbd>⌘</kbd>-click opens a Markdown file as every other text file.

Where the pane opens:

- If a pane of the active tab of the project shows the file, that pane gets the focus. Macterm does not add a second pane.
- If not, the new pane splits the focused pane, or the pane that you <kbd>⌘</kbd>-clicked, along its longer side.
- If the project has no tab, the pane opens in a new tab.
- When no project is open, or the project is a remote project, **Open Markdown Pane…** opens the file in a new tab of Scratch Tabs.

## Files on an ssh host

A Markdown pane can show a file of an ssh host, with the images and videos that it has on the host. Macterm reads the files through its [server on the host](/docs/remote-projects).

- A relative path starts at the current folder of the shell.
- If the host is not connected and the pane has no text yet, the pane shows **Not Connected** and a **Connect** button. The pane also loads the file when another pane connects to the host.
- If the connection stops, the text stays and the pane shows **Connection Lost**, as a remote terminal pane does. Macterm connects again by itself and shows **Reconnecting** during each try. **Reload**, a link, **Back** and **Forward** connect at once. The page stays until the host sends the new one.
- If the host has no Macterm server, or an old one, **Connect** offers to install it.
- The pane does not load the file again when it changes. Right-click and select **Reload**.
- **Edit** opens the file in the editor of the host (`$VISUAL`, `$EDITOR` or `vi`), in a remote pane.
- A link to a file that is not Markdown does nothing. A video that does not play in the text shows only its file name.

## Edit the file

Click **Edit** at the top-right of the pane, or press <kbd>⌘</kbd><kbd>E</kbd>. The file opens in your terminal editor, in a new split or a new tab as **Open in** sets. See [Open files in your terminal editor](/docs/configuration#open-files-in-your-terminal-editor).

When a file on this Mac changes on disk, the pane loads it again and keeps the text on the screen in its position. So a Markdown pane beside your editor shows each save. If you delete the file, the pane keeps its last text.

## Keys

The keys of Macterm (tabs, splits, focus, the command palette) work as in a terminal pane. These keys work while the Markdown pane has the focus:

| Keys | Effect |
| --- | --- |
| <kbd>⌘</kbd><kbd>F</kbd>, <kbd>⌘</kbd><kbd>G</kbd>, <kbd>⇧</kbd><kbd>⌘</kbd><kbd>G</kbd> | Find, find next, find previous. |
| <kbd>⌘</kbd><kbd>C</kbd>, <kbd>⌘</kbd><kbd>A</kbd> | Copy, select all. |
| <kbd>⌘</kbd><kbd>+</kbd>, <kbd>⌘</kbd><kbd>−</kbd>, <kbd>⌘</kbd><kbd>0</kbd> | Make the text larger, smaller, or its normal size. |
| <kbd>⌘</kbd><kbd>E</kbd> | Open the file in your editor. |
| <kbd>⌘</kbd><kbd>←</kbd>, <kbd>⌘</kbd><kbd>→</kbd> | Go back and forward after a link. |
| <kbd>↑</kbd>, <kbd>↓</kbd>, <kbd>Space</kbd>, <kbd>⇧</kbd><kbd>Space</kbd>, <kbd>Page Up</kbd>, <kbd>Page Down</kbd>, <kbd>Home</kbd>, <kbd>End</kbd> | Scroll. |
| <kbd>Esc</kbd> | Close the find bar. It does not close the pane. |

Right-click in the pane for **Back**, **Forward**, **Copy**, **Open in Editor**, **Open with Default App** (only for a file on this Mac), **Reload**, the split items and **Zoom Pane**.

Find does not search the text of a closed section (`<details>`). Open the section first.

## Links

- A link to a heading in the file (`#install`) scrolls to it.
- A link to another Markdown file opens it in the same pane. After a link, a **Back** button shows at the top-right of the pane. The history of Back and Forward does not stay after you quit Macterm.
- A web or mail link opens in its default app.
- A link to any other local file shows the file in Finder. Macterm never runs a file from a link.

## What it shows

- CommonMark, with tables, task lists, strikethrough, plain web addresses, footnotes, alerts (`> [!NOTE]`) and emoji names (`:tada:`).
- Many HTML tags, for example `<img>`, `<picture>`, `<video>`, `<details>`, `<center>`, `<table>`, `<kbd>`, `<sub>` and `<sup>`, and the `align` attribute.
- A `<details>` section opens and closes when you click its title.
- Code blocks with colors for the language of the block.
- Front matter and Mermaid blocks show as code. Math shows as text.

The HTML of a file is data only. No script of a file runs. Colors, fonts and `style` in a file have no effect. Macterm removes an unknown tag and keeps its text.

A file of more than 5 MB, or a file that is not UTF-8, shows a message and an **Open in Editor** button.

## Images and videos

An image or a video can be a file on this Mac (a path relative to the Markdown file, an absolute path, or `file:`), or an `https` address. Macterm does not load `http` addresses. In their place, the pane shows the alt text.

- Macterm sends no cookies and no referrer with a request to the web. The web server still gets your IP address and the time of the request.
- An image can be up to 20 MB, and a video up to 100 MB.
- A GIF moves only while it is on the screen.
- MP4 and QuickTime videos play in the text.
- GitHub writes a video attachment as a link on a line of its own. The pane shows such a link as the video. A private attachment needs a GitHub login, so the pane shows the link.
- Other videos, such as WebM, and a video that does not load, show their file name and an **Open in Browser** button.

How a video plays:

- It has no sound at the start.
- A video with `autoplay` and `loop` has no controls. Click it to play or stop it.
- Each other video has the system controls.
- A video that is not on the screen stops, and plays again when it comes back on the screen.
- With **Reduce Motion** on (System Settings → Accessibility → Display), no video or GIF plays by itself.

## From the CLI

`macterm open <file>` opens a text file in a new pane. If **Open Markdown files in a Markdown pane** is on, a Markdown file shows in a Markdown pane. If it is off, the file opens in your editor. Each other text file always opens in [your editor](/docs/configuration#open-files-in-your-terminal-editor).

A relative path starts at the current folder. The command takes the target options of `pane split`:

```sh
macterm open README.md
macterm open docs/plan.md --direction down --no-focus
```

| Option | Effect |
| --- | --- |
| `--direction right\|left\|down\|up\|auto` | The side of the new pane. `auto` (the default) selects the longer axis. |
| `--no-focus` | Do not change the focus or the zoom. |
| `--project`, `--tab`, `--pane`, `--session` | The pane to split. The default is the pane that runs the command, else the focused pane. `--project` alone is the focused pane of the active tab of that project. |
| `--json` | Print JSON in place of a table. |

The command prints the row of the pane, as `pane list` does. If a Markdown pane of the tab shows the file already, that pane gets the focus, and the command adds no pane. A project with no tab gets a new tab.

The file must be on this Mac. The command gives an error for a remote project, a remote pane, a folder, a missing file and a file that is not text.

In `pane list`, a Markdown pane shows its file name in place of the process, `-` for its session, and no state. In `--json`, it has its path in `markdown`, and no `session`, `process` or `state`. `pane run`, `pane key`, `pane dump` and `pane inspect` exit with `1` on a Markdown pane:

```console
macterm: that pane shows a Markdown file, so it has no terminal
  hint: run `macterm pane list` to find a pane with a session
```
