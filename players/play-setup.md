---
permalink: /play-setup.html
title: First setup
parent: Playing with mods
nav_order: 1
---
<!-- {% raw %} -->

# First setup

Close Grounded 2 and choose one download

- **[Installer](https://amber-framework.github.io/AmberFramework/files.html#Grounded2ModManager-Setup.exe)**. Run `Grounded2ModManager-Setup.exe`, then open **Grounded 2 Mod Manager** from the Start menu or the desktop shortcut
- **[Portable ZIP](https://amber-framework.github.io/AmberFramework/files.html#Grounded2ModManager.zip)**. Extract the whole archive into an empty folder and run `Grounded2ModManager.exe` from there

## First launch

The manager looks for Grounded 2. If it cannot find the game, open **Settings** and select the folder that contains `Augusta` under **Game folder**

Amber Framework and the examples need UE4SS. The manager installs the bundled loader, Amber Framework and the in-game Mods menu on first launch. If you already have UE4SS, the manager leaves it in place. If the versions are incompatible, back up your loader and its mods before switching to the bundled version

To try the [Example Pack](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ExamplePack.zip), drag the ZIP onto the manager window. Choose the mods you want under **Installed Mods**, then select **Play Modded**

## Updating

Close the game and the manager first

- If you used the installer, run the new installer. It finds the previous folder and replaces the program files
- If you use the portable version, extract the new ZIP into an empty folder. Both versions use the same settings, profiles and mods for your Windows account

## Removing the manager

For an installed copy, open Windows **Settings > Apps** and uninstall **Grounded 2 Mod Manager**. For a portable copy, remove the extracted program folder. Keep any mods you placed there yourself

Uninstalling the manager leaves your profiles, mods and the game's UE4SS installation in place

<!-- {% endraw %} -->
