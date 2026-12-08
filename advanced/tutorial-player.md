---
permalink: /tutorial-player.html
title: Player mesh replacement
parent: Advanced Modding
nav_order: 26
---
<!-- {% raw %} -->

# Player mesh replacement

Finished project: `ModSource/Tutorials/CustomPlayer` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Player Mesh Replacement demonstrates replacing a native player's body and head meshes. The sample uses a red-haired model and a Character setting with Any, Max, Hoops, Pete or Willow, so one mod can work with all four native characters. Their names, voices and movement stay with the native character. The source is `ModSource/Tutorials/CustomPlayer`

![The replacement appearance on a native player character](../assets/images/custom-player.jpg)

## Prepare the mesh

The game's four teenagers share `/Game/_Augusta/Art/Characters/Player_Male01/SK_Male_Teen_01_Skeleton`. A replacement must be skinned to this skeleton's reference pose and bone names. Assigning the skeleton asset at import does not adapt another character's weights or bind pose

Fit and skin the mesh to the native skeleton in Blender, then export the body and head as FBX files. The supplied FBXs already contain their skin weights and reference pose

The head includes its hair, so the manifest hides the game's separate hair. First-person arms and equipment use the game's existing components

## Import the assets

Import the body and head FBXs as Skeletal Meshes, selecting the native player skeleton. Assign the supplied materials, then use **Amber Framework > Cook & Pack Mod**. The [skeletal mesh fields](../reference/models.md#asset-entry-fields) describe the equivalent entries in `SourceArt/assets.json`

## Select the appearance

`content/player.lua`:

```lua
return {
    id = "CustomPlayer",
    playerLooks = {{
        character = "Any", characterSetting = "character",
        body = "Meshes/SK_CustomBody",
        head = "Meshes/SK_CustomHead",
        hideHair = true,
    }},
}
```

`settings.schema.json` supplies the target choice:

```json
[
  {"key": "character", "label": "Character", "type": "choice",
   "choices": ["Any", "Max", "Hoops", "Pete", "Willow"], "default": "Any"}
]
```

Any permits the appearance on whichever native character the player chooses. A named value restricts it to that character. The setting applies live and restores the original appearance when the current character no longer matches

![The target-character setting in the in-game Mods screen](../assets/images/player-character-choice.jpg)

Players sharing a native identity receive that identity's confirmed appearance

Use `character = "Any"` for a profile usable on any native character, optionally with `characterSetting` for a mod setting that selects the target. A fixed Max, Hoops, Pete or Willow target is also supported. Separate body and head meshes keep their own material slots. A profile may replace just one of them. See [playerLooks](../reference/manifest.md#playerlooks) for the combined-mesh alternative

## Check

[Build and install](../reference/build.md) the mod. Load a save and choose the target under Player Mesh Replacement in the Mods screen. View the replacement character in third person

Next: [Inventory panels](tutorial-panels.md)
<!-- {% endraw %} -->
