<!-- page:
slug: tabs-and-projects
title: Tabs and projects
nav: Tabs and projects
group: Projects & sessions
description: Rename, move and remove tabs and projects from the sidebar, the command palette and the menus, one row or a set of rows at a time.
-->

# Tabs and projects

The sidebar is one tree. A project can contain tabs and other projects. A tab is always in a project. A tab and a project have the same kinds of action, each with the name of its kind.

## The plus button

The plus button at the bottom of the sidebar opens a menu with three items. An item that has a keybind shows it.

| Item | What it does | Default keybind |
|---|---|---|
| **New Project…** | Opens the New Project screen of the [command palette](/docs/command-palette). | <kbd>⌘O</kbd> |
| **New Pinned Tab** | Opens a new [pinned tab](/docs/pinned-tabs) with a shell. | None |
| **New Scratch Tab** | Opens a new scratch tab with a shell. | <kbd>⇧⌘T</kbd> |

Hold the mouse button down on the plus button. Move the pointer to an item. Then release the mouse button. You can also click the plus button and then click an item. The menu opens above the button.

The three items are also commands in the command palette. To set a keybind for an item, go to **Settings → Keymaps**.

## The actions

| To do this | On a tab | On a project |
|---|---|---|
| Change the name | **Rename Tab** (<kbd>⌘R</kbd>) | **Rename Project** |
| Move it among the rows next to it | **Move Tab Up** (<kbd>⌃⇧[</kbd>), **Move Tab Down** (<kbd>⌃⇧]</kbd>) | **Move Project Up**, **Move Project Down** |
| Move it into another project | **Move Tab to Project** | **Move Project into Project** |
| Move it one level up | (no action: a tab is always in a project) | **Move Out of Project** |
| End it | **Close Tab** | **Remove Project** |

All of these actions are in the command palette (<kbd>⌘P</kbd>). The right-click menu of a sidebar row has the actions for that row.

When you click a row of the sidebar, or move to a row with the arrow keys, the sidebar keeps the keyboard focus. The tab that you select shows, but it does not take the focus. To work in the tab, start to type, or click its pane. The first character gives the focus to the pane. When a project row is selected, no terminal shows, so the text that you type goes nowhere.

Two keys work on the selected rows of the sidebar, when the sidebar has the focus:

- <kbd>↩</kbd> renames the selected tab or project. It does nothing when more than one row is selected.
- <kbd>⌘⌫</kbd> removes the selected rows, as **Close Tab**, **Remove Project** or **Remove 3 Items** in the right-click menu does.

While you type a name in the sidebar, <kbd>↩</kbd> or a click on another row or on a pane keeps the new name. <kbd>Esc</kbd> keeps the old name.

The menu bar has some of them:

- The **Project** menu has **Rename Project…**, **Move Tab to Project**, **Move Project into Project**, **Move Out of Project** and **Remove Project**.
- The **File** menu has **Close Tab** and **Remove Project**.
- **Rename Tab**, **Move Tab Up** and **Move Tab Down** are in no menu of the menu bar.

Only the three keys in the table have a default. <kbd>⌘W</kbd> closes the pane, not the tab. To set a key for an action, go to Settings → Keymaps.

Each palette row shows the tab or project that it changes. A project shows as its path (see [Project names](#project-names)). A search for an old title, such as **Rename Current Tab**, still finds the row.

## Project names

A project name cannot contain `>`. It can contain a slash. `Pinned`, `Scratch Tabs` and `scratch` are reserved names, in uppercase or lowercase. Macterm refuses a name that you type with one of these problems.

When Macterm shows a project as text, it shows the path of names from the top level, with `›` between the names: `Work › api`. The palette rows, the project screen, the Project Insights header, the **Remove Project** question and the quit list show this path. A palette row of a nested project shows its name, and the path of its parent under the name. The sidebar shows the name only, because the tree shows the parents.

To type a path in the palette or in the [CLI](/docs/cli), use `>`. `Work>api` and `Work > api` are the same path. A palette search finds `Work › api` from `work>api`, `work api` or `workapi`. The CLI prints the path with `>`.

When you add a folder and do not type a name, the project gets the name of the folder. Macterm changes each `>` in that name to `-`. A folder with a reserved name, such as `Pinned`, gets ` 2` after the name: `Pinned 2`. When Macterm starts, it changes each `>` in a name from an older version to `-`.

## What an action acts on

An action acts on its **target**. Macterm finds the target in this order:

1. The selected rows of the sidebar, when more than one row is selected and the sidebar shows. To select more rows, hold <kbd>⌘</kbd> or <kbd>⇧</kbd> and click.
2. The tab that the window shows.
3. The project of the project screen.

When you press a key or click in a pane, Macterm selects only the row of the shown tab again. The palette records the target when it opens. Thus the palette acts on the rows that you selected before you opened it.

**In the palette, a tab has the actions of its project too.** When the target is one tab, the palette shows the tab actions and the project actions. The project actions act on the project of the tab. For example, when the window shows a tab of `api`, **Rename Project** renames `api`. When the target is a project, the palette shows only the project actions. A tab of [Pinned](/docs/pinned-tabs) or Scratch Tabs has no project actions.

**Move Out of Project** acts on the project that the window shows. It moves the project into the parent of its parent, after its old parent. A project that is one level down goes to the top level. The action shows only for a project that is inside another project.

## Moving into another project

**Move Tab to Project** and **Move Project into Project** open a list of projects in the palette. Each project shows its path of names, with › between the names (Work › api). Type a name or a path to filter the list. Select a project and press <kbd>↩</kbd>.

- The list does not show the project that the row is in now.
- The list shows only projects of the sidebar tree. Pinned and Scratch Tabs are never in it. To move a tab there, use **Pin Tab**, or **Move to Scratch Tabs** in the right-click menu of the tab.
- A project cannot go into itself or into a project inside it.
- The row goes to the end of the project: a tab after the tabs, a project after the projects. The project and the projects above it open in the sidebar.
- After a tab moves, the window shows the project that the tab moved to.

You can also drag a row to a new place in the sidebar.

## A set of rows

When the target is more than one row, the title of an action says the count: **Close 2 Tabs**, **Remove 2 Projects**, **Move 2 Tabs Up**, **Move 2 Projects into Project**.

- **Move Up** and **Move Down** move the tabs of one project, or the projects of one parent, together. If one of the rows is at the end already, the palette does not show the action.
- The list of a move to a project shows only the projects that all of the rows can go to. If there is no such project, the palette does not show the action.
- A tab or a project that is inside a selected project moves with that project. The count in the title does not include it.
- A set has no **Rename** and no action for one row only, such as **Pin Tab** or **Separate All Panes**.
- A set of tabs and projects has only two actions. **Move 3 Items to Project** is in the palette and in the right-click menu. **Remove 3 Items** is only in the right-click menu of the sidebar, and on <kbd>⌘⌫</kbd>.

## Close Tab and Remove Project

- A tab closes at once, also when a program runs in it. With [Ask before closing](/docs/configuration#ask-before-closing) set to **When a program runs**, Macterm asks first when a program runs.
- A project or a set of rows follows the same rule. A question about a project gives the number of tabs and nested projects that go.
- Macterm asks one question for a set. The title gives the number of selected rows. The message gives the number of tabs and nested projects that go. Macterm counts each tab and project only one time.
- A pinned tab only closes. Its row and its saved layout stay. See [pinned tabs](/docs/pinned-tabs).
- When the last scratch tab or the last running pinned tab closes, the window shows again what it showed before: a tab, or a project screen. Pinned and Scratch Tabs have no project screen.

Remove Project ends the sessions of the project and of the projects inside it. It does not change your files.

## Close unused scratch tabs

Macterm can close a scratch tab that you do not use. This is off by default. To turn it on, go to **Settings → General → Scratch Tabs** and set **Close unused tabs** to 3, 6, 12 or 24 hours.

- A tab is in use while a window shows it or while a program runs in it. The time starts when you go to another tab, or when the program ends.
- These actions on a tab that does not show start its time again: a new name, a split, a drag to a new place, and text or a key from the CLI.
- A tab with a running program stays open, and Macterm does not ask about it. A background job of an idle shell (`make &`) is not a running program here, so it ends with the tab.
- The time continues while the Mac sleeps and while Macterm does not run. At the next start, Macterm closes the tabs whose time passed.
- When you turn the setting on, the time of each tab starts at that moment. When you change to a shorter time, a tab that was unused for that time closes at once.
- If Macterm cannot tell what runs in a pane, the tab stays open. This is so for a remote pane with no connection, and for a remote host without the Macterm server. After a start of Macterm, a remote pane connects when you show Scratch Tabs.

A tab that closes in this way does not come back. Its sessions end. Only scratch tabs close: move a tab into a project or pin it to keep it.

## From the CLI

The `macterm` CLI has the same verbs for tabs and projects. See [the CLI](/docs/cli#tabs-and-projects).
