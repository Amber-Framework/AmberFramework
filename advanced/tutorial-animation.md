---
permalink: /tutorial-animation.html
title: Animated models
parent: Advanced Modding
nav_order: 34
---
<!-- {% raw %} -->

# Animated models

Finished project: `ModSource/Tutorials/Windmill` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A model can move on its own, such as blades that turn or a flag that waves. The example is the Windmill of `ModSource/BaseBuildings`, a decoration whose blades turn all the time. The steps below build it as a separate mod, Windmill. The example's files are in `ModSource/BaseBuildings/SourceArt`

The finished mod is in `ModSource/Tutorials/Windmill`

![The windmill's blades in three shots half a second apart](../assets/images/compare/animation.jpg)

Unreal Engine and Blender are needed ([Authoring setup](../reference/authoring.md))

## 1. The model

The supplied FBX contains a skinned windmill and a three-second animation loop. The stationary structure follows the root bone and the blades follow a separate bone

To animate another model in Blender, add an armature, assign the moving parts to their bones and keyframe a full rotation of the blade bone. Export the mesh, armature and animation together as FBX

## 2. Assets

`SourceArt/assets.json` imports the skeletal mesh and its animation:

```json
{
  "destination": "/Game/Mods/Windmill",
  "assets": [
    {"type": "skeletalmesh", "source": "SourceArt/Prepared/SK_Windmill.fbx", "folder": "Meshes", "name": "SK_Windmill",
     "fallbackMaterial": "/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial", "animation": "A_Windmill_Spin"},
    {"type": "generated", "folder": "Meshes", "name": "SK_Windmill_Skeleton"},
    {"type": "generated", "folder": "Meshes", "name": "A_Windmill_Spin"},
    {"type": "building", "name": "Windmill", "template": "StatueAphid", "skeletal": "Meshes/SK_Windmill",
     "animation": "Meshes/A_Windmill_Spin", "material": "Materials/MI_Windmill", "collision": false}
  ]
}
```

The `building` entry makes the windmill's class, a child of the aphid statue's class, with the skeletal model in place of the statue's mesh. The animation loops for as long as the building stands. `"collision": false` leaves out the blocking box the cook tool would make from the model's size, so players walk through the turning blades

The textures, the material, the icon, the text, the recipe row and the terminal entry are the same as in [Decorations](../examples/tutorial-decor.md)

## 3. The manifest

The building names its entry:

```lua
buildings = {
    {name = "Windmill", template = "StatueAphid", displayName = "windmill.name", description = "windmill.description", model = "Windmill"},
},
```

An `item` entry takes the same `skeletal` and `animation` keys ([Models](../reference/models.md)). No example uses them on a held item yet, so that is not tested in the game

## Check

[Build and install](../reference/build.md) the mod. Buy the Windmill at the Ranger terminal and build it. Its blades rotate

Next: [Scripted object spawning](tutorial-spawn.md)
<!-- {% endraw %} -->
