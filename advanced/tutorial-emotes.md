---
permalink: /tutorial-emotes.html
title: Emotes
parent: Advanced Modding
nav_order: 30
---
<!-- {% raw %} -->

# Emotes

Finished project: `ModSource/Tutorials/EmoteDemo` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Emote Entries adds Morning Stretch to the game's emote wheel with a custom animation and icon. The example source is `ModSource/Tutorials/EmoteDemo`

In `content/emotes.lua`:

```lua
return {
    id = "MyEmotes",
    emotes = {
        {
            name = "Stretch",
            template = "Wave",
            displayName = "stretch.name",
            animation = "Animations/AM_Stretch",
            icon = "Icons/T_Emote_Stretch"
        }
    }
}
```

Add `"stretch.name": "Morning Stretch"` to `text/enus.json` and translate the same key in other language files

The framework clones `Table_Emotes`, assigns a unique mod tag and registers its animation on the player classes. The native wheel supplies pages, shortcuts and selection. Mod emotes are available immediately without changing the player's unlock save data. Their cloned chatter event is cleared so a custom animation does not trigger an unrelated stock voice line

## Declaration fields

| Field | Meaning |
| --- | --- |
| `name` | Stable identifier within the mod. Letters, digits, `_` and `-` are accepted. Names differing only by case identify the same native row and are rejected as duplicates |
| `template` | Native emote row to clone, such as `Wave`, `Salute` or `Applaud`. Defaults to `Wave` |
| `displayName` | Key in the mod's text files, or a native string id. Omit to retain the template name |
| `animation` | Animation montage asset path. A relative path resolves under `/Game/Mods/<mod id>/`. Omit to use each character's template animation |
| `icon` | Optional texture asset path. Otherwise the template icon is retained |
| `looping` | Optional native loop flag. Otherwise the template value is retained |

Animation assets must be `AnimMontage` objects on the player's skeleton. A raw animation sequence is wrapped in a montage during authoring

The `looping` field preserves the native emote flag. The montage's section links determine whether its animation repeats

## Cook the icon and animation

The example's `SourceArt/assets.json` imports the icon and animation, then creates a montage:

Morning Stretch is a local-space additive clip relative to the skeleton's reference pose. Its unchanged leg tracks add no movement, so the game's standing or walking pose continues underneath. In Unreal's animation editor, these options are **Additive Anim Type: Local Space** and **Base Pose Type: Reference Pose**

```json
{
  "destination": "/Game/Mods/MyEmotes",
  "assets": [
    {
      "type": "texture",
      "kind": "icon",
      "source": "SourceArt/Icons/T_Emote_Stretch.png",
      "folder": "Icons",
      "name": "T_Emote_Stretch"
    },
    {
      "type": "animation",
      "source": "SourceArt/AS_Stretch.fbx",
      "folder": "Animations",
      "name": "AS_Stretch",
      "additive": true,
      "skeleton": "/Game/_Augusta/Art/Characters/Player_Male01/SK_Male_Teen_01_Skeleton"
    },
    {
      "type": "montage",
      "folder": "Animations",
      "name": "AM_Stretch",
      "animation": "Animations/AS_Stretch"
    }
  ]
}
```

Export the FBX on the native player skeleton with its original bone names and reference pose. Include a skinned mesh for the first import so the authoring project can establish the skeleton

The montage defaults to `Upperbody`, `Upperbody_FP` and `SwimEmote` slots, matching native emotes. An optional `slots` array overrides them. Cooking runs the authoring commandlet in the background to write these tracks

Run the usual [asset build](../reference/build.md). A montage and its sequence must both be in the mod's cooked files

![Morning Stretch in the native emote wheel](../assets/images/emote-wheel-current.png)

![The custom stretch with the native standing pose preserved](../assets/images/emote-stretch.gif)

## Play from a script

```lua
api.emotes.play("Stretch")
```

`api.emotes.list()` returns the calling mod's declared names in alphabetical order. `api.emotes.play(name)` submits that emote through the native player function and returns `false` without a local player pawn. Unknown names raise an error. The game applies its normal movement, interruption and emote rules

## Check

[Build and install](../reference/build.md) the mod. Open the emote wheel and select Morning Stretch to play the custom animation

Next: [Action wheels](tutorial-wheel.md)
<!-- {% endraw %} -->
