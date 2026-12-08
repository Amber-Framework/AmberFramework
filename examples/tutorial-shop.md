---
permalink: /tutorial-shop.html
title: Ranger terminal recipes
parent: Mod Examples
nav_order: 11
---
<!-- {% raw %} -->

# Ranger terminal recipes

Finished project: `ModSource/SteelGear` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

The Ranger terminal sells recipes for Raw Science. A mod can add its own entry there, or add its recipes to an entry another mod made. This page uses the example mods `SteelGear`, `ArsenalWeapons` and `SlotMachine`

Read [Items and recipes](tutorial-item.md) first

## A new entry

```lua
shop = {
    {name = "Arsenal", cost = 500, title = "arsenal.title", recipes = {"Ingot", "Helmet"}},
},
```

| Key | Meaning |
| --- | --- |
| `name` | Short name of the entry. The row becomes `<namespace>_Arsenal` |
| `cost` | Price in Raw Science |
| `title` | Key of the mod's language files ([Text and translations](tutorial-localization.md)) |
| `description` | Key of a text that replaces the list of what the entry contains. Leave it out and the shop lists each recipe and building with its icon, description and cost |
| `recipes` | Short names of this mod's crafting recipes |
| `buildings` | Short names of this mod's building recipes (rows in `BuildingRecipeTable`) |
| `unlocks` | Any other rows: `{{table = "CraftingRecipeTable", row = "BowWorkbench"}}` |
| `category` | Terminal tab as a tag, for example `"Recipe.Tech.Upgrades"`. Default: the template's tab |
| `terminal` | Object path of another terminal table. Default: the starter terminal |
| `template` | `{table = ..., row = ...}` of the entry to copy. Default: a smithing entry that fits any recipe |

Recipes sold here should not be `unlocked = true`, because buying the entry unlocks them

The framework turns this into a copied terminal row with your price and text, plus an `append` of the unlocks. You can still write that yourself with `imports` and `patches` ([Manifest reference](../reference/manifest.md#imports))

## Adding to another mod's entry

```lua
shop = {
    {entry = "SteelGear_Arsenal", recipes = {"Rifle"}},
},
```

`entry` is the full row name of an existing entry. Several mods can add to the same entry, and the additions add up. List the mod that makes the entry as a dependency, so it loads first:

```json
"dependencies": [{ "id": "SteelGear", "minVersion": "1.0.0" }]
```

## A building at the terminal

```lua
shop = {
    {name = "LuckyMachines", cost = 300, title = "luckyMachines.title", buildings = {"SlotMachine"}},
},
```

After buying it, the building shows up in the build menu ([Scripted buildings](../advanced/tutorial-building.md))

## Check

[Build and install](../reference/build.md) the mod. Open the Ranger terminal and buy the new entry. Its recipes appear in the crafting and build menus

Next: [Station recipes](tutorial-station.md)
<!-- {% endraw %} -->
