---
permalink: /tutorial-markers.html
title: Trail marker icons
parent: Mod Examples
nav_order: 39
---
<!-- {% raw %} -->

# Trail marker icons

Finished project: `ModSource/Tutorials/MarkerIcons` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Players pick an icon and a color for each Trail Marker they build. The marker shows them over the world and on the map. A mod can add its own icons and colors to these lists

The finished mod is in `ModSource/Tutorials/MarkerIcons`: one icon with MOD in a ring and an amber color

![Trail Markers with the MOD icon in amber](../assets/images/marker-world.jpg)

You need Unreal Engine only to cook the textures ([Authoring setup](../reference/authoring.md))

## 1. The icon

The game tints the whole icon with the marker's color. Draw it like the game's own icons:

- A square PNG with a transparent outside, 128x128 is enough
- A white tile with a dark outline, which takes the color
- The symbol in dark grey on the tile, which stays dark

A full-color picture turns into one flat color. `SourceArt/T_Marker_Mod.png` of the example is drawn this way

`SourceArt/assets.json`:

```json
{
  "destination": "/Game/Mods/MarkerIcons",
  "assets": [
    {"type": "texture", "kind": "icon", "source": "SourceArt/T_Marker_Mod.png", "folder": "Icons", "name": "T_Marker_Mod"}
  ]
}
```

## 2. The manifest

`content/markers.lua`:

```lua
return {
    id = "MarkerIcons",
    markers = {
        icons = {
            {name = "Mod", texture = "/Game/Mods/MarkerIcons/Icons/T_Marker_Mod.T_Marker_Mod", text = "marker.mod"},
        },
        colors = {"FFC83D"},
    },
}
```

`text/enus.json` holds the icon's name:

```json
{
  "marker.mod": "Mod"
}
```

| Key | Meaning |
| --- | --- |
| `icons[].name` | Short name of the icon |
| `icons[].texture` | The icon over the world and in the list |
| `icons[].map` | Another texture for the map. Default: `texture` |
| `icons[].text` | Required. Text key of the icon's name |
| `colors` | Colors as hex, like `"FFC83D"` |

![Icon Selector with the MOD icon and the amber color](../assets/images/marker-picker.jpg)

![The map with MOD markers](../assets/images/marker-map.jpg)

![The marker of Marker Icons over the field](../assets/images/marker-script-world.jpg)

![The same marker on the map](../assets/images/marker-script.jpg)

## Check

[Build and install](../reference/build.md) the mod. Open a Trail Marker's settings. Choose one of the mod's icons and colors to display it in the world and on the map

Next: [World item placement](tutorial-world.md)
<!-- {% endraw %} -->
