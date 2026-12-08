---
permalink: /tutorial-own-station.html
title: Custom crafting stations
parent: Mod Examples
nav_order: 13
---
<!-- {% raw %} -->

# Custom crafting stations

Finished project: `ModSource/Tutorials/SteelFurnace` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A mod can have a station of its own that offers only its own recipes. The example `ModSource/Tutorials/SteelFurnace` adds a Steel Furnace that smelts 3 Steel Ingots from 2 Crushed Quartz and 1 Clay in one game hour, and a Crafting Bench that makes a Crimson Saber from 2 Sap

![The Steel Furnace on bare ground](../assets/images/own-station.jpg)

Its window has the furnace's name and line, and only its recipe:

![The Steel Furnace's window with its one recipe](../assets/images/own-station-window.jpg)

Read [Station recipes](tutorial-station.md) first. Unreal Engine is needed to cook the station's class ([Authoring setup](../reference/authoring.md))

## Which stations can be copied

A station can copy the Workbench for instant crafting, or a production station: the Oven (`Smelter`), the Kiln (`Kiln`), the Cookery (`CookingStation`) or the Quern (`Quern`). Production stations retain their queues and processing time. Each station uses its own crafting tag to select recipes

The Jerky Rack processes items placed on it. To add a recipe to the game's existing Workbench, use `station = "Workbench"` without declaring a new building

## 1. The class

`SourceArt/assets.json` gives the furnace a class of its own, made from the Oven:

```json
{
  "destination": "/Game/Mods/SteelFurnace",
  "assets": [
    {"type": "building", "name": "Furnace", "template": "Smelter"}
  ]
}
```

The class keeps the Oven's model, sounds and baking. A model of your own goes into the same entry, see [Scripted buildings](../advanced/tutorial-building.md)

## 2. The station

`content/furnace.lua`:

```lua
return {
    id = "SteelFurnace",
    buildings = {
        {name = "Furnace", template = "Smelter", displayName = "furnace.name", description = "furnace.description", model = "Furnace", station = true},
    },
    rows = {
        {table = "BuildingRecipeTable", template = "Smelter", name = "Furnace", fields = {
            ["Building"] = {handle = {table = "BuildingsTable", row = "SteelFurnace_Furnace"}},
            ["Visibility"] = {unreal = "Visible"},
            ["Requirements"] = {ingredients = {{item = "Clay", count = 4}, {item = "Sap", count = 2}}},
        }},
    },
}
```

- `station = true` gives the furnace the crafting tag `CraftingBuilding.SteelFurnace.Furnace`. The framework registers the tag and puts it on the furnace's class
- `model` names the class of step 1. A station needs one, because the class carries the tag
- `description` is the line under the furnace's name in its window
- The `BuildingRecipeTable` row is the furnace's entry in the build menu

`text/enus.json`:

```json
{
  "furnace.name": "Steel Furnace",
  "furnace.description": "Smelts Steel Ingots"
}
```

## 3. The recipe

```lua
recipes = {
    {
        name = "Ingot",
        template = "FireBrick",
        result = "SteelGear_Ingot",
        station = "Furnace",
        hours = 1,
        count = 3,
        unlocked = true,
        ingredients = {{item = "CrushedQuartz", count = 2}, {item = "Clay", count = 1}},
    },
},
```

- `station = "Furnace"` is the short name of the mod's station
- `template` is a recipe of the station the furnace copies. `FireBrick` is an Oven recipe, so the copy bakes over time
- The Oven does not offer this recipe, and the furnace offers none of the Oven's

## 4. An instant crafting station

The Crafting Bench uses the Workbench's model and interface. Its asset entry is:

```json
{"type": "building", "name": "Bench", "template": "Workbench"}
```

Its building declaration follows the same pattern:

```lua
{name = "Bench", template = "Workbench", displayName = "bench.name", description = "bench.description", model = "Bench", station = true},
```

The example adds its build recipe as a copy of `BuildingRecipeTable.Workbench`, pointing `Building` at `SteelFurnace_Bench`. Its crafting recipe produces an existing game item:

```lua
{
    name = "AntSword",
    template = "SwordAntRed",
    result = "SwordAntRed",
    station = "Bench",
    count = 1,
    unlocked = true,
    ingredients = {{item = "Sap", count = 2}},
},
```

`result` is a full item row name, so it can name an existing item or another mod's item. `crafts` names an item declared by this mod, without its namespace prefix. `station = "Bench"` selects the new station

The native window keeps its category, visibility and crafting checks, and shows only recipes for this station. Use [window layouts](../reference/manifest.md#windows) for another heading

## Check

[Build and install](../reference/build.md) the mod. Smelt three Steel Ingots at the Steel Furnace, then use two Sap at the Crafting Bench to make a Crimson Saber

Next: [Weapon models](tutorial-model.md)
<!-- {% endraw %} -->
