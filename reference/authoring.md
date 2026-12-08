---
permalink: /authoring.html
title: Authoring setup
parent: Reference
nav_order: 0
---
<!-- {% raw %} -->

# Authoring setup

Mods that only change data or text need no Unreal Engine. Models, textures, icons, sounds, item, building and creature classes, conversations and world variables are cooked with an Unreal Engine 5.7 project prepared for the game. The framework comes with one ready to use

## What you need

| Tool | Used for |
| --- | --- |
| Unreal Engine 5.7 (Epic Games Launcher) | Importing and cooking assets |
| Python 3.12 | The framework tools in `Tools/` |
| Blender 4 or later | Only for the `blender` steps in `SourceArt/assets.json` that prepare models and icons |
| The modder kit | `AmberFramework-ModderKit.zip`, unpacked anywhere: `Tools/`, `ModSource/` with all examples and `Editor/` |
| The mod project | `AmberFramework-UnrealProject.zip`, unpacked anywhere |

## 1. Unpack the mod project

Unpack `AmberFramework-UnrealProject.zip`. The folder `AmberModProject` has the editor plugin, the game's render settings and the game's classes for buildings, creatures and conversations, already compiled. Visual Studio is not needed

## 2. Tell the tools where things are

`Tools/authoring.json` in the modder kit:

```json
{
  "project": "D:\\Mods\\AmberModProject\\AmberModProject.uproject",
  "engine": "C:\\Program Files\\Epic Games\\UE_5.7\\Engine",
  "blender": "C:\\Program Files\\Blender Foundation\\Blender 4.2\\blender.exe",
  "game": "C:\\Program Files (x86)\\Steam\\steamapps\\common\\Grounded2"
}
```

`game` is the folder of your Grounded 2 install. The tools read the game's own classes from it when they build a mod class, with the Oodle library of your Unreal Engine install

Run **Export game data** in the mod manager before building item, building or creature classes from game templates. The cooking tools read the template rows from that export. See [Game data](game-data.md)

The environment variables `AMBER_PROJECT`, `AMBER_ENGINE`, `AMBER_BLENDER` and `AMBER_GAME` override the file. `cook_assets.py` and `cook_project_mod.py` also take `--project` and `--editor`, and `cook_assets.py` takes `--blender`

## 3. Point the editor plugin at the kit

Open `AmberModProject.uproject` in Unreal Editor. In **Amber Framework > Settings**, set the framework folder to the modder kit. The plugin uses the project and engine it runs in

## Check

The main menu bar shows **Amber Framework**. **New Mod** creates a mod. **Cook & Pack Mod** builds it into `Build/Packages/<id>`. From a console, `python Tools/cook_assets.py ModSource/SlotMachine` cooks an example with its own building class

## After a game update

```powershell
python Tools/setup_authoring_project.py "D:\Mods\AmberModProject\AmberModProject.uproject" --save --game "C:\Program Files (x86)\Steam\steamapps\common\Grounded2"
```

This refreshes the game's render settings and the editor plugin in the project. Assets cooked with other render settings make the game reject or crash on them

## Your own project

The mod project is made by `Tools/make_authoring_project.py` of the framework repository from the game's headers. Rebuilding it, or making one with another name, needs Visual Studio 2022 with the "Game development with C++" workload

Next: [Editor plugin](editor-plugin.md), [Weapon models](../examples/tutorial-model.md)
<!-- {% endraw %} -->
