---
permalink: /tutorial-trinket.html
title: Trinkets
parent: Mod Examples
nav_order: 6
---
<!-- {% raw %} -->

# Trinkets

Finished project: `ModSource/Tutorials/StaminaDroplet` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A trinket is worn in the trinket slot and keeps its effects on while it is worn. The example `ModSource/Tutorials/StaminaDroplet` adds the Stamina Droplet, which makes stamina come back faster

Read [Food and drink](tutorial-food.md) first. Unreal Engine is needed for the icon

## 1. The effect

```lua
local effects = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects"

rows = {
    {table = effects, template = "StaminaRegenMedium", name = "Regen", fields = {
        Value = 1.3,
        ["DisplayData.Name"] = {text = "regen.name"},
        ["DisplayData.Description"] = {text = "regen.description"},
    }},
},
```

`StaminaRegenMedium` is a stamina regeneration effect without an end (`DurationType` is `Infinite`). The trinket turns it on when it is put on and off when it is taken off. `Value` 1.3 is 30% faster. Any effect type works, the game's own trinkets use `MoveSpeed`, `MaxBlock`, `AttackDamage` and others

## 2. The trinket

```lua
items = {
    {name = "Droplet", template = "AccessorySpeed", displayName = "droplet.name", description = "droplet.description", fields = {
        Icon = "/Game/Mods/StaminaDroplet/Icons/MI_StaminaDropletIcon.MI_StaminaDropletIcon",
        ["EquippableData.StatusEffects"] = {handles = {{table = effects, row = "StaminaDroplet_Regen"}}},
    }},
},
```

`AccessorySpeed` is the Speed Droplet. Every trinket has `Slot` set to `Glider`, the name the game uses for the trinket slot. `EquippableData.StatusEffects` lists the effects that are on while it is worn, one or several

## 3. The icon

The game's trinket icons are materials that put a picture into the trinket frame. The mod makes its own the same way in `SourceArt/assets.json`, a copy of the Speed Droplet's icon material with its own picture:

```json
{"type": "texture", "kind": "icon", "source": "SourceArt/T_StaminaDropletIcon.png", "folder": "Icons", "name": "T_StaminaDropletIcon"},
{"type": "material", "folder": "Icons", "name": "MI_StaminaDropletIcon",
 "parent": "/Game/Blueprints/Items/Icons/MI_ICO_Trinket_Speed.MI_ICO_Trinket_Speed",
 "textures": {"Icon": "/Game/Mods/StaminaDroplet/Icons/T_StaminaDropletIcon.T_StaminaDropletIcon"}}
```

The manifest loads it before the item names it:

```lua
assets = {
    {path = "/Game/Mods/StaminaDroplet/Icons/MI_StaminaDropletIcon.MI_StaminaDropletIcon", expectedClass = "/Script/Engine.MaterialInstanceConstant"},
},
```

A plain texture works as an icon too, it is then shown without the frame

## 4. Recipe and setting

```lua
recipes = {
    {name = "Droplet", template = "TrinketThistle", crafts = "Droplet", unlocked = true,
     ingredients = {{item = "Sap", count = 3}, {item = "FiberRaw", count = 2}}},
},
```

`TrinketThistle` is a trinket recipe of the workbench. The [setting](../reference/create-a-mod.md#settings) `regen` sets how much faster stamina comes back

## Custom models

Trinkets can have separate dropped and preview actors. An item model entry with `equipped = false` creates its world class, and `inspect` adds an independently positioned preview class. See [Inspect actors](../reference/models.md#inspect-actors) and the [native item fields](../reference/item-fields.md#inspect-and-dropped-actors)

## Check

[Build and install](../reference/build.md) the mod. Craft the Stamina Droplet and equip it in the trinket slot. Sprint, then watch stamina recover with its effect active

Next: [Bandages](tutorial-consumable.md)
<!-- {% endraw %} -->
