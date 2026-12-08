---
permalink: /play-setup.html
title: First setup
parent: Playing with mods
nav_order: 1
---
<!-- {% raw %} -->

# First setup

Choose the [installer](https://amber-framework.github.io/AmberFramework/files.html#Grounded2ModManager-Setup.exe) or the [launcher ZIP](https://amber-framework.github.io/AmberFramework/files.html#Grounded2ModManager.zip)

- With the installer, close Grounded 2, run `Grounded2ModManager-Setup.exe`, and open **Grounded 2 Mod Manager** from the Start menu or desktop shortcut
- With the launcher ZIP, extract the folder and run `Grounded2ModManager.exe`

On first start the mod manager finds the game and sets up UE4SS, Amber Framework, and the in-game Mods screen

To try the examples, download the [Example Pack](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ExamplePack.zip) and drag its ZIP into the mod manager

If the game already has UE4SS, the mod manager leaves it as it is. The framework is built for the UE4SS that comes with the mod manager. With another version, the mod manager does not install the framework and says why

Run a newer installer to update the manager. Close the manager and finish any game session before updating

Remove **Grounded 2 Mod Manager** through Windows **Settings > Apps**. Updates and removal keep your settings, profiles and installed mods

To remove the game's mod loader too, delete `dwmapi.dll` and the `ue4ss` folder from `Augusta\Binaries\Win64` in the game folder

<!-- {% endraw %} -->
