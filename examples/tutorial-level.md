---
permalink: /tutorial-level.html
title: Map changes
parent: Mod Examples
nav_order: 53
---
<!-- {% raw %} -->

# Map changes

Finished project: `ModSource/SnackbarMap` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A mod can remove pieces of the game's map, hide grass and weeds, place new objects, and move or remove pickups. The example `ModSource/SnackbarMap` clears a spot by the Snackbar. A big maple leaf, a root, the weeds and the grass are gone, and a juice box, a cocktail umbrella and a toy dinosaur stand there instead. It also moves the charcoal canteen from the lawn to the rock by the Snackbar and removes one patch of slime mold

The maple leaf and the weed on the right are gone, and a juice box, a cocktail umbrella and a toy dinosaur stand in the clearing:

![The Snackbar spot without and with Snackbar Map](../assets/images/compare/map-pieces.jpg)

The canteen's old spot:

![The canteen's old spot without and with Snackbar Map](../assets/images/compare/level-origin.jpg)

Its new spot:

![The new spot without and with Snackbar Map](../assets/images/compare/level-target.jpg)

Removing and moving needs only the manifest. New objects come in a level made in Unreal Engine ([Authoring setup](../reference/authoring.md))

## 1. Find the objects

Stand at the place in the game and use the UE4SS console:

- `cfmap` lists the map pieces (rocks, roots, walls) and the foliage within 10 m as ready entries. `cfmap 3000` searches 30 m
- `cfnear` lists the pickups within 10 m
- `cfwhere` prints your own position, for the place to put something, and the map's coordinates of it
- `cfmapat 13 -55` prints the position for the coordinates the map shows (13° N / -55° E), about 17 m exact

```lua
{class = "StaticMeshActor", mesh = "SM_Root_Grp_01", near = {-115082, 121212, -2977}, radius = 100, remove = true},
{mesh = "SM_Weed_Tall_A", near = {-114700, 121200, -2840}, radius = 1000},
{class = "SpawnedItem", item = "SlimeMold", near = {-112936, 120890, -3853}, radius = 100, remove = true},
```

Copy the lines you need into the manifest: lines with `class` go into `level`, lines without it into `foliage`

## 2. Map pieces and foliage

`ModSource/SnackbarMap/content/map.lua`, the map pieces part:

```lua
local spot = {-114700, 121200, -2840}

return {
    id = "SnackbarMap",
    level = {
        {class = "StaticMeshActor", mesh = "SM_Root_Grp_01", near = {-115082, 121212, -2977}, radius = 200, remove = true},
        {class = "StaticMeshActor", mesh = "SM_Leaf_Maple_C", near = {-114234, 120796, -2861}, radius = 200, remove = true},
    },
    foliage = {
        {mesh = "SM_Weed_Tall_A", near = spot, radius = 1500},
        {mesh = "SM_Weed_Tall_C", near = spot, radius = 1500},
        {mesh = "SM_Grass_Blade_E", near = spot, radius = 900},
    },
}
```

- `level` with `mesh` removes a map piece: it is hidden and loses its collision
- `foliage` removes every copy of one foliage mesh within `radius`, as cutting it would

Map pieces are hidden again after each world load and are not written to the save. With the mod turned off, they are back. Removed foliage is saved with the world (see [Saves](#saves))

## 3. New objects: a level of the mod

New objects go into a level of your mod, made in Unreal Engine like any level with meshes, lights and Blueprints. The framework streams it into the world after each world load. On the host it is streamed in before the save is applied

```lua
levels = {"/Game/Mods/SnackbarMap/Maps/L_SnackbarPicnic"},
```

1. In Unreal Editor, **File > New Level > Empty Level**, and save it as `/Game/Mods/<YourMod>/Maps/L_<Name>`
2. Drag what the level should show from the Content Browser into the viewport: your mod's meshes and Blueprints, lights, or stand-ins of game meshes (see below)
3. In the game, stand where an object should go and run the console command `cfwhere`. The log shows your position as `{x, y, z}` in centimetres, the middle of your body, about 100 above the ground
4. Back in the editor, select the object and type that position into **Location** in the Details panel, with `z` lowered to the ground. The level uses the game's world coordinates, so the object appears at that spot. Save the level
5. List it in `SourceArt/assets.json`, so the cook includes it:

```json
{"type": "level", "folder": "Maps", "name": "L_SnackbarPicnic"}
```

6. [Build and install](../reference/build.md) the mod as usual

### Placing meshes in the game

Build and enable the **World Editor** tool from `ModSource/WorldEditor`. Turn on **Developer mode** in the mod manager's **Settings** and load a world

1. Aim at the mesh you want to copy. Press **F10** and choose **Pick mesh from target**. You can rebind **Open World Editor** in the game's controls
2. Aim at a surface and open the panel again. Set **Yaw offset** to turn the copy, then choose **Place mesh at target**. The mesh's origin goes at the point you aimed at. **Undo last placement** removes the most recent copy
3. Choose **Export layout** before leaving the game. The panel shows the JSON file in `%LOCALAPPDATA%\G2Launcher\Tuning`
4. Copy the file into your mod as `layouts/Picnic.json`. Choose **Cook & Pack Mod**. The filename becomes the level name. To revise that level, replace the same JSON file and cook again

### Capturing a landscape heightmap

Aim at the landscape and open **World Editor** with **F10**. Choose **Export landscape heightmap**. The panel shows the saved `.r16` file in `%LOCALAPPDATA%\G2Launcher\Tuning`. You can open it in Unreal Editor's Landscape import tool or a heightmap editor

The file contains one landscape component, with one unsigned 16-bit height per grid vertex. The adjacent `.terrain.json` records its width, height, grid section, world origin, rotation in degrees (pitch, yaw, roll), and scale. A mesh such as a rock has its own geometry. Aim at the ground beside it to capture the landscape underneath

### Raising or lowering the heightmap

Aim at the spot you want to edit and choose **F10 > Terrain brush**. Set **Radius** and **Height change** in centimetres, then choose **Apply at target**. A positive height raises the ground in the exported heightmap. A negative height lowers it. The height change tapers to zero at the brush radius. Each tile keeps its outer row of vertices so the edge meets the neighboring tile

**Preview surface model** shows a gridded scale model in front of you. Orange marks the edited faces. Reopen **World Editor** to dismiss the model and aim at another spot. **Undo last stroke** reverses one application on the targeted tile. Choose **Export landscape heightmap** to save the combined result before quitting the game

The companion JSON identifies the landscape and its collision revision. Its `strokes` list records each brush center in tile grid coordinates, with `radius` and signed `height` in centimetres

### Cutting a cave

Aim at the start of the entrance and choose **F10 > Cave tool**. The direction starts on the tile axis closest to where you are facing. Set the width across the passage, the length of its covered part, and the clearance at the center. **Preview footprint** outlines the entrance ramp in orange and the covered passage in teal. Check the outline for rocks, plants and buildings. Existing objects have their own placement and collision

![Cave footprint on the ground before cutting](../assets/images/terrain-cave-footprint.jpg)

Press **F10** while the outline is visible to return to the same entrance and settings. Choose **Cut at target** to add the passage to this tile's draft. **Undo last cave** removes the most recent cut

The entrance ramp descends from the surface to a covered passage with a floor, side walls, an arched ceiling and a closed end. The panel shows the ramp length separately. One cell spans the distance between two adjacent landscape vertices. Allow space inside the tile for the ramp and the covered passage, away from existing openings and other cuts

Choose **Export terrain** and keep the R16 and JSON together. The R16 stores the surface heights. The JSON stores the cave geometry parameters used during cooking. Height brush strokes and cave cuts can share one export

![Looking up the entrance ramp from inside the cooked cave](../assets/images/terrain-cave.jpg)

### Using the edited terrain in a mod

1. Put the exported pair in your mod's `terrain` folder. You can rename the files together, for example `terrain/Snackbar.r16` and `terrain/Snackbar.terrain.json`. Keep one pair per landscape tile
2. Choose **Cook & Pack Mod** in Unreal Editor. The kit uses the configured Blender installation to build the mesh, then Unreal cooks it with triangle collision. From the command line, run the mod's asset cook before packing it
3. Enable the mod and visit the edited spot. Amber Framework applies the replacement when the matching game tile loads and uses its landscape material. Disabling the mod and loading the world brings back the original surface

The JSON carries the existing openings in the tile and the coordinates for its material layers. If a game update changes the tile's collision revision, the framework leaves the new game tile in place. Export that tile again before rebuilding the edit

Several tiles can share a Nanite mesh. Each tile you edit needs its own identifiable material section in that mesh. If the framework cannot match the sections to their tiles, it leaves the group in place and reports the affected tile in the log

### Placing meshes from coordinates

For an exported layout, add `placements` to a new level entry in `SourceArt/assets.json`. The cooker creates a native level with one static mesh actor per placement. List that level's path in `levels` in your Lua manifest so the game streams it on world load

```json
{
  "type": "level",
  "folder": "Maps",
  "name": "L_TerrainEdits",
  "placements": [
    {"id": "SnackbarCut", "mesh": "Meshes/SM_TerrainPatch", "at": [-115580.7, 121342.2, -3669.7]}
  ]
}
```

`mesh` is relative to the mod's destination folder or a full Unreal asset path. `at` is world X, Y and Z in centimetres. Optional `rotation` is pitch, yaw and roll in degrees, and `scale` is the multiplier on each axis. Keep each `id` unique within the level. Editing its coordinates moves the same actor on the next build. Removing the entry removes that actor. Actors you add by hand are preserved. Choose a fresh level name when starting a layout so it has its own map

A level that uses the game's meshes needs something at those paths in your project to place. A `gameMesh` entry puts a 1 m box there. The box is outside your mod folder, so it is never shipped, and the game shows its own mesh:

```json
{"type": "gameMesh", "path": "/Game/BS_Assets/Art/Cocktail_Umbrella/SM_Cocktail_Umbrella_01"}
```

With `"source": "<fbx>"` the stand-in gets a shape of your choice. Paths of game meshes come from [Game files](tutorial-game-files.md)

| Key | Meaning |
| --- | --- |
| `map` | The level path. A plain string is the same as `{map = "..."}` |
| `at` | Moves the whole level by `{x, y, z}`. Default `{0, 0, 0}`, the positions as placed |
| `rotate` | Turns the whole level, `{pitch, yaw, roll}` |

## 4. Pickups

```lua
return {
    id = "SnackbarMap",
    level = {
        {class = "SpawnedItem", item = "CanteenCharcoal", move = {-115162, 121257, -2690}},
        {class = "SpawnedItem", item = "SlimeMold", near = {-112936, 120890, -3853}, radius = 50, remove = true},
    },
}
```

Each `level` entry first selects actors, then says what to do with them:

| Key | Meaning |
| --- | --- |
| `class` | `StaticMeshActor` for map pieces, `SpawnedItem` for items lying in the world, or the class path of a Blueprint |
| `item` | Pickups holding this item |
| `mesh` | Actors showing this static mesh |
| `near`, `radius` | Actors within `radius` centimetres of a position |
| `name` | One actor by its name |
| `move`, `rotate`, `remove`, `set` | What to do, see [level](../reference/manifest.md#level) |

`item` alone selects every placed pickup of that item. Use it alone only for unique items, such as an optical disk. For common items add `near`

### How a pickup moves

Far from the player the game keeps pickups only as data, which the framework cannot move. So a moved pickup works like this:

- The original is hidden within a few seconds after the game shows it
- A copy with the same count is placed at `move` a few seconds after the world loads, once per saved world, and only while the original is still in the world. A pickup the player already took is not placed again
- The game saves the copy like any item on the ground

## Saves

- Removed foliage is saved with the world, like grass a player cut. It stays gone without the mod. Map pieces and the level of the mod are applied again after each load. Objects with their own state, such as mushrooms or pickups, go in `world` with `actor` instead ([World item placement](tutorial-world.md#game-objects)). The game saves them
- The game may save a removed pickup as gone. Turning the mod off later does not bring it back, and a moved pickup stays at its new place
- Back up a world before trying a pickup mod on it

## Check

[Build and install](../reference/build.md) the mod. Visit the edited Snackbar area. Find the moved pickups and objects placed by the mod's level

Next: [Publish a mod](publishing.md)
<!-- {% endraw %} -->
