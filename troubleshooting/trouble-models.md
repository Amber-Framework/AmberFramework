---
permalink: /trouble-models.html
title: Models
parent: Troubleshooting
nav_order: 5
---
<!-- {% raw %} -->
# Models

## Armor fails to import

Amber Modder Kit 0.3.0 checks the FBX before Unreal starts. The console and `Build/Logs/editor-import-<mod>.log` list the files that need attention. For a mod folder named `LeafSet`, the log is `editor-import-LeafSet.log`

If the log says Unreal imports `SK_Chest.001` as an extra root above `Root_NSK`, the extra name comes from the armature object in Blender. In the Outliner, rename that object to `Armature` and export it with the mesh. The bone names and vertex weights can stay as they are

A missing skin binding means the exported FBX has no skin data for the armor. Check the Armature modifier on the mesh and include both the mesh and its rig in the export. Pieces that share a skeleton also need the same parent for each shared bone

## A material appears on the wrong part of the armor

The first entry in [armor materials](../reference/models.md#armor-materials) goes into slot 0. The second goes into slot 1. If only the trim needs a new material, the `skeletalmesh` entry can use `"materials": {"Trim": "Materials/MI_Gold"}` when the slot is named `Trim`

## The model is in the wrong place in the hand

Turn on **Developer mode** in the mod manager's **Settings**, hold the item, open the pause menu and choose **Item Placement**. Adjust the model and select **Save**, then copy the saved values into the item entry in `SourceArt/assets.json`. See [Item Placement](../reference/models.md#item-placement)

## Armor fails to import

Amber Modder Kit 0.3.0 checks the FBX before Unreal starts. The console and `Build/Logs/editor-import-<mod>.log` list the files that need attention. For a mod folder named `LeafSet`, the log is `editor-import-LeafSet.log`

If the log says Unreal imports `SK_Chest.001` as an extra root above `Root_NSK`, the extra name comes from the armature object in Blender. In the Outliner, rename that object to `Armature` and export it with the mesh. The bone names and vertex weights can stay as they are

A missing skin binding means the exported FBX has no skin data for the armor. Check the Armature modifier on the mesh and include both the mesh and its rig in the export. Pieces that share a skeleton also need the same parent for each shared bone

## A material appears on the wrong part of the armor

The first entry in [armor materials](../reference/models.md#armor-materials) goes into slot 0. The second goes into slot 1. If only the trim needs a new material, the `skeletalmesh` entry can use `"materials": {"Trim": "Materials/MI_Gold"}` when the slot is named `Trim`

## The model is invisible or grey

- `model` in the manifest names the item entry of `SourceArt/assets.json`, and that entry's `mesh` or `skeletal` names the cooked mesh, for example `Meshes/SM_Name`
- Grey usually means the entry has no `material` and the model shows its fallback material. A texture the material names but that is missing stops the build
<!-- {% endraw %} -->
