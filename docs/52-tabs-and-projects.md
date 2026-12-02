<!-- page:
slug: tabs-and-projects
title: Tabs and projects
nav: Tabs and projects
group: Projects & sessions
description: Rename, move and remove tabs and projects from the sidebar, the command palette and the menus, one row or a set of rows at a time.
-->

# Tabs and projects

The sidebar is one tree. A project can contain tabs and other projects. A tab is always in a project. Tabs and projects have the same actions to rename, move and remove them. Each kind has its own name for the action, but each action works the same way for the two kinds.

## The actions

| To do this | On a tab | On a project |
|---|---|---|
| Change the name | **Rename Tab** (<kbd>⌘R</kbd>) | **Rename Project** |
| Move it among the rows next to it | **Move Tab Up** (<kbd>⌃⇧[</kbd>), **Move Tab Down** (<kbd>⌃⇧]</kbd>) | **Move Project Up**, **Move Project Down** |
| Move it into another project | **Move Tab to Project** | **Move Project into Project** |
| Move it to the top level | (a tab is always in a project) | **Move Out of Project**, for a project that is inside another project |
| End it | **Close Tab** | **Remove Project** |

The actions are in the command palette (<kbd>⌘P</kbd>) and in the right-click menu of a sidebar row. The **Project** menu has **Rename Project…**, **Move Tab to Project**, **Move Project into Project** and **Remove Project**. The **File** menu has **Close Tab** and **Remove Project**. <kbd>⌘W</kbd> closes the pane, not the tab. To give an action a key, or a different key, go to Settings → Keymaps. Only the keys in the table above are set by default.

Each palette row shows the name of the tab or project that it changes, under its title. A search for an old title (**Rename Current Tab**, **Move to Project**) still finds the row.

## What an action acts on

An action acts on its **target**:

1. The selected rows of the sidebar, when you selected more than one row and the sidebar shows. To select more rows, hold <kbd>⌘</kbd> or <kbd>⇧</kbd> and click.
2. If not, the tab that the window shows.
3. If the window shows a project screen, that project.

A key press or a click in a pane changes the selection back to the row that the window shows. The palette records the target when it opens, so the palette acts on the rows that you selected before you opened it.

**A tab has the actions of its project too.** When the target is one tab, the palette has the tab actions and the project actions. The project actions act on the project of the tab. For example, with a tab of `api` in the window, **Rename Tab** renames the tab and **Rename Project** renames `api`. When the target is a project, the palette has only the project actions. A tab of [Pinned](/docs/pinned-tabs) or Scratch Tabs has no project actions, because these two are not projects of the tree.

## Moving into another project

**Move Tab to Project** and **Move Project into Project** open a list of projects in the palette. Each project shows its path of names (`Work/api`). Type a name or a path to filter the list. Select a project and press <kbd>↩</kbd>. You can also drag a row onto a project row in the sidebar.

- The list has only projects of the tree. Pinned and Scratch Tabs are never in it. To move a tab there, use **Pin Tab** or **Move to Scratch Tabs**. These two do the same move, to a different place.
- A project cannot go into itself or into a project inside it.
- The row goes to the end of the destination: a tab after its tabs, a project after its projects. The destination and the projects above it open in the sidebar.

## A set of rows

When the target is more than one row, the titles count the rows: **Close 2 Tabs**, **Remove 2 Projects**, **Move 2 Tabs Up**, **Move 2 Projects into Project**.

- **Move Up** and **Move Down** move tabs of one project, or projects of one parent, together. When one of the rows is already at the end, the palette does not show the action.
- **Move to a project** lists only the projects that every row can go to. A tab or a project inside a selected project moves with that project, so the count includes only the rows that move. With no project to go to, the palette does not show the action.
- A set has no **Rename**, and no action for one row (**Pin Tab**, **Separate All Panes**, **New Project Inside**, **Move Out of Project** and the others).
- **A set of tabs and projects together** has only the move and Remove: **Move 3 Items to Project** in the palette and the sidebar, and **Remove 3 Items** in the right-click menu of the sidebar.

## Close Tab and Remove Project

Close Tab and Remove Project ask the same kind of question:

- A tab, or a set of tabs, closes at once. If a program runs in one of the tabs, Macterm asks first.
- A project with no tabs and no projects inside it goes at once. For any other project, Remove Project asks first. The question says how many tabs and nested projects go with the project, and if a program still runs.
- For a set, the question counts the rows, and it counts each tab and project only one time.
- A pinned tab only closes: its row and its saved layout stay. See [pinned tabs](/docs/pinned-tabs).

Remove Project ends the sessions of the project. It does not touch your files.

## The right-click menu of a row

The menu of a tab and the menu of a project have the same shape. First the rows of the node: rename, the moves and the move to a project. Then the items of its kind. Then a divider and Close Tab or Remove Project.

- **A tab:** Rename Tab, Move Tab Up, Move Tab Down, Move Tab to Project, then Move to Scratch Tabs and Pin Tab (or Unpin Tab), and Separate All Panes for a tab with splits. Then the actions of its project: Rename Project, Move Project Up, Move Project Down, Move Project into Project, and Move Out of Project for a project inside another project. Then Close Tab.
- **A project:** Rename Project, Move Project Up, Move Project Down, Move Project into Project, Move Out of Project (for a project inside another project), New Tab, New Project Inside, Worktrees, Copy Path, Color, then Remove Project.
- **A set of rows:** the move to a project and Remove.

An item that cannot act now is gray, for example Move Tab Up on the first tab.

## Actions that stay apart

These actions make a new node, or belong to one kind only. They have their own names:

- **New Tab**, **New Project**, **New Project Inside** and **New Scratch Tab** make a node.
- **Pin Tab**, **Unpin Tab** and **Move to Scratch Tabs** move a tab to Pinned or Scratch Tabs, or out of Pinned.
- **Separate All Panes** is for a tab with splits.
- **Color**, **Worktrees**, **Copy Path**, **Change Project Directory** and the [layouts](/docs/declarative-layouts) are for a project.

## From the CLI

The `macterm` CLI has the same verbs for tabs and projects. See [the CLI](/docs/cli#tabs-and-projects).
