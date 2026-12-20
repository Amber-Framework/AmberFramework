---
permalink: /play-manager.html
title: Mod manager
parent: Playing with mods
nav_order: 2
---
<!-- {% raw %} -->

# Mod manager

Mods are installed and launched with **Grounded 2 Mod Manager** (`Grounded2ModManager.exe`)

![Grounded 2 Mod Manager](../assets/images/mod-manager.png)

## Installing mods

1. Open **Grounded 2 Mod Manager** from the Start menu, desktop shortcut or portable folder
2. Drag a mod folder or a `.zip`, `.rar` or `.7z` archive onto the window
3. Find the mod under **Installed Mods** and set its switch to **ON**

One archive can install several mods. Installing a mod you already have updates it and keeps your settings

Click a mod to see its picture, description, author, links and settings on the right. **Remove mod** shows the folder it will delete and the folders of any dependent mods you can remove with it

The field above the list searches mod names, authors, descriptions, categories and tags. Next to it you can show the mods of one category or of one author, and sort the list by load order, name, author or install date. Custom in the category list shows the mods with a category of their own. Sorting only changes what you see. The load order stays as it is

### Mods already in the game folder

If the manager finds mods in `Augusta/Content/Paks`, **Manage existing mods** lists them before anything moves. **Open Paks folder** lets you check the files

- **Move to manager** moves the listed mods into your active profile. Each `.pak` stays with its matching `.utoc`, `.ucas`, signature and extra data partitions. You can then change the load order or turn a mod off. LogicMods keep their loader paths during play
- **Keep in game folder** leaves the files in place. Changing profiles or turning off managed mods has no effect on those files

## Mod status

![Mod states](../assets/images/mod-manager-states.png)

| Mark | Meaning |
| --- | --- |
| Green arrows | A newer version is on the mod's page. Click the icon to open the page |
| Red sign | A blocking problem such as a missing or incompatible dependency. Click the icon to copy the message. A dependency download link appears in the details when the author supplies one |
| Yellow sign | A compatibility or dependency warning. Click the icon to copy the messages |
| OFF | The mod is off. Its icon is dimmed and its name, version and author are struck through |

Hover over an icon to read what it means. Multiple warnings appear on separate lines in the same tooltip. The age warning uses the package's build date, not its installation date. Packages without a recorded build date have no age warning

Updates are checked for mods that link to Nexus Mods or GitHub, at most once every few hours. To turn this off, open **Settings** and switch off **Check for mod updates**

## Playing

Select **Play Modded** to start with the mods you turned on. Select **Play Vanilla** to start without mods

If a mod has a problem, **Play Modded** first lists the problems in one window. **Play anyway** skips mods with blocking dependency problems

Mods are added when the game starts and removed when it closes. UE4SS and Amber Framework stay in the game folder after [first setup](play-setup.md), along with any mods you chose to keep there. If the PC or the mod manager crashed during a game, everything is cleaned up the next time the mod manager starts

With mods active, the version line in the game's main menu ends with "Modded: Amber Framework, N mods"

### Launch from a shortcut

Open **Settings**, select **Create desktop shortcut** or press **D**, then confirm with **Create**. **Grounded 2 with Mods** starts the game with the enabled mods and saved load order, without showing the manager window. Changes made in the manager apply to the next launch through the same shortcut

You can also add an argument to a shortcut or run the manager from a command line:

```text
Grounded2ModManager.exe --play
Grounded2ModManager.exe --vanilla
```

`--create-shortcut "C:\Path\Grounded 2 with Mods.lnk"` creates the same shortcut at a chosen path

`--play` starts with the enabled mods. `--vanilla` starts without mods. The session runs in the background and restores temporary files when the game closes. Launching the shortcut again while its session is running does not start another session

If an enabled mod has a missing dependency or an error, direct launch shows the problem instead of silently leaving the mod out. Open the manager to resolve it or choose **Play anyway** there. Yellow cautions do not block launch

## Profiles

1. Open **Profiles** and choose **New**
2. Enter a name. Leave **Copy current mods** on to copy the active library, load order and settings
3. Choose **Create**, then **Switch** to use the new profile

The name beside **Profiles** shows which profile is active. In the **Active profile** list, the same name has **(current)** beside it. To delete a profile, switch to another one first. **Delete** removes the selected profile and its copies of the mods after you confirm

Each profile has its own mods folder, so it can keep different mod versions, settings and load order. The desktop shortcut uses the active profile

Select a profile and choose **Export** to save it as a ZIP with its mods and settings. Open the ZIP through **Import** or drop it onto the manager to add it to **Profiles**. Choose **Switch** to play with it

## Load order

![Load order](../assets/images/mod-manager-order.png)

**Load order** at the bottom opens the list of all mods in the order they load. Drag a mod or use its arrows to move it, then press **Save**. Amber Framework always loads first

If two mods change the same value, for example the damage of one sword, the last mod to write that value wins. Both mods stay on, and everything else they change still applies

**Export** saves the order and which mods are on to a file, which you can share. **Import** reads such a file. If it lists mods you don't have, you are told which ones

## Mod settings

A mod's settings are under its description on the right, grouped the way its author chose. A change is saved at once. **Reset** puts one setting back to its default, shown when you hover over the button. The same settings are also in the game's [Mods screen](play-in-game.md)

## Settings

**Settings** at the bottom left holds the game folder, the mods folder, the update check and **Developer mode**. **Select...** next to a folder opens a folder picker

Developer mode is for making mods. It adds the **Developer** tab and Item Placement in the game's pause menu. Playing with mods does not need it

**Behavior on close** controls the window's Close button. With **Minimize to tray**, select the manager icon in the Windows notification area to open the window again. Right-click the icon and choose **Exit** to quit

Turn on **Reopen launcher when the game closes** to show the manager when the next game session ends. This also applies to the desktop shortcut

Choose **Reset to defaults** or press **R** and confirm to fill in the default folders and options. Choose **Save** to apply them

## Developer tab

The Developer tab runs the framework's tools for mod authors:

- **New mod** makes a mod folder in `ModSource` from a template
- **Unreal project** sets up the project models and Blueprints are cooked in
- **Build** cooks and packs a mod and installs it in the mod list. **Pack and play** also starts the game
- **Game files** unpacks game files by part of their name, or all of them
- **Game data** exports every data table of the game, see [Game data](../reference/game-data.md)

The tools write what they do in **Output** on the right. **Stop** ends the one that is running

<!-- {% endraw %} -->
