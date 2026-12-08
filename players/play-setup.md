---
permalink: /play-setup.html
title: First setup
parent: Playing with mods
nav_order: 1
---
<!-- {% raw %} -->

# First setup

Everything a player needs comes in one archive, `Grounded2-Mods-Player.zip`:

| In the archive | Contents |
| --- | --- |
| `Grounded2ModManager-Setup.exe` | Installs the mod manager and its shortcuts |
| `Example mods.zip` | The example mods, if you want to try them |

1. Close the game and run `Grounded2ModManager-Setup.exe`
2. Open **Grounded 2 Mod Manager** from the Start menu or its desktop shortcut. It finds the game by itself
3. On its first start the mod manager adds UE4SS, the tool the framework runs on, to the game folder, and installs Amber Framework and the in-game Mods screen. A message lists what it added
4. To try the example mods, drag `Example mods.zip` onto the mod manager window

If the game already has UE4SS, the mod manager leaves it as it is. The framework is built for the UE4SS that comes with the mod manager. With another version, the mod manager does not install the framework and says why

Run a newer installer to update the manager. Close the manager and finish any game session before updating

Remove **Grounded 2 Mod Manager** through Windows **Settings > Apps**. Updates and removal keep your settings, profiles and installed mods

To remove the game's mod loader too, delete `dwmapi.dll` and the `ue4ss` folder from `Augusta\Binaries\Win64` in the game folder

<!-- {% endraw %} -->
