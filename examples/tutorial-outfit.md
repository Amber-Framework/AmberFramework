---
permalink: /tutorial-outfit.html
title: Outfits
parent: Mod Examples
nav_order: 47
---
<!-- {% raw %} -->

# Outfits

Finished project: `ModSource/Tutorials/DiamondOutfit` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Diamond Outfit, a look the player wears over any armor and switches in the mod's settings. It uses the same two slots as the Founders armor skins. The armor underneath keeps working, only its look changes

The finished mod is in `ModSource/Tutorials/DiamondOutfit`

![The outfit worn over Ladybug armor](../assets/images/outfit-worn.jpg)

![The same player with the setting on Off, in the Ladybug armor](../assets/images/outfit-off.jpg)

Unreal Engine is needed to import and cook the meshes. See [Build and install](../reference/build.md)

## 1. The meshes

An outfit has a head mesh, a body mesh or both. They are skeletal meshes on the game's armor skeleton, `/Game/_Augusta/Art/Characters/Dummy/SK_Armor_Skeleton`. The mesh moves with the player because the cook gives it the game's own pose Blueprint, the one its armor uses

Fit and weight your mesh to the armor skeleton in its reference pose. Keep the skeleton's bone names, hierarchy and reference transforms when you export the skinned mesh as FBX. Diamond Outfit includes the finished head and body FBXs in `SourceArt/Prepared`

## 2. The assets

Add the meshes and the outfit to `SourceArt/assets.json`. See [asset entry fields](../reference/models.md#asset-entry-fields) for the import settings

```json
{"type": "skeletalmesh", "source": "SourceArt/Prepared/SK_DiamondHead.fbx", "folder": "Meshes", "name": "SK_DiamondHead",
 "materials": {"M_Diamond": "Materials/MI_Diamond"}},
{"type": "skeletalmesh", "source": "SourceArt/Prepared/SK_DiamondBody.fbx", "folder": "Meshes", "name": "SK_DiamondBody",
 "materials": {"M_Diamond": "Materials/MI_Diamond"}},
{"type": "outfit", "name": "Diamond", "head": "Meshes/SK_DiamondHead", "body": "Meshes/SK_DiamondBody"}
```

| Key | Meaning |
| --- | --- |
| `materials` | On a mesh: its material slots by name. The game shows an outfit's mesh as it is, so the mesh carries its materials itself |
| `head`, `body` | On the outfit: the meshes. One of them is enough |
| `femaleHead`, `femaleBody` | Other meshes for female characters. Default: `head` and `body` |

## 3. The manifest

```lua
outfits = {
    {name = "Diamond", choice = "look", value = "Diamond"},
},
```

`settings.schema.json`:

```json
{"key": "look", "label": "Outfit", "type": "choice", "choices": ["Off", "Diamond"], "default": "Diamond"}
```

The outfit is worn while the setting has that value, and it changes as soon as the player changes the setting. Without `choice` it is always worn. With several outfits, the first one in the last mod of the load order whose setting matches is worn

An outfit that is on stays on over a skin chosen in the game's Options. Turning it off shows that skin

An outfit with `model = "Other"` uses the `outfit` entry with that name. `head = false` or `body = false` leaves that part out

## Check

[Build and install](../reference/build.md) the mod. Choose the outfit in the mod's settings and view the character in third person. The outfit covers the equipped armor

Next: [SCA.B color themes](tutorial-color-theme.md)
<!-- {% endraw %} -->
