<!-- page:
slug: install
title: Installation
nav: Installation
group: Getting started
description: Install Macterm with Homebrew or a direct .dmg download.
-->

# Installation

Macterm 2 needs a Mac with Apple silicon and macOS 14 or later. For an Intel Mac, see [Intel Macs](#intel-macs).

## Homebrew

This is the recommended way. The cask clears the Gatekeeper quarantine for you.

```sh
brew install --cask macterm/tap/macterm
```

> The tap was `thdxg/tap` before November 2026. If you installed from it, run `brew reinstall --cask macterm/tap/macterm` one time to move Macterm to `macterm/tap`. Until you do, Macterm keeps its updates through its own updater.

## From Releases

Download the latest `.dmg` from the [Releases page](https://github.com/macterm/macterm/releases/latest). Drag Macterm to Applications. Then clear the quarantine flag one time:

```sh
xattr -cr /Applications/Macterm.app
```

After that, Sparkle installs updates. You do not need `xattr` again.

## Intel Macs

[Macterm 1.33.2](https://github.com/macterm/macterm/releases/tag/v1.33.2) is the last version for Intel Macs. Download its `.dmg`, drag Macterm to Applications and clear the quarantine flag as above.

- Macterm 1 keeps running. Its updater does not offer version 2 on an Intel Mac. If you check for updates by hand, it can say "Your Mac is too old".
- If you installed Macterm with Homebrew, `brew upgrade` keeps your version. It shows an error for Macterm, because the cask needs Apple silicon.
- A [remote project](/docs/remote-projects) can be on an Intel Mac or on a Linux host.

## Updates

Macterm checks for updates when it starts, if the last check was one day ago or more, and then each day. It downloads an update automatically and installs it when you quit Macterm. Macterm shows no dialog for an update:

- When the update is ready, the toolbar shows **Restart to Update**. Click it to install the update and start Macterm again. Your sessions continue after the restart. If you do not click it, the update installs when you quit Macterm.
- To check now, choose **Macterm → Check for Updates…** or **Settings → Updates → Check for Updates Now**. While Macterm downloads the update that this check found, the toolbar shows **Downloading…** with a progress ring. If you have the newest version, Macterm shows "Macterm is up to date". If the check or the download fails, Macterm shows one line about the failure.

Macterm does not show release notes. Read them on the [changelog](/changelog).

With no window open, use the menu item: while an update is ready, **Check for Updates…** is **Restart to Update**. An app with no menu bar (`macos-hidden = always`) installs the update when you quit it.
