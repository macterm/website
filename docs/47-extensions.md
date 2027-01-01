<!-- page:
slug: extensions
title: Extensions
nav: Extensions
group: Extensions
description: Add screens to the command palette and cards for the project screen with extensions. Install them from the Macterm repository or write your own in YAML. The output of a command becomes rows that you can search. Each row opens another screen or runs a command.
-->

# Extensions

An extension adds to what Macterm can do. Today, an extension adds screens to the [command palette](/docs/command-palette): Git branches and worktrees, Docker containers, SSH hosts, Kubernetes pods, and anything that a command can list. It can also have [cards](#cards) for the project screen, which show the rows of a list without the palette. You add them with Customize. Install an extension from **Settings → Extensions** (see [sharing an extension](#sharing-an-extension)), or write your own. Each extension brings one or more palettes. Each palette appears in the **Palettes** section of the command palette, with a chevron. When you select it, its screen opens in the same place.

An extension is a folder in `~/.config/macterm/extensions/`. The folder has an `extension.yaml` file and a `palettes/` folder with one YAML file for each palette. Macterm reads the folder again each time that the palette opens. When you save a file, that is all that you do. You do not reload or restart anything.

This page shows how to make an extension and how to share it. The [palette reference](/docs/extension-palettes) gives every key of a palette file. The [examples](/docs/extension-examples) are complete palettes that you can copy.

> Earlier versions of Macterm also read palette files in `~/.config/macterm/palettes/`. Macterm does not read that folder now. To keep a palette from it, put the file in the `palettes/` folder of an extension.

## A first extension

Make the folder `~/.config/macterm/extensions/git/`. Put an `extension.yaml` file in it, which gives the name and the description of the extension:

```yaml title="~/.config/macterm/extensions/git/extension.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/extension.schema.json
name: Git
description: Switch to, log or diff the branches of the project
icon: arrow.triangle.branch
```

Then put the palette in `palettes/`:

```yaml title="~/.config/macterm/extensions/git/palettes/git.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/palette.schema.json
name: Git
description: The current project's branches
root: branches
nodes:
  branches:
    list: git branch --format='%(refname:short)'
    export: { BRANCH: . }
    enter: branch
  branch:
    items:
      - { title: Switch to it, action: { run: git switch "$BRANCH", in: split } }
      - { title: Log, action: { run: git log --oneline --graph "$BRANCH", in: split } }
      - { title: Diff against HEAD, action: { run: git diff HEAD..."$BRANCH", in: split } }
```

Press <kbd>⌘P</kbd>, type `git` and press <kbd>Return</kbd>. The screen lists the branches of the active project. Select a branch. A second screen shows what you can do with it. The pills above the palette read **Git › main**. Select **Log**. `git log` runs in a split next to the focused pane.

The [palette reference](/docs/extension-palettes) tells what each key of this file does.

## The extension file

`extension.yaml` has these keys:

| Key | |
| --- | --- |
| `name` | Required. The name of the extension in Settings → Extensions. |
| `description` | Required. One line on its card that says what the extension is for. |
| `icon` | The icon of its card and of the row and the pill of each of its palettes. Give the name of an [SF Symbol](https://developer.apple.com/sf-symbols/), or the path of a PNG file in the extension folder, for example `icon.png`. See [Icon files](#icon-files). The default is `puzzlepiece.extension`. |
| `authors` | The GitHub usernames of the people who maintain it. An extension in the Macterm repository must have them. An extension that you write for yourself does not need them. |
| `cards` | The listings of its palettes that are also cards. See [Cards](#cards). |

### Icon files

An extension can bundle its own icon in place of an SF Symbol. Put a PNG file in the extension folder, and give its path in `icon`:

```yaml
name: Git
description: Switch to, log or diff the branches of the project
icon: icon.png
```

The file must be a PNG of exactly 128×128 pixels. Macterm draws it as a template image, as it draws an SF Symbol. The alpha channel is the shape, and the color comes from the theme. Thus, use a single shape on a transparent background. Colors in the file are not shown.

The nodes, items and listing rows of a palette can show PNG files of the extension folder too, with the same rule. See [Icons](/docs/extension-palettes#icons).

If the file is missing or has a different size, Macterm shows the default icon. Settings → Extensions then shows a warning on the extension with the reason. An extension in the Macterm repository with such an icon cannot be installed. When you change the file, Macterm shows the new icon the next time that you open the palette.

## Cards

A card names one listing of a palette and an interval. It is for the rows that you want to see without opening the palette.

Add a card to the [project screen](/docs/project-screen) from the card gallery. Macterm does not add a card to the screen when you install or update an extension. On the screen you can move, resize and remove cards.

A click on a row of a card does what the row does in the palette. When the row opens a screen, Back goes up to the first screen of the palette. When that first screen lists the same items as the card (for example, all the pull requests and the open pull requests), the list of the card is not a separate step. When the palette starts with a menu, Back goes to the list of the card first. A click on the title of a card opens its palette at the root, where you can search all of the palette.

Each entry of `cards:` has these keys:

| Key | |
| --- | --- |
| `name` | Required. The title of the card. |
| `palette` | Required. The palette that has the listing: the name of its file in `palettes/`, without `.yaml`. |
| `node` | The node of the palette that lists the rows. It must have `list:`. The default is the root of the palette. |
| `every` | How often the command runs again, in seconds (`60s`) or minutes (`5m`). The default is `60s`. The shortest is `15s`. |
| `size` | The size that the card gallery selects first for the card: `small`, `medium` or `large`. The default is `medium`. |
| `sizes` | The sizes that the card can have, for example `[small, medium]`. The default is all three. The size in `size` must be one of them. |
| `template` | How the card shows the rows: `list` (each row as in the palette) or `stats` (each row as a number with a label). The default is `list`. See [Stats](#stats). |
| `at` | What the card shows at a size, when that is different. See [A card with another view at a size](#a-card-with-another-view-at-a-size). |
| `replaces` | The older cards that this card takes the place of. See [Rename a card](#rename-a-card). |

A card runs its node alone. It gets no `export:` of a node above it. If a node uses a variable that a parent node exports, make a node for the card that works alone.

To give each row short text and a colored dot, add [`detail:` and `state:`](/docs/extension-palettes#detail-and-state) to the listing.

Extension cards show only for a local project with a folder. A [remote project](/docs/remote-projects) shows none.

### When a card runs

A card runs its command only when all of these are true:

- The project screen shows the card.
- Macterm is the active app.
- The window is on the screen. A window that is minimized, on a different space or fully covered by other windows runs nothing.

The card runs:

- When it comes into view.
- When Macterm becomes active again.
- When its window is on the screen again.
- When `every:` has passed since the end of its last run.

A card has one run at a time. If a run takes longer than `every:`, the card does not start a second run. While a card cannot run, it keeps what it showed.

Each run starts in the folder of the project. First the `when:` of the palette runs. If it passes, the `list:` of the node runs. The `when:` command has 10 seconds to finish, and the `list:` command has 30 seconds.

### What a card shows

Before its first run ends, a card shows a spinner. If a run gives no rows, the card does not hide. It shows one of these lines:

| Result | The card shows |
| --- | --- |
| The command lists no rows | **Nothing to show** |
| The `when:` of the palette fails or does not end in 10 seconds | Its `unavailable:` text, or **Unavailable** when the palette has none. The card hides the rows of earlier runs. |
| The command does not end in 30 seconds | `The command did not finish within 30 seconds.` |
| The command fails, and a program of the palette's `requires:` is not on the `PATH` | `Needs <program>`, or `Needs git, jq` for two or more programs |
| The command fails in a different way | What it wrote to stderr, or `The command exited with status <n>.` |
| The command ends with status 0, but Macterm cannot read its output | The parse error, for example `Output is not JSON: …` |

A long error shows on 3 lines. Its help text has all of it.

When a failed run comes after a run that gave rows, the card keeps the old rows. A warning sign shows at the end of the title line, and the error is its help text.

To show a reason in place of **Nothing to show**, end the command with a status that is not 0, and write one short line to stderr.

### A card example

This makes a **Worktrees** extension with a card. Make the folder `~/.config/macterm/extensions/worktrees/`, and make its `extension.yaml` with `cards:`:

```yaml title="~/.config/macterm/extensions/worktrees/extension.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/extension.schema.json
name: Worktrees
description: Open the worktrees of the repository
icon: arrow.triangle.branch
cards:
  - name: Worktrees
    palette: worktrees
    node: worktrees
    every: 60s
```

Then put its palette in `palettes/worktrees.yaml`. Its `worktrees` node lists each worktree of the repository. A row opens the worktree in a new tab, and <kbd>⌥↩</kbd> opens it in a split:

```yaml title="~/.config/macterm/extensions/worktrees/palettes/worktrees.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/palette.schema.json
name: Worktrees
description: Open a worktree of the repository
requires: [git]
when: { run: git rev-parse --git-dir, unavailable: Not a git repository }
root: worktrees
nodes:
  worktrees:
    list: git worktree list --porcelain | sed -n 's/^worktree //p'
    action: { cwd: . }
    alt: { cwd: ., in: split }
```

### Stats

A stats card shows each row as a number with a label. The `detail:` of the row is the number, in large type. The `title:` of the row is the label under it. A `title:` that is the same as the name of the card shows no label. The `state:` dot of the row shows after the label. The node of a stats card must have `detail:`.

When a run gives a new number for a row with the same `title:`, the number rolls to its new value. A number with a sign or a unit rolls only when its unit and its count of digits stay the same (`47 %` to `52 %`). If not, it changes at once (`99 %` to `100 %`). A row with a new title is a new stat, and its number does not roll. Thus do not put the count in the title.

The command gives the number. Macterm does not count the rows. Thus the number must be exact: a count of a list that the command cuts is wrong (`gh pr list` lists 30 pull requests by default).

A small card shows the first stat. A medium or a large card shows the first two, side by side. When the window is narrow and the cards are one under the other, a small card also shows two. A row with no `detail:` value shows no stat. A card with no stat shows **Nothing to show**, or the error of its last run. A click on a stat does what its row does in the palette.

This makes a **Notes** extension with a stats card. It counts the `TODO` and `FIXME` notes in the files of the repository:

```yaml title="~/.config/macterm/extensions/notes/extension.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/extension.schema.json
name: Notes
description: Count the TODO and FIXME notes of the repository
icon: checklist
cards:
  - name: Notes
    palette: notes
    template: stats
```

```yaml title="~/.config/macterm/extensions/notes/palettes/notes.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/palette.schema.json
name: Notes
description: Count the TODO and FIXME notes of the repository
requires: [git]
when: { run: git rev-parse --git-dir, unavailable: Not a git repository }
root: counts
nodes:
  counts:
    list: |
      printf '{"label":"TODO","count":%s}\n' "$(git grep -I -o -w TODO | wc -l | tr -d ' ')"
      printf '{"label":"FIXME","count":%s}\n' "$(git grep -I -o -w FIXME | wc -l | tr -d ' ')"
    title: .label
    detail: .count
    action: { copy: .count }
```

#### Battery and Load average

These two examples are for extension authors. They are not cards of Macterm. A card that keeps a history of values, as the CPU card with its 2-minute chart, is a card of Macterm. A card that shows the result of one command is an extension. Both examples work on macOS only, and extension cards run only on this Mac.

The **Battery** card shows the charge of the battery, with the state as its label, for example `charging`, `discharging` or `charged`. It reads `pmset -g batt`, which is on every Mac. A Mac with no battery, for example a Mac mini, has no `InternalBattery` line, and the card shows **No battery**:

```yaml title="~/.config/macterm/extensions/battery/extension.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/extension.schema.json
name: Battery
description: Show the charge of the battery
icon: battery.75percent
cards:
  - name: Battery
    palette: battery
    template: stats
    size: small
    sizes: [small]
```

```yaml title="~/.config/macterm/extensions/battery/palettes/battery.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/palette.schema.json
name: Battery
description: Show the charge of the battery
when: { run: pmset -g batt | grep -q InternalBattery, unavailable: No battery }
root: charge
nodes:
  charge:
    list: |
      pmset -g batt | awk -F'\t' '/InternalBattery/ { split($2, f, "; "); printf "{\"label\":\"%s\",\"charge\":\"%s\"}\n", f[2], f[1] }'
    title: .label
    detail: .charge
    action: { copy: .charge }
```

The **Load Average** card shows the load average of this Mac over 1 minute and over 5 minutes, side by side. It reads `sysctl -n vm.loadavg`, which gives `{ 1.52 1.73 1.80 }`. A small card shows only the first value, so the card starts at medium:

```yaml title="~/.config/macterm/extensions/load/extension.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/extension.schema.json
name: Load Average
description: Show the load average of this Mac
icon: gauge.medium
cards:
  - name: Load Average
    palette: load
    template: stats
    size: medium
    sizes: [medium, large]
```

```yaml title="~/.config/macterm/extensions/load/palettes/load.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/palette.schema.json
name: Load Average
description: Show the load average of this Mac
root: load
nodes:
  load:
    list: |
      sysctl -n vm.loadavg | awk '{ printf "{\"label\":\"1 min\",\"load\":\"%s\"}\n{\"label\":\"5 min\",\"load\":\"%s\"}\n", $2, $3 }'
    title: .label
    detail: .load
    action: { copy: .load }
```

### A card with another view at a size

A card can show one listing when it is small and another when it is larger. Then a user needs only one card for a list and its count. Give the node and the template of the size in `at:`:

```yaml
cards:
  - name: Pull Requests
    palette: pull-requests
    node: open
    at:
      small: { node: count, template: stats }
```

This card shows the count at small, and the list at medium and large. The sizes are `small`, `medium` and `large`. Each one can have `node`, `template` or both. A key that you leave out has the value of the card.

When you change the size of the card, it shows the other node at once. Only the node that shows runs.

### Rename a card

The arrangement of the cards holds each card by the id of its extension and its name. If you change the name, Macterm sees a new card, and the place of the old one is lost. To keep the place, name the old card in `replaces:`:

```yaml
cards:
  - name: Pull Requests
    palette: pull-requests
    replaces:
      - { card: github/Open PRs, size: small }
```

`card` is the id of the old card, `<extension id>/<name>`. `size` is the size that the new card gets in its place. When you leave it out, the size does not change.

If the arrangement has the two cards, the new card stays where it is and the old card goes. If the user removed the old card and does not have the new one, Macterm does not add the new card. Macterm ignores the entry while the old card still exists. It also ignores the entry while the extension of the old card is not installed.

### Card errors

An error in `cards:` is a problem of the extension. Settings → Extensions shows it on the extension. The palettes of the extension still work. An extension in the Macterm repository with one of these errors cannot be installed.

| Error | Cause |
| --- | --- |
| `extension.yaml: cards[0]: no palette "worktree" in this extension` | No file in `palettes/` has this name. |
| `extension.yaml: cards[0]: node "all" is not in palette "worktrees"` | The palette has no node with this name. |
| `extension.yaml: cards[0]: node "worktrees" has no list:` | The node has only written `items:`. A card needs a listing. |
| `extension.yaml: cards[0]: node "counts" has no detail: for the number of a stat` | A stats card needs `detail:` on its node. The `detail:` of a row is the number of its stat. |
| `extension.yaml: cards[0]: template: must be list or stats` | Macterm knows only these two templates. |
| `extension.yaml: cards[0]: size: medium is not in sizes:` | The card starts at a size that `sizes` does not have. Without `size`, a card starts at medium. |
| `extension.yaml: cards[0]: at: small: node "count" is not in palette "worktrees"` | An error at one size has the size before it. |
| `extension.yaml: cards[0]: at: wide: must be small, medium or large` | A card has only these three sizes. |
| `extension.yaml: cards[0]: replaces[0]: card: Old is not <extension id>/<name>` | An old card needs its whole id, for example `github/Open PRs`. |
| `extension.yaml: cards[0]: every: 5s is shorter than 15s` | The interval is too short. |
| `extension.yaml: cards[0]: every: 1h is not a time such as 60s or 5m` | The interval must be a whole number of seconds (`s`) or minutes (`m`). |
| `extension.yaml: cards[0]: name: is empty` | The card has no title. |
| `extension.yaml: cards[0]: layout: no such key` | The entry has a key that Macterm does not know. |

`cards[0]` is the first entry, `cards[1]` the second, and so on.

An older version of Macterm does not know `cards:`. It shows `extension.yaml: cards: no such key` for an extension that has cards.

## Keybinds and Settings

- **Settings → Extensions** lists every extension in one grid, installed or not. A card shows the screenshots of its extension, one at a time. To see the next screenshot, click an arrow or a dot, or swipe. Click a screenshot to see all of them at full size. A card without screenshots shows the icon of the extension. On a card, **Installed** offers to uninstall the extension. The prompt names the features that go with it. **Uninstall** moves its folder to the Trash. This is how you remove an extension.
- **Settings → Keymaps** has an **Extensions** group at the bottom. It has a row for every palette of your extensions. No palette has a keybind by default. The keybind of a palette opens the command palette on that palette. Press it again on the first screen of the palette to close the command palette. Press it on a deeper screen to go back to that first screen.
- **Any palette keybind can be Global or Pass to TUI.** This applies to built-in palettes and to the palettes of extensions. These are the two options in the **⋯** menu of its row. A **Global** keybind works from any app. It brings the window of Macterm forward with the palette open on it. **Pass to TUI** gives the keybind to the program in the focused pane when that program is in your list under Passthrough Programs.

## Sharing an extension

Anyone can install the extensions in **Settings → Extensions**. They are folders in [`extensions/`](https://github.com/macterm/macterm/tree/main/extensions) in the Macterm repository. Each folder has `extension.yaml` (its name, description and authors), a `README.md`, and its palettes in `palettes/`. An extension can have as many palettes as it needs. Each palette has its own name and description. An installed extension is in `~/.config/macterm/extensions/<id>/`. Its commands find the other files of the folder through `$MACTERM_EXTENSION_DIR`. An example is a script that is too long for the YAML. In the CLI, its palettes have the names `<extension>/<file>`. They never clash with a palette file of your own.

### Updates

An installed extension is your copy. You can change it in the same way as an extension that you wrote. Macterm never replaces your changes without asking.

When you install an extension, Macterm records each of its files in a hidden file in its folder, `.source.json`. When Settings → Extensions opens, Macterm compares your copy with that record and with the version in the repository:

- **The repository changed the extension, and you did not change your copy.** Macterm updates your copy automatically (see below). Until then, the card shows an Update button (<kbd>↓</kbd> in a filled circle). Click it to get the new version now.
- **You changed your copy, and the repository did not change the extension.** The card shows no Update button. Your copy stays as it is.
- **You changed your copy, and the repository also changed the extension.** The card shows the Update button. Before it updates, Macterm asks you. Your changed copy goes to the Trash.
- **The folder has no `.source.json`.** This is an extension that you wrote, copied by hand, or installed with an older version of Macterm. If it is the same as the version in the repository, Macterm writes the record. If it is different, the Update button asks before it puts your copy in the Trash.

Macterm updates extensions automatically. It checks the repository when it starts and one time each day. It updates only the extensions that you did not change. A message names each extension that it updated. An extension that you changed, or one without `.source.json`, still waits for you to click its Update button.

An update moves the old folder to the Trash. To undo an update, put the old folder back. To keep a copy as your own, delete its `.source.json`. If you do not change the copy, Macterm then asks before each update.

An extension can include screenshots for its README and for its card in Settings → Extensions. The card shows them in the order of the README, then the others by name. Put the main screen first. **Capture Palette** takes them at the one size that the repository accepts. It frames the command palette in the same way each time. Bind it in Settings → Keymaps and press it while the palette is open on the screen that you want. If you run it from the menu or from the palette, it captures the first screen of the palette. The first time, macOS asks if Macterm can record the screen. If the Screen Recording switch for Macterm is already on and macOS asks again, the switch belongs to a build with a different signature. Remove Macterm from the list, then try again. An update keeps the permission.

To add your extension, open a pull request with the folder. You do not need to clone the whole repository. [The README of the folder](https://github.com/macterm/macterm/blob/main/extensions/README.md) says how to do it. It also says what an extension needs: POSIX commands, a `requires:`, and a `when:` where the extension cannot always work. Macterm reads every extension there with its validator before the extension merges.

## Writing one with a coding agent

The [MCP server](/docs/cli#mcp-server) gives a coding agent the format of a palette file. Tell the agent to read the resource `macterm://formats/palette`. It is a JSON Schema with an example. After the agent writes a file, `macterm palette list` shows an error if Macterm cannot read it, and each problem of a file that reads.

The same schema is at [`palette.schema.json`](https://macterm.thdxg.dev/schemas/palette.schema.json) for editors that understand `yaml-language-server`. The comment at the top of the first example points an editor to it.
