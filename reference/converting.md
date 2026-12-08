---
permalink: /converting.html
title: Converting old mods
parent: Reference
nav_order: 7
---
<!-- {% raw %} -->

# Converting old mods

Most existing Grounded 2 mods replace whole data tables. Two such mods that touch the same table cannot be used together, and they break when the game updates the table

The converter turns the table changes of such a mod into field patches:

1. It exports the game data with the old mod mounted
2. It compares that export with a normal one
3. It writes every changed field as a patch, with the value in Unreal text format

```powershell
dotnet Tests/Launcher.Core.Tests/bin/Debug/net10.0/Launcher.Core.Tests.dll --convert-legacy <game folder> <old mod folder> <workspace> <output folder>
```

This needs the full framework repository with the test tools built, which the modder kit does not include. The output folder gets `mod.json`, `content/main.lua` and `CONVERSION.md`. The report lists what was not converted:

- New rows. Framework rows get the mod's namespace as a prefix. Rows that other assets look up by their exact name need `exactName = true` ([Common rules](manifest.md#common-rules-for-new-rows))
- Rows the old mod removed. The framework does not delete game rows
- Tables that only the old mod has. These stay in the mod's pak

Models, textures and sounds of the old mod are still needed from its pak, without its table files

## From UAssetGUI JSON files

When the author has the edited assets as UAssetGUI JSON exports, no old pak is needed and the mod does not have to load in the current game:

```powershell
python -I Tools/convert_table_json.py <folder with JSON files> <output mod folder>
```

`convert_table_json.py` compares the files with the [game data export](game-data.md) and writes `content/<table>.lua`. Changed fields become patches and new rows keep their exact names (`exactName`)

A renamed copy of a game table (same row type, mostly the same rows) is converted as changes to that game table. `CONVERSION.txt` names it. Gameplay tags the game does not have are written as they are (see [Values](manifest.md#values))

`CONVERSION.txt` in the output folder lists what was not converted: tables the game does not have, fields the JSON tool could not read, rows that appear twice with different values, and Blueprint graphs. Those need the author

## Blueprint defaults

Use the edited Blueprint's UAssetGUI JSON and a stock export of the same Blueprint from the build the mod edited. With that build installed, the bundled game exporter can make the stock JSON

```powershell
python Tools/game_export.py json /Game/Path/BP_Example stock-BP_Example.json
python -I Tools/convert_class_json.py edited/BP_Example.json MyMod --vanilla stock-BP_Example.json
```

Both inputs can also be folders. The converter writes changed values to `content/classes.lua` as [class edits](manifest.md#classes). `CONVERSION.txt` lists fields that need a stock value or a readable export

## After converting

Converting is done once. The output folder is the new source of the mod: from then on the author edits its `content/` files and `mod.json` directly (the JSON tools write only `content/*.lua`, so add a `mod.json`) and packs the mod like any other ([First mod](../examples/tutorial-first-mod.md)). The converter is not needed again

A game update does not require converting again either. Patches name rows and fields, and the framework applies them to whatever tables the updated game has. A mod needs a change only when:

- a row or field it uses was renamed or removed. `cfstatus` names it, and the [game data export](game-data.md) of the new version shows the new name
- its own models, textures or sounds have to be cooked again because the game moved to a newer Unreal version

## Limits

Only tables the game has loaded during the export are compared

The old mod has to load in the installed game version, because the converter reads its tables from the running game. A mod built for an older version that crashes the current game cannot be converted this way. Ask its author for the edited tables as UAssetGUI JSON exports ([From UAssetGUI JSON files](#from-uassetgui-json-files)) or the source project instead

Class patches change default properties. Rebuild changes to Blueprint graphs as [scripts](scripting.md) or in the mod's own Blueprint classes. Use [level edits](manifest.md#level) for changes to a map
<!-- {% endraw %} -->
