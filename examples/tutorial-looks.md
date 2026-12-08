---
permalink: /tutorial-looks.html
title: Creature appearance variants
parent: Mod Examples
nav_order: 44
---
<!-- {% raw %} -->

# Creature appearance variants

Finished project: `ModSource/Tutorials/AphidColors` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Creature Appearance Variants, a mod with pink and blue aphids next to the game's green ones. Each aphid gets one of the looks when it appears, the green twice as often as each of the others. Around the Snackbar every aphid is orange. The example is `ModSource/Tutorials/AphidColors`

Aphids on bare ground, each with a look picked when it appeared:

![Green, pink and blue aphids side by side](../assets/images/looks-mix.jpg)

Aphids around the Snackbar, all orange:

![Orange aphids by a terminal near the Snackbar](../assets/images/looks-area.jpg)

Unreal Engine is needed to cook the textures ([Authoring setup](../reference/authoring.md))

## 1. The creature's materials

A creature's model has material slots, each with a material of the game. The aphid's body is the slot `m_aphid_01`, its eyes `m_aphid_eye`. The weevil's are `weevil_body` and `weevil_eyes`. FModel shows a model's slots ([Game files](tutorial-game-files.md)): the aphid's model is `/Game/Art/Creatures/Aphid02/Mesh/SK_Aphid02`

The game's creatures share one material, so their slots take the same parameters:

| Parameter | What it is |
| --- | --- |
| `Albedo` | The color texture |
| `Normal`, `RMA` | The bumps, and roughness, metal and shadows |
| `ColorTint` | A color laid over the parts the material's `TintMask` marks. The aphid's mask is empty, so it changes nothing there |
| `Emissive Color` | A glow |

A new color texture is the surest way to a new look

## 2. The textures

The example's textures are the aphid's own color texture with its green turned to pink, blue and orange. Paint your replacements on the same UV layout and save them as PNG files

`SourceArt/assets.json`:

```json
{
  "destination": "/Game/Mods/AphidColors",
  "assets": [
    {"type": "texture", "source": "SourceArt/Textures/T_Aphid_Pink.png", "folder": "Textures", "name": "T_Aphid_Pink", "kind": "color"},
    {"type": "texture", "source": "SourceArt/Textures/T_Aphid_Blue.png", "folder": "Textures", "name": "T_Aphid_Blue", "kind": "color"},
    {"type": "texture", "source": "SourceArt/Textures/T_Aphid_Orange.png", "folder": "Textures", "name": "T_Aphid_Orange", "kind": "color"}
  ]
}
```

Import the textures and use **Amber Framework > Cook & Pack Mod** ([Build and install](../reference/build.md))

## 3. The looks

`content/aphidcolors.lua`:

```lua
return {
    id = "AphidColors",
    looks = {
        {creature = "Aphid", variants = {
            {weight = 2},
            {slots = {m_aphid_01 = {Albedo = "Textures/T_Aphid_Pink"}}},
            {slots = {m_aphid_01 = {Albedo = "Textures/T_Aphid_Blue"}}},
        }},
        {creature = "Aphid", zone = "Snackbar_Area", variants = {
            {slots = {m_aphid_01 = {Albedo = "Textures/T_Aphid_Orange"}}},
        }},
    },
}
```

- `creature` is a row of `Table_CharacterData`
- Each variant is one look. A variant without `slots` is the game's own look, so leaving it out means every creature looks new
- `weight` is how often a variant is picked compared to the others. Default 1. Here the green comes up half the time
- `slots` names material slots and their parameters: a texture path, a color `"RRGGBB"`, a number, or `material` for a whole material of your own
- `zone` limits an entry to an area, a row of `Table_Zones` in the [game data export](../reference/game-data.md), such as `Snackbar_Area`, `BrookhollowPark` or `Garden_Main`. `at = {x, y, z}` with `radius` in cm limits it to a place instead
- A creature in a place takes that entry, else its area's, else the entry without either

The other keys are in the manifest's [looks](../reference/manifest.md#looks)

## Saves and multiplayer

- The game does not keep a creature's look. Most creatures appear anew at each load, so each gets a look again
- The host picks the looks and sends them to the other players, whose games give each look to their copy of the creature

## Check

[Build and install](../reference/build.md) the mod. Find aphids in the example's habitat. They use the declared appearance variants

Next: [Calendar events](tutorial-events.md)
<!-- {% endraw %} -->
