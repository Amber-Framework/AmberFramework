---
permalink: /tutorial-creatures.html
title: Custom creatures
parent: Advanced Modding
nav_order: 54
---
<!-- {% raw %} -->

# Custom creatures

Finished project: `ModSource/GiantAphid` in the [Modder Kit](https://amber-framework.github.io/AmberFramework/files.html#AmberFramework-ModderKit.zip)

A mod can add a creature with its own name, health, size and model, and give it a habitat where it lives. The example `ModSource/GiantAphid` adds the Giant Aphid. It is twice the size of an aphid, has 120 health and wears a hat and glasses. Three of them live east of the Snackbar

The creature gets a class of its own when the mod is built, a child of the class of the game creature it is based on. Its habitat is one of the game's encounters, the same thing that keeps the game's own creatures in their places. The game handles both like its own content. It saves the creatures, keeps a killed one dead and brings new ones after the respawn time

![The Giant Aphid next to a game aphid](../assets/images/compare/new-creature-both.jpg)

![The Giant Aphid's name and health bar in the game](../assets/images/compare/new-creature.jpg)

The name comes from the mod's language files ([Text and translations](../examples/tutorial-localization.md))

The [native creature-row fields](../reference/native-creature-fields.md) cover placement, taming, pet and mount metadata. Health, movement and behavior belong to the creature's class and components described below

## 1. The creature

```lua
return {
    id = "GiantAphid",
    creatures = {
        {
            name = "Aphid",
            template = "Aphid",
            model = "Aphid",
            displayName = "aphid.name",
            health = 120,
            wanderRange = 1200,
            loot = {
                {item = "AphidMeat", set = {count = 3}},
            },
        },
    },
    levels = {"/Game/Mods/GiantAphid/Habitats/L_Habitats"},
}
```

| Key | Meaning |
| --- | --- |
| `name` | The creature's row name. The framework adds the namespace (`GiantAphid_Aphid`) |
| `template` | The game creature it is based on, a row of `Table_CharacterData`, for example `Aphid`, `Weevil` or `Spider_Wolf`. Its behaviour and attacks are used |
| `model` | The `creature` entry of `SourceArt/assets.json` that makes its class, see the next section |
| `class` | Instead of `model`, a Blueprint class of the mod's own, a child of a game creature's class |
| `displayName` | The name, a key of the mod's language files |
| `health` | Health |
| `wanderRange`, `loot` | How far it roams and what it drops, see section 5 |

`levels` loads the level with the creature's habitat, see section 4

## 2. Its class

The `creature` entry of `SourceArt/assets.json` makes the class `Creatures/BP_GiantAphid_Aphid` and its AI class `Creatures/BP_GiantAphid_AphidAI`. The mod's id in the name keeps them apart from the game's `BP_Aphid` and from other mods' classes

The [asset entry fields](../reference/models.md#asset-entry-fields) explain the import settings used below

```json
{"type": "creature", "name": "Aphid", "template": "Aphid", "skeletal": "Meshes/SK_GiantAphid", "scale": 2,
 "materials": {"M_MagicHat": "Materials/MI_GiantAphid_Hat", "M_CoolGlasses": "Materials/MI_GiantAphid_Glasses"}}
```

| Key | Meaning |
| --- | --- |
| `name` | The class name, and the name `model` and habitats use |
| `template` | The game creature whose class it derives from |
| `skeletal` | The creature's model, a `skeletalmesh` entry of the mod |
| `materials` | Materials by slot name, `material` entries of the mod or game materials. A slot named like a slot or a material of the template's model keeps the template's material |
| `animClass` | An animation Blueprint for a model on its own skeleton, see below |
| `scale` | Size as a multiple of the template's, 0.1 to 10. The model, the collision capsule and the creature's far record grow with it |

## 3. Its own model

The Giant Aphid's model is the game's aphid mesh edited in Blender, with a hat and glasses added. It stays on the aphid's skeleton, so the game's animations, hit areas and behaviour work on it

1. Export the template's mesh with its textures. The mesh path is in the template's Blueprint. For the aphid it is `/Game/Art/Creatures/Aphid02/Mesh/SK_Aphid02`

   ```powershell
   python Tools/game_export.py export /Game/Art/Creatures/Aphid02/Mesh/SK_Aphid02
   ```

   It reads the game folder from `Tools/authoring.json` ([Authoring setup](../reference/authoring.md))

2. Open the mesh in Blender and save it as a `.blend` in the mod's `SourceArt`. Blender opens the `.glb` from step 1 directly. A `.psk` needs a PSK add-on
3. Add and remove parts. Weight new parts to the game's bones. A part may use several material slots, each with its own UV map. Colors may be color attributes, which are baked into textures
4. Do not move, turn or add bones. The game's animations set every bone, so a moved bone pulls the mesh out of shape
5. Material slots named like the game's (`MI_Aphid02_Body`, `MI_Aphid02_Eye_V02`) keep the game's materials. New slots get their own

Export the skinned mesh as FBX with the original bone names and reference pose. Bake any color attributes used by the hat and glasses into texture files

The supplied FBX is ready for import. `SourceArt/assets.json` assigns the native skeleton and the materials for the new slots:

```json
"assets": [
  {"type": "skeletalmesh", "source": "SourceArt/Prepared/SK_GiantAphid.fbx", "folder": "Meshes", "name": "SK_GiantAphid",
   "skeleton": "/Game/Art/Creatures/Aphid02/Mesh/aphid02_Skeleton", "fallbackMaterial": "/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial",
   "physicsAsset": "generate"},
  {"type": "texture", "kind": "color", "source": "SourceArt/Prepared/T_GiantAphid_Hat.png", "folder": "Textures", "name": "T_GiantAphid_Hat"},
  {"type": "material", "folder": "Materials", "name": "MI_GiantAphid_Hat",
   "parent": "/Game/Art/Characters/Clothing/Grub_Armor/Textures/V01/MI_ArmorGrub_HelmMain_V01.MI_ArmorGrub_HelmMain_V01",
   "textures": {"Albedo": "Textures/T_GiantAphid_Hat", "Normal": "Textures/T_Flat_N", "RMA": "Textures/T_GiantAphid_Hat_RMA"}}
]
```

`parent` is a game material. `RMA` holds roughness, metallic and ambient occlusion in its red, green and blue channels

### Own skeleton and animations

The **Custom Creature Rig** example is in `ModSource/Tutorials/ChestMimic`. Its skeleton has a root, a body and a hinged lid. Open `Animation/ABP_ChestMimic` in Unreal to see how the creature moves. Its parent, **Character Anim Instance**, supplies **Is Moving**. A **Blend Poses by Bool** node uses that value to switch between `AS_Idle` and `AS_Hop`. The **DefaultSlot** node before **Output Pose** lets the bite montage take over

The Mimic inherits two drops from the Larva. In `content/mimic.lua`, its `loot` rules remove Larva Spike and Acid Gland and add two Acorn Shells and two Sap. Changing the drops alone would still leave larva parts on the ground

When a player harvests the chest, the game runs the effect named in `DeathDestroyEffect`. The Mimic has its own `DA_MimicLoot` and a child of the game's `BP_VFX_DeadInsect_Loot`. The script in `content/scripts/harvest.lua` assigns the base to `InsectBodyBP` and the lid, latch and four fangs to `InsectParts`. Each part inherits physics from `BP_InsectPart`. The script enables continuous collision detection for the small pieces and gives the lid a stronger push than the base. Edit the part Blueprints in Unreal, or change their offsets and materials in `SourceArt/debris.json` and rebuild from source

The bite uses `SoundFX` for the lid opening and `HitSFX` for the wooden knock on contact. The creature's `sounds` table handles flinching and death

![The Chest Mimic opening its hinged lid during the bite animation](../assets/images/chest-mimic.jpg)

```json
{"type": "creature", "name": "Mimic", "template": "Larva", "skeletal": "Meshes/SK_Mimic", "animClass": "Animation/ABP_ChestMimic.ABP_ChestMimic_C"}
```

Import the mesh without a `skeleton` field to create its own skeleton. Use `"physicsAsset": "generate"` for collision bodies and check their fit in the Physics Asset Editor. Each separate FBX clip names the new skeleton. The bite clip moves the root forward as the lid closes. Face the mesh and its lunge along the creature's forward axis. Enable root motion on this clip so the movement carries the creature into contact

```json
{"type": "animation", "name": "AS_Snap", "folder": "Animation", "source": "SourceArt/AS_Snap.fbx", "skeleton": "Meshes/SK_Mimic_Skeleton", "rootMotion": true}
```

Open `AM_Bite` to edit the attack timing. Its **DefaultSlot** matches the AnimGraph. The native **Hit Active** notify state spans the closing motion. **Hit Frame** marks impact at 0.57 seconds. Set **Use Secondary Damage Data** and its index when a hit should use a secondary damage entry from the attack row

Create an **Attack Anim Effect** data asset and assign the montage to **Anim**. In `content/mimic.lua`, the [assets list](../reference/manifest.md#assets) keeps `DA_Bite` loaded. The example copies the Larva's melee [attack and ability rows](../reference/manifest.md#rows). The attack's `AttackAnim` points to `DA_Bite` and the ability's `AttackData` points to the new attack. The creature's `abilities` list lets its AI choose the ability, and `attacks` sets its basic combo

A creature class authored directly in Unreal can use `class`. The game also needs a far record at `/Game/LiteData/Mods/<mod>/<folder>/LD_<name>` for `/Game/Mods/<mod>/<folder>/BP_<name>`. A `creature` entry creates both

## 4. Its habitat

A `habitat` entry of `SourceArt/assets.json` puts one of the game's encounters at a place. The build collects a mod's habitats in the level `Habitats/L_Habitats`, which the manifest loads with `levels`

```json
{"type": "habitat", "name": "Snackbar", "creature": "Aphid", "count": 3, "at": [-112900, 121800, -2600], "radius": 800, "respawnHours": 24}
```

| Key | Meaning |
| --- | --- |
| `name` | The habitat's name. The save keeps the habitat's state under it, so it should not change once players have the mod |
| `creature` | A `creature` entry of the mod, or a game creature's row such as `Weevil` |
| `count` | How many live there, 1 to 20. Default 3 |
| `at` | The habitat's center `[x, y, z]`. The console command `cfwhere` prints your position |
| `radius` | The creatures appear at random places within this distance of the center. Default 1000 |
| `respawnHours` | Game hours until the killed ones are replaced. Default 24, as most of the game's habitats |
| `when` | Spawns only while a variable meets a condition, see [Creature habitat controls](tutorial-lever.md) |

Encounters do not spawn inside a player's base, so a habitat placed among buildings stays empty. Pick a place away from bases

A habitat can also be placed by hand. Open the mod's level in Unreal and drag the game's encounter `/Game/_Augusta/Design/Encounters/BP_Encounter` into it. The authoring project has a stand-in of it after any build with a habitat entry. Each encounter placed gets its own ID, which the save uses to find it again

### Placed once

A `world` entry with `creature` places creatures once in each save, without a habitat. A killed one does not come back

```lua
world = {
    {creature = "Aphid", count = 1, at = {-114980, 121340, -2630}},
},
```

`yaw` turns them. The creature is the mod's own or a game row

## 5. Behavior and loot

The creature entry also sets how the creature behaves. The live creature reads these values from its AI class and a far one from its far record, and the framework changes both

| Key | Meaning |
| --- | --- |
| `wanderRange` | How far it roams from where it spawned, in cm. The game's aphid has 3000 |
| `tetherRange` | How far from where it spawned it may go, in cm. 0, which most game creatures have, means no limit |
| `stationary` | `true` keeps it in place. The game's behavior trees check it, and some still move the creature in a fight, as the black soldier ant's does |
| `behavior` | What it does when nothing is around, `"wander"`, `"explore"` or `"none"` |
| `team` | A row of `Table_Teams`, for example `Ant_Soldier` or `Spider`. The team decides which creatures and players it fights, flees or ignores |
| `abilities` | Rows of `Table_Abilities`, the attacks its AI picks from in a fight |
| `attacks` | Rows of `CreatureAttacks` for its basic attack combo |
| `loot` | [Loot rules](../reference/manifest.md#loot) without `source`. They apply to the creature's own class |
| `behaviorTree` | A behavior tree its AI runs, see below |

```lua
{name = "Guard", template = "Ant_Soldier_Black", model = "Guard", team = "Ant_Soldier", wanderRange = 500,
 abilities = {"AntBlackSoldierMultistrike"}, loot = {{drop = {item = "MyMod_Ingot", chance = 0.5}}}},
```

An attack plays an animation montage of the creature it was made for. Abilities and attacks of the template fit its skeleton, others may not play. The game has no attack rows for aphids, so a Giant Aphid has nothing to fight with. Own attack rows are copies of game rows made with [rows](../reference/manifest.md#rows), named with the namespace, such as `MyMod_Bite`

The same keys change a game creature, see the end of this page

### Own behavior tree

`behaviorTree` replaces the behavior tree the creature's AI runs. It takes the object path of a tree, the mod's own or one of the game's in `/Game/AI/Behaviors`

```lua
{name = "Guard", template = "Ant_Soldier_Black", model = "Guard", behaviorTree = "/Game/Mods/MyMod/AI/BT_Guard.BT_Guard"},
```

The game's creatures run `/Game/AI/Behaviors/CreatureBehavior`. It picks a branch by the blackboard key `BehaviorType`, which the game's AI sets to wander, flee, fight and so on, and each branch runs a smaller tree of the game such as `Wander` or `Flee`. A tree of the mod is made in Unreal

1. Add the game's blackboard to `SourceArt/assets.json` and build the mod once. The authoring project then has a stand-in of it with all the game's keys

   ```json
   {"type": "gameAsset", "path": "/Game/AI/GenericBlackboardData"}
   ```

2. Make a Behavior Tree in the mod's folder in the editor, for example `AI/BT_Guard`, with `GenericBlackboardData` as its blackboard. The game's nodes are among the editor's tasks, decorators and services, for example `Maine Move To`, `Set Random Destination`, `Attack` and `Play Emote`. A game tree such as `/Game/AI/Behaviors/Wander` runs inside yours through a Run Behavior task once it is also a `gameAsset` entry
3. List the tree in `SourceArt/assets.json` and build the mod again

   ```json
   {"type": "asset", "folder": "AI", "name": "BT_Guard"}
   ```

New creatures start with the tree, and the creatures already in the world switch to it when the mod applies. The game's AI keeps setting `BehaviorType` to wander, flee, fight and so on, so a tree can pick its branches by it as `CreatureBehavior` does. Other keys, such as `TargetLocation`, are written by the tree's own tasks

### Scripts

A script of the mod reacts to its creatures. `content/scripts/giant_aphid.lua` makes a Giant Aphid drop a honeydew each time it is hit:

```lua
return function(api)
    api.onCreature("GiantAphid_Aphid", function(creature)
        creature.onDamaged(function()
            api.drop("Honeydew", 1, creature.location())
        end)
    end)
end
```

All creature functions are in [Scripting](../reference/scripting.md#creatures)

A creature card comes with `card` in the entry, see [Data menu](../examples/tutorial-data.md#3-a-creature-card)

## Changing the game's creatures

The game's own creatures change through [classes](../reference/manifest.md#classes) and their row in `Table_CharacterData`. The short form for health is `health` or `healthMultiplier`

```lua
creatures = {
    {creature = "Weevil", healthMultiplier = 3},
},
```

`ModSource/GameTweaks` gives weevils three times their health this way. The keys of section 5 work here too, except `loot`, which is a [loot rule](../reference/manifest.md#loot) on the creature's class. Several rows can use one class and one AI class. `Ant_Soldier_Black` and `Ant_Soldier_Black_Wave` do, so a change to one reaches both. Attacks are rows of `CreatureAttacks` and change with [patches](../reference/manifest.md#patches)

## Check

[Build and install](../reference/build.md) the mod. Visit the habitat east of the Snackbar. Giant Aphids use the new model, name and health values. With Custom Creature Rig enabled, strike the Chest Mimic. It hops toward the player and lunges as its lid snaps shut. Harvest it for two Acorn Shells and two Sap

Next: [Custom mounts](tutorial-mount.md)
<!-- {% endraw %} -->
