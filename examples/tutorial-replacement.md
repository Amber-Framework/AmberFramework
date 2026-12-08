---
permalink: /tutorial-replacement.html
title: Asset replacements
parent: Mod Examples
nav_order: 25.5
---
<!-- {% raw %} -->

# Asset replacements

A cooked asset at the game's original path replaces that asset wherever it is used. This example changes the canteen's color texture and keeps its existing mesh and material

Use `T_Canteen_Blue_C.png` from `ModSource/Tutorials/CanteenColors/SourceArt` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

## Find the original path

Open the canteen's `MI_Canteen01_V01_World` material in [FModel](tutorial-game-files.md). Its `Albedo` parameter points to the texture package `/Game/Art/Items/General/Canteen01/Textures/V01/Canteen01_V01_C`. The name after the dot in an object reference is the object name, also `Canteen01_V01_C` for this texture

## Make the replacement

In the [Unreal authoring project](../reference/authoring.md), import the PNG into `Content/Art/Items/General/Canteen01/Textures/V01`. Name the texture `Canteen01_V01_C`, leave **sRGB** on and set **Compression Settings** to **Default**. Save the asset at that path before cooking

Create `ModSource/CanteenTextureReplacement` and save the following as `mod.json`

```json
{
  "id": "CanteenTextureReplacement",
  "name": "Canteen Texture Replacement",
  "version": "1.0.0"
}
```

Follow [Build and install](../reference/build.md#assets-at-a-game-path) to cook the texture and pack it into the mod. If two mods replace the same asset, the last one in the [load order](../reference/native-mods.md#load-order-of-pak-files) supplies it. Restart the game to apply a change to the installed replacement

For other textures, match the original texture's type and settings, such as normal-map compression. For a mesh, match the type and preserve the material slots, sockets and collision the game uses. See [Static meshes and PadSM2](../reference/models.md#static-meshes-and-padsm2) for static mesh cooking

| Original canteen | Replacement texture |
| --- | --- |
| ![Canteen with its original color texture](../assets/images/canteen-original.png) | ![Canteen with the blue color texture](../assets/images/canteen-replacement.png) |

## Change one item's appearance

Use [`skins`](../reference/manifest.md#skins) to change an item's appearance while keeping the original texture available to everything else. [Appearance settings](tutorial-presets.md) shows a `gameMesh` entry for the canteen's mesh, a material instance with a new `Albedo` texture, and `skins` that select the material for the Canteen item

## Check

[Install](../reference/build.md#install-and-play) the replacement and drop a canteen in a modded game. Its body should be blue. Disable the replacement and restart to see the original color

Next: [Cosmetic slots](tutorial-transmog.md)
<!-- {% endraw %} -->
