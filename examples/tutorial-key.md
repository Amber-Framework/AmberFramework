---
permalink: /tutorial-key.html
title: Rebindable controls
parent: Mod Examples
nav_order: 23
---
<!-- {% raw %} -->

# Rebindable controls

Finished project: `ModSource/Tutorials/QuickMarker` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Quick Marker, a mod with one key: it puts a marker where the player stands, and pressing it again removes the marker. The key is a row in the game's Options, under Keyboard, and the player can bind it like any key of the game

The finished mod is in `ModSource/Tutorials/QuickMarker`

![The mod's key in the game's Options](../assets/images/quick-marker-key.jpg)

## 1. The key

`content/scripts/quick_marker.lua`:

```lua
return function(api)
    local marker

    api.onAction{
        name = "Mark",
        label = {text = "action.mark"},
        key = "K",
        onPress = function()
            if marker then
                marker.remove()
                marker = nil
            else
                marker = api.marker(api.player(), {})
            end
        end,
    }
end
```

| Key | Meaning |
| --- | --- |
| `name` | Unique action name in this mod. Names differing only by case identify the same native action. Keep the name once the mod is out, since the player's chosen key is saved under it |
| `label` | Use `{text = "key"}` from the mod's text files for the native Options row name. Plain strings remain accepted for compatibility with older mods |
| `key` | The default key, an Unreal key name such as `K`, `F5`, `One` or `SpaceBar` |
| `category` | The native list section: `Default`, `Hotpouch`, `BuildingPlacement`, `UI`, `PhotoMode`, `BuildMode`, `Triggers`, `Hauling`, `ZiplinePlacement` or `Buggy`. The default is `Default` |
| `gamepad` | A default gamepad button, an Unreal key name such as `Gamepad_DPad_Up`. Without it the row is for the keyboard only |
| `onPress` | Runs when the key goes down. The key goes through the game's input like its own keys, so it stops where they stop, such as in menus |

The text goes in `text/enus.json`:

```json
{"action.mark": "Place or remove marker"}
```

## 2. A button in the settings

A setting of type `button` is a button in the mod's settings in the game's Mods screen. It holds no value. `settings.schema.json`:

```json
{"settings": [{"key": "clear", "label": "Remove the marker", "type": "button"}]}
```

Pressing it calls `api.onSettings` with its key:

```lua
api.onSettings(function(key)
    if key == "clear" and marker then
        marker.remove()
        marker = nil
    end
end)
```

## What to know

- The game saves the player's key in its own settings, so it stays through restarts
- In 0.3.0, mods can register more than 64 actions in total. Register them when your script loads so the game can list the keys in Controls

## Check

[Build and install](../reference/build.md) the mod. Find Marker in Options > Keyboard/Mouse and change its binding. Use that binding to place the marker

Next: [Appearance settings](tutorial-presets.md)
<!-- {% endraw %} -->
