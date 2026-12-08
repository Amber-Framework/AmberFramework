---
permalink: /build.html
title: Build and install
parent: Reference
nav_order: 1.5
---
<!-- {% raw %} -->

# Build and install

Every tutorial ends with this step. It turns the mod folder into what players install

## Mods without assets

A mod with only `mod.json`, `content/` and `text/` needs no Unreal Engine. Two ways:

- Drag the mod folder onto the mod manager window. To share it, zip the folder. This works only without `text/`: the game reads a mod's texts from its pak
- Build a pak, from the modder kit folder:

```powershell
python Tools/pack_mod.py ModSource/MyMod -o Build/Packages/MyMod
```

The packer checks `mod.json`, builds one text table per language from `text/`, and writes `MyMod_P.pak` to the output folder (with `.ucas` and `.utoc` when there are texts)

## Supplied Unreal assets

Examples with assets authored directly in Unreal include `Unreal/Content/Mods/<id>`. Copy that folder into your authoring project's `Content/Mods` to open and edit the Niagara systems or level. The build tools copy missing assets there automatically and preserve existing editor changes

## Mods with assets

Models, textures, icons, sounds, Blueprint classes, levels, dialogs and world variables are cooked with Unreal Engine 5.7 first ([Authoring setup](authoring.md))

In Unreal Editor: **Amber Framework > Cook & Pack Mod**. It saves changed assets, cooks the mod in the background and packs it into `Build/Packages/<id>`

Use **Amber Framework > Check in Game** to build, install and start the selected mod from the editor. See [Check in Game](editor-plugin.md#check-in-game)

For an example with `SourceArt/assets.json`, open the mod manager's **Developer** tab, select the workspace and mod, then press **Cook assets**. This imports its source files and builds the declared classes. Press **Pack and install** afterwards. Use **Cook from Unreal** for assets already authored in the editor

From a console, without opening the editor:

```powershell
python Tools/cook_assets.py ModSource/MyMod
python Tools/pack_mod.py ModSource/MyMod -o Build/Packages/MyMod
```

`cook_assets.py` imports the files listed in `SourceArt/assets.json` and cooks them into `ModSource/MyMod/Cooked`. For a mod made in the editor, without `assets.json`, use `python Tools/cook_project_mod.py MyMod` instead. Along the way it:

- builds the conversation set from `dialogs/*.json` ([Terminal dialogs](../advanced/tutorial-dialogs.md))
- builds the world variables from `variables.json` ([World variables](scripting.md#world-variables))
- patches the `staticmesh` entries with PadSM2, which the game needs to load them ([Models](models.md)). `cook_project_mod.py` finds and patches the static meshes of an editor-made mod

`pack_mod.py` then adds the cooked files and writes `MyMod_P.pak`, `.ucas` and `.utoc`. Cook again after changing an asset. Packing alone is enough after changing only `content/`, `text/` or `mod.json`

## Assets at a game path

For a [same-path replacement](../examples/tutorial-replacement.md), save the asset in Unreal at its original game path. Run from the modder kit folder with the paths to your editor and project. Set `$asset` to the package path of the asset to cook

```powershell
$editor = 'C:\Unreal\UE_5.7\Engine\Binaries\Win64\UnrealEditor-Cmd.exe'
$project = 'C:\Modding\Augusta2\Augusta2.uproject'
$asset = '/Game/Art/Items/General/Canteen01/Textures/V01/Canteen01_V01_C'
$cookOutput = Join-Path $PWD 'Build/ReplacementCook/[Platform]'
& $editor $project -run=Cook -TargetPlatform=Windows "-Map=$asset" `
    "-OutputDir=$cookOutput" -CookSinglePackageNoRefs -NoDefaultMaps -NoGameAlwaysCook `
    -SkipEditorContent -NoZenStore -Unattended -NullRHI -NoSplash
```

Copy only the replacement's cooked files from `Build/ReplacementCook/Windows/<ProjectName>/Content` into the mod's `Cooked/Augusta/Content`, keeping the path below `Content`. Include the `.uasset` and any accompanying `.uexp`, `.ubulk` or `.uptnl` files with the same name. For the canteen they go in `Cooked/Augusta/Content/Art/Items/General/Canteen01/Textures/V01`

The cook output is replaced each time the command runs. If you made any new assets that the replacement references, cook and copy those packages as well

For a replacement static mesh, add `-unversioned` to the cook and run `Tools/PadSM2-0.0.3/PadSM2.exe` on its cooked `.uasset` before packing. See [Static meshes and PadSM2](models.md#static-meshes-and-padsm2)

Select the mod in the mod manager's **Developer** tab, then use **Pack and install**. The packer checks that the cooked package name matches its path and builds the `.pak`, `.ucas` and `.utoc` together

## Install and play

1. Install `Build/Packages/MyMod` with the mod manager: drag the folder onto its window
2. Press **Play Modded**
3. In the main menu, the version text ends with "Modded: Amber Framework, ... mods". `cfstatus` in the game console lists each mod as `applied`, `waiting`, `not ready: <table>.<row>` or `turned off` with the reason

If something is missing, see [Troubleshooting](../troubleshooting/troubleshooting.md)
<!-- {% endraw %} -->
