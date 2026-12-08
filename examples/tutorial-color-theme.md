---
permalink: /tutorial-color-theme.html
title: SCA.B color themes
parent: Mod Examples
nav_order: 48
---
<!-- {% raw %} -->

# SCA.B color themes

Finished project: `ModSource/Tutorials/AmberTheme` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Amber Theme, a color theme for the SCA.B 2K. The player picks it in the Data menu under SCA.B 2K and presses Install, like the themes found in the game. The whole interface of the SCA.B takes its colors

The finished mod is in `ModSource/Tutorials/AmberTheme`

![Amber selected in Data under SCA.B 2K, before Install](../assets/images/color-theme-select.jpg)

![The same screen after Install](../assets/images/color-theme-installed.jpg)

Unreal Engine is needed to cook the theme's class. See [Build and install](../reference/build.md)

## 1. The assets

The game keeps a theme as a class whose defaults hold its colors, and the save names the chosen theme by that class. `SourceArt/assets.json` makes the class and the picture for the Data menu:

```json
{"type": "colorTheme", "name": "Amber"},
{"type": "texture", "kind": "icon", "source": "SourceArt/T_AmberThemeIcon.png", "folder": "Icons", "name": "T_AmberThemeIcon"},
{"type": "material", "folder": "Materials", "name": "MI_AmberThemeScreen",
 "parent": "/Game/Blueprints/Items/ColorCollectibles/SCAB_Art/MI_Collectible_SCAB_Display_01.MI_Collectible_SCAB_Display_01",
 "vectors": {"ColorTint": [1.0, 0.55, 0.12, 1.0], "Emissive Color": [5.0, 3.0, 0.6, 1.0]}}
```

| Entry | What it is |
| --- | --- |
| `colorTheme` | The theme's class `ColorThemes/GlobalColorTheme_<name>`. It holds no colors yet, the manifest gives them |
| `texture` | The icon in the Data list. The game's icons are a SCA.B cartridge with the theme on its screen, in `/Game/Blueprints/Items/Icons/ICO_SCAB_ColorTheme_*` |
| `material` | The SCA.B screen in the theme's picture next to the list. The game's screens are this material with their own `ColorTint` and `Emissive Color` |

## 2. The manifest

`content/amber_theme.lua`:

```lua
colorThemes = {
    {
        name = "Amber",
        template = "LCD",
        displayName = "theme.name",
        description = "theme.description",
        icon = "/Game/Mods/AmberTheme/Icons/T_AmberThemeIcon.T_AmberThemeIcon",
        screen = "/Game/Mods/AmberTheme/Materials/MI_AmberThemeScreen.MI_AmberThemeScreen",
        unlocked = true,
        colors = {
            GlobalBG = "6B4416",
            Selected = "E8A33A",
            HeaderText = "FFE0A8",
            Augusta_BgBannerDark = "99140B02",

        },
    },
},
```

| Key | Meaning |
| --- | --- |
| `name` | The `colorTheme` entry of step 1 |
| `template` | The game theme it starts from. Its colors are copied first, so `colors` only lists the changed ones |
| `colors` | Colors by name, as `RRGGBB` or `AARRGGBB` with the alpha first, the way FModel shows them |
| `unlocked` | Every player has the theme from the start, like the teens' own themes |

The text goes in `text/enus.json`:

```json
{"theme.name": "Amber", "theme.description": "SCA.B 2K color theme in amber and dark brown"}
```

## 3. Picking the colors

A theme has 112 colors, and the game's themes differ in 30 of them. Their list and the other keys are in [colorThemes](../reference/manifest.md#colorthemes). To see what a name colors, open a game theme in FModel, for example `/Game/UI/GlobalColor/GlobalColorTheme_Augusta_LCD`, and compare it with the game in that theme. The example sets all 30

## Without unlocked

Leave out `unlocked` and give the theme from a script, for example as a reward:

```lua
api.giveKeyItem("AmberTheme_Amber")
```

## What to know

- The save keeps the chosen theme. Without the mod, that save loads with the teen's own theme
- The game counts the mod's theme in the total of the Color section

## Check

[Build and install](../reference/build.md) the mod. Open Data > SCA.B 2K, select Amber and press Install

Next: [Data menu](tutorial-data.md)
<!-- {% endraw %} -->
