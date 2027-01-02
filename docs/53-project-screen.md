<!-- page:
slug: project-screen
title: The project screen
nav: Project screen
group: Projects & sessions
description: The project screen shows the cards of a project in a grid. Add, move, resize and remove cards with Customize, or edit cards.yaml.
-->

# The project screen

When you click a project row in the sidebar, Macterm shows the project screen of that project. The screen shows cards in a grid. By default, it has two cards:

- **Project**: the name of the project, and its folder.
- **Shortcuts**: the keybinds for a new tab, a new project, the command palette, the sidebar, the quick terminal and the tab switcher.

To add more cards, use the card gallery (see [Edit the cards](#edit-the-cards)): the cards of Macterm (**CPU**, **Memory**, **Network**, **Disk** and **Ports**), and the cards of your [extensions](/docs/extensions#cards), for example the running Docker containers. The **Git** extension has three cards: **Status** (the branch, the commits ahead and behind, and the count of changed files), **Branches** and **Worktrees**. None of these cards is on the screen at first. Macterm does not add a card when you install an extension.

There is one arrangement of cards for all projects. A remote project and a project with no folder show no extension cards.

## CPU, Memory and Network

You can add the **CPU**, **Memory** and **Network** cards from the card gallery. Each card has its values and a chart of the last 2 minutes:

| Card | What it shows | Sizes |
| --- | --- | --- |
| **CPU** | The load of all cores, with "avg of <n> cores" under it. | Small, medium, large |
| **Memory** | The used memory, with "of <total>" under it, and a chart of the used memory in percent. | Small, medium, large |
| **Network** | The rate that the network interfaces receive (↓) and send (↑), with a line for each rate. The receive line is solid, and the send line is dashed. | Small, medium |

A small card shows the chart under the values, and a medium card shows it next to them. A large card has a larger chart with a scale of 0, 50 and 100 %.

Macterm reads the values one time each 2 seconds while one of these cards is on the project screen, also when no window shows the screen. After a pause, for example when the Mac sleeps, the chart starts again from the right. When none of the three cards is on the screen and no preview in the card gallery shows one, Macterm does not read the values.

In a local project, the cards show this Mac. In a [remote project](/docs/remote-projects), they show the host: the load of all its cores, its used and total memory, and the bytes that its network interfaces receive and send. On a Linux host, used memory is the total less the memory that the kernel says is available. In a container or a virtual machine, the cards show what the kernel shows there.

The values come from Macterm's server on the host, one time each 2 seconds, over the connection that Macterm has already. This is approximately 15 kB each minute for each host. While one of these cards is on the screen, Macterm reads each connected host, so the charts have their last 2 minutes when you look. The cards never open a connection and never ask you to log in.

A card with no value from the host shows the reason:

- **No connection**: Macterm has no connection to the host. The values stay on the card for 2 minutes after a lost connection.
- **No server**: the host has no Macterm server. You chose **Continue Without Server**, or Macterm has no server for the system of the host.
- **Old server**: the server on the host is older than the app. Macterm updates it at the next connection.

In a remote project, a preview in the card gallery shows the host when its server answers, else this Mac with the mark **This Mac**. A small card shows a Mac symbol in place of the words.

## Disk

You can add the **Disk** card from the card gallery. It shows the free space of the volume of the project's folder, with "free of <total>" under it, and a bar of the used space. A medium card also shows the name of the volume. The sizes are small and medium.

Macterm reads the space one time each 30 seconds, and only while the card can run: the project screen shows it, Macterm is the active app and the window is on the screen, as for an [extension card](/docs/extensions#when-a-card-runs). In a [remote project](/docs/remote-projects), the card shows the volume of the folder on the host. Macterm's server on the host reads it. When the host does not answer, the card keeps the last value for 2 minutes. In the card gallery, a preview shows a volume of this Mac: the volume of the project's folder, or of your home folder for a remote project or a project with no folder.

A card with no value shows the reason in one short line. Its help text has all of the reason:

- **No folder**: the project has no folder, for example Scratch Tabs.
- **Not available**: Macterm cannot read the disk of the project's folder.
- **No connection**: Macterm has no connection to the host.
- **No server**: the host has no Macterm server.

## Ports

You can add the **Ports** card from the card gallery. It lists the TCP ports that the programs in the project's panes listen on. A medium or a large card also shows the name of each program. The list changes as programs start and stop. Macterm reads it one time each 5 seconds, and only while the card can run, as the Disk card. The sizes are small, medium and large. The card shows as many ports as its size has space for, at most 10. Click a port to open it in your browser.

In a [remote project](/docs/remote-projects), the card lists the ports of the panes on the host. Macterm's server on the host reads them. The title of the card has the name of the host. A click opens `http://<address>:<port>`, where the address is the `HostName` that your ssh configuration gives for the host. This Mac must be able to reach that address and port. A firewall or a jump host can block it.

A port that listens only on the loopback address of the host (`127.0.0.1` or `::1`) is dimmed and has no click, because this Mac cannot reach it. Its help text says why. Macterm does not forward ports. To reach such a port, forward it with ssh yourself:

```bash
ssh -N -L 3000:localhost:3000 <host>
```

A port of a program that another user runs, for example with `sudo`, does not show. When Macterm has no connection to the host, the card shows **No connection** and no port. It shows **No server** for a host with no Macterm server, and **Old server** for an older one.

## The grid

The grid has at most 4 columns. A small card is one column wide, a medium or a large card is two columns wide, and the Project and Shortcuts cards are four columns wide. A small card, a medium card and the Project and Shortcuts cards have the same height, and a large card is two times as high. The grid is in the center of the screen. A wider window does not add columns.

Each card has a grid cell: the cell of its top-left corner. In a narrower window, the grid has fewer columns. A card that does not fit at its cell moves to the first free cell, from the top left. The arrangement keeps the cell of the card, so a wider window shows the card at its cell again. When the window has space for fewer than 2 columns, the cards show one under the other, each at the full width. The Shortcuts card then shows one keybind in each line.

A row with no card does not show. When you remove the last card of a row, the rows below it move up.

## Edit the cards

To start, click **Customize** at the bottom right of the project screen. You can also use **Edit Cards** in the command palette or in the **View** menu. If the screen has no cards, click **Edit Cards** under "No Cards".

While you edit, each card has an outline, and its buttons and rows do not run. Each free cell of the grid has a thin outline, so you can see how many columns the window has and where a card can go. You can:

- **Move a card.** Drag it to a different cell. The card goes to the cell under the pointer. Each card that is in its way moves to the place that your card left, if it fits there, so two cards of the same size change places. Else it moves to the nearest free cell. Two cards never overlap. While you drag, the card snaps from cell to cell, and the cards that are in its way move aside. They move back when the card leaves them. You can also use **Move Up**, **Move Down**, **Move Left** or **Move Right** in the context menu of the card.
- **Resize a card.** Select a size in the context menu of the card: **Small**, **Medium** or **Large**. The menu shows only the sizes that the card has and that fit in the window. If the new size does not fit at the cell of the card, the card moves to the nearest free cell. If that cell is below the visible area, the screen scrolls to the card.
- **Remove a card.** Click the remove button (−) at the top-left corner of the card. You can also use **Remove Card** in the context menu of the card.
- **Add a card.** Click the add button (+) at the bottom right. The card gallery opens. Its sidebar shows **Macterm** and each extension that has cards for the project screen. Each card that is not on the screen shows as a preview, with a size menu and **Add**. This includes a card that you removed. A new card goes to the first free cell, from the top left. For a remote project and a project with no folder, the gallery shows only the cards of Macterm.

The context menu of a card is the same when you do not edit: its sizes, the four moves and **Remove Card**. When you do not edit, Macterm saves the change at once, and the edit does not start. Only a card has a context menu: a right-click next to the cards opens no menu.

You cannot drag a card that is wider than the window, and a dragged card does not push it aside. When the window has space for fewer than 2 columns, you cannot drag or move any card.

To stop, click **Done** or press <kbd>Esc</kbd>. A change to a different project or tab also stops the edit. When the edit stops, Macterm saves the arrangement, and each window shows the change. One window at a time can edit the cards. If you start an edit in a second window, the first window stops its edit and saves it.

## cards.yaml

Macterm saves the arrangement in `~/.config/macterm/cards.yaml`. Macterm writes the file the first time that you change the arrangement. Until then, the screen shows the default arrangement. You can also edit the file yourself:

```yaml title="~/.config/macterm/cards.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/cards.schema.json
screen:
  - { card: macterm/project, size: wide, column: 0, row: 0 }
  - { card: macterm/shortcuts, size: wide, column: 0, row: 2 }
  - { card: docker/Containers, size: medium, column: 0, row: 4 }
insights:
  - card: macterm/summary
  - card: macterm/suggested
  - card: macterm/git
  - card: docker/Containers
  - card: macterm/recent
seen:
  - macterm/project
  - macterm/shortcuts
  - macterm/summary
  - macterm/suggested
  - macterm/git
  - macterm/recent
  - docker/Containers
```

| Key | |
| --- | --- |
| `screen` | The cards of the project screen. Each entry has `card`, `size`, `column` and `row`. |
| `card` | `macterm/<name>` for a card of Macterm (for example `macterm/cpu`, `macterm/memory`, `macterm/network`, `macterm/disk` or `macterm/ports`), or `<extension id>/<name>` for a card of an extension. |
| `size` | `small`, `medium` or `large` for a card of an extension and for the CPU, Memory, Network, Disk and Ports cards. `wide` for the Project and Shortcuts cards. If a card does not have the size, it gets its own size. |
| `column`, `row` | The grid cell of the top-left corner of the card, from 0. `column` is 0 to 3. `row` is 0 to 999. A row is half a column high, so a small card is 2 rows high. Each card starts on an even row. Macterm reads a card on an odd row at the next even row, in the same order. |
| `insights` | The cards of [Project Insights](/docs/project-insights), in order. |
| `seen` | The cards that Macterm already knows, its own cards too. A card that is not in `seen` goes to the end of `insights` one time, if it is a card for Project Insights. Only the Project and Shortcuts cards go on the screen this way, at the first free cell. If you remove a card, it does not come back. |

A file of an earlier version can have a card in column 4 or 5. Macterm reads the file, and shows that card at the first free cell. A column of 6 or more is an error.

If the file has an error, Macterm does not change it, and you cannot edit the cards until you correct the error.

An earlier version had a Git card of its own, `macterm/git`, on the project screen. If your file has it there, the **Status** card of the Git extension shows in its place. If the Git extension is not installed, no card shows there. Project Insights keeps `macterm/git`.

Earlier versions saved the arrangement in `panels.yaml`, with `panel:` in place of `card:`. Macterm moves that file to `cards.yaml` one time, so your arrangement stays. If `cards.yaml` is already there, Macterm does not change either file.
