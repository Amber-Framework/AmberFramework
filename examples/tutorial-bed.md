---
permalink: /tutorial-bed.html
title: Beds
parent: Mod Examples
nav_order: 19
---
<!-- {% raw %} -->

# Beds

Finished project: `ModSource/Tutorials/MinecraftBed` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Minecraft Bed, a mod with a new bed to build and the same look for the game's Simple Bed. The player sleeps in both like in any bed of the game

The finished mod is in `ModSource/Tutorials/MinecraftBed`

![The Minecraft Bed](../assets/images/minecraft-bed.jpg)

Read [Storage chests](tutorial-storage.md) first. This page makes a building class the same way

## 1. The model

The supplied FBX contains the bed at its game size. Import it as a Static Mesh with its origin on the ground at the bed's center

The model takes its colors from one strip of the texture, a palette. Its entry uses `"kind": "pixel"`, which leaves out the mips, so the colors of the strip do not blend at a distance:

```json
{"type": "texture", "kind": "pixel", "source": "SourceArt/Textures/T_MinecraftBed_C.png", "folder": "Textures", "name": "T_MinecraftBed_C"}
```

## 2. The bed's class

The bed needs its own class. Its `template` is the game's Simple Bed, so the copy keeps sleeping. The second entry is the look for the Simple Bed itself, and `row` names the game row it goes on:

```json
{"type": "building", "name": "Bed", "template": "BedSimple", "mesh": "Meshes/SM_MinecraftBed", "material": "Materials/MI_MinecraftBed"},
{"type": "building", "name": "SimpleBedLook", "row": "BedSimple", "template": "BedSimple", "mesh": "Meshes/SM_MinecraftBed", "material": "Materials/MI_MinecraftBed"}
```

## 3. The manifest

```lua
buildings = {
    {
        name = "Bed",
        template = "BedSimple",
        displayName = "bed.name",
        description = "bed.description",
        fields = {
            ["IconSoft"] = asset("Icons/T_MinecraftBedIcon"),
        },
        model = "Bed",
    },
},
rows = {
    {table = "BuildingRecipeTable", template = "BedSimple", name = "Bed", fields = {
        ["Building"] = {handle = {table = "BuildingsTable", row = "MinecraftBed_Bed"}},
        ["Requirements"] = {ingredients = {{item = "GrassPlank", count = 6}, {item = "FiberRaw", count = 8}, {item = "Sap", count = 2}}},
    }},
},
shop = {
    {name = "Bedding", cost = 150, title = "bedding.title", description = "bedding.description", buildings = {"Bed"}},
},
```

## 4. The look of the Simple Bed

A setting chooses the look. `Game` has no model and keeps the game's bed:

```lua
skins = {
    {building = "BedSimple", choice = "simpleBed", models = {Minecraft = "SimpleBedLook"}},
},
```

`settings.schema.json` declares the choice:

```json
{"key": "simpleBed", "label": "Simple Bed look", "type": "choice", "choices": ["Game", "Minecraft"], "default": "Minecraft"}
```

Tutorial on such settings: [Appearance settings](tutorial-presets.md)

## Check

[Build and install](../reference/build.md) the mod. Buy Blocky Bedding at the Ranger terminal, build the Minecraft Bed and sleep in it. Under **Mods**, set **Simple Bed look** to **Minecraft** and place a Simple Bed. Choose **Game** and place another to see the original appearance

Next: [Creature spawn replacements](tutorial-spawns.md)
<!-- {% endraw %} -->
