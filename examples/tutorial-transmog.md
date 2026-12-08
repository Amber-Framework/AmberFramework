---
permalink: /tutorial-transmog.html
title: Cosmetic slots
parent: Mod Examples
nav_order: 27
---
<!-- {% raw %} -->

# Cosmetic slots

Finished project: `ModSource/Tutorials/Transmog` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Cosmetic Slots demonstrates independent visual parts over equipped items. The sample offers head, top and bottom appearances using Acorn and Ladybug armor. The equipped items, their damage reduction and their set bonus keep working. The source is `ModSource/Tutorials/Transmog`

![The Transmog example's settings](../assets/images/transmog-settings.jpg)

The framework supplies cosmetic slots and their scripting API. The mod supplies this toggle, its appearance catalog and its interface. A clothing collection, crafting rules, unlocks or a station belong in a mod using the same API

| Equipped Ladybug armor | Acorn appearance with the same armor equipped |
| --- | --- |
| ![Equipped Ladybug appearance](../assets/images/transmog-before.jpg) | ![Acorn cosmetic over Ladybug armor](../assets/images/transmog-after.jpg) |

## Declare the appearances

`content/main.lua` declares every mesh the mod can select, so the framework can load it before the world:

```lua
return {
    id = "Transmog",
    cosmetics = {{
        name = "AcornHead", slot = "head",
        mesh = "/Game/_Augusta/Art/Characters/Clothing/Armor/Acorn/SK_Armor_Acorn_Head.SK_Armor_Acorn_Head",
        hide = {"head", "hair"},
    }},
}
```

`slot` is a logical name. It does not add an entry to the game's equipment enum. A mod can declare `head`, `top`, `bottom`, `feet` or other names. Each slot holds one selected appearance, and an appearance can contain several skeletal meshes. Shared slot names let mods override each other in load order

`hide` identifies native visual components covered by the new mesh. It does not unequip armor. See [cosmetics](../reference/manifest.md#cosmetics) for the fields

The example uses the game's three existing armor pieces. Separate shoes or other garments need meshes authored as separate parts. The framework follows the player's animated bones. Fitting clothes, materials and an appropriate base body remain the mod author's work. [Player appearances](../advanced/tutorial-player.md) can supply that base body

## Choose a look from a script

The mod declares a boolean `enabled` setting and choices for each part in `settings.schema.json`. Its script uses the API:

```lua
return function(api, settings)
    local function apply()
        api.cosmetics.select("head", settings.enabled and "AcornHead" or nil)
    end
    api.onWorld(apply)
    api.onSettings(function(key, value)
        settings[key] = value
        if key == "enabled" then apply() end
    end)
end
```

The full example also selects the top and bottom. Passing `nil` clears only that mod's selection in the named slot. Other slots stay selected. A later mod's selection wins for a shared slot. Clearing it reveals an earlier mod's selection

Selections are saved per character in the current world and restored at world load. The example reapplies its configured choices on world load as well. A mod that chooses clothes through gameplay can rely on the saved selections and omit that reapplication

## Choose where the controls appear

The example uses the in-game Mods screen. A mod can instead open its cosmetic controls from an [inventory button](../advanced/tutorial-panels.md) or a [button in a building window](../advanced/tutorial-window-button.md)

For example, this function opens a head-appearance selector using the catalog above:

```lua
local function openAppearances()
    api.ui.open{
        id = "Appearances", title = "Appearances",
        controls = {{
            type = "choice", id = "Head", label = "Head",
            value = api.cosmetics.selected("head") or "Equipped",
            options = {
                {value = "Equipped", label = "Equipped armor"},
                {value = "AcornHead", label = "Acorn"},
                {value = "LadybugHead", label = "Ladybug"}
            },
            onChange = function(value)
                api.cosmetics.select("head", value ~= "Equipped" and value or nil)
            end
        }}
    }
end
```

An inventory integration calls it from `api.ui.inventoryButton{id = "Appearances", label = "Appearances", onPress = openAppearances}`. A station with a native building window calls it from `api.windowButton{building = "MyMod_Station", label = "Appearances", onPress = openAppearances}`

The mod supplies the station's building class, recipes, appearance catalog and unlock rules. See [Scripted buildings](../advanced/tutorial-building.md) for custom buildings

`api.ui.open` supplies native text, buttons, toggles, choices and sliders. A bespoke UMG layout or a 3D item preview needs an authored widget and its own integration. The built-in panel API does not expose the game's glove/tool-skin screen

## Check

[Build and install](../reference/build.md) the mod. Equip armor, then choose appearances under Cosmetic Slots in the Mods screen. The selected meshes replace the equipped armor's appearance

Next: [Chat messages](tutorial-chat.md)
<!-- {% endraw %} -->
