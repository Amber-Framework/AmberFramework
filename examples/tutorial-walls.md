---
permalink: /tutorial-walls.html
title: Walls, floors and doors
parent: Mod Examples
nav_order: 22
---
<!-- {% raw %} -->

# Walls, floors and doors

Finished project: `ModSource/Tutorials/BrickHouse` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

This page makes Brick House, a mod with a brick wall, a plank floor and an oak door on the game's building grid

The finished mod is in `ModSource/Tutorials/BrickHouse`

Read [Storage chests](tutorial-storage.md) first. This page makes building classes the same way

## 1. The models

The game's pieces fill a cell of 300 cm. Make yours the same size, or they leave gaps on the grid:

| Piece | Origin | Size |
| --- | --- | --- |
| Wall | Center of the bottom edge | 300 wide, 300 high |
| Floor | Center | 300 by 300, top at about 15 |
| Door frame | Center of the bottom edge | 300 wide, 300 high, opening 214 wide and 262 high |
| Door leaf | The hinge | 213 wide, 262 high, extends toward -Y |

The supplied FBX files contain the wall, floor, frame and door leaf. The door leaf must rotate around its hinge edge

A door frame must not fill its opening with collision. Name collision shapes `UCX_<mesh name>_00`, `UCX_<mesh name>_01` in the file, and set `"collision": "custom"` on the mesh entry:

```json
{"type": "staticmesh", "source": "SourceArt/Prepared/SM_OakFrame.fbx", "folder": "Meshes", "name": "SM_OakFrame", "collision": "custom", "fallbackMaterial": "/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial"}
```

## 2. The classes

Each piece is a child class of the game's piece. It keeps the grid slot, support, damage and the door's opening and closing:

```json
{"type": "building", "name": "BrickWall", "template": "Wall", "mesh": "Meshes/SM_BrickWall", "material": "Materials/MI_Brick"},
{"type": "building", "name": "PlankFloor", "template": "FloorLog", "mesh": "Meshes/SM_PlankFloor", "material": "Materials/MI_Plank"},
{"type": "building", "name": "OakDoor", "template": "Door", "mesh": "Meshes/SM_OakFrame", "material": "Materials/MI_Oak",
 "meshes": {"SwingDoor": {"mesh": "Meshes/SM_OakDoor", "material": "Materials/MI_Oak"}}}
```

`mesh` replaces the class's main mesh. `meshes` replaces other meshes of the class by component name. `SwingDoor` is the leaf of the game's door

## 3. The rows

`content/main.lua` makes a building row and a recipe for each piece:

```lua
local VARIANTS = "/Game/Blueprints/Items/Table_MetaBuildingVariants.Table_MetaBuildingVariants"

buildings = {
    {name = "BrickWall", template = "Wall", displayName = "BrickWall.name", description = "BrickWall.description",
     fields = {["IconSoft"] = asset("Icons/T_BrickWallIcon")}, model = "BrickWall"},
},
imports = {
    {source = VARIANTS, table = VARIANTS, rows = {{row = "Log", name = "Brick"}}},
},
rows = {
    {table = "BuildingRecipeTable", template = "Wall", name = "BrickWall", fields = {
        ["Building"] = {handle = {table = "BuildingsTable", row = "BrickHouse_BrickWall"}},
        ["MetaRecipe.Variant"] = {handle = {table = VARIANTS, row = "BrickHouse_Brick"}},
        ["CategoryTag"] = {unreal = '(TagName="Recipe.Building.Structure.Walls.Brick")'},
        ["Requirements"] = {ingredients = {{item = "Clay", count = 2}, {item = "Sap", count = 1}}},
    }},
},
```

The game groups the recipes of one kind of piece by material. `Brick` is a new material in `Table_MetaBuildingVariants`, and the recipe's `MetaRecipe.Variant` names it. A recipe that sets no `MetaRecipe` field leaves the template's group

`CategoryTag` is the section of the build menu. A section of the mod's own needs a tag and a name:

```lua
buildSections = {
    {name = "Walls.Brick", text = "section.walls"},
    {name = "Floors.Brick", text = "section.floors"},
},
```

The game's door shows a fixed model in the build menu. Set `ModelViewerMeshOverride` and `ModelViewerMaterialsOverride` in `fields` to one model of the frame and leaf together

![The Brick Walls section with the oak door](../assets/images/walls-menu.jpg)

## 4. Selling the recipes

```lua
shop = {
    {name = "Masonry", cost = 100, title = "masonry.title", buildings = {"BrickWall", "PlankFloor", "OakDoor"}},
},
```

The entry lists each piece with its icon and cost, as in [Ranger terminal recipes](tutorial-shop.md)

## Check

[Build and install](../reference/build.md) the mod. Buy Masonry at the Ranger terminal. Place a floor, snap a wall and door to it, then open the door

Next: [Rebindable controls](tutorial-key.md)
<!-- {% endraw %} -->
