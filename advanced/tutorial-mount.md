---
permalink: /tutorial-mount.html
title: Custom mounts
parent: Advanced Modding
nav_order: 54.5
---
<!-- {% raw %} -->

# Custom mounts

Finished project: `ModSource/Tutorials/CustomMount` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

Custom Mount adds a rideable chest with a hinged lid. Craft a Gilded Mimic Egg from one Acorn Shell and two Sap. Incubate it at a Hatchery with two Plant Fiber, then hatch the chest and equip an Ant Saddle. Its bite and recruitment ability use the game's buggy controls. The Buffin' Barrel evolves it with two acorn shells, raising its health to 400. Riding it unlocks two tiers of Rider Vigor

![The Chest Mount with its saddle and rider](../assets/images/custom-mount.png)

## 1. The creature class

The example builds on the Brown Soldier Ant buggy. Its controller supplies riding, movement, equipment and pet storage. The model uses its own skeleton and animation Blueprint, as in [Custom creatures](tutorial-creatures.md#own-skeleton-and-animations)

```json
{"type": "creature", "name": "Chest", "template": "Ant_Soldier_Brown_Augusta_Buggy",
 "skeletal": "Meshes/SK_Mimic", "animClass": "Animation/ABP_CustomMount.ABP_CustomMount_C", "scale": 0.55}
```

The matching declaration in `content/mount.lua` creates its character row:

```lua
creatures = {
    {name = "Chest", template = "Ant_Soldier_Brown_Augusta_Buggy", model = "Chest", displayName = "mount.name",
        attacks = {"CustomMount_Bite"}, abilities = {"CustomMount_Snap"}},
},
```

`model` names the asset entry above. The generated class is `Creatures/BP_CustomMount_Chest`, and the character row is `CustomMount_Chest`. Its native far record keeps the creature when it leaves the loaded area or the world is saved. The [creature fields](tutorial-creatures.md#1-the-creature) describe the other declaration keys

## 2. The rider and saddle

Open `Meshes/SK_Mimic_Skeleton` in Unreal's Skeleton Editor. Its **MountSocket** attaches the player actor to **ChestBody**, so it follows the chest's movement. Place that attachment high enough to keep the player's capsule clear of the creature's capsule during loading. The example uses mesh-space Z 250

The saddle's **Mount_Pelvis** socket positions the visible seated body through the game's mounted control rig. Open the supplied skeleton to adjust the nine rider targets:

| Socket | Controls |
| --- | --- |
| `Mount_Pelvis` | The seated pelvis |
| `Mount_LeftHand`, `Mount_RightHand` | Hand positions and rotations |
| `Mount_LeftFoot`, `Mount_RightFoot` | Foot positions and rotations |
| `Mount_LeftArmPoleVector`, `Mount_RightArmPoleVector` | Elbow bend directions |
| `Mount_LeftLegPoleVector`, `Mount_RightLegPoleVector` | Knee bend directions |

The saddle mesh shares the creature's skeleton. Weight its vertices to the bone carrying the seat. Both the saddle and its rider targets then follow that bone's animation. Check the knees, ankles and hips while idle, moving and attacking

```json
{"type": "skeletalmesh", "folder": "Meshes", "name": "SK_Seat", "source": "SourceArt/SK_Seat.fbx",
 "skeleton": "/Game/Mods/CustomMount/Meshes/SK_Mimic_Skeleton.SK_Mimic_Skeleton", "postProcess": null},
{"type": "outfit", "name": "Saddle", "body": "Meshes/SK_Seat"}
```

The `outfit` entry creates an armor actor and its appearance data. Here, `body` supplies the saddle mesh. `postProcess: null` keeps the mesh on its creature animation setup. The [asset fields](../reference/models.md#asset-entry-fields) cover mesh imports and materials

The creature's additional character tag selects this appearance through the Ant Saddle item's `CustomEquippedActors` array. The saddle item keeps its normal equipment values. `content/scripts/register.lua` adds the specific mapping ahead of the game's broader ant mapping and preserves the existing entries

## 3. Attacks

Open `Animation/AM_Bite` to edit the bite montage. Its **DefaultSlot** matches the animation Blueprint. **Hit Active** spans the closing motion, and **Hit Frame** marks impact at 0.57 seconds. `DA_Bite` is an **Attack Anim Effect** whose **Anim** points to that montage

The example has separate attack rows for its AI and for player control:

| Declaration | Use |
| --- | --- |
| `CustomMount_Bite` in `CreatureAttacks` | The creature's AI attack |
| `CustomMount_Snap` in `Table_Abilities` | The AI ability selecting that attack |
| `CustomMount_MountedBite` in `DT_CreatureAttacks_Mounted_FP` | The controlled mount's primary attack |
| `CustomMount_Recruit` in `AllAttacks` | The controlled mount's recruitment ability |

The class's `DefaultMountedAttackComboData` selects the primary attack. `MountSpecialAbilityComboData` selects the special ability. `MountedAnimation` supplies the player pose. These are [class overrides](../reference/manifest.md#classes), while the attack definitions use [rows](../reference/manifest.md#rows)

## 4. The egg

Open `Hatching/DA_Hatch`, a **Hatching Data Asset**:

| Field | Value in the example |
| --- | --- |
| `HatchOptions` | One option |
| `FullActor` | `BP_CustomMount_Chest` |
| `Ratio` | 1 |
| `bHatchTamed` | True |

The egg you carry and the mount you hatch use separate item rows. The Hatchery shows the input icon beside the ingredients and the output icon in the recipe list. Assign `eggIcon` to both rows to show the gold shell in both places

```lua
local eggIcon = {unreal = '"/Game/Blueprints/Items/Icons/ICO_Easter_Egg_Node_E.ICO_Easter_Egg_Node_E"'}
local root = "/Game/Mods/CustomMount/"
return {
    items = {
        {name = "GildedEgg", template = "Taming_EggAnt", displayName = "egg.name", description = "egg.carry",
            model = "GildedEgg", inspectModel = "GildedEgg",
            eggGuards = {"Stats.Creatures.Ant.Worker.Black", "Stats.Creatures.Ladybug.Normal"},
            fields = {Icon = eggIcon, ["HaulingData.OverrideHaulingIcon"] = eggIcon}},
        {name = "Egg", template = "AntHatch", displayName = "mount.name", description = "egg.description", inspectModel = "MountPreview",
            fields = {Icon = eggIcon, HatchData = root .. "Hatching/DA_Hatch.DA_Hatch", ["InspectData.ModelScale"] = 0.8}},
    },
    recipes = {
        {name = "GildedEgg", template = "Torch", crafts = "GildedEgg", unlocked = true,
            ingredients = {{item = "AcornShell", count = 1}, {item = "Sap", count = 2}}},
        {name = "Hatch", template = "AntHatch", crafts = "Egg", unlocked = true,
            ingredients = {{item = "CustomMount_GildedEgg", count = 1}, {item = "FiberRaw", count = 2}}, hours = 0.1},
    },
}
```

The first recipe makes the egg by hand. Pick it up from the ground and bring it to the Hatchery. Select **Chest Mount** and start incubation. With `hours = 0.1`, the egg takes six in-game minutes to hatch

The `GildedEgg` entry in `SourceArt/assets.json` uses the game's ant egg mesh with the gold Easter egg material. It provides the world, equipped and inspection actors. The finished item uses `MountPreview` so the recipe shows the creature inside

### Which creatures guard the egg?

`eggGuards` takes creature gameplay tags. This egg lists black worker ants and ladybugs. To include red worker ants, add `"Stats.Creatures.Ant.Worker.Brown"` to the list. To remove the inherited guards entirely, use `eggGuards = {}`. Omitting the field keeps the template's behavior

![Chest Mount selected in the Hatchery](../assets/images/custom-mount-hatchery.png)

## 5. Storage and evolution

Build a **Chest Mount Nest** with the same materials as the Ant Nest. It uses the Ant Nest model with wooden walls, gold trim and a chest sign

In `SourceArt/assets.json`, the `ChestNest` building inherits from `NestAntRed`. The materials list changes the trim and walls. The `Plane` component uses `MI_ChestNestSign` for the sign. In `content/mount.lua`, `AllowedSpecies` on `BP_ChestNest` lists only `CustomMount_Chest`. The standard Ant Nest keeps its own species list

The Buffin' Barrel entry in `DA_BuggyBuffing.Buggies` names two classes: the base chest and `BP_CustomMount_Evolved`. The second tier references the evolution recipe `CustomMount_Evolve`

Both classes share `CustomMount_Chest` as their character row. The evolved class supplies the larger model and 400 wild and tamed health. Its asset declaration keeps that class loaded and registers its far record

The script registers the saddle and evolution entries through `api.onContentReady` and `api.onWorld`. These callbacks are described in [Scripting](../reference/scripting.md)

## 6. Riding progress

`variables.json` defines the saved world variable `rides`. The script advances it after a successful mount changes the player's current mount to a Chest Mount. The native mutation entry uses that variable as its counter, with tiers at one and two rides

The map-load and world-ready callbacks bracket automatic saved mounting. That keeps restoration from adding another ride. Repeating a mount request for the same creature also keeps the counter unchanged

## Check

[Build and install](../reference/build.md) the mod. Pick up a Gilded Mimic Egg and incubate Chest Mount at a Hatchery. Hatch it, equip an Ant Saddle and ride it. Store it in a Chest Mount Nest, save and reload the world, then summon it. Evolve it at a Buffin' Barrel

Next: [Terminal dialogs](tutorial-dialogs.md)
<!-- {% endraw %} -->
