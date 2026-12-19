<!-- page:
slug: project-screen
title: The project screen
nav: Project screen
group: Projects & sessions
description: The project screen shows the panels of a project in a grid. Add, move, resize and remove panels with Customize, or edit panels.yaml.
-->

# The project screen

When you click a project row in the sidebar, Macterm shows the project screen of that project. The screen shows panels in a grid:

- **Project**: the name of the project, and its folder.
- **Shortcuts**: the keys for a new tab, a new project, the command palette and the sidebar.
- The panels of your [extensions](/docs/extensions#panels), for example the Docker containers or the Git worktrees of the project.

There is one arrangement of panels for all projects. A remote project and a project with no folder show no extension panels.

## The grid

The grid has at most 4 columns. A small panel is one column wide, a medium or a large panel is two columns wide, and the Project and Shortcuts panels are four columns wide. The grid is in the center of the screen. A wider window does not add columns.

In a narrower window, the grid has fewer columns. A panel that does not fit at its place moves to the first free place, from the top left. The panel keeps its place in the arrangement, so a wider window shows it at its place again. When the window has space for fewer than 2 columns, the panels show one under the other, each at the full width.

A row with no panel does not show. When you remove the last panel of a row, the rows below it move up.

## Edit the panels

To start, click **Customize** at the bottom right of the project screen. You can also use **Edit Panels** in the command palette, in the **View** menu, or in the context menu of the screen or of a panel. If the screen has no panels, click **Edit Panels** under "No Panels".

While you edit, each panel has an outline, and its buttons and rows do not run. You can:

- **Move a panel.** Drag it to a different place. The panel goes to the nearest free place, and two panels never overlap. A dashed outline shows where it goes. You can also use **Move Up**, **Move Down**, **Move Left** or **Move Right** in the context menu of the panel.
- **Resize a panel.** Select a size in the context menu of the panel: **Small**, **Medium** or **Large**. The menu shows only the sizes that the panel has. If the new size does not fit at the place of the panel, the panel moves to the nearest free place.
- **Remove a panel.** Click the remove button (−) at the top-left corner of the panel. You can also use **Remove Panel** in the context menu of the panel, also when you do not edit.
- **Add a panel.** Click the add button (+) at the bottom right. The panel gallery opens. Its sidebar shows **Macterm** and each extension that has panels for the project screen. Each panel that is not on the screen shows as a preview, with a size menu and **Add**. A new panel goes to the first free place, from the top left.

To stop, click **Done** or press <kbd>Esc</kbd>. A change to a different project or tab also stops the edit. When the edit stops, Macterm saves the arrangement, and each window shows the change. Only one window can edit the panels at a time.

## panels.yaml

Macterm saves the arrangement in `~/.config/macterm/panels.yaml`. Macterm writes the file the first time that you change the arrangement. Until then, the screen shows the default arrangement. You can also edit the file yourself:

```yaml title="~/.config/macterm/panels.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/panels.schema.json
screen:
  - { panel: macterm/project, size: wide, column: 0, row: 0 }
  - { panel: macterm/shortcuts, size: wide, column: 0, row: 1 }
  - { panel: docker/Containers, size: medium, column: 0, row: 2 }
insights:
  - panel: macterm/summary
  - panel: docker/Containers
seen: [docker/Containers]
```

| Key | |
| --- | --- |
| `screen` | The panels of the project screen. `panel` is `macterm/<name>` for a panel of Macterm, or `<extension id>/<name>` for a panel of an extension. `size` is `small`, `medium`, `large` or `wide`. `column` and `row` give the top-left place of the panel, from 0. A row is half a column high, so a small panel is 2 rows high. |
| `insights` | The panels of [Project Insights](/docs/project-insights), in order. |
| `seen` | The panels that Macterm already added. When you install an extension, Macterm adds each of its panels one time, at the first free place. If you remove the panel, it does not come back. |

A file of an earlier version can have a panel in column 4 or 5. Macterm reads the file, and shows that panel at the first free place.

If the file has an error, Macterm does not change it, and you cannot edit the panels until you correct the error.
