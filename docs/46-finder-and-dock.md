<!-- page:
slug: finder-and-dock
title: Finder and the Dock
nav: Finder and the Dock
group: Everyday use
description: Open a folder as a Macterm project from Finder, the Dock or the command line. Use the Dock menu of Macterm, and the color theme of its Dock icon.
-->

# Finder and the Dock

Macterm opens folders from many places. Its Dock icon has its own menu and a color theme.

## Open a folder as a project

Each of these actions adds the folder as a new project and selects the project. If Macterm is not running, the action starts it first:

- In Finder, right-click a folder and select **Services → New Macterm Project Here**.
- Right-click a folder and select **Open With → Macterm**.
- Drop a folder on the Macterm Dock icon.
- Drop a folder on the Macterm sidebar. If you drop a folder on a terminal pane, Macterm types its path, as before.
- Run `open -a Macterm ~/code/myproject`.

A file that you open with **Open With**, drop on the Dock icon, or pass to `open -a` goes to your terminal editor. See [Open files in your terminal editor](/docs/configuration#open-files-in-your-terminal-editor). If **Open Markdown files in a Markdown pane** is on (the default), a Markdown file shows in a Markdown pane. See [Open Markdown files in a Markdown pane](/docs/configuration#open-markdown-files-in-a-markdown-pane). If the Finder service is missing, turn it on in System Settings → Keyboard → Keyboard Shortcuts → Services → Files and Folders.

## Dock menu

Right-click the Macterm Dock icon to see **New Window**, **New Tab**, **New Project…** and **Toggle Quick Terminal**. **New Tab** and **New Project…** first bring a terminal window forward. This includes a window that you closed. **New Project…** opens the New Project screen of the [command palette](/docs/command-palette).

## App icon

The Dock icon has a color theme. The app switcher (<kbd>⌘</kbd><kbd>⇥</kbd>) shows the same icon. To select a theme, go to **Settings → Appearance → App Icon → Color theme**, and click its picture:

- **Original**: the usual icon of Macterm.
- **Black**: a black frame and screen, with a white cross. On macOS 26 and later, its dark version is a little darker.
- **White**: a white frame, a light gray screen and a dark cross. It stays white in dark mode.
- **From Your Theme** (the default): the colors of your terminal theme. On macOS 26 and later only.

Before macOS 26, the list has no From Your Theme, and Macterm shows Original in its place. Black and White then show their light versions.

Above the row, a preview shows the icon that the Dock shows now. When the Dock follows the light and dark appearance of macOS, the preview shows both icons.

### From Your Theme

The Dock icon shows the colors of your terminal theme. The icon keeps its Liquid Glass. When you change the theme and reload the config, or when macOS changes between light and dark, the icon changes too.

The frames keep their silver and dark colors in every theme. The cross, the characters and the screen get colors of the theme. The grays are `palette = 15`, `7`, `8` and `0`:

| Part of the icon | Theme color |
| --- | --- |
| Cross | `palette = 7` (white). |
| Characters | `palette = 4` (blue). |
| Screen | A gradient from the next gray of the theme at the top to `background` at the bottom, as for a status bar or a popup. That gray is usually `palette = 0`. |

The icon was drawn in eyesclosed, the default theme of Macterm. With eyesclosed, the Dock icon has the same colors as the usual icon of Macterm.

To show the usual icon, select **Original**.

A theme with a light and a dark side (`theme = light:…,dark:…`) shows only the icon of the side in use in the preview. When the theme has no gray to paint the icon with, the Dock shows Original, and a line under the row tells you why.

Macterm draws this icon with a part of macOS that Apple does not document. If a macOS update changes that part, Macterm shows Original and continues to work.

### When the Dock shows the usual icon

For every color theme, the Dock shows the usual icon in these conditions:

- The icon style of macOS is Clear or Tinted (**System Settings → Appearance → Icon & widget style**). macOS then draws the icon in that style. The description of the setting says so. The Dock icon can then look different from the preview.
- Macterm is not running. Finder, Launchpad and the Dock then show the usual icon.
