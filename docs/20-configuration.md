<!-- page:
slug: configuration
title: Configuration
nav: Configuration
group: Getting started
description: Change the settings of Macterm, sync them in one file, and see what comes from your Ghostty config.
-->

# Configuration

Change the settings in **Macterm → Settings**, or edit one file, `~/.config/macterm/settings.yaml`. Macterm does not read the Ghostty config. At its first start, Macterm 2 copies the settings of your Ghostty config one time (see [Your Ghostty config](#your-ghostty-config)).

## Find a setting

The search field at the top of the sidebar in **Settings** finds a pane, a section or a setting. It finds the words of a name or of a description, and common words for the same thing: `transparent` finds **Background opacity**. If Macterm is in another language, it also finds the English names.

1. Press <kbd>⌘F</kbd> in the Settings window.
2. Type a word, for example `opacity`.
3. Select a result with <kbd>↑</kbd> and <kbd>↓</kbd>, and press <kbd>↩</kbd>. Or click a result.

Settings opens the pane, goes to the setting and marks it for a moment. <kbd>Esc</kbd> clears the search. Press it again to leave the field.

The Keymaps, Password Manager and Extensions panes each have their own search field for a single keybind, password or extension.

## The settings file

Macterm keeps its settings in `~/.config/macterm/settings.yaml`. You can change a setting in **Settings** or in the file. A change in Settings shows in the file, and an edit of the file applies when you save it. To open the file in your terminal editor, run **Open Settings File** from the command palette, or click **Open** in **Settings → General → Settings File**.

```yaml title="~/.config/macterm/settings.yaml"
# yaml-language-server: $schema=https://macterm.thdxg.dev/schemas/settings.schema.json
version: 1
general:
  confirm-close: when-running
appearance:
  window-opacity: 0.9
terminal:
  dark-theme: Dracula
  font-family: [Menlo, Apple SD Gothic Neo]
  font-size: 14
  padding-x: "8,4"
keys:
  split_right: cmd+shift+d
  passthrough-programs: [nvim, hx]
```

- The file has only the settings that you changed. Each other setting has its default. To go back to a default, remove the line.
- Macterm changes only the lines of the setting that you change. Your comments and the order of the lines stay.
- The [schema](https://macterm.thdxg.dev/schemas/settings.schema.json) has each key with its values, its limits and its default. An editor that understands `yaml-language-server` completes the keys from it.
- Some values are only in the file. `font-family` can have more than one font: Macterm uses the next one for a character that the first one does not have. `font-family-bold`, `font-family-italic` and `font-family-bold-italic` set the font of a style. `padding-x` can be `"left,right"`, and `padding-y` can be `"top,bottom"`.
- You can sync the file to another Mac, also with a symlink. Passwords, the hosts that you trust, the update channel and the sizes of windows are not in it.
- If the file has an error, Macterm uses the last good settings and does not write the file. Settings shows the line with the error, and you cannot change those settings until you correct the file.
- **Settings → General → Settings File** lists each key that Macterm does not know, each value that is not correct, and a theme or a font that this Mac does not have.

The first time that you start Macterm 2, it copies the settings of your earlier version into the file. If the file is already there, for example from another Mac, the file wins and Macterm copies nothing.

## Your Ghostty config

The first time that you start Macterm 2, it copies your Ghostty config into its own settings. It does this one time. After that, a change of the Ghostty config does nothing in Macterm. Macterm only reads the Ghostty files and never changes them, so Ghostty works as before.

Macterm reads these files. A later file wins, and a file that a `config-file` line includes wins over all of them:

1. `~/.config/ghostty/config`
2. `~/.config/ghostty/config.ghostty`
3. `~/Library/Application Support/com.mitchellh.ghostty/config`
4. `~/Library/Application Support/com.mitchellh.ghostty/config.ghostty`

If you set `XDG_CONFIG_HOME`, the first two files are in `$XDG_CONFIG_HOME/ghostty/`. If you changed the list in **Settings → General → Ghostty Config** of an earlier version, Macterm uses that list. It also copies `~/.config/macterm/config.ghostty`, the old config file of Macterm, if it is in the list. That file has no effect after the copy.

After the copy, a sheet lists each line that Macterm did not copy, or copied only in part, with the reason. To see the list again, click **Show List** in **Settings → General → Settings File**. The list does not show a value that can be a secret, for example the value of an `env` line.

A setting that is in `settings.yaml` already stays, with two exceptions. Your color lines make a new theme, which replaces the theme there. If you come from Macterm 1, an animation that your Ghostty config turns on stays on. If the file came from another Mac, Macterm copies nothing from the Ghostty config.

### What Macterm copies

| Ghostty key | Setting of Macterm |
| --- | --- |
| `theme` | **Light theme** and **Dark theme**. A theme file of your own goes to `~/.config/macterm/themes/`. |
| `background`, `foreground`, `palette`, `cursor-color`, `selection-background` and the other color keys | A new theme with the name of your theme and `(my colors)`. Macterm selects it. |
| `font-family` with its fallback fonts, `font-family-bold`, `font-family-italic`, `font-family-bold-italic`, `font-size` | The font and its size, from 4 to 128 |
| `window-padding-x`, `window-padding-y` | The padding, from 0 to 40, also with two values |
| `cursor-style`, `cursor-style-blink` | The shape and the blink of the cursor. `block_hollow` becomes a solid block. If your prompt showed a bar, `underline` now applies at the prompt too. |
| `macos-option-as-alt` | **Option as Alt** |
| `tab-inherit-working-directory`, `split-inherit-working-directory` | The folder of a new tab and of a new split |
| `copy-on-select`, `focus-follows-mouse` | The settings with the same names |
| `mouse-scroll-multiplier` | The two scroll speeds, from 0.1 to 10 |
| `adjust-cell-height` | **Line height**, for a value in percent only |
| `font-feature` | **Font ligatures**, for `calt` only |
| `window-colorspace` | **Display P3 colors** |
| `confirm-close-surface` | **Ask before closing** |
| `smooth-scroll`, `smooth-scroll-rows`, `smooth-cursor`, `cursor-morph`, `cursor-trail` | The settings in **Settings → Animations**. A line with `true` turns the animation on. |

In light mode, a `background` line does not always apply. If your `theme` line has a light and a dark theme (`theme = light:X,dark:Y`), and the light theme is one that Macterm bundles, Macterm 1 started in light mode with the background of the light theme. Macterm 2 keeps this look: only the new dark theme has your `background`.

### What no longer works

- **`keybind` lines.** Set the keybinds of Macterm in **Settings → Keymaps** (see [Keybinds](#keybinds)). Settings → Keymaps has no keybind that types a text or sends an escape sequence, so `text:`, `csi:` and `esc:` have no replacement. The default keybinds of the terminal, such as <kbd>⌘</kbd><kbd>+</kbd> for a larger font, still work, and you cannot change them.
- **`command`, `env` and `shell-integration` lines.** A new pane starts your login shell. Set environment variables in the config of your shell. The shell integration is always on.
- **`shell-integration-features` lines.** The `sudo`, `ssh-env`, `ssh-terminfo` and `no-title` flags have no effect. For ssh, run [`macterm ssh`](/docs/cli).
- **`bell-features` lines.** A bell always shows in the Dock and never plays a sound.
- **`unfocused-split-opacity` lines.** Macterm always dims unfocused splits, by its own amount.
- **Other `font-feature` lines**, for example `-liga`.
- **`custom-shader` and `background-image` lines.** Macterm has no setting for them. For a smooth cursor and a cursor trail, see [Animations](#animations).
- **`macos-hidden` and `macos-shortcuts` lines.** Macterm always has its Dock icon and its menu bar. [Shortcuts](/docs/shortcuts#permission) always asks one time in each run of Macterm.
- **Lines for the clipboard, the notifications and the scrollback.** See [Fixed behavior](#fixed-behavior).
- **Other keys**, for example `window-theme`, `minimum-contrast`, `font-thicken` and `mouse-hide-while-typing`. The list shows each line of yours that worked before and has no effect now.
- The commands **Reload Ghostty Config** and **Open Ghostty Config**. A change in Settings or in `settings.yaml` applies at once. A keybind that you gave to one of them does nothing.

## Theme, font and padding

Set these in **Settings → Appearance → Terminal**.

- **Light theme** and **Dark theme**: the theme when macOS is in light mode and in dark mode. Each menu lists the themes that Macterm bundles and [your own themes](#your-own-themes). The themes of its own mode come first. Type a name to go to it.
- While you move through a theme menu with the pointer or the arrow keys, the panes and the window show the highlighted theme. Click a theme to keep it. When you move off the menu or close it with no choice, Macterm goes back to your theme.
- **Font**: the monospaced fonts of your Mac, each in its own font, and JetBrains Mono, the font that Macterm has built in. A font that macOS does not mark as monospaced is not in the menu. The bold and italic styles come from the same font. A character that the font does not have, for example Korean, Japanese or Chinese text, comes from the fonts of macOS. To set more than one font, or a font for each style, edit [the settings file](#the-settings-file).
- **Font size**, in points. A pane whose font size you changed with a key (<kbd>⌘</kbd><kbd>+</kbd>) keeps that size.
- **Horizontal padding** and **Vertical padding**: two sliders, from 0 to 40 points. A padding of more than 40 from an earlier version becomes 40. The panes change when you release the slider. A pane that is too narrow for the new padding keeps its columns, and its text is cut at the edges.

The default of each theme is `eyesclosed`, the font is JetBrains Mono, the font size is 16 and the padding is 12.

### Your own themes

Put a theme file in `~/.config/macterm/themes/`. The name of the file is the name of the theme in the menus. If a bundled theme has the same name, Macterm uses your file. Each line sets one color:

```ini title="~/.config/macterm/themes/My Theme"
background = #1c1c24
foreground = #e0e0e8
cursor-color = #ffcc00
palette = 1=#ff6c6b
palette = 2=#98be65
```

Macterm reads only the color lines of the file. It ignores all other lines. After you edit the file of a theme that is in use, quit Macterm and start it again.

## Folders, mouse and text

- **Settings → General → New Tabs and Splits → New tab folder**: Project folder (the default) or Folder of the current pane.
- **Settings → General → New Tabs and Splits → New split folder**: Folder of the current pane (the default) or Project folder.
- **Settings → General → Mouse and Trackpad → Copy on select**: off by default. When it is on, selected text goes to the clipboard. When it is off, <kbd>⌘</kbd><kbd>C</kbd> copies the selection.
- **Settings → General → Mouse and Trackpad → Focus follows mouse**: off by default. When it is on, the pane under the pointer in the active window gets the focus, as a click on the pane does. It never takes the focus from the command palette, the search bar or a rename field.
- **Settings → General → Mouse and Trackpad → Trackpad speed** and **Mouse wheel speed**: 1× and 3× by default, each from 0.1× to 10×. The trackpad speed is also for a Magic Mouse. The mouse wheel speed is the number of lines for each click of a wheel.
- **Settings → Appearance → Terminal → Line height**: 80% to 200% of the height of the font, 100% by default.
- **Settings → Appearance → Terminal → Font ligatures**: on by default. When it is off, Macterm turns off the `calt` feature of the font, which gives the programming ligatures.
- **Settings → Appearance → Terminal → Display P3 colors**: off by default. When it is on, Macterm reads the colors of the theme and of programs as Display P3. The colors are more saturated on a wide-color display.

## Ask before closing

Set it in **Settings → General → Closing → Ask before closing**.

- **Never** (the default): a close, a quit and a session restart end a running program with no question.
- **When a program runs**: Macterm asks first when a program runs in a pane that closes.
- **Always**: Macterm asks at every close.

It applies to local and remote panes, to the restart of an Outdated session, and to the [`busy` error](/docs/cli#when-a-close-answers-busy) of the CLI.

## Cursor, keyboard, bell and splits

- **Settings → Appearance → Cursor → Shape**: Default, Block, Bar or Underline. With Default, the prompt of zsh, bash, fish and elvish shows a bar, and a program shows a block. With another shape, the prompt shows that shape too. A shell or a program can set its own shape, for example the `cursor_shape` of nushell or the vi mode of a shell.
- **Settings → Appearance → Cursor → Blink**: Default, On or Off. With Default, the cursor blinks, and a program can stop or start the blink. With On or Off, a program can still change the blink with a cursor shape sequence (`CSI q`), but not with DEC mode 12.
- Above the two settings, a live preview shows the cursor at a prompt and in a program, with your theme and your font.
- A shell that is open keeps the shape and the blink of its prompt until it starts again. Open a new tab or pane to see a change at the prompt.
- Macterm dims each pane of a split that does not have the focus. The color of the dim is the background of the theme. An `unfocused-split-fill` line in a [theme file](#your-own-themes) sets another color for that theme.
- **Settings → Keymaps → Option as Alt**: Both (the default), Left, Right or Off. An Option key that does not send Alt types the special characters of your keyboard layout.
- A bell bounces the Dock icon while Macterm is not active, and the icon shows the number of tabs with a bell. A bell plays no sound.

## Fixed behavior

These parts of the terminal have no setting:

| Part | What Macterm does |
| --- | --- |
| Scrollback | A pane keeps at most 500 MB of scrollback. When it is full, the oldest lines are removed. When you start Macterm again, a pane has the last 10,000 lines. |
| Paste | Macterm pastes text with no question. |
| A program reads the clipboard | When a program in a pane wants to read your clipboard (OSC 52 and the kitty clipboard protocol), Macterm asks you. The dialog shows the whole text. This is also true on a remote host. While a dialog is open, Macterm refuses each other request. |
| A program writes the clipboard | A program can replace your clipboard with no question. |
| Program backgrounds | The backgrounds that a program paints follow the window opacity. |

## Notifications

Macterm shows a notification in these cases, for local and remote panes:

- A program in a pane sends one (OSC 9 and OSC 777), and its pane is not focused.
- A command that ran for 5 seconds or longer finishes in a pane that is not focused. The shell must mark its prompts (OSC 133), as the shell integration of Macterm does. The notification makes no bell sound.

To turn the notifications off, go to **System Settings → Notifications → Macterm**.

## Macterm settings

**Macterm → Settings** has the settings for window opacity, blur, sidebar behavior, quick terminal geometry, keymaps and animations.

## Language

Macterm is in English, Korean and Simplified Chinese. By default, it uses the language of macOS. To use another language for Macterm only, select it in **Settings → General → Language**, then quit Macterm and start it again. **System** uses the language of macOS. **System Settings → General → Language & Region → Applications** sets the same choice.

The CLI, its error messages and the logs are always in English.

## Keybinds

Go to **Settings → Keymaps**. Click the keybind of a row. Press the keys that you want. To clear the keybind, click it and press <kbd>Delete</kbd>. If rows have the same keys, each row says so.

Each row has a **⋯** menu with two options. The options are available only when the row has a keybind. You cannot select both options. A row with an option on shows a small icon after its name:

- **Pass to TUI** gives the keys to the program in the focused pane. The action does not run. List the programs under **Passthrough Programs** at the top of the tab. Separate them with commas. Use the name that the tab shows.
- **Global** registers the keys for the whole system, so the action runs when another app is in front. Macterm does not need the Accessibility permission. If another app already uses the keys, the row says so.

The keybinds that you changed are in the `keys` group of [the settings file](#the-settings-file):

```yaml title="~/.config/macterm/settings.yaml"
keys:
  split_right: cmd+shift+d
  close_tab: none
  "palette:git/branches": cmd+opt+b
  passthrough-programs: [nvim, hx]
  passthrough: [focus_pane_left, focus_pane_right]
  global: [new_tab]
```

- Write the modifiers `cmd`, `ctrl`, `shift` and `opt`, then the key, with `+` between them. A keybind needs at least one modifier. `none` clears the keybind.
- The [schema](https://macterm.thdxg.dev/schemas/settings.schema.json) has the name of each action. The name for a palette of an extension is `palette:` and its id.
- `passthrough` and `global` list the actions that have Pass to TUI and Global.

**Copy Mode** (<kbd>⌘</kbd><kbd>⇧</kbd><kbd>Space</kbd>) is one of the rows. It starts a keyboard selection over the scrollback with the keys of Vim, or of Helix. See [Copy Mode](/docs/copy-mode).

**Toggle Toolbar** (<kbd>⌥</kbd><kbd>⌘</kbd><kbd>T</kbd>) hides or shows the toolbar. **View → Hide Toolbar** does the same. A hidden toolbar removes the whole title bar, with the window buttons. You also cannot drag the window. To get the toolbar back, press the keys again.

## Read-only panes

A read-only pane sends no input to its program. To turn the mode on or off for the focused pane, run **Read-Only Mode** from the command palette. It has no keybind by default. To add one, go to **Settings → Keymaps**.

A read-only pane shows a **Read-Only** pill in its top-right corner, first in the row of pane pills. Click the pill to turn read-only off.

The mode also stops password autofill. `macterm pane run` and `macterm pane key` return the error `read_only` and type nothing. This includes a key that is a keybind of the terminal. See [Reading a pane](/docs/cli#reading-a-pane).

## Zoom the picture of a pane

Pinch on the trackpad over a pane to make its text larger. The pane, its grid and the program in it do not change: only the picture of the pane scales, up to 3 times. While you pinch, the text is soft. When you stop, it becomes sharp.

While the picture is zoomed, scroll with two fingers to move it. At an edge of the picture, the scroll goes to the terminal.

To go back to the normal size, run **Reset Zoom** from the command palette. It has no keybind by default. To add one, go to **Settings → Keymaps**. A new pane, and a pane that Macterm starts again, has the normal size.

To make a pane fill the tab, use **Zoom Pane**. A pinch does not do this.

## Open files in your terminal editor

Macterm can open text files in a terminal editor such as Helix or Neovim. macOS cannot make such an editor a default app on its own.

1. Go to **Settings → General → Opening Text Files**. Click **Set Macterm as Default App…**, then click **Set as Default**. Macterm becomes the default app for each text file type that it knows: plain text, Markdown, JSON, YAML, scripts and source code. See [Text file types](/docs/configuration#text-file-types). It does not take HTML, RTF or SVG files. To change one file type, select a file in Finder and choose **File → Get Info**. Under **Open with**, select an app and click **Change All**. For a single file, use **Open With → Other…**.
2. Set `$EDITOR` in your shell config. Set `$VISUAL` if you want it to win over `$EDITOR`. For example, `$env.EDITOR = "hx"` in nu or `export EDITOR=nvim` in zsh. If you set neither, files open in `vi`.
3. In **Settings → General → Opening Text Files**, choose **Open in**: **New split** (next to the current pane, along its longer side) or **New tab**.

Finder then shows these files with the Macterm document icon: a dark page of terminal characters, with the Macterm panes at its top-left. Finder can keep the old icon in its cache until you open the folder again.

You can double-click such a file, open it with **Open With → Macterm**, or run `open -a Macterm file.rs`. In each case, the file opens in the project that contains it. If no project contains it, Macterm creates a project for the folder of the file.

In a pane, run `macterm open file.rs` to open a file in a split beside that pane. **Open in** has no effect on this command. See [From the CLI](/docs/markdown-pane#from-the-cli).

<kbd>⌘</kbd>-click a path in a pane to open it with its default app. A Markdown file shows in a Markdown pane instead while **Open Markdown files in a Markdown pane** is on (see below). Paths such as `src/main.rs:42:7` work too. Compilers and test runners print paths in this form. When Macterm is the default app, the file opens at that line. The editor gets `+42` before the path. The editors vi, Vim, Neovim, Helix, Kakoune, Emacs, nano and micro all understand this. Other apps cannot receive a line, so they get only the file.

When you quit the editor, its split or tab closes. Paths that a [remote project](/docs/remote-projects) prints do not open in the editor, because the file is on the host.

### Open Markdown files in a Markdown pane

A Markdown file (`.md` or `.markdown`) can show in a Markdown pane, with its headings, lists, tables, links and code drawn. The pane splits, zooms and closes as a terminal pane does.

- To show a file, run **Open Markdown Pane…** (<kbd>⌘⇧M</kbd>) from the command palette or the **File** menu, and select the file.
- **Open Markdown files in a Markdown pane** in **Settings → General → Opening Text Files** is on by default. Then each Markdown file that you open with Macterm shows in a Markdown pane. This applies to a double-click in Finder, **Open With → Macterm** and `open -a Macterm README.md`. It also applies to a Markdown file that you select in **Files** in the command palette, and to `macterm open README.md`. If you turn the setting off, such a file opens in your editor, as every other text file does.
- A <kbd>⌘</kbd>-click on the path of a Markdown file in a local terminal pane uses this setting too. The file shows in a pane beside the terminal, from the top, also when the path has a line number (`README.md:12`). If you turn the setting off, the file opens as every other path does. In a desktop widget, the setting does not apply to a <kbd>⌘</kbd>-click.
- In **Files**, hold <kbd>⌥</kbd> to open a Markdown file with its default app.

To edit the file, click the pencil button (**Edit**) at the top-right of the Markdown pane, or press <kbd>⌘E</kbd> in the pane. The file opens in your editor, in a new split or a new tab as **Open in** sets. See [Markdown Pane](/docs/markdown-pane) for its keys, links, images and videos.

### Text file types

**Set Macterm as Default App…** makes Macterm the default app for the files with these extensions. macOS keeps a default app for each file type, so Macterm sets each type in the list. Some extensions share one type, for example `.yaml` and `.yml`.

| Group | Extensions |
| --- | --- |
| Text and data | `.txt` `.text` `.md` `.markdown` `.mdx` `.rst` `.adoc` `.org` `.tex` `.bib` `.json` `.jsonc` `.json5` `.yaml` `.yml` `.toml` `.ini` `.cfg` `.conf` `.properties` `.env` `.xml` `.csv` `.tsv` `.log` `.lock` `.diff` `.patch` |
| Shells and scripts | `.sh` `.bash` `.zsh` `.fish` `.nu` `.ps1` `.bat` `.awk` `.sed` `.tcl` `.pl` `.py` `.rb` `.php` `.lua` `.vim` `.el` |
| Source code | `.swift` `.c` `.h` `.cc` `.cpp` `.hpp` `.m` `.mm` `.s` `.cs` `.fsx` `.vb` `.java` `.kt` `.kts` `.scala` `.groovy` `.gradle` `.go` `.rs` `.zig` `.dart` `.js` `.mjs` `.cjs` `.cts` `.jsx` `.vue` `.svelte` `.astro` `.css` `.scss` `.ex` `.exs` `.erb` `.heex` `.elm` `.gleam` `.hs` `.ml` `.mli` `.clj` `.cljs` `.rkt` `.scm` `.lisp` `.jl` `.sol` `.sql` `.graphql` `.gql` `.proto` `.cue` `.nix` |
| Build and tool files | `.mk` `.cmake` `.hcl` `.tf` `.tfvars` `.editorconfig` `.gitignore` `.gitattributes` `.dockerignore` `.npmrc` |

Macterm does not take a file type that another kind of app opens: HTML (a browser), RTF (a word processor) and SVG (an image). macOS types `.ts` files as MPEG-2 video, not as TypeScript, so Macterm does not take them either. To open such a file with Macterm, use **Open With → Macterm**.

## Project colors

Set a color from the sidebar context menu of a project (**Color**). The color tints the sidebar icon of the project and the icons of its tabs. The colors are the accent colors of macOS: blue, purple, pink, red, orange, yellow, green and graphite. **None** removes the color.

**Settings → Appearance → Default project color** sets the icon color of each project that has no color of its own. It does not tint the tabs.

| Choice | Result |
| --- | --- |
| **System** (the default) | The icons have the accent color of macOS. They are gray while the window is not active. |
| **Random** | Each new project gets a color of its own, the color that the fewest projects have. The icons of projects with no color have the accent color of macOS. |
| A color | The icons have that color. |

## Tab and pane status

The icon of each tab in the sidebar shows what its program does. The icon is the one that you chose in **Settings → Appearance → Tab icon**, or the logo of the coding agent that runs in the tab. A badge in the bottom-right corner of the icon shows the status. A tab with nothing to report has no badge. With the tab icon **None**, the badge shows alone. The tab switcher shows the same badges.

| Badge | Status |
| --- | --- |
| Spinner | A command or a program runs. An agent shows the spinner on its logo while it works. |
| Green check mark | The command finished, and you did not look at the tab yet. |
| Red cross | The command failed or the program reported an error, and you did not look at the tab yet. |
| Orange hand | The program waits for your permission to do an action. |
| Orange question mark | The program asks you a question. |
| Orange lock | The program waits for you to sign in. |
| Orange exclamation point | The program waits for you, and gives no reason. |

When a tab has more than one pane, the most urgent badge shows. A program that waits for you comes first. Then a program that runs, then an error, then a finished command. Put the pointer on a badge to see the status as text.

The check mark and the cross go away when you look at the pane: you select its tab, focus it or type in it, or Macterm comes forward with the pane on the screen. They also go away when a new command starts. An orange badge stays until the program stops waiting.

Each pane also shows its own badge as a pill in its top-right corner. Put the pointer on the pill to see its title. While a program runs or waits, the title is its message and its progress in percent. With no message, the title is the name of the status. The pill also opens for a short time when the status or the message changes, but not for a new percent. It opens when a program starts to wait for you. A command that runs and reports nothing shows the spinner on its tab only, with no pill.

A program reports its status with OSC 7501 (see [Report the status of your program](#report-the-status-of-your-program)). Macterm also reads OSC 9;4, a progress sequence. The orange badges need OSC 7501. The cross needs OSC 7501, an OSC 9;4 error that ends the command, or an error code from the shell.

The shell sends the error code of a command in its prompt marks (OSC 133). A command that you stop with Ctrl-C, Ctrl-\ or Ctrl-Z is not an error: it gets the check mark. A builtin command of nushell is different, as the table shows.

| Shell | Error code | Ctrl-C or Ctrl-\ | Ctrl-Z |
| --- | --- | --- | --- |
| zsh, fish, bash 5 | Cross | Check mark | Check mark |
| nushell, external command | Cross | Check mark | Check mark |
| nushell, builtin command | Cross | Cross | Cross |
| `/bin/bash` of macOS | No cross | No cross | No cross |

The `/bin/bash` of macOS (bash 3.2) sends no prompt marks, so Macterm never shows the cross for it. A command that runs for a moment or longer can get the check mark.

### Report the status of your program

OSC 7501 is a program status protocol from the Ghostty project. The [OSC 7501 specification](https://gist.github.com/mitchellh/7acae3abd8355c1c00287d67e96c913a) gives the syntax and the limits. The specification is new and can change. Macterm shows the status as the badges above.

A report is `ESC ] 7501 ;` (no spaces), a list of `key=value` pairs with a colon between them, and `BEL` or `ESC \`. Macterm uses these keys:

| Key | Value |
| --- | --- |
| `state` | `idle`, `working`, `done`, `blocked`, `error` or `clear`. `idle` shows no badge. |
| `kind` | With `blocked` only: `permission`, `question` or `auth`. It selects the orange badge. |
| `progress` | With `working` and `blocked` only: a percent from 0 to 100. |
| `msg` | The message in base64. The pill shows it while the state is `working` or `blocked`. |
| `id` | The status record that the report is about. With no `id`, the report is about the root record (the program itself). |

Macterm ignores a report that breaks a rule of the specification, with no error. A new report replaces the whole record, so send each key again in each report. When a pane has more than one record, its badge shows the most urgent one: `blocked`, then `working`, then `error`, then `done`. A pane keeps 64 records at most.

To remove a record, send `state=clear` with its `id`. This also removes the records under it (`deploy/eu` is under `deploy`). `state=clear` with no `id` removes all the records of the pane. Before your program ends, send `done`, `error` or `clear`. Macterm removes the `working`, `blocked` and `idle` records at the next shell prompt and when the shell exits. A shell with no prompt marks (OSC 133) does not remove them at the prompt. The `done` and `error` records stay until the program replaces or clears them, but their badges go when you look at the pane.

This example shows a build that runs and then finishes:

```bash
msg=$(printf '%s' 'Compiling' | base64 | tr -d '\n')
printf '\033]7501;state=working:progress=40:msg=%s\a' "$msg"
sleep 2
printf '\033]7501;state=done\a'
```

To find out if the terminal reads OSC 7501, send the support query `ESC ] 7501 ; ? BEL`. The reply comes on the standard input of the program (see the specification).

## Animations

Go to **Settings → Animations**. Smooth scrolling, snap to whole row and split animations are on. The cursor effects are off.

| Toggle | Effect |
| --- | --- |
| **Smooth scrolling** | Trackpad scrolling and divider drags move by pixels, not by whole rows. Full-screen programs that scroll a region of the screen slide too (`less`, for example). Programs that redraw every row still move by rows. |
| **Snap to whole row** | Works with smooth scrolling. Scrolling moves one whole row at a time, and each row slides into place, as `less` scrolls. It never stops between rows. On by default. |
| **Animate splits** | Panes slide in and out of the split layout. It turns off by itself when Reduce Motion is on. |
| **Smooth cursor** | The cursor glides between positions. The text that the cursor passes over has the cursor color, only as far as the cursor covers it. Programs that draw their own cursor (a second cursor in Helix, for example) still move it by cells. |
| **Morph cursor while moving** | Works with smooth cursor. A block cursor becomes a comet while it moves: a round head where the cursor is, and a body that gets thinner behind it. A faster move makes a longer comet, up to 2.5 cell heights. The cursor lands as a block. A move of one cell height or less has no comet, so typing looks the same. A jump of a few columns or more gets a short comet. A bar or an underline cursor does not change. Off by default. |
| **Cursor trail** | A fading streak follows the cursor on larger moves. It is under the text. |

The Scrolling group and the Cursor group each have a live preview under their toggles. A change of a toggle applies to the preview at once.

- **Scrolling**: scroll the numbered rows with the wheel or the trackpad.
- **Cursor**: click anywhere in the text to move the cursor. The cursor has the shape and the blink of **Settings → Appearance → Cursor**.
