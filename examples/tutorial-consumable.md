---
permalink: /tutorial-consumable.html
title: Bandages
parent: Mod Examples
nav_order: 7
---
<!-- {% raw %} -->

# Bandages

Finished project: `ModSource/Tutorials/HoneyBandage` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Bandages are used like food: the item points to a row of `Table_Consumables`, which lists effects. The example `ModSource/Tutorials/HoneyBandage` adds the Honeydew Bandage, which heals 80 health over 10 seconds. The Fiber Bandage heals 50

Read [Food and drink](tutorial-food.md) first. Unreal Engine is needed for the icon

## 1. The healing

```lua
local effects = "/Game/Blueprints/Attacks/Table_StatusEffects.Table_StatusEffects"
local consumables = "/Game/Blueprints/Items/Table_Consumables.Table_Consumables"

rows = {
    {table = effects, template = "BandageHoTTier1", name = "Heal", fields = {
        Duration = 10,
        Value = 2,
        ["DisplayData.Name"] = {text = "heal.name"},
        ["DisplayData.Description"] = {text = "heal.description"},
    }},
    {table = consumables, template = "HealthOverTimeBandageTier1", name = "Use", fields = {
        StatusEffects = {handles = {{table = effects, row = "HoneyBandage_Heal"}}},
    }},
},
```

`BandageHoTTier1` is the Fiber Bandage's healing. It heals `Value` every `Interval` seconds (0.25) for `Duration` seconds, so 2 every 0.25 seconds for 10 seconds is 80

## 2. The bandage

```lua
items = {
    {name = "Bandage", template = "BandageTier1", displayName = "bandage.name", description = "bandage.description", fields = {
        Icon = "/Game/Mods/HoneyBandage/Icons/T_HoneyBandageIcon.T_HoneyBandageIcon",
        ConsumableData = {handles = {{table = consumables, row = "HoneyBandage_Use"}}},
    }},
},
```

The Fiber Bandage template keeps the bandage's sound and the cooldown between uses. The icon is a texture in `SourceArt/assets.json`, as in [Items and recipes](tutorial-item.md#4-name-description-and-icon)

## 3. Recipe and settings

```lua
recipes = {
    {name = "Bandage", template = "BandageTier1Workbench", crafts = "Bandage", unlocked = true,
     ingredients = {{item = "FiberRaw", count = 1}, {item = "Honeydew", count = 1}}},
},
```

The game has two recipes for each bandage. `BandageTier1` is hidden behind the bandage group of the crafting menu, and `BandageTier1Workbench` is the one shown in the player's crafting menu. A copy of the shown one appears there. Two [settings](../reference/create-a-mod.md#settings) set the health healed and the time it takes

## Check

[Build and install](../reference/build.md) the mod. Craft a Honeydew Bandage and use it while injured. Health recovers over ten seconds

Next: [Status effects](tutorial-effects.md)
<!-- {% endraw %} -->
