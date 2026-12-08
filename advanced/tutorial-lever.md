---
permalink: /tutorial-lever.html
title: Creature habitat controls
parent: Advanced Modding
nav_order: 20
---
<!-- {% raw %} -->

# Creature habitat controls

Finished project: `ModSource/Tutorials/PestLever` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Pest Lever, a mod with aphids in a field and a lever that makes them leave or come back. The lever is the game's own switch with a name of its own, and the world saves its state

The finished mod is in `ModSource/Tutorials/PestLever`

![The lever with the game's prompt](../assets/images/lever.jpg)

You need Unreal Engine to build the lever's class and the habitat ([Authoring setup](../reference/authoring.md))

## 1. The world variable

`variables.json` holds the value the habitat depends on:

```json
{"pestsOff": {"default": 0, "type": "Bool"}}
```

## 2. The habitat

`when` on a [habitat](tutorial-creatures.md#4-its-habitat) in `SourceArt/assets.json` lets it spawn only while the condition holds:

```json
{
  "type": "habitat",
  "name": "Field",
  "creature": "Aphid",
  "count": 3,
  "at": [-116300, 101000, -4270],
  "radius": 800,
  "when": {"variable": "pestsOff", "equals": false}
}
```

| Key | Meaning |
| --- | --- |
| `variable` | A world variable of this mod |
| `gameVariable` | Instead of `variable`, the ID of a variable of the game, such as `19A5A1F2-CF804723-8A262F17-B7BE065E`, the game's current day |
| `equals`, `notEqual`, `above`, `below`, `atLeast`, `atMost` | One comparison with a whole number, `true` or `false` |

When the condition stops holding, the creatures leave at once. When it holds again, a full group spawns as soon as a player is near

## 3. The lever

The game's Playground has a switch, the building row `UGCSwitchButton`. It has its own prompt, handle, light and saved state. The game knows its buildings by their class, so the lever gets a class of its own, a child of the switch's, with nothing changed. A building entry without a `mesh` keeps the template's whole model:

```json
{"type": "building", "name": "Lever", "template": "UGCSwitchButton"}
```

The manifest gives it its row, a build menu entry and the habitat's level:

```lua
return {
    id = "PestLever",
    buildings = {
        {name = "Lever", template = "UGCSwitchButton", displayName = "lever.name", description = "lever.text", model = "Lever"},
    },
    rows = {
        {table = "BuildingRecipeTable", template = "StatueAphid", name = "Lever", fields = {
            ["Building"] = {handle = {table = "BuildingsTable", row = "PestLever_Lever"}},
            ["Visibility"] = {unreal = "Visible"},
            ["Requirements"] = {ingredients = {{item = "Sap", count = 1}}},
        }},
    },
    levels = {"/Game/Mods/PestLever/Habitats/L_Habitats"},
}
```

## 4. The script

`content/scripts/lever.lua` sets the variable whenever the switch changes:

```lua
return function(api)
    api.onBuilding("PestLever_Lever", function(lever)
        lever.onOpenChanged(function(on) api.variables.set("pestsOff", on and 1 or 0) end)
    end)
end
```

`onOpenChanged` follows the game's own event of switches and doors. Any script, dialog or quest can set the variable too

## Check

[Build and install](../reference/build.md) the mod. Place the lever near its habitat and use it. Its state switches the habitat's creatures on and off

Next: [Building window buttons](tutorial-window-button.md)
<!-- {% endraw %} -->
