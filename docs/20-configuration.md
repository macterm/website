<!-- page:
slug: configuration
title: Configuration
nav: Configuration
group: Getting started
description: Point Macterm at your Ghostty config and manage the settings of Macterm.
-->

# Configuration

Macterm reads your existing Ghostty config. It uses the same files in the same places, and you do not convert anything. Your palette and keybinds carry over. The theme, the font, the window padding, the cursor, the Option key, the bell, the dim of unfocused splits, the folders of new tabs and splits, the mouse, the line height, the ligatures and the color space are settings of Macterm (see [Theme, font and padding](#theme-font-and-padding), [Cursor, keyboard, bell and splits](#cursor-keyboard-bell-and-splits) and [Folders, mouse and text](#folders-mouse-and-text)). Every key is in the [Ghostty option reference](https://ghostty.org/docs/config/reference).

```ini title="~/.config/ghostty/config"
mouse-hide-while-typing = true
link-url = true
```

A later file overrides an earlier file. While **Load Ghostty's default config files** is on in **Settings → General → Ghostty Config** (the default), Macterm reads each of these files that exists, in this order:

1. `~/.config/ghostty/config`
2. `~/.config/ghostty/config.ghostty`
3. `~/Library/Application Support/com.mitchellh.ghostty/config`
4. `~/Library/Application Support/com.mitchellh.ghostty/config.ghostty`

If you set `XDG_CONFIG_HOME`, the first two files are in `$XDG_CONFIG_HOME/ghostty/`.

If you have no config, Macterm uses `~/Library/Application Support/com.mitchellh.ghostty/config.ghostty`. If your config is in another place, set the path in **Settings → General → Ghostty Config**. To apply an edit with no restart, run **Reload Ghostty Config** from the command palette.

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
  bell: [attention, sound]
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

The first time that you start this version, Macterm copies your settings into the file. If the file is already there, for example from another Mac, the file wins and Macterm copies nothing.

## Settings for Macterm only

Macterm also has a config file of its own, `~/.config/macterm/config.ghostty`. Macterm writes it the first time that it starts, and adds it to the config files in **Settings → General → Ghostty Config**, after your Ghostty config. A later file overrides an earlier file, so a key in it wins over the same key in your Ghostty config. Ghostty does not read the file. Use it for a setting that you want in Macterm and not in Ghostty, for example another scrollback limit:

```ini title="~/.config/macterm/config.ghostty"
scrollback-limit-bytes = 1000000000
```

The file lists each default of Macterm as a comment, with a note that says what the key does. To change a value, remove the `#` at the start of its line and edit the value. To open the file in your terminal editor, run **Open Ghostty Config** from the command palette. The file is a config file like any other. You can move it or remove it in Settings. Macterm adds it one time only. If you delete the file, Macterm writes it again only when you run **Open Ghostty Config**.

## Theme, font and padding

Set these in **Settings → Appearance → Terminal**. They win over your Ghostty config, so a `theme`, `font-family`, `font-size`, `window-padding-x` or `window-padding-y` line in a config file does nothing in Macterm. This includes the fallback lines of `font-family` and the `font-family-bold`, `font-family-italic` and `font-family-bold-italic` lines.

- **Light theme** and **Dark theme**: the theme when macOS is in light mode and in dark mode. Each menu lists the themes that Macterm bundles and the themes in `~/.config/ghostty/themes`. The themes of its own mode come first. Type a name to go to it.
- While you move through a theme menu with the pointer or the arrow keys, the panes and the window show the highlighted theme. Click a theme to keep it. When you move off the menu or close it with no choice, Macterm goes back to your theme.
- **Font**: the monospaced fonts of your Mac, each in its own font, and JetBrains Mono, the font that Macterm has built in. A font that macOS does not mark as monospaced is not in the menu. The bold and italic styles come from the same font. A character that the font does not have, for example Korean, Japanese or Chinese text, comes from the fonts of macOS.
- **Font size**, in points. A pane whose font size you changed with a key (<kbd>⌘</kbd><kbd>+</kbd>) keeps that size.
- **Horizontal padding** and **Vertical padding**: two sliders, from 0 to 40 points. A padding of more than 40, from an earlier version or from your Ghostty config, becomes 40. The panes change when you release the slider. A pane that is too narrow for the new padding keeps its columns, and its text is cut at the edges.

The default of each theme is `eyesclosed`, the font is JetBrains Mono, the font size is 16 and the padding is 12. The first time that you start this version, Macterm copies the theme, the first font family, the font size and the padding of your Ghostty config into these settings, so the look stays the same. Macterm does not copy a font family, a font size or a padding from a file that a `config-file` line includes, or a padding with two values (`window-padding-x = 2,8`). Other color keys of your config, such as `background` or `palette`, still apply over the theme.

## Folders, mouse and text

These settings also win over your Ghostty config. A `tab-inherit-working-directory`, `split-inherit-working-directory`, `copy-on-select`, `mouse-scroll-multiplier`, `adjust-cell-height`, `focus-follows-mouse` or `window-colorspace` line in a config file does nothing in Macterm. A `font-feature` line still applies, but the Font ligatures setting wins for `calt`.

- **Settings → General → New Tabs and Splits → New tab folder**: Project folder (the default) or Folder of the current pane.
- **Settings → General → New Tabs and Splits → New split folder**: Folder of the current pane (the default) or Project folder.
- **Settings → General → Mouse and Trackpad → Copy on select**: on by default. When it is on, selected text goes to the clipboard.
- **Settings → General → Mouse and Trackpad → Focus follows mouse**: off by default. When it is on, the pane under the pointer in the active window gets the focus, as a click on the pane does. It never takes the focus from the command palette, the search bar or a rename field.
- **Settings → General → Mouse and Trackpad → Trackpad speed** and **Mouse wheel speed**: 1× and 3× by default, the speeds of Ghostty, each from 0.1× to 10×. The trackpad speed is also for a Magic Mouse. The mouse wheel speed is the number of lines for each click of a wheel.
- **Settings → Appearance → Terminal → Line height**: 80% to 200% of the height of the font, 100% by default.
- **Settings → Appearance → Terminal → Font ligatures**: on by default. When it is off, Macterm turns off the `calt` feature of the font, which gives the programming ligatures. Your other `font-feature` lines, for example `-liga`, still apply.
- **Settings → Appearance → Terminal → Display P3 colors**: off by default. When it is on, Macterm reads the colors of the theme and of programs as Display P3. The colors are more saturated on a wide-color display.

The first time that you start this version, Macterm copies these keys of your Ghostty config into the settings, so nothing changes. These values change:

- An `adjust-cell-height` in pixels, for example `adjust-cell-height = 4`, is not copied. The lines get the height of the font.
- A scroll speed out of the range of its slider, 0.1 to 10, becomes the nearest limit.

## Ask before closing

Set it in **Settings → General → Closing → Ask before closing**. It wins over your Ghostty config, so a `confirm-close-surface` line in a config file does nothing in Macterm.

- **Never** (the default): a close, a quit and a session restart end a running program with no question.
- **When a program runs**: Macterm asks first when a program runs in a pane that closes. This is Ghostty's `confirm-close-surface = true`.
- **Always**: Macterm asks at every close. This is Ghostty's `confirm-close-surface = always`.

It applies to local and remote panes, to the restart of an Outdated session, and to the [`busy` error](/docs/cli#when-a-close-answers-busy) of the CLI. The first time that you start this version, Macterm copies the `confirm-close-surface` line of your Ghostty config into this setting, so a close still asks if you set it to. Macterm does not copy a line from a file that a `config-file` line includes.

## Cursor, keyboard, bell and splits

These settings win over your Ghostty config, as the theme and the font do. A `cursor-style`, `cursor-style-blink`, `macos-option-as-alt` or `unfocused-split-opacity` line in a config file does nothing in Macterm. In `bell-features`, the `attention` and `system` flags do nothing.

- **Settings → Appearance → Cursor → Shape**: Default, Block, Bar or Underline. With Default, the prompt of zsh, bash, fish and elvish shows a bar, and a program shows a block. With another shape, the prompt shows that shape too. A shell or a program can set its own shape, for example the `cursor_shape` of nushell or the vi mode of a shell.
- **Settings → Appearance → Cursor → Blink**: Default, On or Off. With Default, the cursor blinks, and a program can stop or start the blink. With On or Off, a program can still change the blink with a cursor shape sequence (`CSI q`), but not with DEC mode 12.
- A shell that is open keeps the shape and the blink of its prompt until it starts again. Open a new tab or pane to see a change at the prompt.
- **Settings → Appearance → Terminal → Dim unfocused splits**: on by default. It dims each pane of a split that does not have the focus. The color of the dim is still your `unfocused-split-fill`.
- **Settings → General → Keyboard → Option as Alt**: Both (the default), Left, Right or Off. An Option key that does not send Alt types the special characters of your keyboard layout.
- **Settings → General → Bell → Show in the Dock**: on by default. A bell bounces the Dock icon while Macterm is not active, and the icon shows the number of tabs with a bell. This is Ghostty's `bell-features = attention`.
- **Settings → General → Bell → Play a sound**: off by default. A bell plays the alert sound of macOS. This is Ghostty's `bell-features = system`. The other flags of your `bell-features` line, such as `audio`, still apply.

The first time that you start this version, Macterm copies these keys of your Ghostty config into the settings, so nothing changes. Three values change:

- If your config has `cursor-style = underline` and the prompt showed a bar, the prompt now shows an underline too.
- `cursor-style = block_hollow` becomes a solid block.
- An `unfocused-split-opacity` other than 1 becomes the dim of Macterm (0.7).

## Defaults that differ from Ghostty

Macterm has its own defaults for a few keys. Macterm loads them before your config, so a key that you set always wins. The same keys are the commented lines in `~/.config/macterm/config.ghostty`.

| Key | Macterm default |
| --- | --- |
| `macos-secure-input-indication` | `false`. The password bubble marks a password prompt instead. |
| `background-opacity-cells` | `true`. The backgrounds that a program paints follow the window opacity. |
| `notify-on-command-finish` | `unfocused`. A finished command shows a notification when its pane is not focused. See [Notifications](#notifications). |
| `notify-on-command-finish-action` | `no-bell,notify`. A finished command rings no bell. |
| `scrollback-limit-bytes` | `500000000`. A pane keeps at most 500 MB of scrollback. When it is full, the oldest lines are removed. Set `unlimited` to keep all output: a program that prints without pause can then fill the memory of the Mac. When you start Macterm again, a pane has the last 10,000 lines. |
| `clipboard-paste-protection` | `false`. Macterm pastes text with no question. See [Clipboard](#clipboard). |

The file also lists `desktop-notifications = true`, which is the Ghostty default. The full list is `defaults` in [`MactermConfig.swift`](https://github.com/macterm/macterm/blob/main/Macterm/Config/MactermConfig.swift).

## Keys Macterm overrides

Macterm draws the window chrome itself. It ignores or forces these keys:

| Key | Set it here instead |
| --- | --- |
| `theme`, `font-family` (and its bold and italic keys), `font-size`, `window-padding-x`, `window-padding-y` | Settings → Appearance → Terminal |
| `confirm-close-surface` | Settings → General → Closing → [Ask before closing](#ask-before-closing) |
| `cursor-style`, `cursor-style-blink` | Settings → Appearance → [Cursor](#cursor-keyboard-bell-and-splits) |
| `unfocused-split-opacity` | Settings → Appearance → Terminal → [Dim unfocused splits](#cursor-keyboard-bell-and-splits) |
| `macos-option-as-alt` | Settings → General → Keyboard → [Option as Alt](#cursor-keyboard-bell-and-splits) |
| `bell-features = attention`, `system` | Settings → General → [Bell](#cursor-keyboard-bell-and-splits) |
| `tab-inherit-working-directory`, `split-inherit-working-directory` | Settings → General → [New Tabs and Splits](#folders-mouse-and-text) |
| `copy-on-select`, `focus-follows-mouse`, `mouse-scroll-multiplier` | Settings → General → [Mouse and Trackpad](#folders-mouse-and-text) |
| `adjust-cell-height`, `font-feature = calt`, `window-colorspace` | Settings → Appearance → [Terminal](#folders-mouse-and-text) |
| `background-opacity` | Settings → Appearance → Window opacity |
| `background-blur` | Settings → Appearance → Blur |
| titlebar, window-decoration, split-divider and quick-terminal keys | Settings |
| `bell-features = title`, `border` | Not implemented |
| `macos-non-native-fullscreen` | Not implemented. Full screen is always native. |
| `macos-icon`, `macos-custom-icon` | Not implemented. The Dock shows the icon of its [color theme](/docs/finder-and-dock#app-icon). |

`background-opacity-cells` works as in Ghostty (Macterm sets it to `true` by default). All other keys work as the upstream docs describe them. This includes `bell-features = audio` and `custom-shader`.

## Keys with no Settings equivalent

| Key | Effect |
| --- | --- |
| `macos-shortcuts` | Controls access to [Shortcuts](/docs/shortcuts): `ask` (default), `allow` or `deny`. |
| `macos-hidden = always` | Runs Macterm with no Dock icon, no menu bar, and no <kbd>⌘</kbd><kbd>⇥</kbd> entry. See below. |

## Clipboard

These Ghostty keys decide when Macterm asks you about the clipboard. The dialog shows the whole text.

| Key | Effect |
| --- | --- |
| `clipboard-paste-protection` | `false` (the Macterm default) pastes text with no question. `true` asks before a paste that can run a command, for example a text with more than one line in a program that has no bracketed paste. |
| `clipboard-read` | `ask` (default) asks when a program in a pane wants to read your clipboard (OSC 52 and the kitty clipboard protocol), also on a remote host. `allow` never asks. `deny` refuses each read. |
| `clipboard-write` | `allow` (default) lets a program replace your clipboard. `ask` asks first. `deny` refuses each write. |

While a dialog is open, Macterm refuses each other clipboard request.

## Notifications

These Ghostty keys control the notifications of local and remote panes. Macterm applies a change when you reload the config.

| Key | Effect |
| --- | --- |
| `desktop-notifications` | `true` (default) lets a program in a pane show a notification (OSC 9 and OSC 777). |
| `notify-on-command-finish` | `unfocused` (the Macterm default) tells you when a command finishes in a pane that is not focused. `always` includes the focused pane. `never` tells you nothing. |
| `notify-on-command-finish-action` | `notify` shows a notification. `bell` makes the sound of `bell-features`. Put `no-` before a name to turn it off. Ghostty has `bell` on by default, so write `no-bell,notify` (the Macterm default) to get only the notification. |
| `notify-on-command-finish-after` | The shortest run time that counts. The default is `5s`. |

Macterm does not show the notification of a program (OSC 9 and OSC 777) while its pane is focused. For finished commands, the shell must have [shell integration](https://ghostty.org/docs/features/shell-integration).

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

Macterm owns the splits, so Ghostty's split keybinds (`toggle_split_zoom`, `new_split`, `goto_split`, `resize_split` and `equalize_splits`) do nothing in Macterm. Bind the split commands under **Settings → Keymaps**.

## Read-only panes

A read-only pane sends no input to its program. To turn the mode on or off for the focused pane, run **Read-Only Mode** from the command palette. It has no keybind by default. To add one, go to **Settings → Keymaps**.

A Ghostty `toggle_readonly` keybind also works. Do not set both, because then two keybinds do the same thing.

A read-only pane shows a **Read-Only** pill in its top-right corner, first in the row of pane pills. Click the pill to turn read-only off.

The mode also stops password autofill. `macterm pane run` and `macterm pane key` return the error `read_only` and type nothing. This includes a key that is a Ghostty keybind. See [Reading a pane](/docs/cli#reading-a-pane).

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

A program reports its status with OSC 7501 (see [Report the status of your program](#report-the-status-of-your-program)). Macterm also reads OSC 9;4, the progress sequence that Ghostty reads. The orange badges need OSC 7501. The cross needs OSC 7501, an OSC 9;4 error that ends the command, or an error code from the shell.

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
| **Morph cursor while moving** | Works with smooth cursor. A block cursor becomes a comet while it moves: a round head where the cursor is, and a body that gets thinner behind it. A faster move makes a longer comet, up to 2.5 cell heights. The cursor lands as a block. A move of one cell height or less has no comet, so typing looks the same. A jump of a few columns or more gets a short comet. A bar, an underline or a hollow block cursor does not change. Off by default. |
| **Cursor trail** | A fading streak follows the cursor on larger moves. It is under the text. If you use a community trail shader, turn it off. Otherwise you see two trails. |

The Scrolling group and the Cursor group each have a live preview under their toggles. A change of a toggle applies to the preview at once.

- **Scrolling**: scroll the numbered rows with the wheel or the trackpad.
- **Cursor**: click anywhere in the text to move the cursor. The cursor has the shape and the blink of **Settings → Appearance → Cursor**.

## Running without a Dock icon

Set `macos-hidden = always` to run Macterm as an accessory app. Use it to work from the [quick terminal](/docs/quick-terminal). The window, the sidebar, the sessions and every keybind keep working. `macterm window focus` still brings a window forward.

> An accessory app has no menu bar. **Settings, Quit, About and Check for Updates lose their keyboard route.** Set your Macterm preferences before you turn this on. To go back, set `macos-hidden = never` and reload.
