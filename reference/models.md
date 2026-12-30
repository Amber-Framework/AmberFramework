---
permalink: /models.html
title: Models
parent: Reference
nav_order: 3
---
<!-- {% raw %} -->

# Models

An item, a building or a creature with its own 3D model gets its own classes, made the way the game makes its item variants. The classes are children of the template's classes and change only the mesh, the material and the placement. The game then spawns them like its own, in the hand, on the ground, far away and back, and after a save. Tutorials: [Weapon models](../examples/tutorial-model.md), [Scripted buildings](../advanced/tutorial-building.md), [Custom creatures](../advanced/tutorial-creatures.md)

A model takes two parts:

1. An `item`, `building` or `creature` entry in `SourceArt/assets.json`. The cook tool builds the classes from it
2. `model = "<entry name>"` on the item, building or creature in the manifest

```json
{"type": "material", "folder": "Materials", "name": "MI_Gun",
 "parent": "/Game/_Augusta/Art/Items/Weapons/Gun_Paintball/Textures/MI_Weapon_Gun_Paintball_Equip.MI_Weapon_Gun_Paintball_Equip",
 "textures": {"Albedo": "/Game/Mods/MyMod/Textures/T_Gun_C.T_Gun_C"},
 "vectors": {"Emissive Color": [6, 1.5, 1, 1]}},
{"type": "item", "name": "Gun", "template": "SplinterCannon", "mesh": "Meshes/SM_Gun", "material": "Materials/MI_Gun",
 "equipped": {"attach": "SkeletalMesh", "hide": ["SkeletalMesh", "ArrowMesh"], "location": [-26.7, -3, -15], "scale": 1.3}}
```

```lua
items = {
    {name = "Gun", template = "SplinterCannon", model = "Gun"},
},
```

## Asset entry fields

`SourceArt/assets.json` describes assets to import and classes to create. `destination` is their package folder, such as `/Game/Mods/MyMod`

| Field | Meaning |
| --- | --- |
| `type` | What this entry creates or imports: `staticmesh`, `skeletalmesh`, `texture`, `animation`, `montage`, `sound`, `material`, `item`, `building` or `creature`. Other types are explained in the tutorial that uses them |
| `name` | Asset name without an extension |
| `folder` | Folder below `destination`, such as `Meshes` or `Textures` |
| `source` | File to import, relative to the mod folder, such as `SourceArt/Meshes/SM_Chest.fbx` |
| `kind` | Texture import settings, described below. On a `gameMesh` entry, use `skeletal` for a skeletal mesh or `static` for a static mesh |
| `textures` | Texture overrides on a material. For a layered parameter use `{ "path": "Textures/T_Color", "layer": 0 }` as the value for its name, with a zero-based layer index |
| `generated` | An entry type for another asset created by an import, such as a skeletal mesh's skeleton or animation. It includes that asset in the cooked output |
| `asset` | An entry type for an asset already authored in Unreal Editor, such as a Behavior Tree |
| `gameMesh` | An editor stand-in at the `path` of an existing game mesh. The game supplies the real mesh at runtime. `kind` defaults to `static`, optional `source` supplies an FBX preview, and `slots` lists a skeletal stand-in's material-slot names. Item and creature entries set the type and slots automatically when referencing a game mesh |
| `gameAsset` | An entry type that creates an editor stand-in for a referenced game asset. Its `path` points outside `/Game/Mods`, and it is not shipped |
| `skeleton` | Skeleton asset path, relative to `destination` or a full `/Game` path. A `skeletalmesh` entry can reuse an authored mod skeleton and retain its sockets. List that skeleton as an `asset` entry. Animation entries include their referenced mod skeleton automatically |
| `postProcess` | Animation Blueprint path on a `skeletalmesh`. The [dual daggers](#dual-daggers) use it to follow both hands |
| `physicsAsset` | Set to `"generate"` on a `skeletalmesh` to build physics bodies from the mesh. They also help the game determine when the moving mesh is visible. A full game path uses the bodies and constraints from an existing [physics asset](#armor-with-moving-cloth) |
| `additive` | On an `animation` entry, `true` imports a local-space additive clip relative to the skeleton's reference pose. Bones that do not move add no change to the underlying game pose |
| `rootMotion` | On an `animation` entry, `true` enables Unreal's **Enable Root Motion** setting. A montage can use the movement of the root bone to move the character |
| `collision` | On a `staticmesh` entry, `"auto"` generates simple collision, `"custom"` imports collision shapes from the source file, and `"complex"` uses the mesh triangles for both simple and complex collision. Use `"complex"` on stationary surfaces where a convex shape would cover an opening or depression. For a decorative mesh without collision shapes, use `"none"` |
| `nanite` | Set to `true` on a `staticmesh` entry to import it as a Nanite mesh. The default is `false`. When the mesh supplies its own complex collision, the importer keeps all source triangles in its fallback mesh |
| `collisionMesh` | With `"collision": "complex"`, use another static mesh for collision. For example, `"collisionMesh": "Physics/SM_Ground"` uses that mesh's triangles for the surface the player walks on. Give both meshes the same local origin and scale. The path can be relative to the mod's destination or a full Unreal asset path |
| `mesh`, `skeletal`, `material` | References to imported assets used by an item, building or creature class. Relative paths start below `destination` |

For example, `{"type": "texture", "kind": "icon", "source": "SourceArt/T_Chest.png", "folder": "Icons", "name": "T_Chest"}` imports a PNG with UI texture settings as `/Game/Mods/MyMod/Icons/T_Chest`

### Texture settings

| `kind` | Use |
| --- | --- |
| `color` | Color textures with sRGB and world-texture mipmaps |
| `normal` | Normal maps with normal-map compression and sRGB off |
| `mask` | Packed masks such as roughness, metallic and ambient occlusion, with sRGB off |
| `icon` | UI textures without streamed world-texture mipmaps |
| `pixel` | Pixel art with nearest filtering and no mipmaps |

## Item entry

| Key | Meaning |
| --- | --- |
| `name` | Entry name. The classes are `Items/BP_<name>_Equipped` and `Items/BP_<name>_World` |
| `template` | Row of the game item whose classes are the parents. Use the same template as the manifest item |
| `row` | The item's row. Default `<mod id>_<name>`, the row the manifest item gets. A skin names the game row it changes, for example `SwordAntRed` |
| `mesh` | Static mesh, `Meshes/SM_X` inside the mod or a full game path |
| `skeletal` | Skeletal mesh instead of `mesh` |
| `animation` | Animation that loops on the skeletal mesh |
| `poseable` | `true`: scripts move the bones ([Scripting](scripting.md#buildings)). Not together with `animation` |
| `material` | A relative path to the mod's material, such as `Materials/MI_Gun`, or the full object path of a game material. Omit this field to use the mesh's materials |
| `materials` | Material paths in mesh slot order, using the same path format as `material` |
| `equipped` | Placement in the hand, or `false` to keep the template's held class, for example for a crafting material |
| `world` | Placement on the ground, or `false` to keep the template's world class |
| `inspect` | `true` or placement settings to create a separate inspect actor, selected by `inspectModel` on the manifest item |

Placement keys:

| Key | Meaning |
| --- | --- |
| `location` | Offset in cm: forward, right, up |
| `rotation` | Pitch, yaw, roll in degrees |
| `scale` | A number or `[x, y, z]` |
| `attach` | Template component the model is attached to, for example `SkeletalMesh` of a ranged weapon. Without it a static mesh replaces the template's mesh |
| `hide` | Template components to hide. A hidden skeletal mesh keeps its sockets for aiming and firing |

To replace a skeletal weapon directly, use `skeletal` without `attach`. The weapon keeps its inherited skeletal component. An attached or poseable model gets a separate component named `Model`

### Dual daggers

In the updated 0.3.0 preview kit, import both blades as one skeletal mesh. Keep the original bone hierarchy and weight each blade to its own weapon bone, `l_weapon_NSK` or `r_weapon_NSK`. The kit does not rig an unskinned model

Add these two entries to the `assets` list in `SourceArt/assets.json`. Replace the material path with your own

```json
[
  {"type": "skeletalmesh", "source": "SourceArt/SK_Pair.fbx",
   "folder": "Meshes", "name": "SK_Pair"},
  {"type": "item", "name": "Pair", "template": "DaggersWeaverFang",
   "skeletal": "Meshes/SK_Pair", "material": "Materials/MI_Pair", "world": false}
]
```

Use `{name = "Pair", template = "DaggersWeaverFang", model = "Pair"}` in the manifest's `items` list. Keep `"world": false` to use the original dropped model or set `"world": {"mesh": "Meshes/SM_Pair"}` to use a separate static mesh

Leave out `attach` and `hide` when replacing the blades. The kit reads the equipped template and supplies the game's dual-wield skeleton, the animation Blueprint and a physics asset. A different skeleton or a custom animation keeps its own setup

If you use an earlier 0.3.0 kit with skeletal weapon support, add the following fields to the `skeletalmesh` entry and cook again. Check `postProcess` if the blades stay still during a swing and `physicsAsset` if they disappear in first person

```json
{
  "skeleton": "/Game/_Augusta/Art/Items/Equipable/Equipable/Weapons/DualDagger/SK_DualHandedWeapons_Skeleton",
  "postProcess": "/Game/_Augusta/Art/Items/Equipable/Equipable/Weapons/DualDagger/ABP_DualHandedWeapons_PP",
  "physicsAsset": "generate",
  "fallbackMaterial": "/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial"
}
```

### Inherited texture masks

A material inherits every texture you leave out. To check a dark patch on a model, change one mask at a time and compare the same view in the same light

In the updated 0.3.0 preview kit, use this on a `material` entry to turn off the parent's Fresnel mask

```json
{"textures": {"FresnelMask": "None"}}
```

`"None"` binds a black texture to parameters ending in `Mask` and to `Emissive Texture`. It sets the RGB channels to zero. The parent material still controls how it uses those channels. For a specific layer use `{"path": "None", "layer": 0}`. In earlier kits use `"/Engine/EngineResources/Black.Black"` in place of `"None"`

### Numeric texture values

In the updated 0.3.0 preview kit, a number from 0 to 1 can replace a texture path on a `material` entry in `SourceArt/assets.json`. Use 0 for black, 1 for white or a fraction for a shade of gray. Leave out a parameter to inherit it

For example, this changes the roughness of the Weaver Fang daggers and turns off the Fresnel mask

```json
{
  "type": "material",
  "folder": "Materials",
  "name": "MI_Pair",
  "parent": "/Game/_Augusta/Art/Items/Weapons/Dagger_Fang_Weaver/Texture/MI_Weapon_Dagger_Fang_Weaver_Equip.MI_Weapon_Dagger_Fang_Weaver_Equip",
  "textures": {"Roughness": 0.5, "FresnelMask": 0}
}
```

The parent packs roughness into red, metallic into green and ambient occlusion into blue on a single `RMA` texture. The kit replaces red and keeps the other channels. To use your own map as the starting point, include its path alongside the number

```json
{"textures": {"RMA": "Textures/T_Pair_RMA", "Metallic": 1}}
```

Changing part of a packed map keeps a full-sized copy in the mod. For a uniform surface, set all three channels together and leave out the map path. The kit then needs only a 4×4 texture

```json
{"textures": {"Roughness": 0.5, "Metallic": 0, "AmbientOcclusion": 1}}
```

For a specific layer use `{"Roughness": {"value": 0.5, "layer": 0}}` inside `textures`. The kit picks the layer automatically when there is only one match

Texture values use linear 8-bit channels, so 0.5 becomes 128 out of 255. Keep a texture path for normal maps. If the parent exposes a separate roughness texture or scalar, the kit uses that parameter first. Use `scalars` for values outside the texture range

### Worn armor

**Requires Amber Modder Kit 0.3.0 or later**

The Clover helmet, chest piece and leggings share one equipped class. Each piece has its own row in the item table, and its `Slot` determines which appearance the game uses

| Template | Slot | Appearance |
| --- | --- | --- |
| `HeadClover` | Head | `HeadAppearance` |
| `ChestClover` | Chest | `ChestAppearance` |
| `LegsClover` | Legs | `LegsAppearance` |

In this example, the `LeafSet` helmet inherits its slot from `HeadClover`. When you cook the mod, the kit uses `SK_LeafHead` to create the helmet’s `HeadAppearance`

**`SourceArt/assets.json`**

Each FBX file in `SourceArt` contains one mesh skinned to the game’s armor skeleton. The [armor materials example](#armor-materials) shows how to assign materials in slot order. The example leaves out `attach` because the character already has a slot for each piece

```json
{
  "destination": "/Game/Mods/LeafSet",
  "assets": [
    {"type": "skeletalmesh", "source": "SourceArt/SK_LeafHead.fbx", "folder": "Meshes", "name": "SK_LeafHead"},
    {"type": "skeletalmesh", "source": "SourceArt/SK_LeafChest.fbx", "folder": "Meshes", "name": "SK_LeafChest"},
    {"type": "skeletalmesh", "source": "SourceArt/SK_LeafLegs.fbx", "folder": "Meshes", "name": "SK_LeafLegs"},
    {"type": "item", "name": "LeafHead", "template": "HeadClover", "equipped": {"skeletal": "Meshes/SK_LeafHead"}, "world": false},
    {"type": "item", "name": "LeafChest", "template": "ChestClover", "equipped": {"skeletal": "Meshes/SK_LeafChest"}, "world": false},
    {"type": "item", "name": "LeafLegs", "template": "LegsClover", "equipped": {"skeletal": "Meshes/SK_LeafLegs"}, "world": false}
  ]
}
```

With `"world": false`, a dropped helmet looks like the original Clover helmet. If you also have a static mesh for the dropped helmet, the `LeafHead` entry can use `"world": {"mesh": "Meshes/SM_LeafHead"}`

**`content/main.lua`**

The mod ID `LeafSet` matches the folder name in `/Game/Mods/LeafSet`. In the helmet row, `model = "LeafHead"` refers to the `item` named `LeafHead` in `assets.json`

```lua
return {
    id = "LeafSet",
    items = {
        {name = "LeafHead", template = "HeadClover", model = "LeafHead"},
        {name = "LeafChest", template = "ChestClover", model = "LeafChest"},
        {name = "LeafLegs", template = "LegsClover", model = "LeafLegs"}
    }
}
```

If the import stops at `Root_NSK`, see [Armor fails to import](../troubleshooting/trouble-models.md#armor-fails-to-import)

### Armor materials

The 0.3.0 kit reads an armor item's `materials` list in the same order as the slots in Unreal. This helmet uses `MI_Shell` in slot 0 and `MI_Trim` in slot 1

```json
{
  "type": "item",
  "name": "LeafHead",
  "template": "HeadClover",
  "equipped": {"skeletal": "Meshes/SK_LeafHead"},
  "materials": ["Materials/MI_Shell", "Materials/MI_Trim"],
  "world": false
}
```

For a single slot, `"material": "Materials/MI_Shell"` sets slot 0. Any remaining slots keep their mesh materials. When the dropped item has its own model, the list inside `equipped` applies only to the worn piece

The `skeletalmesh` import also accepts a list or a map of slot names to paths. For example, `"materials": {"Trim": "Materials/MI_Gold"}` changes only the slot named `Trim`. Two armor items can share one FBX and use different lists. The kit cooks a separate mesh for each distinct set of materials

### Armor with moving cloth

The cloth on the Fighter Armor uses a chain of bones. The post-process Blueprint copies the player’s pose, then the physics asset controls how each section of cloth moves. With `"physicsAsset": "generate"` the editor builds new bodies from the mesh and the cloth can stay rigid

For a chest piece skinned to the Fighter Armor bones, the `skeletalmesh` entry in `SourceArt/assets.json` can use all three game assets together. Game paths in `physicsAsset` require version 0.3.0

```json
{
  "type": "skeletalmesh",
  "source": "SourceArt/SK_LeafChest.fbx",
  "folder": "Meshes",
  "name": "SK_LeafChest",
  "skeleton": "/Game/_Augusta/Art/Characters/Player_Female03/Clothing/SK_Female_Teen_03_CustomArmor_Skeleton",
  "postProcess": "/Game/_Augusta/Art/Characters/Player_Female03/Clothing/ABP_Female_Teen_03_CustomArmor_PostProcess",
  "physicsAsset": "/Game/_Augusta/Art/Characters/Player_Female03/Clothing/SK_Female_Teen_03_FighterArmor_Physics"
}
```

The cloth vertices need weights on the matching bones in the FBX. For example, the right rear panel uses the chain from `JNT_RearRunner_1_R` to `JNT_RearRunner_6_R`. The kit saves a reference to the game’s physics asset, so the mod only needs the mesh

### Playgrounds placement

In 0.3.0, `model` also sets `PlacementData.Actor` to the cooked world class when the template uses its world actor for Playgrounds. A dedicated placement class stays in place. The template still controls whether Playgrounds lists the item

The item row has to match in the manifest and the cooked assets. If the manifest uses `exactName = true`, set `"exactName": true` on the matching `item` in `assets.json` too. If the model and item have different names, use `"row": "FullItemRowName"` instead. Cook the assets again after changing the row name

### Rusty Spear bindings

On `SM_Spear_Rust`, the second slot (index 1) uses `MI_Spear_Rust_02` for the loose fibers around the bindings. Keep the original first and third materials. With the 0.3.0 kit, cook this instance after importing your recolored texture as `Textures/T_Green`

```json
{
  "type": "material",
  "folder": "Materials",
  "name": "MI_GreenBindings",
  "parent": "/Game/Art/Items/Weapons/Spear_Rust/Textures/MI_Spear_Rust_02.MI_Spear_Rust_02",
  "textures": {"Diffuse Color": "Textures/T_Green"}
}
```

This keeps the original cutout. To change the outline too, put the new mask in the alpha channel of the color texture and add `"MaskTexture (sRGB)": "Textures/T_Green"` inside `textures`

### Inspect actors

An item can use different actors on the ground and in its preview. Add `inspect` to its model entry:

```json
{"type": "item", "name": "Charm", "template": "AccessorySpeed", "mesh": "Meshes/SM_Charm",
 "equipped": false, "world": {"scale": 1}, "inspect": {"rotation": [0, 90, 0], "scale": 2}}
```

This creates `Items/BP_Charm_World` and `Items/BP_Charm_Inspect`. The inspect class derives from the template's inspect actor when it has one, or its world actor otherwise. `inspect.parent` can name another parent actor class. The inspect placement is independent of the dropped model, and the inspect actor needs no lite-data record

On the manifest item, set `model = "Charm", inspectModel = "Charm"`. For a trinket, `equipped = false` keeps its native equipped class. To change only the preview, use `world = false, equipped = false` in the asset entry and set only `inspectModel` on the item

Use `InspectData.ModelScale` on the item to adjust menu framing for the new geometry. The [item-field reference](item-fields.md#inspect-and-dropped-actors) covers framing, inherited preview materials and classes authored directly in Unreal

## Projectile entry

A flying arrow or bolt of the mod, a child of one of the game's. A stuck one gives back the mod's item. See [Bow ammunition](../examples/tutorial-ammo.md)

| Key | Meaning |
| --- | --- |
| `name` | Entry name. The class is `Items/BP_<name>_Projectile` |
| `parent` | Class of the game's projectile, as an attack row names it in `ProjectileClass` |
| `item` | The mod's item a stuck projectile gives back. `itemRow` takes a full row name instead |
| `mesh` | Optional static mesh in place of the parent's, `Meshes/SM_X` inside the mod or a full game path |
| `materials` | Optional list of materials for the mesh, one per slot. Mod materials or full game paths |

## Building entry

The same keys as an item entry, without `equipped` and `world`. `location`, `rotation`, `scale` and `hide` are on the entry itself. The class is `Buildings/BP_<name>` and names its row in its defaults

The building row's placement, coziness and preview settings are listed in [Native building fields](native-building-fields.md)

| Key | Meaning |
| --- | --- |
| `meshes` | More inherited meshes of the class by component name: `{"SwingDoor": {"mesh": "Meshes/SM_Leaf", "material": "Materials/MI_Oak"}}`. A door has its frame as the model and its leaf here |
| `collisionBox` | A blocking box of a given size for buildings: `{"size": [50, 60, 110], "at": [0, 0, 110]}` in half sizes. With `collision` false it stops players at the tower and lets them walk through the blades |
| `collision` | Skeletal models only. `true` (default) adds an invisible blocking box the size of the model. `false` lets players walk through it, for example turning windmill blades. The box takes the build and use prompts either way |

## Creature entry

The class is `Creatures/BP_<mod id>_<name>`, a child of the template creature's class. It names its row in its defaults

| Key | Meaning |
| --- | --- |
| `name`, `template`, `row` | As for an item. `template` is a row of `Table_CharacterData` |
| `skeletal` | The creature's skeletal mesh |
| `materials` | `{"Slot": material}`. Slots named like a slot or a material of the template's model keep the template's material |
| `animClass` | Animation Blueprint class for the creature's skeletal mesh, for example `Animation/ABP_Mimic.ABP_Mimic_C`. The Blueprint must target the mesh's skeleton |
| `scale` | Size as a multiple of the template's, 0.1 to 10 |

A `habitat` entry places one of the game's encounters for a creature in the mod level `Habitats/L_Habitats`. Its keys are in [Custom creatures](../advanced/tutorial-creatures.md#4-its-habitat)

## Material

A `material` entry is an instance of a game material with the mod's textures, so no shaders are shipped

| Key | Meaning |
| --- | --- |
| `parent` | Object path of a game material. The paintball gun material suits most props and hand-held items |
| `textures` | Texture paths or [numeric values](#numeric-texture-values). The paintball material uses `Albedo`, `Normal`, `RMA` (roughness, metallic, ambient occlusion), `Emissive Texture`, `FresnelMask` and `SSSMask` |
| `vectors` | `{"Parameter": [r, g, b, a]}`. `Emissive Color` above 1 makes the glow brighter |
| `scalars` | `{"Parameter": number}` |

Parameter names come from the material. Open it in FModel to see them ([Game files](../examples/tutorial-game-files.md))

## Skins

A skin gives a game item or building the classes of a model without a new row. `SimpleBedLook` uses the mod's mesh and material on the existing `BedSimple` row. See [Beds](../examples/tutorial-bed.md)

```json
{"type": "building", "name": "SimpleBedLook", "row": "BedSimple", "template": "BedSimple",
 "mesh": "Meshes/SM_MinecraftBed", "material": "Materials/MI_MinecraftBed"}
```

```lua
skins = {
    {building = "BedSimple", choice = "simpleBed", models = {Minecraft = "SimpleBedLook"}},
},
```

`simpleBed` is a [choice setting](../examples/tutorial-presets.md). `Minecraft` uses `SimpleBedLook` for newly placed Simple Beds. `Game` has no model entry, so it uses the game's class

## Far away and saved

Far from the player the game keeps an item or a creature as a short record and restores it from it. The cook tool writes that record for each item and creature class, under `/Game/LiteData/Mods/<mod id>/`, where the game looks for it. The framework adds the records to the game's list when the game starts. Without a record the game does not spawn the class at all

## Item Placement

![Item Placement](../assets/images/item-placement.png)

Item Placement is a tool for mod authors. Turn on **Developer mode** in the mod manager's **Settings** and the Mods Menu mod, which adds the button. Hold the mod item in the game, open the pause menu and choose **Item Placement**. The button appears only while you hold an item with its own classes

| Row | Changes |
| --- | --- |
| First-person camera | Switches the camera to check the item in both views. Both views use the same values |
| Position X, Y, Z | Forward, right and up, in cm |
| Pitch, Yaw, Roll | Rotation in degrees |
| Scale | Size of the model |

Drag a slider, or type a number next to it and press Enter. With the slider focused, Left and Right change the position by 0.1 cm, rotation by 1 degree or scale by 0.01. **Reset** restores the mod's original value for that row

Select **Save** to write the values to `%LOCALAPPDATA%\G2Launcher\Tuning\<name>.json.txt`. Closing Item Placement also saves any edits made since the last save. Copy `location`, `rotation` and `scale` into the item's `"equipped"` entry and cook the mod again

## Static meshes and PadSM2

The game's engine expects an extra value in each static mesh section that the stock Unreal 5.7 cook does not write. Such meshes crash the game. **Cook & Pack** in the [editor plugin](editor-plugin.md) and `Tools/cook_assets.py` cook static meshes unversioned and patch them with [PadSM2](https://github.com/hypermodule/PadSM2) automatically. Skeletal meshes, animations, textures and sounds need no patch

## Text on models

Scripts can put text on a model with `building.label`, in the game's fonts. See [Scripting](scripting.md#text-on-a-model)
<!-- {% endraw %} -->
